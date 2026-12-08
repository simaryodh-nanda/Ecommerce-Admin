"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  CLOCK_ORDERS, GROUP_COLOR, PRODUCTS, STATUS_BADGE, inr, inrK, statusGroup,
  type ClockFilter, type ClockOrder,
} from "@/lib/orders";

// Hour ticks copied from the design: [x1, y1, x2, y2, hasOrders]
const TICKS: [number, number, number, number, boolean][] = [
  [56.08, 3.8, 56.16, 3.2, false], [67.83, 6.95, 68.06, 6.39, false], [78.37, 13.03, 78.73, 12.55, false],
  [86.97, 21.63, 87.45, 21.27, false], [93.05, 32.17, 93.61, 31.94, false], [96.2, 43.92, 96.8, 43.84, false],
  [96.2, 56.08, 96.8, 56.16, false], [93.05, 67.83, 93.61, 68.06, false], [86.97, 78.37, 88.32, 79.4, true],
  [78.37, 86.97, 79.95, 89.03, true], [67.83, 93.05, 68.83, 95.45, true], [56.08, 96.2, 56.3, 97.89, true],
  [43.92, 96.2, 43.58, 98.78, true], [32.17, 93.05, 31.17, 95.45, true], [21.63, 86.97, 20.6, 88.32, true],
  [13.03, 78.37, 11.68, 79.4, true], [6.95, 67.83, 5.38, 68.48, true], [3.8, 56.08, 2.11, 56.3, true],
  [3.8, 43.92, 2.11, 43.7, true], [6.95, 32.17, 4.55, 31.17, true], [13.03, 21.63, 11.68, 20.6, true],
  [21.63, 13.03, 20.05, 10.97, true], [32.17, 6.95, 31.52, 5.38, true], [43.92, 3.8, 43.84, 3.2, false],
];

const HOURS = [
  { t: "00", x: "50%", y: "-2.8%" }, { t: "06", x: "102.8%", y: "50%" },
  { t: "12", x: "50%", y: "102.8%" }, { t: "18", x: "-2.8%", y: "50%" },
];

const FILTERS: { id: ClockFilter; label: string; hub: string }[] = [
  { id: "all", label: "All orders", hub: "all orders" },
  { id: "pending", label: "Pending", hub: "pending" },
  { id: "transit", label: "In transit", hub: "in transit" },
  { id: "delivered", label: "Delivered", hub: "delivered" },
];

const count = (f: ClockFilter) => f === "all" ? CLOCK_ORDERS.length : CLOCK_ORDERS.filter((o) => statusGroup(o.status) === f).length;

const TAGS = [...CLOCK_ORDERS].sort((a, b) => b.total - a.total).slice(0, 3);

export function OrderClock({ className }: { className?: string }) {
  const router = useRouter();
  const [filter, setFilter] = useState<ClockFilter>("all");
  const [hover, setHover] = useState<ClockOrder | null>(null);
  const [sel, setSel] = useState<ClockOrder | null>(null);

  const visible = (o: ClockOrder) => filter === "all" || statusGroup(o.status) === filter;
  const cycle = () => setFilter((f) => FILTERS[(FILTERS.findIndex((x) => x.id === f) + 1) % FILTERS.length].id);
  const hub = FILTERS.find((f) => f.id === filter)!;
  const p = sel ? PRODUCTS[sel.product] : null;

  return (
    <section className={`hero a-up glass stitch relative min-h-0 overflow-hidden rounded-[24px] ${className ?? ""}`}>
      {/* Headline */}
      <div className="absolute left-5 top-4 z-[3]">
        <div className="text-[12.5px] font-medium text-tx2">Total revenue · Last 30 days</div>
        <div className="mt-0.5 flex items-center gap-2">
          <span className="text-[24px] font-normal tracking-[-.025em] text-tx1">₹10.28 L</span>
          <span className="text-[12px] font-semibold text-okt">↑ 14.4%</span>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-3.5 left-5 z-[3] text-[11.5px] leading-[1.5] text-tx2">
        <div className="font-semibold text-tx1">Order clock</div>
        <div>Around = time of day · Out = order value</div>
        <div className="mt-[3px] flex gap-2.5">
          <span className="inline-flex items-center gap-[5px]"><span className="h-[7px] w-[7px] rounded-full bg-wn" />Pending</span>
          <span className="inline-flex items-center gap-[5px]"><span className="h-[7px] w-[7px] rounded-full bg-pr" />In transit</span>
          <span className="inline-flex items-center gap-[5px]"><span className="h-[7px] w-[7px] rounded-full bg-ok" />Delivered</span>
        </div>
      </div>

      <button aria-label="Open all orders" title="Open all orders" onClick={() => router.push("/orders")}
        className="absolute right-4 top-3.5 z-[3] grid h-[30px] w-[30px] cursor-pointer place-items-center rounded-full border border-bd bg-menu text-tx1 transition-colors hover:border-pr">
        <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
      </button>

      {/* Filters */}
      <div role="group" aria-label="Filter orders on the clock" className="absolute right-[18px] top-1/2 z-[3] flex -translate-y-1/2 flex-col gap-2">
        {FILTERS.map((f) => {
          const on = filter === f.id;
          return (
            <button key={f.id} onClick={() => setFilter(f.id)} aria-pressed={on}
              className={`flex h-[30px] min-w-[118px] cursor-pointer items-center justify-between gap-2.5 rounded-[15px] border px-3 text-[12.5px] font-semibold transition-colors ${
                on ? "border-pr bg-prs text-prx outline-1 -outline-offset-[3px] outline-current outline-dashed" : "border-bd bg-sf text-tx2 hover:text-tx1"
              }`}>
              {f.label}
              <span className="font-medium opacity-70">{count(f.id)}</span>
            </button>
          );
        })}
      </div>

      {/* Clock */}
      <div
        className="absolute top-[51%] aspect-square h-[min(84%,410px)] -translate-x-1/2 -translate-y-1/2 transition-[left] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
        style={{ left: sel ? "36%" : "44%" }}
      >
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
          <circle cx="50" cy="50" r="45" fill="var(--color-sf2)" stroke="var(--color-bd2)" strokeWidth=".4" />
          {[20, 30, 40].map((r) => (
            <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="var(--color-bd)" strokeWidth=".3" strokeDasharray=".8 1" />
          ))}
          {TICKS.map(([x1, y1, x2, y2, h], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={h ? "var(--color-tx2)" : "var(--color-bd2)"} strokeWidth=".45" strokeLinecap="round" />
          ))}
          <line x1="50" y1="50" x2="55.87" y2="94.62" stroke="var(--color-pr)" strokeWidth=".5" strokeDasharray="1 .8" />
          <circle cx="50" cy="50" r="9" fill="var(--color-menu)" stroke="var(--color-bd2)" strokeWidth=".4" />

          {CLOCK_ORDERS.map((o, i) => {
            const c = GROUP_COLOR[statusGroup(o.status)];
            const on = visible(o);
            const pi = ["FS-10482", "FS-10481", "FS-10480"].indexOf(o.id);
            const pulse = pi >= 0;
            return (
              <g key={o.id}>
                {pulse && on && <circle className="r-pulse" cx={o.x} cy={o.y} r="2" fill="none" stroke={c} strokeWidth=".25" style={{ animationDelay: `${pi * 0.4}s` }} />}
                {sel?.id === o.id && (
                  <>
                    <circle className="r-ripple" cx={o.x} cy={o.y} r="3" fill="none" stroke={c} strokeWidth=".6" />
                    <circle className="r-ripple" cx={o.x} cy={o.y} r="3" fill="none" stroke={c} strokeWidth=".4" style={{ animationDelay: ".25s" }} />
                  </>
                )}
                <circle cx={o.x} cy={o.y} r={hover?.id === o.id || sel?.id === o.id ? o.r + 1.4 : 0} fill="none" stroke={c} strokeWidth=".5" className="transition-[r] duration-300" />
                <circle className="a-pop origin-center transition-[r,opacity] duration-300 [transform-box:fill-box]"
                  cx={o.x} cy={o.y} r={hover?.id === o.id ? o.r * 1.35 : o.r} fill={c} opacity={on ? 1 : 0.15}
                  style={{ animationDelay: `${300 + i * 35}ms` }} />
              </g>
            );
          })}
        </svg>

        <div className="r-sweep pointer-events-none absolute inset-[5%] rounded-full" aria-hidden="true" />

        {HOURS.map((h) => (
          <span key={h.t} aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 text-[10.5px] font-semibold text-tx3" style={{ left: h.x, top: h.y }}>{h.t}</span>
        ))}

        <span className="absolute left-[57.4%] top-[106.5%] inline-flex h-5 -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap rounded-[10px] bg-pr px-2 text-[10.5px] font-semibold text-prt">
          Now 11:30
        </span>

        <button onClick={cycle} aria-label={`Showing ${hub.hub}. Click to cycle filter`} title="Click to cycle filter"
          className="r-hub absolute left-1/2 top-1/2 z-[2] flex aspect-square w-[19%] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full border-0 bg-transparent p-0 leading-[1.1]">
          <span className="block text-[17px] text-tx1">{count(filter)}</span>
          <span className="whitespace-nowrap text-[9px] uppercase tracking-[.06em] text-tx2">{hub.hub}</span>
        </button>

        {CLOCK_ORDERS.map((o) => (
          <button key={o.id}
            onClick={() => setSel((s) => (s?.id === o.id ? null : o))}
            onMouseEnter={() => setHover(o)} onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(o)} onBlur={() => setHover(null)}
            aria-pressed={sel?.id === o.id}
            aria-label={`${o.id}, ${o.name}, ${inr(o.total)}, ${o.status}`}
            className="absolute z-[3] h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-0 bg-transparent p-0 hover:bg-sf3"
            style={{ left: `${o.x}%`, top: `${o.y}%` }} />
        ))}

        {hover && (
          <div role="tooltip" className="r-tip pointer-events-none absolute z-[5] -translate-x-1/2 -translate-y-[calc(100%+14px)] whitespace-nowrap rounded-xl bg-tx1 px-[11px] py-[7px] text-[11.5px] text-bg shadow-lg"
            style={{ left: `${hover.x}%`, top: `${hover.y}%` }}>
            <div className="font-medium">{hover.id} · {hover.name}</div>
            <div className="opacity-75">{inr(hover.total)} · {hover.time} · {hover.status}</div>
          </div>
        )}

        {TAGS.map((o) => (
          <button key={o.id} onClick={() => setSel(o)}
            className="absolute h-[22px] -translate-x-1/2 -translate-y-[165%] cursor-pointer whitespace-nowrap rounded-[11px] border border-bd bg-menu px-[9px] text-[11px] font-semibold text-tx1 transition-colors hover:border-pr"
            style={{ left: `${o.x}%`, top: `${o.y}%` }}>
            {o.name.split(" ")[0]}<span className="font-normal text-tx2"> · {inrK(o.total)}</span>
          </button>
        ))}
      </div>

      {/* Selected order */}
      {sel && p && (
        <div role="dialog" aria-label={`${sel.id} · ${sel.name}`}
          className="a-up absolute bottom-3 right-[150px] top-3 z-[4] flex w-[244px] flex-col overflow-auto rounded-[20px] border border-bd2 bg-menu p-2 shadow-lg">
          <div className="relative grid min-h-[60px] flex-[0_1_96px] place-items-center overflow-hidden rounded-[14px]" style={{ background: p.tile }}>
            {p.img
              ? <Image src={p.img} alt="" width={120} height={120} className="h-[94%]" style={{ width: "auto" }} />
              : <span className="text-[28px] font-extrabold [font-stretch:62%]" style={{ color: p.tc }}>{p.ini}</span>}
            <span className={`absolute left-2 top-2 inline-flex h-[22px] items-center rounded-[11px] px-2 text-[11px] font-semibold ${STATUS_BADGE[sel.status]}`}>{sel.status}</span>
            <button onClick={() => setSel(null)} aria-label="Close details"
              className="absolute right-2 top-2 grid h-6 w-6 cursor-pointer place-items-center rounded-lg border-0 bg-black/40 text-white">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex-1 px-1.5 pt-2.5">
            <div className="text-[14px] font-semibold text-tx1">{sel.id} · {sel.name}</div>
            <div className="text-[11.5px] text-tx2">{sel.city} · {sel.items} {sel.items === 1 ? "item" : "items"} · {sel.product}</div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-[22px] font-semibold text-tx1">{inr(sel.total)}</span>
              <span className="text-[11.5px] text-tx2">{sel.date}, {sel.time}</span>
            </div>
            <div className="mt-0.5 flex flex-wrap gap-x-2.5 gap-y-1 text-[11.5px] text-tx2">
              <span>{sel.pay}</span><span>{sel.payStatus}</span><span>{sel.ship}</span>
            </div>
          </div>
          <button onClick={() => router.push("/orders")} className="mt-2 h-[34px] w-full flex-none cursor-pointer rounded-xl border-0 bg-pr text-[13px] font-semibold text-prt transition-colors hover:bg-prh">
            {sel.status === "Pending" ? "Confirm order" : "Open order"}
          </button>
        </div>
      )}
    </section>
  );
}
