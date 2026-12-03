"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const signOut = async () => {
    await fetch("/api/session", { method: "DELETE" });
    router.replace("/login");
  };
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        className="grid h-9 w-9 place-items-center rounded-full bg-prs text-xs font-bold text-pr focus-visible:outline-2 focus-visible:outline-pr"
      >
        KF
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-11 z-50 w-60 overflow-hidden rounded-xl border border-bd bg-white shadow-lg">
          <div className="border-b border-bd px-4 py-3">
            <div className="font-semibold text-tx1">Kiara F.</div>
            <div className="truncate text-xs text-tx2">kiara@fallensaints.in</div>
          </div>
          <Link role="menuitem" href="/" onClick={() => setOpen(false)} className="block px-4 py-2.5 text-tx hover:bg-nts">Dashboard</Link>
          <button role="menuitem" onClick={signOut} className="block w-full border-t border-bd px-4 py-2.5 text-left font-semibold text-dgt hover:bg-dgs">Sign out</button>
        </div>
      )}
    </div>
  );
}
