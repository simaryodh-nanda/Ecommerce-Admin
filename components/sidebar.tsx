"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/data";

// Items that have a real page; everything else is still a placeholder.
const ROUTES: Record<string, string> = { Dashboard: "/", Customers: "/users" };

export function Sidebar({ collapsed }: { collapsed: boolean }) {
  const pathname = usePathname();
  return (
    <aside
      aria-label="Sidebar"
      className={`fixed inset-y-0 left-0 z-50 hidden flex-col bg-sb text-sbt transition-[width] duration-200 lg:flex ${collapsed ? "w-[76px]" : "w-64"}`}
    >
      <div className="flex h-16 flex-none items-center gap-3 px-5">
        <div className="grid h-[34px] w-[34px] place-items-center rounded-[9px] bg-pr text-[15px] font-extrabold text-white">FS</div>
        <div className={`flex-col leading-none ${collapsed ? "hidden" : "flex"}`}>
          <span className="text-[17px] font-extrabold uppercase tracking-wide text-white">Fallen Saints</span>
          <span className="mt-1 text-xs text-sbm">Store admin</span>
        </div>
      </div>
      <nav aria-label="Main" className="flex-1 overflow-y-auto overflow-x-hidden px-3 pb-4">
        {NAV.map((g) => (
          <div key={g.t} className="pt-3">
            {collapsed ? (
              <div className="mx-2.5 mb-1.5 mt-1 border-t border-white/10" />
            ) : (
              <div className="px-2.5 pb-1.5 pt-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-sbm">{g.t}</div>
            )}
            <div className="flex flex-col gap-0.5">
              {g.items.map((it) => {
                const href = ROUTES[it];
                const cur = href !== undefined && pathname === href;
                return (
                  <Link
                    key={it}
                    href={href ?? "#"}
                    aria-current={cur ? "page" : undefined}
                    title={collapsed ? it : undefined}
                    className={`flex h-[38px] items-center gap-3 whitespace-nowrap rounded-lg px-2.5 text-sm ${collapsed ? "justify-center" : ""} hover:bg-white/5 hover:text-white ${cur ? "bg-white/10 font-semibold text-white" : ""}`}
                  >
                    {collapsed ? (
                      <span className="grid h-6 w-6 place-items-center rounded-md bg-white/10 text-xs font-bold">{it[0]}</span>
                    ) : (
                      <>
                        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
                        {it}
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
