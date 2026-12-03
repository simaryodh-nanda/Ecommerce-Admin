import { KPIS } from "@/lib/data";

function Spark({ pts, className }: { pts: number[]; className: string }) {
  const w = 84, h = 36, max = Math.max(...pts), min = Math.min(...pts);
  const d = pts.map((v, i) => `${i ? "L" : "M"}${(i / (pts.length - 1)) * w},${h - ((v - min) / (max - min || 1)) * (h - 4) - 2}`).join(" ");
  return <svg width={w} height={h} aria-hidden><path d={d} fill="none" className={className} strokeWidth="1.8" strokeLinejoin="round" /></svg>;
}

export function KpiCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {KPIS.map((k, i) => (
        <div key={k.label} className="flex rounded-xl border border-bd bg-sf shadow-xs items-end justify-between p-[18px]">
          <div>
            <div className="text-sm text-tx2">{k.label}</div>
            <div className="mt-1.5 text-[26px] font-bold leading-tight text-tx1">{k.value}</div>
            <div className="mt-1.5 flex items-center gap-2 text-xs">
              <span className={`font-semibold ${k.tone === "wn" ? "text-wnt" : "text-okt"}`}>{k.delta}</span>
              <span className="text-tx2">{k.note}</span>
            </div>
          </div>
          {k.spark && <Spark pts={k.spark} className={i === 3 ? "stroke-ok" : "stroke-pr"} />}
        </div>
      ))}
    </div>
  );
}
