"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  const signOut = async () => {
    await fetch("/api/session", { method: "DELETE" });
    router.replace("/login");
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={ref} className="relative z-50">
      {/* Trigger button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        className={`flex h-[42px] flex-none items-center gap-2.5 rounded-[10px] border-0 px-1.5 transition-colors ${open ? "bg-sf2" : "bg-transparent hover:bg-sf2"}`}
      >
        {/* Avatar */}
        <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-prs text-[13px] font-bold text-prx">
          KF
        </span>
        {/* Name + role */}
        <span className="hidden flex-col items-start leading-[1.2] lg:flex">
          <span className="text-[13.5px] font-semibold text-tx1">Kiara F.</span>
          <span className="text-[12px] text-tx2">Owner · Super Admin</span>
        </span>
        {/* Chevron */}
        <svg width={13} height={13} viewBox="0 0 24 24" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
          className={`flex-none stroke-tx3 transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div role="menu" className="ev-in absolute right-0 top-[50px] w-[290px] overflow-hidden rounded-xl border border-bd2 bg-menu p-1.5 shadow-lg backdrop-blur-xl">
          {/* Profile header */}
          <div className="mb-1.5 border-b border-bd px-2.5 pb-3 pt-2">
            <div className="text-[14px] font-semibold text-tx1">Kiara Fernandes</div>
            <div className="mt-0.5 truncate text-[12.5px] text-tx2">kiara@fallensaints.in · Owner</div>
          </div>

          {/* Nav items */}
          <Link role="menuitem" href="/" onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-[14px] text-tx no-underline transition-colors hover:bg-sf3 hover:no-underline">
            <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="stroke-tx2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Dashboard
          </Link>
          <Link role="menuitem" href="/settings" onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-[14px] text-tx no-underline transition-colors hover:bg-sf3 hover:no-underline">
            <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="stroke-tx2">
              <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
            </svg>
            Store settings
          </Link>

          <div className="my-1.5 h-px bg-bd" />

          {/* Sign out */}
          <button role="menuitem" onClick={signOut}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left text-[14px] text-tx no-underline transition-colors hover:bg-sf3 hover:no-underline">
            <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="stroke-tx2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1={21} y1={12} x2={9} y2={12} />
            </svg>
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
