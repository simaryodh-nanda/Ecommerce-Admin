"use client";
import { useState } from "react";
import { toast } from "@/lib/ui-store";

type Access = "Full" | "View" | "No access";
const AREAS = ["Dashboard", "Products", "Inventory", "Orders", "Carts", "Customers", "Marketing", "Finance", "Shipping", "Reports", "Staff", "Settings"];
const F = "Full", V = "View", N = "No access";
const ROLES: { t: string; n: number; s: string; a: Access[] }[] = [
  { t: "Super Admin", n: 1, s: "Everything, including staff, roles and store settings.", a: [F, F, F, F, F, F, F, F, F, F, F, F] },
  { t: "Store Admin", n: 1, s: "Runs the store day to day. Can view staff but not change roles.", a: [F, F, F, F, F, F, F, F, F, F, V, F] },
  { t: "Order Manager", n: 1, s: "Orders, carts and shipping. No finance or settings.", a: [V, V, V, F, F, V, N, N, F, V, N, N] },
  { t: "Product Manager", n: 1, s: "Catalogue and stock. No financial data.", a: [V, F, F, V, N, N, V, N, N, V, N, N] },
  { t: "Inventory Manager", n: 1, s: "Stock levels and adjustments. Read-only orders.", a: [V, V, F, V, N, N, N, N, V, V, N, N] },
  { t: "Finance Manager", n: 1, s: "Payments, invoices, refunds and reports.", a: [V, N, N, V, N, V, V, F, N, F, N, N] },
  { t: "Support Staff", n: 2, s: "Customer records and notes. Read-only orders.", a: [V, V, N, V, V, F, N, N, V, N, N, N] },
];
const NEXT: Record<Access, Access> = { Full: "View", View: "No access", "No access": "Full" };
const CLS: Record<Access, string> = { Full: "bg-oks text-okt", View: "bg-infos text-infot", "No access": "bg-nts text-ntt" };

export function RolePermissions() {
  const [roles, setRoles] = useState(ROLES);
  const cycle = (r: number, c: number) => setRoles((all) => all.map((x, i) => (i === r ? { ...x, a: x.a.map((v, j) => (j === c ? NEXT[v] : v)) } : x)));
  return (
    <section className="a-up glass stitch overflow-hidden rounded-[20px]">
      <div className="relative z-[2] px-5 pb-3 pt-4">
        <h2 className="m-0 text-[15px] font-medium text-tx1">Role permissions</h2>
        <p className="m-0 mt-0.5 text-[13px] text-tx2">Click a cell to change a role’s access. Super Admin always has full access.</p>
      </div>
      <div className="relative z-[2] overflow-x-auto">
        <table className="min-w-[1100px]">
          <thead>
            <tr>
              <th className="border-y border-bd bg-sf2 px-5 py-2.5 text-left text-[11.5px] font-semibold uppercase tracking-[.06em] text-tx2">Role</th>
              {AREAS.map((a) => <th key={a} className="whitespace-nowrap border-y border-bd bg-sf2 px-1.5 py-2.5 text-center text-[12px] font-medium text-tx2">{a}</th>)}
            </tr>
          </thead>
          <tbody>
            {roles.map((r, ri) => (
              <tr key={r.t}>
                <td className="w-[300px] border-b border-bd px-5 py-2.5 align-middle">
                  <div className="text-[14px] text-tx1">{r.t} <span className="text-[12.5px] text-tx2">· {r.n}</span></div>
                  <div className="text-[12.5px] text-tx2">{r.s}</div>
                </td>
                {r.a.map((v, ci) => (
                  <td key={ci} className="border-b border-bd px-1 py-2.5 text-center">
                    <button aria-label={`${r.t} — ${AREAS[ci]}: ${v}`} onClick={() => (ri === 0 ? toast("Super Admin always has full access.", "info") : cycle(ri, ci))}
                      className={`h-7 w-[68px] whitespace-nowrap rounded-lg border-0 text-[12px] font-medium transition-[filter] ${ri === 0 ? "cursor-default" : "cursor-pointer hover:brightness-95"} ${CLS[v]}`}>{v}</button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
