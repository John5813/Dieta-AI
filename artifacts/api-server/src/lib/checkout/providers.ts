/**
 * Online payment for meal subscriptions (website checkout).
 *
 * MEAL_PAYMENT_MODE unset or "off" (default): no online payment on the website. Every order form
 * and the calculator only collect the request (name + phone) and the manager calls back. Real ad
 * traffic must never see a button that "pays" without money and puts the order on the kitchen list.
 *
 * MEAL_PAYMENT_MODE=demo: Payme / Click / Uzum buttons work in demo mode — the order is marked
 * paid at once (no money moves) and is labelled "demo" everywhere. For testing only.
 *
 * Going live: implement `start()` for a provider so it returns { status: "redirect", url }
 * (the merchant's checkout page), and call `markOrderPaid()` from lib/checkout/service.ts in
 * that merchant's webhook once the payment is confirmed. The app-Premium integration in
 * lib/pay (Click / Payme / Uzum merchant APIs) shows the request signing to reuse.
 */

export type PayProviderId = "payme" | "click" | "uzum";
export type PaymentMode = "off" | "demo" | "live";

export const PAY_PROVIDERS: { id: PayProviderId; title: string }[] = [
  { id: "payme", title: "Payme" },
  { id: "click", title: "Click" },
  { id: "uzum", title: "Uzum" },
];

export function paymentMode(): PaymentMode {
  const v = process.env["MEAL_PAYMENT_MODE"]?.trim();
  return v === "live" ? "live" : v === "demo" ? "demo" : "off";
}

export interface StartInput {
  orderId: number;
  /** so'm */
  amount: number;
  description: string;
  returnUrl: string;
}
export type StartResult = { status: "paid"; ref: string } | { status: "redirect"; url: string };

export interface MealPaymentProvider {
  id: PayProviderId;
  mode: "demo" | "live";
  start(input: StartInput): Promise<StartResult>;
}

/** Demo: "paid" immediately with a recognisable reference. */
function demoProvider(id: PayProviderId): MealPaymentProvider {
  return {
    id,
    mode: "demo",
    async start(input) {
      return { status: "paid", ref: `DEMO-${id.toUpperCase()}-${input.orderId}-${Date.now().toString(36).toUpperCase()}` };
    },
  };
}

/** Live merchant adapters go here (one per provider). None is connected yet. */
const LIVE: Partial<Record<PayProviderId, MealPaymentProvider>> = {};

export function getProvider(id: unknown): MealPaymentProvider | null {
  const p = PAY_PROVIDERS.find((x) => x.id === id);
  const mode = paymentMode();
  if (!p || mode === "off") return null;
  return mode === "demo" ? demoProvider(p.id) : LIVE[p.id] ?? null;
}

/** What the website shows: the mode and the providers that can take a payment right now. */
export function paymentsForSite(): { mode: PaymentMode; providers: { id: PayProviderId; title: string }[] } {
  const mode = paymentMode();
  if (mode === "off") return { mode, providers: [] };
  return { mode, providers: PAY_PROVIDERS.filter((p) => mode === "demo" || LIVE[p.id]) };
}
