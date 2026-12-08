"use client";
import { useRouter } from "next/navigation";
import { KPI_TILES, REVENUE_KPI } from "@/lib/data";

const HREF: Record<string, string> = { "All orders": "/orders", Pending: "/orders", "In transit": "/shipping", Delivered: "/orders" };

const TONE = {
  "": { bg: "bg-sf", ic: "stroke-tx1", badge: "text-tx2" },
  dg: { bg: "bg-[color-mix(in_srgb,var(--color-dg)_14%,var(--color-sf))]", ic: "stroke-dgt", badge: "text-dgt" },
  wn: { bg: "bg-[color-mix(in_srgb,var(--color-wn)_16%,var(--color-sf))]", ic: "stroke-wnt", badge: "text-wnt" },
  ok: { bg: "bg-[color-mix(in_srgb,var(--color-ok)_14%,var(--color-sf))]", ic: "stroke-okt", badge: "text-okt" },
} as const;

export function KpiCards() {
  const n = REVENUE_KPI.spark.length;
  const router = useRouter();
  return (
    <div className="kt-row">
      <button className="kt kt-rev ev-in bg-sf" onClick={() => router.push("/reports/sales")}>
        <span className="kt-stitch" aria-hidden="true" />
        <span className="relative flex min-w-0 flex-col gap-0.5">
          <span className="text-[12px] text-tx2">Total revenue · Last 30 days</span>
          <span className="flex items-center gap-2">
            <span className="text-[26px] font-medium tracking-[-.02em] text-tx1">{REVENUE_KPI.value}</span>
            <span className="rounded-[10px] bg-oks px-2 py-0.5 text-[11.5px] text-okt">{REVENUE_KPI.delta}</span>
          </span>
        </span>
        <span aria-hidden="true" className="relative flex h-9 min-w-[90px] flex-1 items-end gap-0.5">
          {REVENUE_KPI.spark.map((h, i) => (
            <span key={i} className="a-grow max-w-[5px] flex-1 rounded-[2px] bg-tx1"
              style={{ height: `${h}%`, opacity: 0.35 + (i / (n - 1)) * 0.63, animationDelay: `${i * 20}ms` }} />
          ))}
        </span>
      </button>

      {KPI_TILES.map((k, i) => {
        const t = TONE[k.tone];
        return (
          <button key={k.label} onClick={() => router.push(HREF[k.label])} className={`kt ev-in ${t.bg}`} style={{ animationDelay: `${(i + 1) * 60}ms` }}>
            <span className="kt-stitch" aria-hidden="true" />
            <span className="relative flex w-full min-w-0 flex-col gap-[3px]">
              <span className="flex items-center justify-between">
                <svg width={17} height={17} viewBox="0 0 24 24" fill="none" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={t.ic}>
                  <path d={k.ic} />
                </svg>
                <span className={`rounded-[9px] bg-menu px-[7px] py-px text-[11px] ${t.badge}`}>{k.badge}</span>
              </span>
              <span className="mt-0.5 text-[22px] font-medium tracking-[-.02em] text-tx1">{k.value}</span>
              <span className="text-[12px] text-tx2">{k.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
