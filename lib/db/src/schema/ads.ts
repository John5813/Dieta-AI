import { pgTable, text, serial, bigserial, timestamp, index } from "drizzle-orm/pg-core";

/**
 * Ad tracking for kaloria.uz. The admin creates one link per ad in the Telegram bot
 * (/link <name> → https://kaloria.uz/?k=<name>); the website records what each visitor
 * from that link did, so the bot can show which ad really brings requests.
 */
export const adLinksTable = pgTable("ad_links", {
  id: serial("id").primaryKey(),
  /** The `k` parameter in the link: lowercase latin letters, digits, "-" and "_". */
  code: text("code").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type AdLink = typeof adLinksTable.$inferSelect;

/**
 * One row per thing a visitor did on the website: visit, tab_price, quiz_step_3,
 * order_open_test_drive, … (the same names as the Yandex Metrika goals).
 */
export const siteEventsTable = pgTable(
  "site_events",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    /** Random id the browser keeps (localStorage), so one person is counted once. */
    visitor: text("visitor").notNull(),
    /** Ad link code the visitor came from (last ad link they opened), null for everything else. */
    adCode: text("ad_code"),
    event: text("event").notNull(),
    /** "/" or "/hisoblash". */
    path: text("path"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("site_events_created").on(t.createdAt), index("site_events_ad").on(t.adCode, t.createdAt)],
);

export type SiteEvent = typeof siteEventsTable.$inferSelect;
