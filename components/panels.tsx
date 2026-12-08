"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CONVERSION, FUNNEL } from "@/lib/data";
import { SALES_DAYS } from "@/lib/calendar";
import { FEED_EVENTS, FEED_KIND, FEED_STATS, ago, type FeedFilter } from "@/lib/feed";

function SvgIcon({ d, size = 15, className = "stroke-tx2" }: { d: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth={1.8}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// ── Checkout funnel ───────────────────────────────
export function CheckoutFunnel({ className }: { className?: string }) {
  return (
    <section className={`a-up rounded-[20px] glass stitch p-[12px_14px] ${className ?? ""}`}
      style={{ animationDelay: ".05s" }}>
      <div className="mb-2 flex items-baseline justify-between">
        <h2 className="m-0 text-[14px] font-medium text-tx1">Checkout funnel</h2>
        <span className="text-[11.5px] text-tx2">Last 30 days</span>
      </div>
      <div className="flex flex-col gap-[6px]">
        {FUNNEL.map((f, i) => (
          <div key={f.label} className="grid grid-cols-[20px_92px_1fr_58px] items-center gap-2 text-[12px]">
            <SvgIcon d={f.ic} size={15} />
            <span className="text-tx">{f.label}</span>
            <span className="block h-[6px] overflow-hidden rounded-[3px] bg-sf3">
              <span className={`a-growx shim block h-full rounded-[3px] ${f.bar}`}
                style={{ width: `${f.pct}%`, animationDelay: `${i * 120}ms` }} />
            </span>
            <span className="text-right">
              <span className="font-semibold text-tx1">{f.value}</span>
              <span className="block text-[10.5px] text-tx2">{f.sub}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-bd pt-2 text-[12px] text-tx2">
        <span>Conversion</span>
        <span className="font-medium text-tx1">{CONVERSION}</span>
      </div>
    </section>
  );
}

// ── Store feed ────────────────────────────────────
const FEED_FILTERS: { id: FeedFilter; label: string }[] = [
  { id: "all", label: "All" }, { id: "ord", label: "Orders" },
  { id: "pay", label: "Payments" }, { id: "ref", label: "Refunds" },
];

export function StoreFeed({ className }: { className?: string }) {
  const router = useRouter();
  const [filter, setFilter] = useState<FeedFilter>("all");
  const [tick, setTick] = useState(0);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (hold) return;
    const id = setInterval(() => setTick((t) => t + 1), 2600);
    return () => clearInterval(id);
  }, [hold]);

  const pool = FEED_EVENTS.filter((e) => filter === "all" || (filter === "pay" ? e.kind === "pay" || e.kind === "fail" : e.kind === filter)).slice(0, 16);
  const win = Math.min(7, pool.length);
  const span = Math.max(1, pool.length - win + 1);
  const start = Math.max(0, pool.length - win - (tick % span));
  const phase = tick % 2 ? "A" : "B";
  const fresh = tick > 0;
  const rows = pool.slice(start, start + win);

  return (
    <section className={`a-up glass stitch flex min-h-0 flex-1 flex-col overflow-hidden rounded-[22px] [animation-delay:.15s] ${className ?? ""}`}>
      <div className="flex flex-col gap-2 px-4 pb-2.5 pt-3.5">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="relative h-2 w-2 flex-none"><span className="a-live absolute inset-0 rounded-full bg-ok" /></span>
          <h2 className="m-0 text-[14px] font-medium text-tx1">Store feed</h2>
          <span className="text-[11.5px] text-tx2">{hold ? "· paused while you look" : "· streaming"}</span>
        </div>
        <div role="group" aria-label="Filter feed" className="flex flex-wrap gap-1">
          {FEED_FILTERS.map((f) => {
            const on = filter === f.id;
            return (
              <button key={f.id} aria-pressed={on} onClick={() => { setFilter(f.id); setTick(0); }}
                className={`h-6 cursor-pointer rounded-xl border px-[9px] text-[11.5px] transition-colors ${
                  on ? "border-pr bg-prs text-prx outline-1 -outline-offset-[3px] outline-current outline-dashed" : "border-bd bg-transparent text-tx2 hover:text-tx1"
                }`}>
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 px-4 pb-2.5">
        {FEED_STATS.map((s, i) => (
          <div key={s.label} className="ev-in rounded-[14px] border border-bd bg-sf2 px-2.5 py-2" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="flex items-center gap-[5px] text-[11px] text-tx2">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={s.stroke} aria-hidden="true">
                <path d={s.ic} />
              </svg>
              {s.label}
            </div>
            <div className="mt-0.5 text-[16px] text-tx1">{s.value}</div>
          </div>
        ))}
      </div>

      <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
        className="relative min-h-0 flex-1 overflow-hidden px-2.5 pb-2.5 [mask:linear-gradient(#000_85%,transparent)]">
        {rows.map((e, i) => {
          const k = FEED_KIND[e.kind];
          const isNew = fresh && i === 0;
          const cls = fresh ? (i === 0 ? `ev-new${phase}` : `ev-shift${phase}`) : "ev-in";
          return (
            <div key={`${e.key}-${tick}`} className={`${cls} ev-row relative flex items-center gap-2.5 rounded-[14px] px-1.5 py-[7px]`}
              style={{ animationDelay: fresh ? "0ms" : `${120 + i * 70}ms` }}>
              <span className="relative h-[38px] w-[38px] flex-none">
                <span className="absolute inset-0 grid place-items-center overflow-hidden rounded-xl" style={{ background: e.thumb.tile }}>
                  {e.thumb.img
                    ? <Image src={e.thumb.img} alt="" width={34} height={34} className="h-[34px] w-[34px] object-contain" />
                    : <span className="text-[13px] font-extrabold [font-stretch:62%]" style={{ color: e.thumb.tc }}>{e.thumb.ini}</span>}
                </span>
                <span className={`absolute -bottom-[5px] -right-[5px] grid h-[19px] w-[19px] place-items-center rounded-full text-white shadow-[0_0_0_2px_var(--color-menu)] ${k.dot}`}>
                  <svg width={10} height={10} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={k.ic} />
                  </svg>
                </span>
              </span>
              <span className="flex min-w-0 flex-1 flex-col leading-[1.3]">
                <span className="truncate text-[12.5px] text-tx">
                  {isNew && <span className="mr-[5px] inline-block rounded-[7px] bg-prs px-1.5 align-[1px] text-[10px] text-prx">NEW</span>}
                  <span className="text-tx1">{e.who}</span> {e.what}
                </span>
                <span className="truncate text-[11px] text-tx3">{e.prod} · {isNew ? "just now" : ago(e.at)}</span>
              </span>
              <span className={`ev-amt whitespace-nowrap text-[12.5px] ${e.amtCls}`}>{e.amt}</span>
              <button onClick={() => router.push(e.kind === "ord" ? "/orders" : e.kind === "ref" ? "/refunds" : "/payments")} className="ev-act absolute right-1.5 top-1/2 h-7 cursor-pointer whitespace-nowrap rounded-[14px] border-0 bg-pr px-3 text-[12px] text-prt">
                {k.cta} →
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
// ── Sales calendar heatmap ────────────────────────
const RANGE_DAYS = 30;
const WD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const lakh = (n: number) => `₹${(n / 100000).toFixed(2)} L`;
const kfmt = (n: number) => `₹${(n / 1000).toFixed(1)}k`;
const dayName = (label: string) => { const [w, d, m] = label.split(" "); return `${w}, ${d} ${m}`; };

const CAL_ICONS = {
  avg:  "M22 7l-8.5 8.5-5-5L2 17M16 7h6v6",
  best: "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z",
  wk:   "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
};

export function SalesCalendar({ className }: { className?: string }) {
  const [metric, setMetric] = useState<"rev" | "ord">("rev");
  const [hov, setHov] = useState<number | null>(null);
  const [pin, setPin] = useState<number | null>(null);

  const val = (i: number) => (metric === "rev" ? SALES_DAYS[i][1] : SALES_DAYS[i][2]);
  const fmt = (v: number) => (metric === "rev" ? kfmt(v) : String(v));
  const n = SALES_DAYS.length;
  const first = n - RANGE_DAYS;
  const max = Math.max(...SALES_DAYS.map((_, i) => val(i)));
  const range = SALES_DAYS.map((_, i) => i).slice(first);
  const best = range.reduce((b, i) => (val(i) > val(b) ? i : b), range[0]);
  const total = range.reduce((s, i) => s + val(i), 0);

  const wkSum = [0, 0, 0, 0, 0, 0, 0], wkCnt = [0, 0, 0, 0, 0, 0, 0];
  range.forEach((i) => { wkSum[i % 7] += val(i); wkCnt[i % 7]++; });
  const wkAvg = wkSum.map((s, i) => s / wkCnt[i]);
  const wkMax = Math.max(...wkAvg);
  const topWk = wkAvg.indexOf(wkMax);

  const cols = Math.ceil(n / 7);
  const mondayMonth = (c: number) => SALES_DAYS[c * 7][0].split(" ")[2];
  const months = Array.from({ length: cols }, (_, c) => (c === 0 || mondayMonth(c) !== mondayMonth(c - 1) ? mondayMonth(c) : ""));

  const focus = pin ?? hov;
  const headValue = focus == null
    ? (metric === "rev" ? lakh(total) : `${total} orders`)
    : (metric === "rev" ? `₹${SALES_DAYS[focus][1].toLocaleString("en-IN")}` : `${SALES_DAYS[focus][2]} orders`);
  const headLabel = focus == null
    ? "total, 30 days"
    : `${dayName(SALES_DAYS[focus][0])} · ${metric === "rev" ? `${SALES_DAYS[focus][2]} orders` : kfmt(SALES_DAYS[focus][1])}${pin != null ? " · pinned" : ""}`;

  const summary = [
    { ic: CAL_ICONS.avg,  tone: "bg-prs text-prx", v: fmt(Math.round(total / RANGE_DAYS)), t: "average per day" },
    { ic: CAL_ICONS.best, tone: "bg-wns text-wnt", v: SALES_DAYS[best][0], t: `best day · ${fmt(val(best))}` },
    { ic: CAL_ICONS.wk,   tone: "bg-oks text-okt", v: `${["Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays", "Sundays"][topWk]}`, t: "strongest weekday" },
  ];

  return (
    <section className={`a-up glass stitch flex min-h-0 flex-col rounded-[20px] [animation-delay:.14s] ${className ?? ""}`}>
      <div className="flex items-start justify-between gap-2 px-4 pt-3">
        <div>
          <h2 className="m-0 text-[14px] font-medium text-tx1">Sales calendar</h2>
          <p className="m-0 text-[11.5px] text-tx2">26 weeks · last 30 days highlighted</p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="text-right leading-[1.15]">
            <div className="text-[18px] font-semibold text-tx1">{headValue}</div>
            <div className="text-[11px] text-tx2">{headLabel}</div>
          </div>
          <div role="group" aria-label="Calendar metric" className="flex gap-0.5 rounded-[11px] bg-sf3 p-[3px]">
            {([["rev", "Revenue"], ["ord", "Orders"]] as const).map(([k, t]) => (
              <button key={k} aria-pressed={metric === k} onClick={() => setMetric(k)}
                className={`h-6 cursor-pointer rounded-lg border-0 px-[9px] text-[11.5px] font-semibold ${
                  metric === k ? "bg-prs text-prx outline-1 -outline-offset-[3px] outline-current outline-dashed" : "bg-transparent text-tx2 hover:text-tx1"
                }`}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-none items-start gap-1.5 px-4 pb-1 pt-2">
        <div aria-hidden="true" className="grid grid-rows-[repeat(7,12px)] items-center gap-[3px] pt-3.5 text-[9.5px] leading-none text-tx3">
          {["Mon", "", "Wed", "", "Fri", "", "Sun"].map((d, i) => <span key={i}>{d}</span>)}
        </div>

        <div className="flex flex-none flex-col">
          <div aria-hidden="true" className="grid h-3.5 gap-[3px] text-[9.5px] text-tx3" style={{ gridTemplateColumns: `repeat(${cols},12px)` }}>
            {months.map((m, i) => <span key={i} className="overflow-visible whitespace-nowrap">{m}</span>)}
          </div>
          <div onMouseLeave={() => setHov(null)} className="grid grid-flow-col grid-rows-[repeat(7,12px)] gap-[3px]" style={{ gridTemplateColumns: `repeat(${cols},12px)` }}>
            {SALES_DAYS.map((d, i) => {
              const inR = i >= first;
              const lv = val(i) / max;
              const ring = focus === i ? "shadow-[0_0_0_1.5px_var(--color-tx1)]" : i === best ? "shadow-[0_0_0_1.5px_var(--color-wn)]" : "";
              return (
                <button key={d[0]}
                  onMouseEnter={() => setHov(i)} onFocus={() => setHov(i)}
                  onClick={() => setPin((p) => (p === i ? null : i))}
                  aria-label={`${d[0]}: ₹${d[1].toLocaleString("en-IN")}, ${d[2]} orders`}
                  className={`h-3 w-3 cursor-pointer rounded border-0 p-0 transition-[opacity,box-shadow] duration-200 ${inR ? "bg-pr" : "bg-tx3"} ${ring}`}
                  style={{ opacity: inR ? 0.16 + 0.48 * lv : 0.07 + 0.2 * lv }} />
              );
            })}
          </div>
        </div>

        <div className="mx-1.5 mt-3.5 w-px flex-none self-stretch bg-bd" />

        <div className="flex min-w-[120px] max-w-[200px] flex-1 flex-col">
          <div className="h-3.5 text-[9.5px] text-tx3">Avg by weekday</div>
          <div className="grid grid-rows-[repeat(7,12px)] gap-[3px]">
            {wkAvg.map((v, i) => {
              const top = i === topWk;
              return (
                <div key={WD[i]} className="flex items-center gap-1.5 text-[10px] text-tx2">
                  <span className="h-[7px] flex-1 overflow-hidden rounded bg-sf3">
                    <span className={`a-growx block h-full rounded ${top ? "bg-pr" : "bg-pr/25"}`}
                      style={{ width: `${((v / wkMax) * 100).toFixed(1)}%`, animationDelay: `${i * 60}ms` }} />
                  </span>
                  <span className={`w-[42px] text-right ${top ? "text-tx1" : "text-tx3"}`}>{fmt(Math.round(v))}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mx-1.5 mt-3.5 w-px flex-none self-stretch bg-bd" />

        <div className="flex min-w-[130px] flex-1 flex-col gap-2 pt-3.5">
          {summary.map((x, i) => (
            <div key={x.t} className="ev-in flex items-center gap-[9px]" style={{ animationDelay: `${i * 80}ms` }}>
              <span className={`grid h-[26px] w-[26px] flex-none place-items-center rounded-full ${x.tone}`}>
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={x.ic} /></svg>
              </span>
              <span className="flex min-w-0 flex-col leading-[1.2]">
                <span className="whitespace-nowrap text-[13px] text-tx1">{x.v}</span>
                <span className="whitespace-nowrap text-[10.5px] text-tx2">{x.t}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-4 pb-2.5 pt-0.5 text-[10.5px] text-tx3">
        <span>Hover a day for details · click to pin</span>
        <span className="flex items-center gap-[3px]">
          Less
          <span className="h-[9px] w-[9px] rounded-[2px] bg-sf3" />
          <span className="h-[9px] w-[9px] rounded-[2px] bg-pr opacity-30" />
          <span className="h-[9px] w-[9px] rounded-[2px] bg-pr opacity-55" />
          <span className="h-[9px] w-[9px] rounded-[2px] bg-pr opacity-80" />
          <span className="h-[9px] w-[9px] rounded-[2px] bg-pr" />
          More
        </span>
      </div>
    </section>
  );
}