"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { UserMenu } from "@/components/user-menu";
import { navLabel } from "@/lib/data";
import { CLOCK_ORDERS, inr } from "@/lib/orders";
import { CATALOG } from "@/lib/catalog";
import { newEvent } from "@/lib/calendar-store";
import { CUSTOMERS as CUSTOMER_LIST } from "@/lib/store-data";
import { openQuick } from "@/components/quick-create";
import { KIND_LIST, THEME_LIST, applyKind, applyTheme, useTheme } from "@/lib/theme";


const ICON = {
  bag: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
  box: "M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  percent: "M19 5L5 19M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  cal: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  check: "M20 6L9 17l-5-5",
  chev: "M6 9l6 6 6-6",
};
const Icon = ({ d, size = 16, className = "" }: { d: string; size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${className}`}><path d={d} /></svg>
);

const STORES = [["Fallen Saints — India", "fallensaints.in · ₹ INR"], ["Fallen Saints — Wholesale", "B2B portal · demo, shares this data"]] as const;
const CREATES = [["Product", "box", "/products/new"], ["Manual order", "bag", "/orders"], ["Customer", "user", "/customers"], ["Coupon", "percent", "/discounts"], ["Calendar event", "cal", "/calendar"], ["Invite staff", "users", "/staff"]] as const;
const childLabel = (parent: string, seg: string, edit = false) => {
  if (seg === "new") return edit ? "Edit product" : "Add product";
  if (parent === "products") return CATALOG.find((p) => p.id === +seg)?.name ?? seg;
  if (parent === "customers") return CUSTOMER_LIST[+seg]?.name ?? seg;
  return decodeURIComponent(seg);
};
const CUSTOMERS = [...new Map(CLOCK_ORDERS.map((o) => [o.name, o.city])).entries()];

type Hit = { t: string; s: string; ic: string; href: string };

function useOutside(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) close(); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("mousedown", down); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open, close]);
  return ref;
}

const menuCls = "ev-in absolute right-0 top-[46px] z-50 rounded-xl border border-bd2 bg-menu p-1.5 shadow-lg backdrop-blur-xl";
const itemCls = "flex w-full cursor-pointer items-center gap-2.5 rounded-lg border-0 bg-transparent px-2.5 py-2 text-left text-[14px] text-tx1 no-underline transition-colors hover:bg-sf3 hover:no-underline";

export function Topbar({ pinned, onToggle }: { pinned: boolean; onToggle: () => void }) {
  const pathname = usePathname();
  const [editQ, setEditQ] = useState(false);
  useEffect(() => { setEditQ(new URLSearchParams(window.location.search).has("edit")); }, [pathname]);
  const router = useRouter();
  const label = pathname === "/" ? undefined
    : pathname === "/reports/sales" ? "Sales analytics"
    : pathname.startsWith("/reports/") ? "Reports"
    : navLabel(pathname);
  // nested pages (e.g. /products/new) show their parent list as a link
  const segs = pathname.split("/").filter(Boolean);
  const parent = segs.length > 1 && !pathname.startsWith("/reports/") ? "/" + segs[0] : null;
  const crumbs: [string, string][] = [["Home", "/"]];
  if (parent) crumbs.push([navLabel(parent) ?? segs[0], parent], [childLabel(segs[0], segs[1], editQ), pathname]);
  else if (label) crumbs.push([label, pathname]);
  const theme = useTheme();
  const cur = THEME_LIST.find(([t]) => t === theme.id)!;

  const [menu, setMenu] = useState<null | "store" | "create" | "theme" | "search">(null);
  const close = () => setMenu(null);
  const [store, setStore] = useState(0);
  const [q, setQ] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const wrapRef = useOutside(menu !== null, close);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) { e.preventDefault(); searchRef.current?.focus(); setMenu("search"); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const groups = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [] as [string, Hit[]][];
    const orders: Hit[] = CLOCK_ORDERS.filter((o) => `${o.id} ${o.name} ${o.city}`.toLowerCase().includes(s)).slice(0, 4)
      .map((o) => ({ t: o.id, s: `${o.name} · ${inr(o.total)} · ${o.status}`, ic: ICON.bag, href: "/orders" }));
    const products: Hit[] = CATALOG.filter((p) => `${p.name} ${p.sku} ${p.cat}`.toLowerCase().includes(s)).slice(0, 4)
      .map((p) => ({ t: p.name, s: `${p.sku} · ${p.cat} · ${inr(p.sale ?? p.price)}`, ic: ICON.box, href: "/products" }));
    const customers: Hit[] = CUSTOMERS.filter(([n, c]) => `${n} ${c}`.toLowerCase().includes(s)).slice(0, 4)
      .map(([n, c]) => ({ t: n, s: c, ic: ICON.user, href: "/customers" }));
    return ([["Orders", orders], ["Products", products], ["Customers", customers]] as [string, Hit[]][]).filter(([, h]) => h.length);
  }, [q]);
  const go = (href: string) => { close(); setQ(""); searchRef.current?.blur(); router.push(href); };

  return (
    <header className="glass stitch sticky top-[var(--ht)] z-40 mx-6 mt-[var(--ht)] flex h-14 items-center gap-2 rounded-[20px] bg-[color-mix(in_srgb,var(--color-menu)_78%,transparent)] px-4">
      <button onClick={onToggle} aria-label="Toggle sidebar" aria-expanded={pinned}
        className="relative z-[2] hidden h-[38px] w-[38px] flex-none cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-tx2 transition-colors hover:bg-sf3 hover:text-tx1 lg:grid">
        <Icon d="M3 6h18M3 12h18M3 18h18" size={20} />
      </button>

      <nav aria-label="Breadcrumb" className="relative z-[2] flex min-w-0 items-center gap-1.5 overflow-hidden whitespace-nowrap text-[13.5px] text-tx2">
        {crumbs.map(([c, href], i) => (
          <span key={href} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true" className="text-tx3">/</span>}
            {i < crumbs.length - 1
              ? <Link href={href} className="text-tx2 no-underline hover:text-prx hover:no-underline">{c}</Link>
              : <span aria-current="page" className="truncate font-semibold text-tx1">{c}</span>}
          </span>
        ))}
      </nav>

      <div ref={wrapRef} className="relative z-[2] ml-auto flex items-center gap-2">
        <div className="relative hidden sm:block">
          <Icon d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3" className="pointer-events-none absolute left-3 top-[11px] text-tx3" />
          <input ref={searchRef} value={q} onChange={(e) => { setQ(e.target.value); setMenu("search"); }} onFocus={() => setMenu("search")}
            onKeyDown={(e) => { if (e.key === "Enter" && groups[0]) go(groups[0][1][0].href); if (e.key === "Escape") { close(); e.currentTarget.blur(); } }}
            placeholder="Search orders, products, customers…" aria-label="Global search"
            className="h-[38px] w-[min(340px,30vw)] rounded-lg border border-bd bg-sf2 pl-9 pr-10 text-[14px] text-tx1 outline-none placeholder:text-tx3 focus:border-pr focus:bg-sf focus:shadow-[0_0_0_3px_var(--color-prs)]" />
          <kbd className="absolute right-2.5 top-[9px] grid h-5 place-items-center rounded border border-bd2 px-1.5 text-[11px] text-tx3">/</kbd>
          {menu === "search" && q.trim() && (
            <div role="listbox" className="ev-in absolute left-0 right-0 top-[46px] z-50 max-h-[420px] min-w-[320px] overflow-y-auto rounded-xl border border-bd2 bg-menu p-2 shadow-lg backdrop-blur-xl">
              {groups.map(([t, hits]) => (
                <div key={t}>
                  <div className="px-2.5 pb-1 pt-2 text-[11.5px] font-semibold uppercase tracking-[.06em] text-tx3">{t}</div>
                  {hits.map((h) => (
                    <button key={h.t} role="option" aria-selected={false} onClick={() => go(h.href)} className={itemCls}>
                      <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-lg bg-prs text-prx"><Icon d={h.ic} /></span>
                      <span className="flex min-w-0 flex-col"><span className="text-[14px] font-medium text-tx1">{h.t}</span><span className="truncate text-[12.5px] text-tx2">{h.s}</span></span>
                    </button>
                  ))}
                </div>
              ))}
              {groups.length === 0 && <div className="px-3 py-5 text-center text-tx2">No matches for “{q}”. Try an order number like 10482, a SKU, or a customer name.</div>}
            </div>
          )}
        </div>

        <div className="relative hidden sm:block">
          <button onClick={() => setMenu(menu === "store" ? null : "store")} aria-haspopup="menu" aria-expanded={menu === "store"}
            className="flex h-[38px] cursor-pointer items-center gap-2 rounded-lg border border-bd bg-sf pl-3 pr-2.5 text-[13.5px] font-medium text-tx1 transition-colors hover:bg-sf3">
            <Icon d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-6h6v6" className="text-tx2" />
            {STORES[store][0].replace("Fallen Saints — ", "")}
            <Icon d={ICON.chev} size={14} className="text-tx3" />
          </button>
          {menu === "store" && (
            <div role="menu" className={`${menuCls} w-[280px]`}>
              {STORES.map(([t, s], i) => (
                <button key={t} role="menuitemradio" aria-checked={store === i} onClick={() => { setStore(i); close(); }} className={`${itemCls} py-2.5`}>
                  <span className="flex flex-1 flex-col"><span className="font-medium text-tx1">{t}</span><span className="text-[12.5px] text-tx2">{s}</span></span>
                  {store === i && <Icon d={ICON.check} className="text-prx" />}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <button onClick={() => setMenu(menu === "create" ? null : "create")} aria-haspopup="menu" aria-expanded={menu === "create"} title="Quick create"
            className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-pr px-3.5 text-[14px] font-semibold text-prt transition-colors hover:bg-prh">
            <Icon d="M12 5v14M5 12h14" size={17} />Create
          </button>
          {menu === "create" && (
            <div role="menu" className={`${menuCls} w-[250px]`}>
              {CREATES.map(([t, ic, href]) => (
                <button key={t} role="menuitem" onClick={() => { const q = ({ bag: "order", user: "customer", percent: "coupon", users: "staff" } as const)[ic as "bag"]; if (ic === "cal") { close(); newEvent(); } else if (q) { close(); openQuick(q); } else go(href); }} className={itemCls}><Icon d={ICON[ic]} size={17} className="text-tx2" />{t}</button>
              ))}
            </div>
          )}
        </div>

        <div className="relative hidden sm:block">
          <button onClick={() => setMenu(menu === "theme" ? null : "theme")} aria-haspopup="menu" aria-expanded={menu === "theme"} aria-label={`Theme: ${theme.label}`}
            className="flex h-9 cursor-pointer items-center gap-2 rounded-[10px] border border-bd bg-sf2 px-2.5 text-[13px] font-medium text-tx1 transition-colors hover:border-bd2">
            <span className="h-4 w-4 flex-none rounded-full border border-bd" style={{ background: `linear-gradient(135deg,${cur[4]} 50%,${cur[3]} 50%)` }} />
            <span className="hidden lg:inline">{theme.label}</span>
            <Icon d={ICON.chev} size={13} className="text-tx3" />
          </button>
          {menu === "theme" && (
            <div role="menu" aria-label="Theme" className={`${menuCls} max-h-[calc(100vh/var(--z)-90px)] w-[300px] overflow-y-auto`}>
              <div className="px-2.5 pb-1 pt-1.5 text-[11.5px] font-semibold uppercase tracking-[.06em] text-tx3">Theme</div>
              {THEME_LIST.map(([id, t, s, b1, b2]) => (
                <button key={id} role="menuitemradio" aria-checked={theme.id === id} onClick={() => { applyTheme(id); close(); }}
                  className={`${itemCls} ${theme.id === id ? "bg-sf3" : ""}`}>
                  <span className="grid h-7 w-7 flex-none place-items-center rounded-lg border border-bd2" style={{ background: b1 }}>
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: b2 }} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col"><span className="text-[13.5px] font-semibold text-tx1">{t}</span><span className="text-[12px] text-tx2">{s}</span></span>
                  {theme.id === id && <Icon d={ICON.check} className="text-prx" />}
                </button>
              ))}
              <div className="mx-1 my-1.5 h-px bg-bd" />
              <div className="px-2.5 pb-1 pt-1 text-[11.5px] font-semibold uppercase tracking-[.06em] text-tx3">Store type</div>
              {KIND_LIST.map(([k, t, s, sw]) => (
                <button key={k} role="menuitemradio" aria-checked={theme.kind === k} onClick={() => { applyKind(k); close(); }}
                  className={`${itemCls} ${theme.kind === k ? "bg-sf3" : ""}`}>
                  <span className="h-7 w-7 flex-none rounded-lg border border-bd2" style={{ background: sw }} />
                  <span className="flex min-w-0 flex-1 flex-col"><span className="text-[13.5px] text-tx1">{t}</span><span className="text-[12px] text-tx2">{s}</span></span>
                  {theme.kind === k && <Icon d={ICON.check} className="text-prx" />}
                </button>
              ))}
              <div className="mx-1 my-1.5 h-px bg-bd" />
              <button role="menuitem" onClick={() => go("/brand")} className={itemCls}>
                <Icon d="M3 3h18v18H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21" size={17} className="text-tx2" />Brand studio…
              </button>
            </div>
          )}
        </div>

        <Link href="/notifications" aria-label="Notifications"
          className="relative grid h-[38px] w-[38px] flex-none place-items-center rounded-lg text-tx2 transition-colors hover:bg-sf3 hover:text-tx1">
          <Icon d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" size={19} />
          <span className="absolute right-[3px] top-1 grid h-[17px] min-w-[17px] place-items-center rounded-full border-2 border-white bg-dg px-[3px] text-[10.5px] font-bold text-white">5</span>
        </Link>

        <UserMenu />
      </div>
    </header>
  );
}
