import Link from "next/link";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_560px]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-sb p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-pr text-sm font-bold">FS</div>
          <div>
            <div className="text-lg font-bold tracking-wide">FALLEN SAINTS</div>
            <div className="text-sbt text-xs">Store admin</div>
          </div>
        </div>

        <div className="max-w-md">
          <h2 className="m-0 text-[32px] font-bold leading-tight">Run your store from one calm place.</h2>
          <p className="text-sbt mt-3 text-base">Orders, inventory, drops and payments — everything the team needs, one sign-in away.</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {[
              ["454", "Orders this month"],
              ["₹10.28 L", "Revenue"],
              ["1,286", "Customers"],
              ["14", "Products"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="text-xl font-bold">{v}</div>
                <div className="text-sbm text-xs">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-sbm text-xs">© 2026 Fallen Saints. Authorised staff only.</div>
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-pr/30 blur-3xl" />
      </aside>

      <main className="flex items-center justify-center bg-sf px-6 py-10">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-pr text-xs font-bold text-white">FS</div>
            <span className="font-bold text-tx1">FALLEN SAINTS</span>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}

export function AuthSwitch({ mode }: { mode: "login" | "signup" }) {
  return (
    <p className="mt-8 text-center text-tx2">
      {mode === "login" ? "New to the admin panel? " : "Already have an account? "}
      <Link href={mode === "login" ? "/signup" : "/login"} className="font-semibold text-pr hover:underline">
        {mode === "login" ? "Create account" : "Sign in"}
      </Link>
    </p>
  );
}
