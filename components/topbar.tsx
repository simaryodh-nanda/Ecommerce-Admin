import { UserMenu } from "@/components/user-menu";

export function Topbar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-bd bg-white px-6">
      <button
        onClick={onToggle}
        aria-label={collapsed ? "Expand menu" : "Collapse menu"}
        aria-expanded={!collapsed}
        className="hidden h-10 w-10 place-items-center rounded-lg text-tx2 hover:bg-nts lg:grid"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
      <span className="text-sm font-semibold text-tx1">Home</span>
      <div className="ml-auto flex items-center gap-3">
        <div className="hidden h-10 w-72 items-center gap-2 rounded-lg border border-bd bg-sf2 px-3 text-sm text-tx2 sm:flex">
          <span className="flex-1">Search orders, products, customers</span>
          <kbd className="rounded border bg-white px-1.5 text-xs">/</kbd>
        </div>
        <button className="h-10 rounded-lg bg-pr px-4 text-sm font-semibold text-white">+ Create</button>
        <div className="relative grid h-10 w-10 place-items-center rounded-lg text-tx2" aria-label="Notifications">
          🔔<span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-dg px-1 text-[10px] font-bold text-white">5</span>
        </div>
        <UserMenu />
      </div>
    </header>
  );
}
