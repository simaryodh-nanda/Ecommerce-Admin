"use client";
import { useState } from "react";
import { CATALOG } from "@/lib/catalog";

const LOG = [
  ["1 Nov, 10:42", "Bad Influence Tee", "Size M", -1, "Order FS-10482", "System"],
  ["1 Nov, 09:15", "Patron of Nothing Tee", "Size L", -1, "Order FS-10481", "System"],
  ["31 Oct, 16:30", "Bad Influence Tee", "Size S", -6, "Order FS-10479 (wholesale)", "System"],
  ["31 Oct, 11:00", "Halo Cap", "One size", 30, "Restock — PO-0219 received", "Pooja Reddy"],
  ["30 Oct, 18:20", "Good Intentions Tee", "Size S", -2, "Damaged — removed from stock", "Pooja Reddy"],
  ["29 Oct, 12:00", "Altar Tee", "Size L", 24, "Restock — PO-0217 received", "Pooja Reddy"],
  ["28 Oct, 10:15", "Confession Hoodie", "Size M", 1, "Return RMA-0118 restocked", "Pooja Reddy"],
  ["27 Oct, 15:40", "Patron of Nothing Tee", "Size XL", -3, "Cycle count correction", "Pooja Reddy"],
] as const;

export function StockHistory() {
  const [prod, setProd] = useState("All products");
  const rows = LOG.filter((r) => prod === "All products" || r[1] === prod);
  return (
    <section className="a-up glass stitch overflow-hidden rounded-[20px]">
      <div className="relative z-[2] flex flex-wrap items-start justify-between gap-3 px-5 pb-3 pt-4">
        <div>
          <h2 className="m-0 text-[15px] font-medium text-tx1">Stock history</h2>
          <p className="m-0 mt-0.5 text-[13px] text-tx2">Every movement — orders, restocks, returns and manual adjustments.</p>
        </div>
        <select aria-label="Filter by product" value={prod} onChange={(e) => setProd(e.target.value)}
          className="h-[38px] cursor-pointer rounded-[10px] border border-bd2 bg-menu pl-3 pr-8 text-[14px] text-tx1">
          {["All products", ...CATALOG.map((p) => p.name)].map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <div className="relative z-[2] overflow-x-auto">
        <table>
          <thead>
            <tr>
              {["When", "Product", "Change", "Reason", "By"].map((h) => (
                <th key={h} className={`whitespace-nowrap border-y border-bd bg-sf2 px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[.06em] text-tx2 ${h === "Change" ? "text-right" : "text-left"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="transition-colors hover:bg-sf2">
                <td className="whitespace-nowrap border-b border-bd px-5 py-2.5 text-tx2">{r[0]}</td>
                <td className="border-b border-bd px-5 py-2.5"><div className="text-tx1">{r[1]}</div><div className="text-[12.5px] text-tx2">{r[2]}</div></td>
                <td className="border-b border-bd px-5 py-2.5 text-right">
                  <span className={`inline-flex h-6 items-center rounded-lg px-2 text-[13px] font-semibold ${r[3] > 0 ? "bg-oks text-okt" : "bg-dgs text-dgt"}`}>{r[3] > 0 ? `+${r[3]}` : `−${Math.abs(r[3])}`}</span>
                </td>
                <td className="border-b border-bd px-5 py-2.5 text-tx1">{r[4]}</td>
                <td className="border-b border-bd px-5 py-2.5 text-tx2">{r[5]}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-tx2">No stock movements for this product yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
