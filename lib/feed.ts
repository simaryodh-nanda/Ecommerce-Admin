import { CLOCK_ORDERS, PRODUCTS, inr, type Product } from "@/lib/orders";

export type FeedKind = "ord" | "pay" | "fail" | "ref";
export type FeedFilter = "all" | "ord" | "pay" | "ref";

export type FeedEvent = {
  key: string; kind: FeedKind; at: number; who: string; what: string;
  prod: string; amt: string; amtCls: string; thumb: Product;
};

// The design's fixed "now": Sunday 1 Nov 2026, 11:30.
export const NOW = Date.UTC(2026, 10, 1, 11, 30);

const MONTH: Record<string, number> = { Oct: 9, Nov: 10 };
const ts = (date: string, time: string, plusMin = 0) => {
  const [d, m] = date.split(" ");
  const [h, mi] = time.split(":").map(Number);
  return Date.UTC(2026, MONTH[m], Number(d), h, mi + plusMin);
};

// Extra product lines per order ("+N" after the first product name).
const MORE: Record<string, number> = {
  "FS-10482": 1, "FS-10479": 3, "FS-10477": 1, "FS-10476": 1, "FS-10474": 1, "FS-10472": 1,
  "FS-10470": 1, "FS-10467": 1, "FS-10466": 1, "FS-10463": 1, "FS-10455": 3,
};

// Payment transactions per order: [kind, amount, date, time]
const TXNS: Record<string, [FeedKind, number, string, string][]> = {
  "FS-10479": [["pay", 12772, "31 Oct", "16:31"]],
  "FS-10478": [["fail", 2628, "31 Oct", "12:30"], ["pay", 2628, "31 Oct", "13:03"]],
  "FS-10475": [["fail", 2497, "29 Oct", "22:52"]],
  "FS-10471": [["ref", -1998, "28 Oct", "10:00"]],
  "FS-10469": [["pay", 3048, "25 Oct", "14:13"], ["ref", -3048, "31 Oct", "22:30"]],
  "FS-10464": [],
  "FS-10455": [],
};

const short = (name: string) => {
  const [a, b] = name.split(" ");
  return b ? `${a} ${b[0]}.` : a;
};

export const FEED_EVENTS: FeedEvent[] = CLOCK_ORDERS.flatMap((o) => {
  const who = short(o.name);
  const more = MORE[o.id] ? ` +${MORE[o.id]}` : "";
  const base = { who, prod: `${o.product}${more} · ${o.city}`, thumb: PRODUCTS[o.product] };
  const out: FeedEvent[] = [
    { ...base, key: `${o.id}-ord`, kind: "ord", at: ts(o.date, o.time), what: `placed ${o.id}`, amt: inr(o.total), amtCls: "text-tx1" },
  ];
  const txns = TXNS[o.id] ?? [["pay", o.total, o.date, o.time] as [FeedKind, number, string, string]];
  txns.forEach(([kind, amount, d, t], i) => {
    const at = ts(d, t, TXNS[o.id] ? 0 : 1);
    out.push({
      ...base, key: `${o.id}-${kind}-${i}`, kind, at,
      what: kind === "pay" ? `paid via ${o.pay}` : kind === "fail" ? "payment failed" : "was refunded",
      amt: `${amount < 0 ? "−" : "+"}${inr(Math.abs(amount))}`,
      amtCls: kind === "pay" ? "text-okt" : "text-dgt",
    });
  });
  return out;
}).sort((a, b) => b.at - a.at);

export const FEED_KIND = {
  ord:  { dot: "bg-pr", cta: "View",    ic: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0" },
  pay:  { dot: "bg-ok", cta: "Receipt", ic: "M20 6L9 17l-5-5" },
  fail: { dot: "bg-dg", cta: "Retry",   ic: "M18 6 6 18M6 6l12 12" },
  ref:  { dot: "bg-wn", cta: "Details", ic: "M3 7v6h6M3 13a9 9 0 1 0 3-7.7L3 8" },
} as const;

export const FEED_STATS = [
  { label: "Orders",  value: FEED_EVENTS.filter((e) => e.kind === "ord").length, ic: FEED_KIND.ord.ic, stroke: "stroke-pr" },
  { label: "Paid",    value: FEED_EVENTS.filter((e) => e.kind === "pay").length, ic: FEED_KIND.pay.ic, stroke: "stroke-ok" },
  { label: "Refunds", value: FEED_EVENTS.filter((e) => e.kind === "ref").length, ic: FEED_KIND.ref.ic, stroke: "stroke-wn" },
];

export function ago(at: number) {
  const h = (NOW - at) / 3_600_000;
  if (h < 1) return `${Math.max(1, Math.round(h * 60))}m ago`;
  if (h < 24) return `${Math.floor(h)}h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "1 day ago" : `${d} days ago`;
}
