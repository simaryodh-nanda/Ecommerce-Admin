"use client";
import { useRouter } from "next/navigation";
import { CATALOG } from "@/lib/catalog";
import { COUPONS, CUSTOMERS } from "@/lib/store-data";
import { ask, toast } from "@/lib/ui-store";
import { openQuick } from "@/components/quick-create";
import { openDialog } from "@/components/list-dialogs";

// Per-screen button behaviour, matched to the design (toasts, confirms, dialogs and routes are the design's).
export type RowCtx = { key: string; text: string; index: number; remove: () => void };
export type ListHelpers = { exportCsv: (name: string) => number; count: number; removeKeys: (keys: string[]) => void };
export type Behavior = {
  act?: (label: string) => boolean | void;
  rowAct?: (tip: string, r: RowCtx) => void;
  open?: (r: RowCtx) => void;
  link?: (r: RowCtx) => void;
  bulkExport?: (n: number) => void;
  bulkDelete?: (rows: RowCtx[]) => void;
  bulk?: [string, (rows: RowCtx[]) => void, boolean?][];
};

const productId = (name: string) => CATALOG.find((p) => p.name === name)?.id;
const customerId = (name: string) => CUSTOMERS.find((c) => c.name === name)?.id;
const orderNo = (s: string) => s.match(/FS-\d+/)?.[0] ?? s.match(/\d{5}/)?.[0];
const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;

export function useBehavior(title: string, h: ListHelpers): Behavior {
  const router = useRouter();
  const exp = (msg: (n: number) => string) => () => { const n = h.exportCsv(title); toast(msg(n)); return true; };

  switch (title) {
    case "Products": {
      const del = (rows: RowCtx[]) => {
        const one = rows.length === 1;
        ask({
          title: one ? `Delete “${rows[0].key}”?` : `Delete ${rows.length} products?`,
          body: `${one ? "It" : "They"} will be removed from the storefront and this list. Past orders and invoices keep their details. This can’t be undone.`,
          cta: one ? "Delete product" : "Delete products",
          ok: () => { rows.forEach((r) => r.remove()); toast(one ? `${rows[0].key} deleted.` : `${rows.length} products deleted.`); },
        });
      };
      return {
        act: (l) => {
          if (l === "Import") { openDialog({ k: "import" }); return true; }
          if (l === "Export CSV") { const n = h.exportCsv(title); toast(`Exported ${n} products (${n * 4 - 2} variants) to CSV.`); return true; }
          if (l === "Add product") { router.push("/products/new"); return true; }
        },
        rowAct: (tip, r) => {
          const id = productId(r.key);
          if (tip === "Edit") router.push(`/products/new?edit=${id}`);
          if (tip === "Duplicate") { router.push(`/products/new?copy=${id}`); toast("Copied as a draft with zero stock. Rename it and save."); }
          if (tip === "Delete") del([r]);
        },
        open: (r) => { const id = productId(r.key); if (id) router.push(`/products/${id}`); },
        bulk: [
          ["Set active", (rs) => toast(`${plural(rs.length, "product")} set to Active.`)],
          ["Set inactive", (rs) => toast(`${plural(rs.length, "product")} set to Inactive.`)],
          ["Export selected", () => { const n = h.exportCsv(title); toast(`Exported ${n} products (${n * 4 - 2} variants) to CSV.`); }],
          ["Delete", del, true],
        ],
      };
    }
    case "Categories":
      return {
        act: (l) => { if (l === "Add category") { openDialog({ k: "category" }); return true; } },
        rowAct: (tip, r) => {
          if (tip === "View products") router.push(`/products?cat=${encodeURIComponent(r.key)}`);
          if (tip === "Edit category") openDialog({ k: "category", name: r.key, text: r.text });
          if (tip === "Delete category") {
            const n = CATALOG.filter((p) => p.cat === r.key).length;
            if (n) toast(`Move the ${n} products in ${r.key} to another category first.`, "info");
            else ask({ title: `Delete “${r.key}”?`, body: "It has no products, so nothing else changes. This can’t be undone.", cta: "Delete category", ok: () => { r.remove(); toast("Category deleted."); } });
          }
        },
        open: (r) => router.push(`/products?cat=${encodeURIComponent(r.key)}`),
      };
    case "Inventory":
      return {
        act: (l) => {
          if (l === "Export CSV") return exp(() => "Inventory exported to CSV.")();
          if (l === "Adjust stock") { openDialog({ k: "adjust" }); return true; }
        },
        rowAct: (tip, r) => {
          const size = r.text.match(/\b(XXL|XL|S|M|L|One size)\b/)?.[0] ?? "OS";
          if (tip === "Add 10") toast(`Added 10 × ${r.key} (${size}).`);
          if (tip === "Adjust stock") openDialog({ k: "adjust", name: r.key, text: r.text });
        },
        bulk: [["Restock selected", (rs) => toast(`Added 10 units to ${plural(rs.length, "variant")}.`)]],
        open: (r) => { const id = productId(r.key); if (id) router.push(`/products/${id}`); },
      };
    case "Orders":
      return {
        act: (l) => {
          if (l === "Export CSV") return exp((n) => `Exported ${n} orders to CSV.`)();
          if (l === "Print") { window.print(); return true; }
          if (l === "Create order") { openQuick("order"); return true; }
        },
        rowAct: (tip, r) => {
          if (tip === "View order") router.push(`/orders/${orderNo(r.key)}`);
          if (tip === "Packing slip") openDialog({ k: "slip", name: orderNo(r.key) ?? r.key, text: r.text });
        },
        open: (r) => router.push(`/orders/${orderNo(r.key)}`),
        bulk: [["Update status", (rs) => toast(`${plural(rs.length, "order")} marked as Confirmed.`)], ["Export selected", () => { exp((n) => `Exported ${n} orders to CSV.`)(); }]],
      };
    case "Shopping carts":
      return {
        rowAct: (tip, r) => {
          if (tip === "View cart") openDialog({ k: "cart", name: r.key, text: r.text });
          if (tip === "Contact customer") openDialog({ k: "email", name: r.text.match(/[A-Z][a-z]+ [A-Z][a-z]+/)?.[0] ?? "customer", text: r.text });
        },
        open: (r) => openDialog({ k: "cart", name: r.key, text: r.text }),
      };
    case "Customers":
      return {
        act: (l) => {
          if (l === "Export CSV") return exp((n) => `Exported ${n} customers to CSV.`)();
          if (l === "Add customer") { openQuick("customer"); return true; }
        },
        rowAct: (tip, r) => {
          const id = customerId(r.key);
          if (tip === "View customer") router.push(`/customers/${id}`);
          if (tip === "Edit customer" && id != null) openQuick("customer", { editId: id });
        },
        open: (r) => { const id = customerId(r.key); if (id != null) router.push(`/customers/${id}`); },
        bulk: [["Export selected", () => { exp((n) => `Exported ${n} customers to CSV.`)(); }]],
      };
    case "Discounts & coupons":
      return {
        act: (l) => { if (l === "Create coupon") { openQuick("coupon"); return true; } },
        rowAct: (tip, r) => {
          const c = COUPONS.find((x) => x.code === r.key);
          if (tip === "Edit coupon" && c) openQuick("coupon", { code: c.code });
          if (tip === "Activate" || tip === "Deactivate") toast(`${r.key}${tip === "Deactivate" ? " deactivated. Customers can’t use it now." : " activated."}`);
          if (tip === "Delete coupon") ask({ title: `Delete ${r.key}?`, body: "Customers won’t be able to use it. Orders that already used it keep their discount. This can’t be undone.", cta: "Delete coupon", ok: () => { r.remove(); toast(`${r.key} deleted.`); } });
        },
        open: (r) => { if (COUPONS.some((x) => x.code === r.key)) openQuick("coupon", { code: r.key }); },
      };
    case "Invoices":
      return {
        act: (l) => (l === "Export CSV" ? exp(() => "Invoices exported to CSV.")() : undefined),
        rowAct: (tip, r) => {
          const email = r.text.match(/[\w.]+@[\w.]+/)?.[0] ?? "the customer";
          if (tip === "View invoice") router.push(`/invoices/${encodeURIComponent(r.key)}`);
          if (tip === "Send invoice") toast(`${r.key} marked as sent to ${email}. Prototype: no email is actually sent.`, "info");
          if (tip === "Mark as paid") toast(`${r.key} marked as paid.`);
        },
        open: (r) => router.push(`/invoices/${encodeURIComponent(r.key)}`),
      };
    case "Payments & transactions":
      return {
        act: (l) => (l === "Export CSV" ? exp(() => "Transactions exported to CSV.")() : undefined),
        open: (r) => { const n = orderNo(r.text); if (n) router.push(`/orders/${n}`); },
      };
    case "Shipping & delivery":
      return {
        rowAct: (tip, r) => {
          const no = orderNo(r.text) ?? r.key;
          if (tip === "Edit tracking") openDialog({ k: "track", name: no, text: r.text });
          if (tip === "Add tracking & ship") openDialog({ k: "track", name: no, text: r.text, ship: true });
          if (tip === "Packing slip") openDialog({ k: "slip", name: no, text: r.text });
          if (tip === "Shipment history") openDialog({ k: "history", name: no, text: r.text });
          if (tip === "Approve") toast(`${r.key} approved. Return label is a demo — share pickup details with the customer.`);
          if (tip === "Reject") ask({ title: `Reject ${r.key}?`, body: "The customer will be told their return wasn’t accepted. Add the reason in the order notes.", cta: "Reject return", ok: () => toast(`${r.key} rejected.`) });
        },
        link: (r) => { const n = orderNo(r.text); if (n) router.push(`/orders/${n}`); },
        open: (r) => {
          const n = orderNo(r.text); if (!n) return;
          if (/Not shipped|Awaiting pickup/.test(r.text)) openDialog({ k: "track", name: n, text: r.text, ship: true });
          else if (/^RMA-/.test(r.key)) router.push(`/orders/${n}`);
          else openDialog({ k: "history", name: n, text: r.text });
        },
      };
    case "Staff & roles":
      return {
        act: (l) => { if (l === "Invite staff") { openQuick("staff"); return true; } },
        rowAct: (tip, r) => {
          if (tip === "Change role") openQuick("staff", { name: r.key, text: r.text });
          if (tip === "Remove") ask({ title: `Remove ${r.key}?`, body: "They lose access immediately. Their name stays on past activity like notes and stock changes.", cta: "Remove member", ok: () => { r.remove(); toast(`${r.key} removed.`); } });
          if (tip === "Suspend access") toast(`${r.key} can no longer sign in.`);
          if (tip === "Reactivate") toast(`${r.key} can sign in again.`);
          if (tip === "Resend invite") toast(`Invite to ${r.text.match(/[\w.]+@[\w.]+/)?.[0] ?? r.key} logged as resent. Prototype: no email is sent.`, "info");
        },
      };
  }
  return { act: (l) => (/export/i.test(l) ? exp((n) => `Exported ${plural(n, "row")} to CSV.`)() : undefined) };
}
