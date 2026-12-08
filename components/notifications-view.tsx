"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type N = { id: number; type: string; t: string; b: string; time: string; read: boolean; href: string };

const NOTIFS: N[] = [
  { id: 1, type: "Orders", t: "New order FS-10482", b: "Aarav Mehta · ₹3,047 · Express", time: "2026-11-01 10:42", read: false, href: "/orders" },
  { id: 2, type: "Returns", t: "Exchange requested — RMA-0120", b: "Meera Iyer wants size M for Good Intentions Tee", time: "2026-11-01 08:05", read: false, href: "/returns" },
  { id: 3, type: "Inventory", t: "Low stock: Patron of Nothing Tee", b: "16 units left across 5 sizes", time: "2026-11-01 07:00", read: false, href: "/inventory" },
  { id: 9, type: "Reports", t: "October sales report is ready", b: "Revenue up 18.6% on September", time: "2026-11-01 06:00", read: true, href: "/reports/revenue" },
  { id: 4, type: "Orders", t: "COD order needs confirmation", b: "FS-10480 · Zara Khan · ₹3,398", time: "2026-10-31 21:08", read: false, href: "/orders" },
  { id: 8, type: "Carts", t: "Cart abandoned — ₹2,799", b: "Ananya Das left Confession Hoodie in her cart", time: "2026-10-30 23:40", read: true, href: "/abandoned-carts" },
  { id: 7, type: "Inventory", t: "Out of stock: Bad Influence Tee — XXL", b: "Hidden from the storefront automatically", time: "2026-10-30 13:40", read: true, href: "/products" },
  { id: 5, type: "Payments", t: "Payment failed — FS-10475", b: "Card declined. Order auto-cancelled.", time: "2026-10-29 23:51", read: false, href: "/orders" },
  { id: 10, type: "Staff", t: "Invite not accepted yet", b: "Aditya Kulkarni · Support Staff · sent 3 days ago", time: "2026-10-29 10:00", read: true, href: "/staff" },
  { id: 6, type: "Finance", t: "Invoice overdue", b: "Bombay Closet Co. · due 17 Oct", time: "2026-10-18 09:00", read: true, href: "/invoices" },
];

const TYPE: Record<string, { tile: string; d: string }> = {
  Orders: { tile: "bg-prs text-prx", d: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0" },
  Returns: { tile: "bg-wns text-wnt", d: "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3" },
  Inventory: { tile: "bg-wns text-wnt", d: "M12 2l10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5" },
  Reports: { tile: "bg-oks text-okt", d: "M3 3v18h18M8 17v-6M13 17V7M18 17v-4" },
  Carts: { tile: "bg-infos text-infot", d: "M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM20 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" },
  Payments: { tile: "bg-dgs text-dgt", d: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2 10h20M6 15h4" },
  Finance: { tile: "bg-nts text-ntt", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5" },
  Staff: { tile: "bg-prs text-prx", d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" },
};
const TABS = ["All", "Unread", "Orders", "Inventory", "Payments", "Returns", "Carts", "Finance", "Reports", "Staff"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const when = (s: string) => { const [d, t] = s.split(" "); const [, m, day] = d.split("-").map(Number); return `${day} ${MON[m - 1]}, ${t}`; };

export function NotificationsView() {
  const router = useRouter();
  const [items, setItems] = useState(NOTIFS);
  const [tab, setTab] = useState("All");
  const unread = items.filter((n) => !n.read).length;
  const count = (t: string) => (t === "All" ? items.length : t === "Unread" ? unread : items.filter((n) => n.type === t).length);
  const shown = items.filter((n) => tab === "All" || (tab === "Unread" ? !n.read : n.type === tab));
  const toggle = (id: number) => setItems((a) => a.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  const open = (n: N) => { setItems((a) => a.map((x) => (x.id === n.id ? { ...x, read: true } : x))); router.push(n.href); };

  return (
    <div className="flex max-w-[900px] flex-col gap-5">
      <div className="a-up flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">Notifications</h1>
          <p className="mb-0 mt-1 text-tx2">{unread ? `${unread} unread. Click one to go straight to it.` : "You're all caught up."}</p>
        </div>
        <div className="flex gap-2.5">
          <button onClick={() => router.push("/settings")} className="h-[38px] cursor-pointer rounded-[10px] border border-bd2 bg-menu px-3.5 text-[14px] font-medium text-tx1 hover:bg-sf3">Email preferences</button>
          <button disabled={!unread} onClick={() => setItems((a) => a.map((n) => ({ ...n, read: true })))}
            className="h-[38px] cursor-pointer rounded-[10px] border-0 bg-pr px-4 text-[14px] font-semibold text-prt hover:bg-prh disabled:cursor-default disabled:opacity-50">Mark all as read</button>
        </div>
      </div>

      <section className="a-up glass stitch overflow-hidden rounded-[20px] [animation-delay:.06s]">
        <div role="tablist" className="relative z-[2] flex gap-1 overflow-x-auto border-b border-bd px-3">
          {TABS.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
              className={`-mb-px flex h-12 cursor-pointer items-center gap-2 whitespace-nowrap border-0 border-b-2 bg-transparent px-2.5 text-[14px] font-medium ${tab === t ? "border-pr text-prx" : "border-transparent text-tx2 hover:text-tx1"}`}>
              {t}
              <span className={`grid h-5 min-w-[22px] place-items-center rounded-[10px] px-1.5 text-[11.5px] font-semibold ${tab === t ? "bg-prs text-prx" : "bg-sf3 text-tx2"}`}>{count(t)}</span>
            </button>
          ))}
        </div>
        <div className="relative z-[2]">
          {shown.length === 0 && <p className="m-0 px-5 py-12 text-center text-tx2">Nothing here.</p>}
          {shown.map((n, i) => (
            <div key={n.id} role="button" tabIndex={0} onClick={() => open(n)} onKeyDown={(e) => e.key === "Enter" && open(n)}
              className={`ev-in flex cursor-pointer gap-3.5 border-b border-bd px-5 py-3.5 transition-colors last:border-b-0 hover:bg-sf3 ${n.read ? "" : "bg-sf2"}`}
              style={{ animationDelay: `${i * 30}ms` }}>
              <span className={`grid h-[38px] w-[38px] flex-none place-items-center rounded-full ${TYPE[n.type].tile}`}>
                <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={TYPE[n.type].d} /></svg>
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="flex items-center gap-2">
                  <span className="font-semibold text-tx1">{n.t}</span>
                  {!n.read && <span aria-label="Unread" className="h-2 w-2 rounded-full bg-pr" />}
                </span>
                <span className="text-[13.5px] text-tx">{n.b}</span>
                <span className="text-[12.5px] text-tx3">{n.type} · {when(n.time)}</span>
              </span>
              <button onClick={(e) => { e.stopPropagation(); toggle(n.id); }}
                className="h-8 cursor-pointer self-center whitespace-nowrap rounded-lg border border-bd2 bg-menu px-2.5 text-[12.5px] font-medium text-tx1 hover:bg-sf3">
                {n.read ? "Mark as unread" : "Mark as read"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
