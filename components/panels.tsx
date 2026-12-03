import { BEST, LOW, ORDERS, REVENUE_ROWS, REVENUE_SPLIT, STATUS } from "@/lib/data";

const PILL: Record<string, string> = {
  Paid: "bg-oks text-okt",
  "Partially Paid": "bg-infos text-infot",
  Pending: "bg-wns text-wnt",
  Confirmed: "bg-infos text-infot",
  Processing: "bg-infos text-infot",
  Packed: "bg-prs text-pr",
  Shipped: "bg-prs text-pr",
  "Low stock": "bg-wns text-wnt",
  "Out of stock": "bg-dgs text-dgt",
};

function Pill({ t }: { t: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${PILL[t]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {t}
    </span>
  );
}

export function RevenueOverview() {
  return (
    <section className="rounded-xl border border-bd bg-sf shadow-xs">
      <div className="flex items-center justify-between gap-3 border-b border-bd px-5 py-4">
        <div>
          <h2 className="m-0 text-[15px] font-semibold text-tx1">Revenue overview</h2>
          <div className="mt-0.5 text-[12.5px] text-tx2">Last 30 days · GST included in prices</div>
        </div>
      </div>
      <div className="px-5 pb-5 pt-2">
        {REVENUE_ROWS.map((r) => (
          <div key={r.label} className="flex justify-between border-b border-bd py-3">
            <span className={r.tone === "muted" ? "text-tx2" : r.tone === "bold" ? "font-bold text-tx1" : "text-tx1"}>{r.label}</span>
            <span className={`${r.tone === "bold" ? "font-bold" : "font-semibold"} ${r.tone === "neg" ? "text-dgt" : r.tone === "muted" ? "text-tx2" : "text-tx1"}`}>{r.value}</span>
          </div>
        ))}
        <div className="mt-5 flex h-2 overflow-hidden rounded-full">
          {REVENUE_SPLIT.map((s) => <div key={s.label} className={s.bg} style={{ width: `${s.pct}%` }} />)}
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-tx2">
          {REVENUE_SPLIT.map((s) => (
            <span key={s.label} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-[2px] ${s.bg}`} />{s.label} <b className="font-medium">{s.pct}%</b>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RecentOrders() {
  return (
    <section className="overflow-hidden rounded-xl border border-bd bg-sf shadow-xs">
      <div className="flex items-center justify-between gap-3 border-b border-bd px-5 py-4">
        <h2 className="m-0 text-[15px] font-semibold text-tx1">Recent orders</h2>
        <a href="#" className="text-[13.5px] font-medium text-pr">View all orders</a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-sf2 text-xs uppercase tracking-wider text-tx2">
              {["Order", "Customer", "Placed", "Total", "Payment", "Status"].map((h) => (
                <th key={h} className={`px-5 py-3 font-semibold ${h === "Total" ? "text-right" : ""}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ORDERS.map((o) => (
              <tr key={o.id} className="border-t border-bd">
                <td className="px-5 py-3.5 font-semibold text-pr">{o.id}</td>
                <td className="px-5 py-3.5">
                  <span className="flex items-center gap-2.5 whitespace-nowrap text-tx1">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-prs text-[11px] font-bold text-pr">
                      {o.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                    </span>
                    {o.name}
                  </span>
                </td>
                <td className="whitespace-nowrap px-5 py-3.5 text-tx2">{o.at}</td>
                <td className="px-5 py-3.5 text-right font-semibold text-tx1">{o.total}</td>
                <td className="px-5 py-3.5"><Pill t={o.pay} /></td>
                <td className="px-5 py-3.5"><Pill t={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function OrderStatus() {
  const total = STATUS.reduce((a, b) => a + b.n, 0);
  const R = 60, C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <section className="rounded-xl border border-bd bg-sf shadow-xs">
      <div className="flex items-center justify-between gap-3 border-b border-bd px-5 py-4">
        <div>
          <h2 className="m-0 text-[15px] font-semibold text-tx1">Order status</h2>
          <div className="mt-0.5 text-[12.5px] text-tx2">Last 30 days</div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-8 p-5">
        <div className="relative h-[168px] w-[168px] flex-none">
          <svg viewBox="0 0 168 168" className="-rotate-90">
            {STATUS.map((s) => {
              const len = (s.n / total) * C;
              const el = <circle key={s.label} cx="84" cy="84" r={R} fill="none" className={s.stroke} strokeWidth="24" strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-acc} />;
              acc += len;
              return el;
            })}
          </svg>
          <div className="absolute inset-0 grid place-content-center text-center">
            <div className="text-[22px] font-bold text-tx1">{total}</div>
            <div className="text-xs text-tx2">orders</div>
          </div>
        </div>
        <ul className="m-0 min-w-[240px] flex-1 list-none space-y-3 p-0">
          {STATUS.map((s) => (
            <li key={s.label} className="flex items-center gap-3">
              <span className={`h-2.5 w-2.5 rounded-[3px] ${s.bg}`} />
              <span className="flex-1 text-tx1">{s.label}</span>
              <b className="w-10 text-right text-tx1">{s.n}</b>
              <span className="w-10 text-right text-xs text-tx2">{Math.round((s.n / total) * 100)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BestSellers() {
  const max = BEST[0].units;
  return (
    <section className="rounded-xl border border-bd bg-sf shadow-xs">
      <div className="flex items-center justify-between gap-3 border-b border-bd px-5 py-4"><h2 className="m-0 text-[15px] font-semibold text-tx1">Best-selling products</h2><span className="text-[12.5px] text-tx2">Units sold</span></div>
      <div className="px-5 pb-3 pt-1.5">
        {BEST.map((p) => (
          <div key={p.name} className="flex items-center gap-3 border-b border-bd py-2.5 last:border-0">
            <span className="h-[42px] w-[42px] flex-none rounded-lg bg-prs" />
            <div className="min-w-0 flex-1">
              <div className="flex justify-between gap-2">
                <span className="truncate font-medium text-tx1">{p.name}</span>
                <b className="text-tx1">{p.units}</b>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-nts">
                <div className="h-full rounded-full bg-pr" style={{ width: `${(p.units / max) * 100}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function LowStock() {
  return (
    <section className="rounded-xl border border-bd bg-sf shadow-xs">
      <div className="flex items-center justify-between gap-3 border-b border-bd px-5 py-4"><h2 className="m-0 text-[15px] font-semibold text-tx1">Low stock</h2><a href="#" className="text-[13.5px] font-medium text-pr">Open inventory</a></div>
      <div className="px-5 pb-3 pt-1.5">
        {LOW.map((p) => (
          <div key={p.name} className="flex items-center gap-3 border-b border-bd py-3 last:border-0">
            <div className="min-w-0 flex-1">
              <div className="truncate font-medium text-tx1">{p.name}</div>
              <div className="text-xs text-tx2">{p.note}</div>
            </div>
            <Pill t={p.tag} />
            <button className="rounded-md border border-bd px-2.5 py-1 text-[13px] font-medium text-pr">Restock</button>
          </div>
        ))}
      </div>
    </section>
  );
}
