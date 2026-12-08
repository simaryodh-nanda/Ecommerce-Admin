"use client";
import { useState } from "react";
import { REPORT_TABS } from "@/lib/reports";

const Icon = ({ d }: { d: string }) => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

export function ReportsView({ tab: initial = "revenue" }: { tab?: string }) {
  const [tab, setTab] = useState(initial);
  const [hover, setHover] = useState<number | null>(null);
  const r = REPORT_TABS.find((x) => x.id === tab)!;
  const max = Math.max(...r.bars.map((b) => b.v));

  const exportCsv = () => {
    const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const csv = [r.head.map((h) => esc(h.t)), ...r.rows.map((row) => row.map(esc))].map((l) => l.join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `${r.id}-report.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="a-up flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">Reports</h1>
          <p className="mb-0 mt-1 text-tx2">Last 12 months · Dec 2025 – Nov 2026 (to date)</p>
        </div>
        <div className="flex gap-2.5">
          <button onClick={exportCsv} className="inline-flex h-[38px] cursor-pointer items-center gap-2 rounded-[10px] border border-bd2 bg-menu px-3.5 text-[14px] font-medium text-tx1 hover:bg-sf3">
            <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />Export CSV
          </button>
          <button onClick={() => window.print()} className="inline-flex h-[38px] cursor-pointer items-center gap-2 rounded-[10px] border-0 bg-pr px-4 text-[14px] font-semibold text-prt hover:bg-prh">
            <Icon d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z" />Download PDF
          </button>
        </div>
      </div>

      <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-bd2">
        {REPORT_TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => { setTab(t.id); setHover(null); }}
            className={`-mb-px h-11 cursor-pointer whitespace-nowrap border-0 border-b-2 bg-transparent px-3.5 text-[14px] font-medium ${tab === t.id ? "border-pr text-prx" : "border-transparent text-tx2 hover:text-tx1"}`}>
            {t.t}
          </button>
        ))}
      </div>

      <h2 className="m-0 text-[17px] font-medium text-tx1">{r.h}</h2>

      <div key={`c-${tab}`} className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4 xl:grid-cols-[repeat(4,minmax(0,228px))]">
        {r.cards.map((c, i) => (
          <div key={c.t} className="ev-in glass rounded-2xl px-[18px] py-4" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="relative z-[2] text-[13px] text-tx2">{c.t}</div>
            <div className="relative z-[2] mt-1 truncate text-[21px] font-semibold tracking-[-.01em] text-tx1">{c.v}</div>
            {c.s && <div className="relative z-[2] text-[12.5px] text-tx2">{c.s}</div>}
          </div>
        ))}
      </div>

      <section key={`ch-${tab}`} className="a-up glass stitch overflow-hidden rounded-[20px]">
        <div className="relative z-[2] border-b border-bd px-5 py-4"><h3 className="m-0 text-[15px] font-medium text-tx1">{r.chartTitle}</h3></div>
        <div className="relative z-[2] flex h-[260px] items-end gap-4 px-5 pb-3 pt-6" onMouseLeave={() => setHover(null)}>
          {r.bars.map((b, i) => (
            <div key={b.l + i} onMouseEnter={() => setHover(i)} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
              <span className={`whitespace-nowrap text-[11px] ${hover === i ? "font-semibold text-tx1" : "text-tx2"}`}>{b.label}</span>
              <span className={`a-grow block w-full max-w-11 rounded-t-[4px] transition-opacity ${hover != null && hover !== i ? "bg-pr/45" : "bg-pr"}`}
                style={{ height: `${Math.max(1.5, (b.v / max) * 82)}%`, animationDelay: `${i * 40}ms` }} />
            </div>
          ))}
        </div>
        <div className="relative z-[2] flex gap-4 border-t border-bd px-5 py-2.5">
          {r.bars.map((b, i) => <span key={b.l + i} className={`min-w-0 flex-1 truncate text-center text-[12px] ${hover === i ? "text-tx1" : "text-tx2"}`}>{b.l}</span>)}
        </div>
      </section>

      <section key={`t-${tab}`} className="a-up glass stitch overflow-hidden rounded-[20px] [animation-delay:.06s]">
        <div className="relative z-[2] overflow-x-auto">
          <table>
            <thead>
              <tr>
                {r.head.map((h) => (
                  <th key={h.t} className={`whitespace-nowrap border-b border-bd bg-sf2 px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[.06em] text-tx2 ${h.right ? "text-right" : "text-left"}`}>{h.t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {r.rows.map((row, i) => (
                <tr key={i} className="transition-colors hover:bg-sf2">
                  {row.map((c, j) => (
                    <td key={j} className={`whitespace-nowrap border-b border-bd px-5 py-2.5 ${r.head[j]?.right ? "text-right tabular-nums" : "text-left font-medium text-tx1"} ${r.head[j]?.right ? "text-tx" : ""}`}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
