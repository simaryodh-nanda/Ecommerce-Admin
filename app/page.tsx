"use client";
import { useState } from "react";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { KpiCards } from "@/components/kpi-cards";
import { OrderClock } from "@/components/order-clock";
import { CheckoutFunnel, SalesCalendar, StoreFeed } from "@/components/panels";

const RANGES = ["7D", "30D", "90D", "YTD", "12M", "All"] as const;

export default function Dashboard() {
  const [range, setRange] = useState<(typeof RANGES)[number]>("30D");

  return (
    <Shell>
      <main className="flex flex-col gap-3 px-6 pb-[18px] pt-[26px]">

        {/* ── Dashboard header ──────────────────────── */}
        <div className="a-up flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">Good morning, Kiara</h1>
            <p className="m-0 mt-px text-[12.5px] text-tx2">Sunday, 1 November 2026 · 2 orders waiting and 21 sizes running low.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Live badge */}
            <span className="inline-flex h-8 items-center gap-[7px] rounded-[16px] border border-bd bg-sf px-3 text-[12.5px] font-bold text-tx1">
              <span className="a-live h-2 w-2 rounded-full bg-ok" />
              Live
            </span>

            {/* Date range group */}
            <div role="group" aria-label="Date range" className="flex gap-[3px] rounded-[15px] border border-bd bg-sf p-[3px]">
              {RANGES.map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  aria-pressed={r === range}
                  className={`h-7 min-w-[38px] cursor-pointer rounded-[12px] border-0 px-[11px] text-[12.5px] font-bold transition-colors ${
                    r === range
                      ? "bg-prs text-prx outline-1 -outline-offset-[3px] outline-current outline-dashed"
                      : "bg-transparent text-tx2 hover:bg-sf3 hover:text-tx1"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Full analytics */}
            <Link href="/reports/sales" className="inline-flex h-[34px] cursor-pointer items-center gap-[7px] rounded-[14px] border-0 bg-pr px-[14px] text-[13px] font-bold text-prt no-underline hover:bg-prh hover:text-prt hover:no-underline">
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 3v18h18M8 17v-6M13 17V7M18 17v-4" />
              </svg>
              Full analytics
            </Link>
          </div>
        </div>

        {/* ── KPI row ───────────────────────────────── */}
        <KpiCards />

        {/* ── Main grid ────────────────────────────── */}
        <div className="dg">
          {/* Left column */}
          <div className="dg-l">
            <OrderClock />
            <div className="dg-b">
              <SalesCalendar />
            </div>
          </div>

          {/* Right column — 352px */}
          <div className="dg-r">
            <CheckoutFunnel />
            <StoreFeed className="flex-1 min-h-0" />
          </div>
        </div>
      </main>
    </Shell>
  );
}
