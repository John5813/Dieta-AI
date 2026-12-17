/**
 * Ad links and the website funnel per ad.
 *
 * The admin creates one link per ad in the Telegram bot: /link reels-ozish-1 →
 * https://kaloria.uz/?k=reels-ozish-1. The website keeps that code for the visitor
 * (30 days, last ad wins) and reports what they do (POST /api/v1/ev); every lead
 * remembers the code too. /reklama in the bot turns it into a per-ad report.
 *
 * Only real browsers that run the page's script are counted, so link-preview robots
 * (Facebook, Telegram) never inflate the numbers.
 */
import { eq, sql } from "drizzle-orm";
import { db, adLinksTable, siteEventsTable, crmSettingsTable } from "@workspace/db";
import { logger } from "./logger";
import { pixelIds, setMetaPixelOverride, siteBaseUrl } from "./siteConfig";

const CODE_RE = /^[a-z0-9][a-z0-9_-]{1,39}$/;
const EVENT_RE = /^[a-z0-9_]{2,48}$/;
const VISITOR_RE = /^[a-z0-9]{8,40}$/;

/** "Reels Ozish 1" → "reels-ozish-1"; null when nothing usable is left. */
export function normalizeAdCode(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim().toLowerCase().replace(/[\s.]+/g, "-").replace(/[^a-z0-9_-]/g, "").replace(/-+/g, "-").replace(/^[-_]+|[-_]+$/g, "");
  return CODE_RE.test(s) ? s : null;
}

export const adUrl = (code: string) => `${siteBaseUrl()}/?k=${code}`;

// Codes are checked on every website event; a small cache keeps that off the database.
let codes: Set<string> | null = null;
let codesAt = 0;
async function knownCodes(): Promise<Set<string>> {
  if (codes && Date.now() - codesAt < 60_000) return codes;
  const rows = await db.select({ code: adLinksTable.code }).from(adLinksTable);
  codes = new Set(rows.map((r) => r.code));
  codesAt = Date.now();
  return codes;
}

/** The code if it belongs to a link made in the bot, else null (typos and made-up codes are ignored). */
export async function knownAdCode(v: unknown): Promise<string | null> {
  const code = normalizeAdCode(v);
  if (!code) return null;
  try { return (await knownCodes()).has(code) ? code : null; }
  catch (err) { logger.warn({ err }, "ad code lookup failed"); return null; }
}

/** Creates the link (or returns the existing one with the same code). */
export async function createAdLink(code: string): Promise<{ code: string; created: boolean }> {
  const rows = await db.insert(adLinksTable).values({ code }).onConflictDoNothing().returning();
  codes = null;
  return { code, created: rows.length > 0 };
}

export async function recordSiteEvent(input: { visitor: unknown; ad: unknown; event: unknown; path: unknown }): Promise<boolean> {
  const visitor = typeof input.visitor === "string" ? input.visitor.toLowerCase() : "";
  const event = typeof input.event === "string" ? input.event.toLowerCase() : "";
  if (!VISITOR_RE.test(visitor) || !EVENT_RE.test(event)) return false;
  const path = input.path === "/hisoblash" ? "/hisoblash" : "/";
  await db.insert(siteEventsTable).values({ visitor, adCode: await knownAdCode(input.ad), event, path });
  return true;
}

/** Events are only needed for the reports; keep half a year. */
export async function pruneSiteEvents(): Promise<void> {
  await db.execute(sql`DELETE FROM site_events WHERE created_at < now() - interval '180 days'`);
}

let pruneTimer: NodeJS.Timeout | null = null;
export function startAdHousekeeping(): void {
  if (pruneTimer) return;
  const run = () => pruneSiteEvents().catch((err) => logger.warn({ err }, "site_events prune failed"));
  void run();
  pruneTimer = setInterval(run, 24 * 3600_000);
  pruneTimer.unref();
}

// ─── Reports ──────────────────────────────────────────────────────────────────

export type Period = "bugun" | "kecha" | "7" | "30" | "hammasi";
const TZ_MS = 5 * 3600_000; // Tashkent, UTC+5, no daylight saving

/**
 * A period in whole Tashkent days, as offsets from today's midnight: [fromDay, toDay).
 * fromDay null = from the very beginning.
 */
export function periodRange(p: Period, now = new Date()): { fromDay: number | null; toDay: number; label: string } {
  const local = new Date(now.getTime() + TZ_MS);
  const today = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  const fmt = (off: number) => { const d = new Date(today + off * 864e5); return `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}`; };
  if (p === "kecha") return { fromDay: -1, toDay: 0, label: `kecha (${fmt(-1)})` };
  if (p === "7") return { fromDay: -6, toDay: 1, label: `oxirgi 7 kun (${fmt(-6)}–${fmt(0)})` };
  if (p === "30") return { fromDay: -29, toDay: 1, label: `oxirgi 30 kun (${fmt(-29)}–${fmt(0)})` };
  if (p === "hammasi") return { fromDay: null, toDay: 1, label: "butun davr" };
  return { fromDay: 0, toDay: 1, label: `bugun (${fmt(0)})` };
}

export function parsePeriod(arg: string | undefined): Period {
  const a = (arg ?? "").trim().toLowerCase();
  if (a === "kecha") return "kecha";
  if (a === "7" || a === "hafta") return "7";
  if (a === "30" || a === "oy") return "30";
  if (a === "hammasi" || a === "all") return "hammasi";
  return "bugun";
}

/**
 * Tashkent midnight + `off` days, as the database's own wall-clock time. Columns are
 * `timestamp DEFAULT now()`, i.e. the session time zone's wall time, so the bound is
 * converted the same way whatever time zone the database runs in.
 */
const bound = (off: number) =>
  sql`(((date_trunc('day', now() AT TIME ZONE 'Asia/Tashkent') + make_interval(days => ${off}::int)) AT TIME ZONE 'Asia/Tashkent') AT TIME ZONE current_setting('TimeZone'))`;
const within = (fromDay: number | null, toDay: number) =>
  fromDay === null ? sql`created_at < ${bound(toDay)}` : sql`created_at >= ${bound(fromDay)} AND created_at < ${bound(toDay)}`;

export interface AdRow {
  ad: string | null;
  visits: number;
  price: number;
  quiz: number;
  result: number;
  form: number;
  leads: number;
}

export async function adFunnel(fromDay: number | null, toDay: number): Promise<AdRow[]> {
  const ev = await db.execute<{ ad: string | null; visits: number; price: number; quiz: number; result: number; form: number }>(sql`
    SELECT ad_code AS ad,
      count(DISTINCT visitor) FILTER (WHERE event = 'visit')::int AS visits,
      count(DISTINCT visitor) FILTER (WHERE event = 'tab_price')::int AS price,
      count(DISTINCT visitor) FILTER (WHERE event = 'quiz_step_1')::int AS quiz,
      count(DISTINCT visitor) FILTER (WHERE event = 'quiz_result')::int AS result,
      count(DISTINCT visitor) FILTER (WHERE event LIKE 'order_open_%')::int AS form
    FROM site_events
    WHERE ${within(fromDay, toDay)}
    GROUP BY ad_code`);
  const ld = await db.execute<{ ad: string | null; leads: number }>(sql`
    SELECT ad_code AS ad, count(DISTINCT phone)::int AS leads
    FROM leads
    WHERE source = 'web' AND ${within(fromDay, toDay)}
    GROUP BY ad_code`);
  const map = new Map<string, AdRow>();
  const key = (ad: string | null) => ad ?? "";
  for (const r of ev.rows) map.set(key(r.ad), { ad: r.ad, visits: r.visits, price: r.price, quiz: r.quiz, result: r.result, form: r.form, leads: 0 });
  for (const r of ld.rows) {
    const row = map.get(key(r.ad)) ?? { ad: r.ad, visits: 0, price: 0, quiz: 0, result: 0, form: 0, leads: 0 };
    row.leads = r.leads;
    map.set(key(r.ad), row);
  }
  // Ads first (most requests, then most visitors); visitors without an ad link last.
  return [...map.values()].sort((a, b) => (a.ad === null ? 1 : 0) - (b.ad === null ? 1 : 0) || b.leads - a.leads || b.visits - a.visits);
}

/** Which parts of the site people open (distinct visitors), all sources together. */
export async function sectionViews(fromDay: number | null, toDay: number): Promise<{ event: string; n: number }[]> {
  const r = await db.execute<{ event: string; n: number }>(sql`
    SELECT event, count(DISTINCT visitor)::int AS n
    FROM site_events
    WHERE ${within(fromDay, toDay)}
      AND (event LIKE 'tab_%' OR event IN ('quiz_step_1', 'quiz_result') OR event LIKE 'order_open_%')
    GROUP BY event ORDER BY n DESC`);
  return r.rows;
}

const SECTION_LABEL: Record<string, string> = {
  tab_rations: "Rasionlar", tab_menu: "Menyu", tab_price: "Narxlar", tab_how: "Yetkazish", tab_faq: "Savollar",
  quiz_step_1: "Kalkulyatorni ochdi", quiz_result: "Kalkulyator natijasi",
  order_open_test_drive: "Sinov buyurtmasi formasi", order_open_subscription: "Obuna buyurtmasi formasi", order_open_manager: "«Menejer bog‘lansin» formasi",
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pct = (a: number, b: number) => (b > 0 ? ` (${Math.round((a / b) * 1000) / 10}%)` : "");

export function formatAdReport(label: string, rows: AdRow[], sections: { event: string; n: number }[]): string {
  const out: string[] = [`<b>📈 Reklama hisoboti — ${esc(label)}</b>`];
  if (!rows.length) {
    out.push("", "Bu davrda saytga hech kim kirmagan.", "", "Reklama havolasini yaratish: <code>/link nom</code>");
    return out.join("\n");
  }
  const total = rows.reduce((t, r) => ({ visits: t.visits + r.visits, leads: t.leads + r.leads }), { visits: 0, leads: 0 });
  out.push(`Jami: 👀 ${total.visits} kishi kirdi · 📞 ${total.leads} raqam qoldirdi${pct(total.leads, total.visits)}`);
  for (const r of rows) {
    out.push("", r.ad ? `📣 <b>${esc(r.ad)}</b>` : "🌐 <b>Reklamasiz</b> (to‘g‘ridan-to‘g‘ri, Instagram bio va h.k.)");
    out.push(`👀 Kirdi: <b>${r.visits}</b>`);
    out.push(`💰 Narxlarni ko‘rdi: ${r.price}${pct(r.price, r.visits)}`);
    out.push(`🧮 Kalkulyator: ${r.quiz} ochdi → ${r.result} natijagacha`);
    out.push(`📝 Buyurtma formasini ochdi: ${r.form}`);
    out.push(`📞 <b>Raqam qoldirdi: ${r.leads}</b>${pct(r.leads, r.visits)}`);
  }
  if (sections.length) {
    out.push("", "<b>🔎 Eng ko‘p ochilgan bo‘limlar</b> (barcha tashrif buyuruvchilar):");
    sections.slice(0, 10).forEach((s, i) => out.push(`${i + 1}. ${SECTION_LABEL[s.event] ?? esc(s.event)} — ${s.n}`));
  }
  out.push("", "Davr: <code>/reklama bugun</code> · <code>kecha</code> · <code>7</code> · <code>30</code> · <code>hammasi</code>");
  return out.join("\n");
}

export async function buildAdReport(p: Period): Promise<string> {
  const { fromDay, toDay, label } = periodRange(p);
  const [rows, sections] = await Promise.all([adFunnel(fromDay, toDay), sectionViews(fromDay, toDay)]);
  return formatAdReport(label, rows, sections);
}

/** All links with their totals (for /linklar). */
export async function buildLinksList(): Promise<string> {
  const links = await db.select().from(adLinksTable).orderBy(adLinksTable.createdAt);
  if (!links.length) return "Hali reklama havolasi yo‘q.\n\nYaratish: <code>/link nom</code> — masalan <code>/link reels-ozish-1</code>";
  const rows = new Map((await adFunnel(null, 1)).map((r) => [r.ad ?? "", r]));
  const out = ["<b>🔗 Reklama havolalari</b>", ""];
  for (const l of links) {
    const r = rows.get(l.code);
    out.push(`📣 <b>${esc(l.code)}</b> — 👀 ${r?.visits ?? 0} · 📞 ${r?.leads ?? 0}`);
    out.push(`<code>${esc(adUrl(l.code))}</code>`);
  }
  return out.join("\n");
}

// ─── Meta Pixel id from the bot (/pixel) ───────────────────────────────────────
// The owner pastes the id from Events Manager into the bot; no server settings needed.
// Stored in crm_settings and applied to every page right away.

const PIXEL_KEY = "meta_pixel";

export async function loadMetaPixel(): Promise<void> {
  try {
    const [row] = await db.select().from(crmSettingsTable).where(eq(crmSettingsTable.key, PIXEL_KEY)).limit(1);
    const v = row?.value as { id?: unknown } | undefined;
    if (v && typeof v.id === "string") setMetaPixelOverride(v.id);
  } catch (err) {
    logger.error({ err }, "meta pixel load failed");
  }
}

/** id = "" removes the bot setting (META_PIXEL_ID, if set on the server, applies again). */
export async function saveMetaPixel(id: string): Promise<void> {
  const value = { id };
  await db.insert(crmSettingsTable).values({ key: PIXEL_KEY, value })
    .onConflictDoUpdate({ target: crmSettingsTable.key, set: { value, updatedAt: new Date() } });
  setMetaPixelOverride(id || null);
}

/** Meta Pixel ids are 15–16 digits; accept 10–20 so an unusual one still fits. */
export function parsePixelId(v: string): string | null {
  const d = v.replace(/\s+/g, "");
  return /^\d{10,20}$/.test(d) ? d : null;
}

export function currentMetaPixel(): string {
  return pixelIds().meta;
}
