import Link from "next/link";
import { Lamp } from "@/components/lamp";

const STATS = [
  { v: "21", l: "Orders · last 30 days", tone: "" },
  { v: "₹10.28 L", l: "Revenue · ↑ 14.4%", tone: "" },
  { v: "3", l: "Pending", tone: "bg-[color-mix(in_srgb,var(--color-dg)_14%,var(--color-sf))]" },
  { v: "9", l: "Delivered", tone: "bg-[color-mix(in_srgb,var(--color-ok)_14%,var(--color-sf))]" },
];

export function AuthLayout({ children }: { children: React.ReactNode }) {

  return (
    <div className="grid min-h-[calc(100vh/var(--z))] gap-3 p-3 lg:grid-cols-[minmax(0,1fr)_520px]">
      <Lamp />

      <aside className="glass stitch relative hidden flex-col justify-between overflow-hidden rounded-[30px] p-12 pl-20 lg:flex">
        <div className="relative z-[2] flex items-center gap-3">
          <div className="grid h-[38px] w-[38px] place-items-center rounded-full bg-hl text-[17px] font-extrabold tracking-[.02em] text-white [font-stretch:62%]">FS</div>
          <div className="flex flex-col leading-[1.05]">
            <span className="font-display text-[22px] font-extrabold uppercase tracking-[.01em] text-tx1 [font-stretch:62%]">Fallen Saints</span>
            <span className="mt-[3px] text-[12px] text-tx2">Store admin</span>
          </div>
        </div>

        <div className="relative z-[2] max-w-[520px]">
          <span className="inline-flex h-8 items-center gap-[7px] rounded-2xl border border-bd bg-sf px-3 text-[12.5px] font-bold text-tx1">
            <span className="a-live h-2 w-2 rounded-full bg-ok" />
            Store is live · fallensaints.in
          </span>
          <h1 className="mb-0 mt-5 text-[40px] leading-[1.1] text-tx1">Run your store from one calm place.</h1>
          <p className="mt-3 text-[15px] text-tx2">Orders, inventory, drops and payments — everything the team needs, one sign-in away.</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {STATS.map((s, i) => (
              <div key={s.l} className={`kt ev-in cursor-default flex-col items-start gap-0.5 ${s.tone || "bg-sf"}`} style={{ animationDelay: `${i * 60}ms` }}>
                <span className="kt-stitch" aria-hidden="true" />
                <span className="relative text-[22px] font-medium tracking-[-.02em] text-tx1">{s.v}</span>
                <span className="relative text-[12px] text-tx2">{s.l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-[2] text-[12px] text-tx3">© 2026 Fallen Saints. Authorised staff only.</div>
        <div aria-hidden className="r-sweep pointer-events-none absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full opacity-60" />
      </aside>

      <main className="glass stitch relative flex items-center justify-center rounded-[30px] px-8 py-10">
        <div className="relative z-[2] w-full max-w-[380px]">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-hl text-xs font-bold text-white">FS</div>
            <span className="font-display font-extrabold uppercase text-tx1 [font-stretch:62%]">Fallen Saints</span>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}

export function AuthSwitch({ mode }: { mode: "login" | "signup" }) {

  return (
    <p className="mt-8 text-center text-[13px] text-tx2">
      {mode === "login" ? "New to the admin panel? " : "Already have an account? "}
      <Link href={mode === "login" ? "/signup" : "/login"} className="font-semibold text-prx hover:underline">
        {mode === "login" ? "Create account" : "Sign in"}
      </Link>
    </p>
  );
}
