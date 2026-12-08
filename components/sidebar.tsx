"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/data";
import { useBrand } from "@/lib/brand";

const ITEM_ICONS: Record<string, string> = {
  Dashboard:              "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  "Chat assistant":       "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  Calendar:               "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  Products:               "M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8",
  Categories:             "M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01",
  Inventory:              "M12 2l10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5",
  Orders:                 "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
  "Shopping carts":       "M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM20 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6",
  Customers:              "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  Reviews:                "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z",
  "Online store":         "M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-6h6v6",
  "Discounts & coupons":  "M19 5L5 19M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  Promotions:             "M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1zM16 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13",
  "Abandoned carts":      "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
  "Marketing campaigns":  "M22 2L11 13M22 2l-7 20-4-9-9-4z",
  Payments:               "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2 10h20M6 15h4",
  Transactions:           "M7 16V4M3 8l4-4 4 4M17 8v12M21 16l-4 4-4-4",
  Invoices:               "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5",
  Refunds:                "M3 7v6h6M3 13a9 9 0 1 0 3-7.7L3 8",
  Shipping:               "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  "Delivery management":  "M12 22s8-7 8-13a8 8 0 0 0-16 0c0 6 8 13 8 13zM12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  "Returns & exchanges":  "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3",
  "Sales reports":        "M3 3v18h18M8 17v-6M13 17V7M18 17v-4",
  "Product reports":      "M22 7l-8.5 8.5-5-5L2 17M16 7h6v6",
  "Customer reports":     "M21.2 15.9A10 10 0 1 1 8 2.8M22 12A10 10 0 0 0 12 2v10z",
  "Revenue reports":      "M6 3h12M6 8h12M6 13l8.5 8M6 13h3a5 5 0 0 0 0-10",
  "Staff & roles":        "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  "Brand studio":         "M3 3h18v18H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21",
  "Store settings":       "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
  Notifications:          "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",
  "Help & support":       "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
};

const GROUP_ICONS: Record<string, string> = {
  Overview:            "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  "Store management":  "M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-6h6v6",
  "Sales & marketing": "M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1zM16 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13",
  Finance:             "M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 14h.01M18 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2",
  Fulfillment:         "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  Analytics:           "M3 3v18h18M8 17v-6M13 17V7M18 17v-4",
  Administration:      "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
};

function Icon({ d, size = 16, className = "" }: { d: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${className}`}>
      <path d={d} />
    </svg>
  );
}

// Height-animated show/hide: rows go 0fr → 1fr so the rail grows smoothly instead of jumping.
function Reveal({ show, children, className = "" }: { show: boolean; children: ReactNode; className?: string }) {
  return (
    <div inert={!show} className={`grid flex-none transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${show ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"} ${className}`}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

const FADE = "animate-[sbFade_.24s_ease-out_.06s_both] motion-reduce:animate-none";

export function Sidebar({ pinned }: { pinned: boolean }) {
  const pathname = usePathname();
  const isCur = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
  const [hover, setHover] = useState(false);
  // Section whose pages show in the sidebar's second column. `shown` lingers while the column animates closed.
  const [sec, setSec] = useState<string | null>(null);
  const [shown, setShown] = useState<string | null>(null);
  const full = pinned || hover;
  const two = full && !!sec;
  const { brand } = useBrand();
  const initials = brand.name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase() || "FS";

  // Hover intent: short delay to open, longer to close, so brushing past or slipping off the edge doesn't flicker it.
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inside = useRef(false);
  const setHoverSoon = (v: boolean) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setHover(v), v ? 90 : 280);
  };
  // Section hover intent: open after a short pause; switching between sections once one is open is quicker.
  const secTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Menu aim: while a column is open and the pointer is heading right (towards it), sections it crosses wait longer.
  const lastX = useRef(0); const dx = useRef(0);
  const hoverSec = (t: string | null) => {
    if (secTimer.current) clearTimeout(secTimer.current);
    if (t) secTimer.current = setTimeout(() => setSec(t), !sec ? 200 : dx.current > 0 ? 420 : 120);
  };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); if (secTimer.current) clearTimeout(secTimer.current); }, []);
  useEffect(() => { if (sec) setShown(sec); else { const t = setTimeout(() => setShown(null), 300); return () => clearTimeout(t); } }, [sec]);
  useEffect(() => { if (!full) setSec(null); }, [full]);
  useEffect(() => { setSec(null); }, [pathname]);

  const col = shown ? NAV.find((g) => g.t === shown) : undefined;
  const W = full ? (two ? "w-[476px]" : "w-64") : "w-[76px]";

  return (
    <aside
      aria-label="Sidebar"
      onMouseEnter={() => { inside.current = true; setHoverSoon(true); }}
      onMouseLeave={() => { inside.current = false; setHoverSoon(false); }}
      onMouseMoveCapture={(e) => { dx.current = e.clientX - lastX.current; lastX.current = e.clientX; }}
      onFocus={() => { if (timer.current) clearTimeout(timer.current); setHover(true); }}
      onBlur={(e) => { if (!inside.current && !e.currentTarget.contains(e.relatedTarget as Node)) setHoverSoon(false); }}
      onKeyDown={(e) => { if (e.key === "Escape" && sec) setSec(null); }}
      className={`glass-sb fixed left-[var(--sbo)] top-1/2 z-50 hidden max-h-[calc(100vh/var(--z)-180px)] -translate-y-1/2 overflow-hidden rounded-[var(--sbr)] border border-transparent text-sbt transition-[width,box-shadow] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none lg:flex ${W}`}
    >
      {/* Column 1: brand, sections, user */}
      <div className={`flex min-h-0 flex-none flex-col transition-[width] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${full ? "w-64" : "w-[76px]"}`}>
        <div className="flex min-h-16 flex-none items-center gap-3 overflow-hidden px-[21px]">
          {full && brand.style === "patch" ? (
            <span className={`brand-patch my-1.5 flex-1 ${FADE}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {brand.logo ? <img src={brand.logo} alt={brand.name} className="mx-auto block max-h-[34px] max-w-full object-contain" /> : brand.name.toUpperCase()}
            </span>
          ) : (
            <>
              <div className="grid h-[34px] w-[34px] flex-none place-items-center overflow-hidden rounded-full bg-hl text-[17px] font-extrabold tracking-[.02em] text-white [font-stretch:62%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {brand.logo ? <img src={brand.logo} alt="" className="h-full w-full object-cover" /> : initials}
              </div>
              {full && (
                <div className={`flex min-w-0 flex-col whitespace-nowrap leading-[1.05] ${FADE}`}>
                  <span className="truncate font-display text-[21px] font-extrabold uppercase tracking-[.01em] text-sbh [font-stretch:62%]">{brand.name}</span>
                  <span className="mt-[3px] text-[12px] text-sbm">Store admin</span>
                </div>
              )}
            </>
          )}
        </div>

        <Reveal show={full}>
          <div className="mx-2.5 mb-1.5 flex w-[236px] items-center gap-2 rounded-[18px] bg-sbhv px-2.5 py-2">
            <span className="relative h-2 w-2 flex-none"><span className="a-live absolute inset-0 rounded-full bg-ok" /></span>
            <span className="flex min-w-0 flex-1 flex-col leading-[1.2]">
              <span className="text-[12px] font-medium text-sbh">Store is live</span>
              <span className="truncate text-[11px] text-sbm">fallensaints.in</span>
            </span>
            <button aria-label="View storefront"
              className="inline-flex h-[26px] flex-none cursor-pointer items-center gap-[5px] rounded-[13px] border-0 bg-sba px-2.5 text-[11.5px] font-medium text-sbh transition-colors hover:bg-sbact hover:text-sbactc">
              <Icon d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" size={12} />
              Visit
            </button>
          </div>
        </Reveal>

        <nav aria-label="Main" className={`sb-nav min-h-0 flex-1 overflow-y-auto overflow-x-hidden pb-3 pt-1 [scrollbar-width:none] ${full ? "px-2.5" : "rail px-2"}`}>
          {NAV.map((g) => {
            const active = g.items.some((it) => isCur(it.href));
            const open = two && sec === g.t;
            return (
              <div key={g.t} className="pt-1">
                <button
                  aria-expanded={open} aria-controls={open ? "sb-col" : undefined} title={full ? undefined : g.t}
                  onMouseEnter={() => { if (full) hoverSec(g.t); }}
                  onMouseLeave={() => hoverSec(null)}
                  onMouseMove={() => { if (sec && sec !== g.t && dx.current <= 0) hoverSec(g.t); }}
                  onClick={() => { if (timer.current) clearTimeout(timer.current); hoverSec(null); setHover(true); setSec(open ? null : g.t); }}
                  className={`relative flex h-11 cursor-pointer items-center gap-2.5 border-0 text-left text-[13.5px] font-semibold transition-colors duration-200 ${
                    full ? "w-full justify-start rounded-[22px] px-3" : "mx-auto w-11 justify-center rounded-full px-0"
                  } ${open ? "bg-sbact text-sbactc" : active ? "bg-prs text-prx shadow-sbsub" : "bg-transparent text-sbt hover:bg-sbhv hover:text-sbh"}`}
                >
                  <span className={`grid h-8 w-8 flex-none place-items-center rounded-full ${full ? "-ml-[7px]" : ""}`}><Icon d={GROUP_ICONS[g.t]} size={17} /></span>
                  {full && (
                    <>
                      <span className={`min-w-0 flex-1 truncate ${FADE}`}>{g.t}</span>
                      {g.badge && <span className={`grid h-5 min-w-5 place-items-center rounded-[10px] px-1.5 text-[11px] font-bold ${open ? "bg-white/20 text-sbactc" : "bg-sba text-sbh"} ${FADE}`}>{g.badge}</span>}
                      <Icon d="M9 18l6-6-6-6" size={15} className={`opacity-60 transition-transform duration-200 ${open ? "translate-x-0.5 opacity-100" : ""} ${FADE}`} />
                    </>
                  )}
                  {!full && g.badge && <span aria-hidden="true" className="absolute right-[5px] top-[5px] h-2 w-2 rounded-full bg-dg shadow-[0_0_0_2px_var(--color-sb)]" />}
                </button>
              </div>
            );
          })}
        </nav>

        <Reveal show={full}>
          <div className="mx-2.5 mb-2.5 mt-1 flex w-[236px] items-center gap-2.5 rounded-[20px] bg-sbhv px-3 py-2.5">
            <div className="grid h-8 w-8 flex-none place-items-center rounded-full bg-hl text-[12.5px] font-bold text-white">KF</div>
            <div className="min-w-0 leading-[1.25]">
              <div className="text-[13px] font-semibold text-sbh">Kiara Fernandes</div>
              <div className="truncate text-[11.5px] text-sbm">Owner · Super Admin</div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Column 2: the chosen section's pages — same panel, same background */}
      <div id="sb-col" role="group" aria-label={col?.t} inert={!two}
        className={`flex min-h-0 w-[220px] flex-none flex-col border-l border-sbb py-3 pl-2.5 pr-3 transition-opacity duration-200 ${two ? "opacity-100 delay-75" : "opacity-0"}`}>
        {col && (
          <>
            <div className="flex min-h-[42px] flex-none items-center gap-2 px-3">
              <span className="min-w-0 flex-1 truncate text-[11.5px] font-semibold uppercase tracking-[.08em] text-sbm">{col.t}</span>
              {col.badge && <span className="grid h-5 min-w-5 place-items-center rounded-[10px] bg-sba px-1.5 text-[11px] font-bold text-sbh">{col.badge}</span>}
            </div>
            <div key={col.t} className="flex min-h-0 flex-col gap-px overflow-y-auto [scrollbar-width:none]">
              {col.items.map((it, i) => {
                const on = isCur(it.href);
                return (
                  <Link key={it.href} href={it.href} aria-current={on ? "page" : undefined}
                    style={{ animationDelay: `${i * 25}ms` }}
                    className={`flex h-[38px] w-full flex-none items-center gap-2.5 rounded-[19px] px-3 text-[13px] no-underline transition-colors duration-200 hover:no-underline animate-[sbFade_.22s_ease-out_both] motion-reduce:animate-none ${
                      on ? "bg-prs font-semibold text-prx shadow-sbsub" : "font-medium text-sbt hover:bg-sbhv hover:text-sbh"
                    }`}>
                    <Icon d={ITEM_ICONS[it.t]} size={16} />
                    <span className="min-w-0 flex-1 truncate">{it.t}</span>
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
