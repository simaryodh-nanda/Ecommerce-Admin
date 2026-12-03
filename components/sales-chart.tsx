"use client";
import { useState } from "react";
import { SALES } from "@/lib/data";

const RANGES = ["Day", "Week", "Month", "Year"] as const;

function group(range: (typeof RANGES)[number]) {
  const size = range === "Day" ? 1 : range === "Week" ? 7 : 30;
  const out: { revenue: number; orders: number; label: string }[] = [];
  for (let i = 0; i < SALES.length; i += size) {
    const c = SALES.slice(i, i + size);
    out.push({
      revenue: c.reduce((a, b) => a + b.revenue, 0),
      orders: c.reduce((a, b) => a + b.orders, 0),
      label: `${((i + 2) % 30) + 1} Oct`,
    });
  }
  return out;
}

export function SalesChart() {
  const [range, setRange] = useState<(typeof RANGES)[number]>("Day");
  const data = group(range);
  const W = 860, H = 240, L = 48, B = 24;
  const maxR = Math.max(...data.map((d) => d.revenue)) * 1.15;
  const maxO = Math.max(...data.map((d) => d.orders)) * 1.15;
  const bw = (W - L) / data.length;
  const line = data.map((d, i) => `${i ? "L" : "M"}${L + bw * i + bw / 2},${H - B - (d.orders / maxO) * (H - B - 10)}`).join(" ");
  const total = data.reduce((a, b) => a + b.revenue, 0);

  return (
    <section className="rounded-xl border border-bd bg-sf shadow-xs">
      <div className="flex items-center justify-between gap-3 border-b border-bd px-5 py-4">
        <div>
          <h2 className="m-0 text-[15px] font-semibold text-tx1">Sales analytics</h2>
          <div className="mt-0.5 text-[12.5px] text-tx2">Revenue vs orders · Last 30 days</div>
        </div>
        <div className="flex rounded-lg bg-nts p-1">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium ${r === range ? "bg-white text-tx1 shadow-xs" : "text-tx2"}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-x-10 gap-y-2 px-5 pt-4">
        <Stat dot="bg-pr" label="Revenue" value={`₹${(total / 100000).toFixed(2)} L`} delta="↑ 14.4%" />
        <Stat dot="bg-wn" label="Orders" value={String(data.reduce((a, b) => a + b.orders, 0))} delta="↑ 13.2%" />
        <Stat label="Avg. order value" value="₹2,265" delta="↑ 1.1%" />
      </div>
      <div className="p-5">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Revenue bars with orders line">
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = H - B - t * (H - B - 10);
            return (
              <g key={t}>
                <line x1={L} x2={W} y1={y} y2={y} className="stroke-bd" />
                <text x={L - 8} y={y + 4} textAnchor="end" fontSize="11" className="fill-tx3">{t ? `₹${Math.round((maxR * t) / 1000)}k` : "0"}</text>
              </g>
            );
          })}
          {data.map((d, i) => {
            const h = (d.revenue / maxR) * (H - B - 10);
            return (
              <g key={i}>
                <rect x={L + bw * i + bw * 0.12} y={H - B - h} width={bw * 0.76} height={h} rx="2" className="fill-pr" />
                {i % Math.ceil(data.length / 8) === 0 && (
                  <text x={L + bw * i + bw / 2} y={H - 6} textAnchor="middle" fontSize="11" className="fill-tx3">{d.label}</text>
                )}
              </g>
            );
          })}
          <path d={line} fill="none" className="stroke-wn" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}

function Stat({ dot, label, value, delta }: { dot?: string; label: string; value: string; delta: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[13px] text-tx2">
        {dot && <span className={`h-2 w-2 rounded-[2px] ${dot}`} />}
        {label}
      </div>
      <div className="mt-0.5 flex items-baseline gap-1.5">
        <span className="text-lg font-bold text-tx1">{value}</span>
        <span className="text-xs font-semibold text-okt">{delta}</span>
      </div>
    </div>
  );
}
