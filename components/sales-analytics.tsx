"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { SALES_DAYS } from "@/lib/calendar";
import { CATALOG, thumb } from "@/lib/catalog";

type Metric = "rev" | "ord" | "aov" | "units" | "ret" | "refund";
const RANGES = [["7", "7D"], ["30", "30D"], ["90", "90D"], ["ytd", "YTD"], ["12m", "12M"], ["all", "All"]] as const;
const RANGE_DAYS: Record<string, number> = { "7": 7, "30": 30, "90": 90, ytd: 182, "12m": 182, all: 182 };
const RANGE_LABEL: Record<string, string> = { "7": "Last 7 days", "30": "Last 30 days", "90": "Last 90 days", ytd: "Year to date", "12m": "Last 12 months", all: "All time" };

const inrShort = (n: number) => (n >= 100000 ? `₹${(n / 100000).toFixed(2)} L` : n >= 1000 ? `₹${(n / 1000).toFixed(1)}k` : `₹${Math.round(n)}`);
const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

// Daily series derived from the store's sales days; returning/refund rates follow the design's gentle trends.
const DAYS = SALES_DAYS.map(([label, rev, ord], i) => ({
  label, rev, ord, aov: rev / ord, units: Math.round(ord * 1.35),
  ret: 34 + 4 * Math.sin(i / 9) + (i / 182) * 4, refund: 3.4 - (i / 182) * 0.8 + 0.3 * Math.cos(i / 6),
}));

const CATS = [["T-shirts", 483000, 47, "bg-pr"], ["Hoodies", 185000, 18, "bg-c2"], ["Long sleeves", 123000, 12, "bg-wn"], ["Sweatshirts", 103000, 10, "bg-ok"], ["Accessories", 92600, 9, "bg-c5"], ["Bottoms", 41100, 4, "bg-pr"]] as const;
const CITIES = [["Mumbai", 278000, 27], ["Bengaluru", 175000, 17], ["New Delhi", 154000, 15], ["Pune", 92600, 9], ["Hyderabad", 72000, 7], ["Chennai", 61700, 6], ["Other cities", 195000, 19]] as const;
const CHANNELS = [["Online store", 926000, 90, "bg-pr"], ["Manual & social", 61700, 6, "bg-wn"], ["Wholesale", 41100, 4, "bg-c2"]] as const;
const TOP = [["Bad Influence Tee", 116, 208684, 19], ["Good Intentions Tee", 98, 166502, 16], ["Patron of Nothing Tee", 74, 147926, 12], ["Altar Tee", 67, 80333, 11], ["Afterlife Long Sleeve", 55, 104445, 9], ["Confession Hoodie", 49, 137151, 8], ["Penance Crewneck", 43, 120357, 7], ["Halo Cap", 37, 36963, 6]] as const;

function smooth(pts: [number, number][]) {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
  }
  return d;
}

const Spark = ({ vals, cls }: { vals: number[]; cls: string }) => {
  const mn = Math.min(...vals), mx = Math.max(...vals);
  const pts = vals.map((v, i) => [(i / (vals.length - 1)) * 60, 18 - ((v - mn) / (mx - mn || 1)) * 16] as [number, number]);
  return <svg width={60} height={20} viewBox="0 0 60 20" aria-hidden="true" className="flex-none overflow-visible"><path d={smooth(pts)} fill="none" strokeWidth={1.6} className={cls} /></svg>;
};

export function SalesAnalytics() {
  const [range, setRange] = useState("30");
  const [metric, setMetric] = useState<Metric>("rev");
  const [gran, setGran] = useState<"Day" | "Week" | "Month" | "Year">("Day");
  const [prev, setPrev] = useState(true);
  const [hov, setHov] = useState<number | null>(null);

  const n = RANGE_DAYS[range];
  const cur = DAYS.slice(-n);
  const before = DAYS.slice(-2 * n, -n);
  const sum = (a: typeof DAYS, k: "rev" | "ord" | "units") => a.reduce((s, d) => s + d[k], 0);
  const avg = (a: typeof DAYS, k: "ret" | "refund") => a.reduce((s, d) => s + d[k], 0) / (a.length || 1);
  const pct = (a: number, b: number) => (b ? ((a - b) / b) * 100 : 0);
  const is30 = range === "30";

  const tiles: { k: Metric; t: string; v: string; d: string; up: boolean }[] = [
    { k: "rev", t: "Revenue", v: inrShort(sum(cur, "rev")), d: is30 ? "14.4%" : `${Math.abs(pct(sum(cur, "rev"), sum(before, "rev"))).toFixed(1)}%`, up: is30 || pct(sum(cur, "rev"), sum(before, "rev")) >= 0 },
    { k: "ord", t: "Orders", v: sum(cur, "ord").toLocaleString("en-IN"), d: is30 ? "13.2%" : `${Math.abs(pct(sum(cur, "ord"), sum(before, "ord"))).toFixed(1)}%`, up: is30 || pct(sum(cur, "ord"), sum(before, "ord")) >= 0 },
    { k: "aov", t: "Avg. order value", v: inr(sum(cur, "rev") / sum(cur, "ord")), d: "1.1%", up: true },
    { k: "units", t: "Units sold", v: is30 ? "613" : sum(cur, "units").toLocaleString("en-IN"), d: "13.2%", up: true },
    { k: "ret", t: "Returning customers", v: `${is30 ? 38 : Math.round(avg(cur, "ret"))}%`, d: "2.1 pts", up: true },
    { k: "refund", t: "Refund rate", v: `${is30 ? "2.8" : avg(cur, "refund").toFixed(1)}%`, d: "0.4 pts", up: false },
  ];
  const fmt = (v: number) => (metric === "rev" ? inrShort(v) : metric === "aov" ? inr(v) : metric === "ret" || metric === "refund" ? `${v.toFixed(1)}%` : Math.round(v).toLocaleString("en-IN"));

  const series = useMemo(() => {
    const size = gran === "Day" ? 1 : gran === "Week" ? 7 : gran === "Month" ? 30 : n;
    const group = (a: typeof DAYS) => {
      const out: { label: string; v: number; ord: number }[] = [];
      for (let i = 0; i < a.length; i += size) {
        const c = a.slice(i, i + size);
        const rev = c.reduce((s, d) => s + d.rev, 0), ord = c.reduce((s, d) => s + d.ord, 0);
        const v = metric === "rev" ? rev : metric === "ord" ? ord : metric === "units" ? c.reduce((s, d) => s + d.units, 0)
          : metric === "aov" ? rev / ord : c.reduce((s, d) => s + d[metric], 0) / c.length;
        out.push({ label: c[0].label, v, ord });
      }
      return out;
    };
    return { cur: group(cur), prev: group(before) };
  }, [cur, before, gran, metric, n]);

  const W = 1000, H = 250, top = 10;
  const vals = series.cur.map((p) => p.v);
  const rawMax = Math.max(...vals, ...(prev ? series.prev.map((p) => p.v) : [0]));
  const mag = 10 ** Math.floor(Math.log10(rawMax / 4 || 1));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s * 4 >= rawMax) ?? 10 * mag;
  const yMax = step * 4;
  const x = (i: number) => (series.cur.length === 1 ? W / 2 : (i / (series.cur.length - 1)) * W);
  const y = (v: number) => H - (v / yMax) * (H - top);
  const pts = series.cur.map((p, i) => [x(i), y(p.v)] as [number, number]);
  const prevPts = series.prev.slice(-series.cur.length).map((p, i) => [x(i), y(p.v)] as [number, number]);
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const peakI = vals.indexOf(Math.max(...vals));
  const total = metric === "rev" ? sum(cur, "rev") : metric === "ord" ? sum(cur, "ord") : metric === "units" ? sum(cur, "units") : mean;
  const tile = tiles.find((t) => t.k === metric)!;

  const best = cur.reduce((b, d) => (d.rev > b.rev ? d : b), cur[0]);
  const quiet = cur.reduce((b, d) => (d.rev < b.rev ? d : b), cur[0]);
  const half = Math.floor(cur.length / 2);
  const mom = pct(sum(cur.slice(half), "rev"), sum(cur.slice(0, half), "rev"));
  const ordMax = Math.max(...cur.map((d) => d.ord));
  const dayLabel = (l: string) => { const [w, d, m] = l.split(" "); return `${w}, ${d} ${m}`; };
  const ticks = [0, 1, 2, 3, 4].map((k) => k * step);
  const xLabels = series.cur.length > 8 ? series.cur.map((p, i) => ({ i, l: p.label.split(" ").slice(1).join(" ") })).filter((_, i) => i % Math.ceil(series.cur.length / 8) === 0) : series.cur.map((p, i) => ({ i, l: p.label.split(" ").slice(1).join(" ") }));

  const exportCsv = () => {
    const csv = ["Date,Revenue,Orders", ...cur.map((d) => `${d.label},${d.rev},${d.ord}`)].join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "sales.csv"; a.click(); URL.revokeObjectURL(a.href);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="a-up flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">Sales analytics</h1>
          <p className="mb-0 mt-[3px] text-[13px] text-tx2">{RANGE_LABEL[range]} · click a metric to chart it, hover to scrub</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Date range" className="flex gap-[3px] rounded-[15px] border border-bd bg-sf p-[3px]">
            {RANGES.map(([v, t]) => (
              <button key={v} aria-pressed={range === v} onClick={() => { setRange(v); setHov(null); }}
                className={`h-7 min-w-[38px] cursor-pointer rounded-xl border-0 px-[11px] text-[12.5px] font-bold ${range === v ? "bg-prs text-prx" : "bg-transparent text-tx2 hover:bg-sf3 hover:text-tx1"}`}>{t}</button>
            ))}
          </div>
          <Link href="/reports/revenue" className="inline-flex h-[34px] items-center gap-[7px] rounded-[17px] border border-bd bg-sf px-3.5 text-[13px] text-tx1 no-underline hover:border-bd2 hover:no-underline">
            <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5" /></svg>All reports
          </Link>
          <button onClick={exportCsv} className="inline-flex h-[34px] cursor-pointer items-center gap-[7px] rounded-[17px] border-0 bg-pr px-4 text-[13px] font-semibold text-prt hover:bg-prh">
            <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>Export CSV
          </button>
        </div>
      </div>

      <section className="a-up glass stitch grid grid-cols-2 gap-1 rounded-[22px] p-2 md:grid-cols-3 xl:grid-cols-6">
        {tiles.map((t) => (
          <button key={t.k} aria-pressed={metric === t.k} onClick={() => setMetric(t.k)}
            className={`relative z-[2] flex cursor-pointer flex-col gap-1 rounded-2xl border-0 px-3.5 py-3 text-left transition-colors ${metric === t.k ? "bg-sf shadow-xs" : "bg-transparent hover:bg-sf3"}`}>
            <span className="flex items-center gap-2 text-[12.5px] text-tx2">
              {t.t}
              <span className={`rounded-lg px-1.5 text-[11px] ${t.k === "refund" ? "bg-oks text-okt" : t.up ? "bg-oks text-okt" : "bg-dgs text-dgt"}`}>{t.up ? "↑" : "↓"} {t.d}</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-[22px] font-medium tracking-[-.02em] text-tx1">{t.v}</span>
              <Spark vals={cur.map((d) => d[t.k])} cls={metric === t.k ? "stroke-pr" : "stroke-tx2"} />
            </span>
          </button>
        ))}
      </section>

      <section className="a-up glass stitch rounded-[22px] px-5 pb-4 pt-4 [animation-delay:.05s]">
        <div className="relative z-[2] flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[12.5px] text-tx2">{tile.t} · {RANGE_LABEL[range]}</div>
            <div className="mt-0.5 flex items-center gap-2.5">
              <span className="text-[30px] tracking-[-.025em] text-tx1">{metric === "rev" || metric === "ord" || metric === "units" ? fmt(total) : tile.v}</span>
              <span className={`rounded-[10px] px-2 py-0.5 text-[11.5px] ${tile.up ? "bg-oks text-okt" : "bg-dgs text-dgt"}`}>{tile.up ? "↑" : "↓"} {tile.d}</span>
            </div>
            <div className="text-[12px] text-tx2">vs previous period</div>
          </div>
          <div className="flex items-center gap-2">
            <button aria-pressed={prev} onClick={() => setPrev((p) => !p)}
              className={`inline-flex h-[30px] cursor-pointer items-center gap-2 rounded-[15px] border px-3 text-[12.5px] ${prev ? "border-bd2 bg-sf text-tx1" : "border-bd bg-transparent text-tx2"}`}>
              <span className="h-0 w-4 border-t-2 border-dashed border-current" />Previous period
            </button>
            <div role="group" aria-label="Group by" className="flex gap-0.5 rounded-[13px] bg-sf3 p-[3px]">
              {(["Day", "Week", "Month", "Year"] as const).map((g) => (
                <button key={g} aria-pressed={gran === g} onClick={() => { setGran(g); setHov(null); }}
                  className={`h-[26px] cursor-pointer rounded-[10px] border-0 px-2.5 text-[12.5px] ${gran === g ? "bg-prs text-prx" : "bg-transparent text-tx2 hover:text-tx1"}`}>{g}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-[2] mt-3 flex gap-2">
          <div className="flex h-[250px] w-12 flex-col-reverse justify-between pb-0 text-right text-[11px] text-tx3">
            {ticks.map((t, i) => <span key={i} className="-translate-y-1/2">{i === 0 ? "0" : fmt(t)}</span>)}
          </div>
          <div className="relative min-w-0 flex-1">
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-[250px] w-full overflow-visible"
              onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); const i = Math.round(((e.clientX - r.left) / r.width) * (series.cur.length - 1)); setHov(Math.max(0, Math.min(series.cur.length - 1, i))); }}
              onMouseLeave={() => setHov(null)}>
              <defs>
                <linearGradient id="sa-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--color-pr)" stopOpacity=".22" /><stop offset="1" stopColor="var(--color-pr)" stopOpacity="0" /></linearGradient>
              </defs>
              {ticks.map((t, i) => <line key={i} x1={0} x2={W} y1={y(t)} y2={y(t)} stroke="var(--color-bd2)" strokeWidth={1} strokeDasharray={i === ticks.length - 1 ? "4 4" : undefined} vectorEffect="non-scaling-stroke" opacity={i === 0 ? 1 : 0.6} />)}
              {pts.length > 1 && <path className="a-reveal" d={`${smooth(pts)} L${W},${H} L0,${H} Z`} fill="url(#sa-fill)" />}
              {prev && prevPts.length > 1 && <path d={smooth(prevPts)} fill="none" stroke="var(--color-tx2)" strokeWidth={1.6} strokeDasharray="5 5" vectorEffect="non-scaling-stroke" opacity={0.75} />}
              <line x1={0} x2={W} y1={y(mean)} y2={y(mean)} stroke="var(--color-tx3)" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
              {pts.length > 1 && <path className="a-reveal" d={smooth(pts)} fill="none" stroke="var(--color-pr)" strokeWidth={2.4} vectorEffect="non-scaling-stroke" />}
              {hov != null && <line x1={x(hov)} x2={x(hov)} y1={0} y2={H} stroke="var(--color-pr)" strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.5} />}
            </svg>
            <span className="pointer-events-none absolute right-0 -translate-y-1/2 rounded-[10px] border border-bd bg-menu px-1.5 text-[10.5px] text-tx2" style={{ top: `${(y(mean) / H) * 100}%` }}>avg {fmt(mean)}</span>
            <span className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-pr shadow" style={{ left: `${(x(peakI) / W) * 100}%`, top: `${(y(vals[peakI]) / H) * 100}%` }} />
            <span className="pointer-events-none absolute -translate-y-[160%] whitespace-nowrap rounded-[10px] bg-pr px-2 py-0.5 text-[10.5px] font-semibold text-prt" style={{ left: `min(calc(${(x(peakI) / W) * 100}% - 20px), calc(100% - 90px))`, top: `${(y(vals[peakI]) / H) * 100}%` }}>Peak {fmt(vals[peakI])}</span>
            {hov != null && (
              <div className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+12px)] whitespace-nowrap rounded-xl bg-tx1 px-3 py-2 text-[11.5px] text-bg shadow-lg"
                style={{ left: `${(x(hov) / W) * 100}%`, top: `${(y(series.cur[hov].v) / H) * 100}%` }}>
                <div className="font-medium">{dayLabel(series.cur[hov].label)}{gran !== "Day" ? ` · ${gran.toLowerCase()}` : ""}</div>
                <div className="opacity-80">{fmt(series.cur[hov].v)} · {series.cur[hov].ord} orders</div>
              </div>
            )}
            <div className="relative mt-1.5 h-4 text-[11px] text-tx3">
              {xLabels.map(({ i, l }) => <span key={i} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${(x(i) / W) * 100}%` }}>{l}</span>)}
            </div>

            {gran === "Day" && (
              <>
                <div className="mt-3 flex justify-between text-[11px] text-tx2"><span>Orders per day</span><span>peak {ordMax}</span></div>
                <div className="mt-1 flex h-9 items-end justify-between">
                  {cur.map((d, i) => (
                    <span key={d.label} className={`a-grow w-2.5 rounded-full transition-colors ${hov === i ? "bg-pr" : "bg-pr/35"}`} style={{ height: `${(d.ord / ordMax) * 100}%`, animationDelay: `${i * 12}ms` }} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="relative z-[2] mt-3 grid gap-2.5 md:grid-cols-3">
          {[
            { ic: "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z", cls: "text-pr", t: dayLabel(best.label), s: `peak · ${inrShort(best.rev)}` },
            { ic: "M5 12h14", cls: "text-tx2", t: dayLabel(quiet.label), s: `quietest · ${inrShort(quiet.rev)}` },
            { ic: mom >= 0 ? "M22 7l-8.5 8.5-5-5L2 17M16 7h6v6" : "M22 17l-8.5-8.5-5 5L2 7M16 17h6v-6", cls: mom >= 0 ? "text-okt" : "text-dgt", t: `${mom >= 0 ? "↑" : "↓"} ${Math.abs(mom).toFixed(1)}% momentum`, s: "second half vs first half" },
          ].map((c) => (
            <div key={c.s} className="flex items-center gap-3 rounded-[14px] border border-bd bg-sf2 px-3.5 py-2">
              <span className={`grid h-7 w-7 place-items-center rounded-full bg-sf ${c.cls}`}>
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={c.ic} /></svg>
              </span>
              <span className="flex flex-col leading-[1.25]"><span className="text-[13px] text-tx1">{c.t}</span><span className="text-[11.5px] text-tx2">{c.s}</span></span>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-3 lg:grid-cols-3">
        <section className="a-up glass stitch rounded-[20px] p-[18px] [animation-delay:.08s]">
          <h2 className="relative z-[2] m-0 mb-3 text-[14px] font-medium text-tx1">By category</h2>
          <div className="relative z-[2] flex flex-col gap-3.5">
            {CATS.map(([t, v, p, c], i) => (
              <div key={t}>
                <div className="flex items-center justify-between text-[13px]"><span className="flex items-center gap-2 text-tx1"><span className={`h-2 w-2 rounded-full ${c}`} />{t}</span><span className="text-tx2">{inrShort(v)} · {p}%</span></div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded bg-sf3"><span className={`a-growx block h-full rounded ${c}`} style={{ width: `${(p / 47) * 100}%`, animationDelay: `${i * 60}ms` }} /></div>
              </div>
            ))}
          </div>
        </section>
        <section className="a-up glass stitch rounded-[20px] p-[18px] [animation-delay:.11s]">
          <h2 className="relative z-[2] m-0 mb-3 text-[14px] font-medium text-tx1">Top cities</h2>
          <div className="relative z-[2] flex flex-col gap-3">
            {CITIES.map(([t, v, p], i) => (
              <div key={t} className="flex items-center gap-3">
                <span className={`grid h-6 w-6 flex-none place-items-center rounded-full text-[11px] ${i === 0 ? "bg-pr text-prt" : "bg-sf3 text-tx2"}`}>{t === "Other cities" ? "·" : i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] text-tx1">{t}</div>
                  <div className="mt-1 h-1 overflow-hidden rounded bg-sf3"><span className="a-growx block h-full rounded bg-wn" style={{ width: `${(p / 27) * 100}%`, animationDelay: `${i * 60}ms` }} /></div>
                </div>
                <span className="flex flex-col items-end text-[12px]"><span className="text-tx1">{inrShort(v)}</span><span className="text-tx2">{p}%</span></span>
              </div>
            ))}
          </div>
        </section>
        <section className="a-up glass stitch rounded-[20px] p-[18px] [animation-delay:.14s]">
          <h2 className="relative z-[2] m-0 mb-3 text-[14px] font-medium text-tx1">Sales channels</h2>
          <div className="relative z-[2] flex h-10 overflow-hidden rounded-xl">
            {CHANNELS.map(([t, , p, c]) => <span key={t} className={`a-growx flex items-center px-2.5 text-[12px] font-semibold text-white ${c}`} style={{ width: `${p}%` }}>{p >= 20 ? `${p}%` : ""}</span>)}
          </div>
          <div className="relative z-[2] mt-4 flex flex-col gap-2.5">
            {CHANNELS.map(([t, v, p, c]) => (
              <div key={t} className="flex items-center gap-2 text-[13px]"><span className={`h-2.5 w-2.5 rounded-[3px] ${c}`} /><span className="flex-1 text-tx1">{t}</span><span className="text-tx2">{inrShort(v)}</span><span className="w-10 text-right text-tx2">{p}%</span></div>
            ))}
          </div>
        </section>
      </div>

      <section className="a-up glass stitch rounded-[20px] p-[18px] [animation-delay:.17s]">
        <h2 className="relative z-[2] m-0 mb-2 text-[14px] font-medium text-tx1">Top products</h2>
        <div className="relative z-[2] flex flex-col">
          {TOP.map(([name, units, rev, share], i) => {
            const p = CATALOG.find((c) => c.name === name)!;
            const th = thumb(p);
            return (
              <div key={name} className="ev-row flex items-center gap-3 rounded-xl px-2 py-2">
                <span className="w-5 text-[13px] text-tx2">{i + 1}</span>
                <span className="grid h-10 w-10 flex-none place-items-center overflow-hidden rounded-[10px]" style={{ background: th.tile }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {th.img ? <img src={th.img} alt="" className="h-[90%] w-auto" /> : <span className="text-[13px] font-extrabold [font-stretch:62%]" style={{ color: th.tc }}>{th.ini}</span>}
                </span>
                <span className="flex min-w-0 flex-1 flex-col"><span className="text-[13.5px] text-tx1">{name}</span><span className="text-[12px] text-tx2">{p.cat}</span></span>
                <span className="w-20 text-right text-[13px] text-tx2">{units} units</span>
                <span className="w-24 text-right text-[13px] text-tx1">{inr(rev)}</span>
                <span className="h-1.5 w-[120px] overflow-hidden rounded bg-sf3"><span className="a-growx block h-full rounded bg-pr" style={{ width: `${(share / 19) * 100}%`, animationDelay: `${i * 50}ms` }} /></span>
                <span className="w-10 text-right text-[12px] text-tx2">{share}%</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
