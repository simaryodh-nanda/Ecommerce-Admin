"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CATALOG, thumb, type CatalogProduct } from "@/lib/catalog";
import { STATUS_BADGE, type OrderStatus } from "@/lib/orders";
import { ask, toast } from "@/lib/ui-store";
import { CARTS, CUSTOMERS, INR, ORDERS, fD, fDT, initials, orderById, orderTotals, priceOf, productById, variants, type Order } from "@/lib/store-data";
import { openDialog } from "@/components/list-dialogs";
import { openQuick } from "@/components/quick-create";
import { BTN, BTN_PR, FIELD } from "@/components/modal";

// Detail screens from the design: v_order, v_product, v_customer, v_invoice.
const Icon = ({ d, size = 16, className = "" }: { d: string; size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${className}`}><path d={d} /></svg>
);
const I = {
  back: "M15 18l-6-6 6-6", next: "M9 18l6-6-6-6", refresh: "M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15",
  print: "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z", file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8",
  undo: "M3 7v6h6M21 17a9 9 0 0 0-15-6.7L3 13", x: "M18 6 6 18M6 6l12 12", check: "M20 6 9 17l-5-5", mail: "M4 4h16v16H4zM22 6l-10 7L2 6",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
  edit: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z", plus: "M12 5v14M5 12h14", copy: "M20 9h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
  trash: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6", send: "M22 2 11 13M22 2l-7 20-4-9-9-4z", down: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3", bag: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
};
const PAY_BADGE: Record<string, string> = { Paid: "bg-oks text-okt", Unpaid: "bg-wns text-wnt", Pending: "bg-wns text-wnt", "Partially Paid": "bg-infos text-infot", Failed: "bg-dgs text-dgt", Refunded: "bg-nts text-ntt" };
const Pill = ({ t, cls }: { t: string; cls: string }) => <span className={`inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-[12px] font-semibold ${cls}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{t}</span>;
const Card = ({ title, right, children, className = "" }: { title: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) => (
  <section className={`a-up glass stitch overflow-hidden rounded-[20px] ${className}`}>
    <div className="relative z-[2] flex items-center justify-between gap-3 border-b border-bd px-5 py-3.5"><h2 className="m-0 text-[15px] font-medium text-tx1">{title}</h2>{right}</div>
    <div className="relative z-[2]">{children}</div>
  </section>
);
const Btn = ({ d, t, onClick, pri, danger }: { d?: string; t: string; onClick?: () => void; pri?: boolean; danger?: boolean }) => (
  <button onClick={onClick} className={`${pri ? BTN_PR : BTN} inline-flex items-center gap-2 ${danger ? "text-dgt!" : ""}`}>{d && <Icon d={d} size={15} />}{t}</button>
);
const Head = ({ back, title, pills, sub, avatar, children }: { back: string; title: string; pills?: React.ReactNode; sub?: string; avatar?: React.ReactNode; children?: React.ReactNode }) => (
  <div className="a-up flex flex-wrap items-start justify-between gap-4">
    <div className="flex min-w-0 items-start gap-3">
      <Link href={back} aria-label="Back" className="mt-1 grid h-9 w-9 flex-none place-items-center rounded-[10px] border border-bd2 bg-sf text-tx1 hover:bg-sf3"><Icon d={I.back} /></Link>
      {avatar}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2"><h1 className="m-0 text-[24px] leading-[1.15] text-tx1">{title}</h1>{pills}</div>
        {sub && <p className="mb-0 mt-1 text-tx2">{sub}</p>}
      </div>
    </div>
    <div className="flex flex-wrap gap-2.5">{children}</div>
  </div>
);
const Stat = ({ t, v, s }: { t: string; v: string; s?: string }) => (
  <div className="kt bg-sf"><span className="kt-stitch" aria-hidden="true" /><div className="relative min-w-0"><div className="text-[13px] text-tx2">{t}</div><div className="text-[21px] font-medium tracking-[-.02em] text-tx1">{v}</div>{s && <div className="text-[12.5px] text-tx2">{s}</div>}</div></div>
);
const Row = ({ k, v }: { k: string; v: React.ReactNode }) => <div className="flex justify-between gap-3 border-b border-bd py-2.5 text-[14px] last:border-0"><span className="text-tx2">{k}</span><span className="text-right text-tx1">{v}</span></div>;
const Thumb = ({ p, size = 48 }: { p: CatalogProduct; size?: number }) => { const t = thumb(p); return (
  <span className="relative grid flex-none place-items-center overflow-hidden rounded-lg" style={{ background: t.tile, width: size, height: size }}>
    {t.img ? <Image src={t.img} alt="" fill sizes={`${size}px`} className="object-contain" /> : <span className="font-extrabold [font-stretch:62%]" style={{ color: t.tc, fontSize: size * 0.34 }}>{t.ini}</span>}
  </span>); };
const Missing = ({ what, back }: { what: string; back: string }) => (
  <div className="glass stitch rounded-[20px] px-6 py-14 text-center"><div className="relative z-[2] text-[16px] font-semibold text-tx1">{what} not found</div><Link href={back} className="relative z-[2] mt-2 inline-block font-semibold text-prx">Go back</Link></div>
);
const STEPS = ["Order placed", "Confirmed", "Processing", "Packed", "Shipped", "Delivered"];
const NEXT: Record<string, string> = { Pending: "Confirmed", Confirmed: "Processing", Processing: "Packed", Packed: "Shipped", Shipped: "Delivered", "Out for Delivery": "Delivered" };
const txn = (o: Order) => `TXN-${88412 + (10482 - +o.id.slice(3)) * 2}`;
export const INVOICE_ORDERS = ["FS-10455", ...Array.from({ length: 12 }, (_, i) => `FS-${10463 + i}`), "FS-10476", "FS-10477", "FS-10478", "FS-10479", "FS-10481"];
export const invNo = (orderId: string) => { const i = INVOICE_ORDERS.indexOf(orderId); return i < 0 ? null : `INV-2026-${String(412 + i).padStart(4, "0")}`; };

// ── Order ──
export function OrderDetail({ id }: { id: string }) {
  const router = useRouter();
  const o0 = orderById(id);
  const [status, setStatus] = useState(o0?.status ?? "Pending");
  if (!o0) return <Missing what="Order" back="/orders" />;
  const o = { ...o0, status }; const c = CUSTOMERS[o.c]; const t = orderTotals(o);
  const halted = ["Cancelled", "Returned", "Refunded"].includes(status);
  const idx = halted ? -1 : status === "Pending" ? 0 : status === "Out for Delivery" ? 4 : STEPS.indexOf(status);
  const cOrders = ORDERS.filter((x) => x.c === o.c); const life = cOrders.reduce((a, x) => a + orderTotals(x).total, 0);
  const items = o.lines.reduce((a, l) => a + l.qty, 0);
  const inv = invNo(o.id); const next = NEXT[status];
  return (
    <div className="flex flex-col gap-5">
      <Head back="/orders" title={`Order ${o.id}`} sub={`Placed ${fDT(o.date)} · Online store`} pills={<><Pill t={o.pay} cls={PAY_BADGE[o.pay] ?? "bg-nts text-ntt"} /><Pill t={status} cls={STATUS_BADGE[status as OrderStatus] ?? "bg-nts text-ntt"} /></>}>
        {!halted && <Btn d={I.refresh} t="Change status" onClick={() => next && (setStatus(next), toast(`${o.id} marked as ${next}.`))} />}
        <Btn d={I.print} t="Packing slip" onClick={() => openDialog({ k: "slip", name: o.id })} />
        <Btn d={I.file} t={inv ? "View invoice" : "Generate invoice"} onClick={() => (inv ? router.push(`/invoices/${inv}`) : toast(`Invoice INV-2026-0430 generated.`))} />
        {o.pay === "Paid" && !halted && <Btn d={I.undo} t="Refund" danger onClick={() => ask({ title: `Refund ${INR(t.total)}?`, body: `The refund for ${o.id} is recorded on the order. No money moves — no payment gateway is connected in this prototype.`, cta: "Record refund", ok: () => { setStatus("Refunded"); toast(`Refund of ${INR(t.total)} recorded. No money moved — no payment gateway is connected in this prototype.`, "info"); } })} />}
        {!halted && !["Shipped", "Out for Delivery", "Delivered"].includes(status) && <Btn d={I.x} t="Cancel order" danger onClick={() => ask({ title: `Cancel order ${o.id}?`, body: `${items} ${items === 1 ? "item goes" : "items go"} back into stock and the order can’t be shipped.${o.pay === "Paid" ? ` The customer paid ${INR(t.total)} — you’ll be asked to refund it next.` : ""} This can’t be undone.`, cta: "Cancel order", ok: () => { setStatus("Cancelled"); toast(`${o.id} cancelled. Items are back in stock.`); } })} />}
        {next && !halted && <button onClick={() => { setStatus(next); toast(`${o.id} marked as ${next}.`); }} className={`${BTN_PR} inline-flex items-center gap-1.5`}>{status === "Pending" ? "Confirm order" : `Mark as ${next}`}<Icon d={I.next} size={15} /></button>}
      </Head>

      <section className="a-up glass stitch rounded-[20px] px-6 py-5">
        <ol className="relative z-[2] m-0 grid list-none grid-cols-6 p-0">
          {STEPS.map((s, i) => {
            const done = i <= idx && !(i === idx && i > 0 && false); const cur = i === idx + 1 && !halted;
            return (
              <li key={s} className="relative flex flex-col items-center gap-1.5 text-center">
                {i < STEPS.length - 1 && <span className={`absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] top-[15px] h-px ${i < idx ? "bg-ok" : "bg-bd2"}`} />}
                <span className={`relative grid h-[30px] w-[30px] place-items-center rounded-full text-[12.5px] font-semibold ${done ? "bg-ok text-white" : cur ? "border-2 border-pr bg-sf text-prx" : "border border-bd2 bg-sf text-tx2"}`}>{done ? <Icon d={I.check} size={15} /> : i + 1}</span>
                <span className={`text-[14px] ${done || cur ? "text-tx1" : "text-tx2"}`}>{s}</span>
                <span className="text-[12px] text-tx2">{i === 0 ? fDT(o.date) : cur ? "Up next" : done ? "Done" : ""}</span>
              </li>
            );
          })}
        </ol>
        {halted && <div className="relative z-[2] mt-3 rounded-lg bg-dgs px-3 py-2 text-[13.5px] text-dgt">This order was {status.toLowerCase()}.</div>}
      </section>

      <div className="flex flex-wrap items-start gap-5">
        <div className="flex min-w-0 flex-[3_1_560px] flex-col gap-5">
          <Card title="Items">
            <div className="px-5">
              {o.lines.map((l, i) => { const p = productById(l.pid); return (
                <div key={i} className="flex items-center gap-3 border-b border-bd py-3">
                  <Thumb p={p} size={52} />
                  <div className="min-w-0 flex-1"><Link href={`/products/${p.id}`} className="text-[14.5px] text-tx1 hover:text-prx">{p.name}</Link><div className="text-[12.5px] text-tx2">{l.size === "OS" ? "One size" : `Size ${l.size}`} · {p.sku}{l.size !== "OS" ? `-${l.size}` : ""}</div></div>
                  <span className="w-28 text-right text-[14px] text-tx2">{l.qty} × {INR(priceOf(p))}</span>
                  <span className="w-24 text-right text-[14px] text-tx1">{INR(priceOf(p) * l.qty)}</span>
                </div>); })}
              <div className="ml-auto flex max-w-[400px] flex-col gap-2 py-4 text-[14px]">
                <div className="flex justify-between"><span className="text-tx2">Subtotal · {items} items</span><span className="text-tx1">{INR(t.sub)}</span></div>
                {t.disc > 0 && <div className="flex justify-between"><span className="text-tx2">{t.dl}</span><span className="text-okt">−{INR(t.disc)}</span></div>}
                <div className="flex justify-between"><span className="text-tx2">Shipping · {o.shipM}</span><span className="text-tx1">{t.shipC ? INR(t.shipC) : "Free"}</span></div>
                <div className="flex justify-between"><span className="text-tx2">GST included (12%)</span><span className="text-tx1">{INR(t.tax)}</span></div>
                <div className="flex justify-between border-t border-bd pt-2.5 text-[17px] font-semibold text-tx1"><span>Grand total</span><span>{INR(t.total)}</span></div>
                <div className="flex justify-between"><span className="text-tx2">Paid by customer</span><span className={o.pay === "Paid" ? "text-okt" : "text-tx2"}>{INR(o.pay === "Paid" ? t.total : 0)}</span></div>
              </div>
            </div>
          </Card>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Card title="Payment" right={<span className="text-[14px] text-tx1">{o.method}</span>}>
              <div className="flex items-start justify-between gap-3 px-5 py-4">
                <div><div className="text-[14px] text-tx1">{txn(o)}</div><div className="text-[12.5px] text-tx2">{fDT(o.date)} · {o.pay === "Paid" ? `Paid via ${o.method}` : o.pay}</div></div>
                <div className="text-right"><div className="text-[14px] text-tx1">{INR(t.total)}</div><span className={`text-[12px] font-semibold ${o.pay === "Paid" ? "text-okt" : o.pay === "Failed" ? "text-dgt" : "text-wnt"}`}>{o.pay === "Paid" ? "Success" : o.pay === "Failed" ? "Failed" : "Pending"}</span></div>
              </div>
            </Card>
            <Card title="Shipment" right={<button onClick={() => openDialog({ k: "track", name: o.id })} className={`${BTN} h-8! px-3! text-[13px]!`}>{["Shipped", "Out for Delivery", "Delivered"].includes(status) ? "Edit tracking" : "Add tracking"}</button>}>
              <div className="px-5 py-4 text-[14px] text-tx2">{["Shipped", "Out for Delivery", "Delivered"].includes(status) ? `${status} · ${o.shipM}` : halted ? "No shipment." : "Ships once the order is packed."}</div>
            </Card>
          </div>
        </div>
        <div className="flex min-w-[280px] flex-[1_1_300px] flex-col gap-5">
          <Card title="Customer">
            <div className="flex flex-col gap-2.5 px-5 py-4">
              <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-prs text-[13px] font-semibold text-prx">{initials(c.name)}</span>
                <div><Link href={`/customers/${c.id}`} className="text-[14.5px] font-medium text-prx hover:underline">{c.name}</Link><div className="text-[12.5px] text-tx2">{cOrders.length} orders · {INR(life)} lifetime</div></div></div>
              {c.tags.length > 0 && <div className="flex gap-1.5">{c.tags.map((g) => <span key={g} className="rounded-md bg-prs px-2 py-0.5 text-[12px] font-semibold text-prx">{g}</span>)}</div>}
              <a href={`mailto:${c.email}`} className="flex items-center gap-2 text-[14px] text-prx"><Icon d={I.mail} size={15} />{c.email}</a>
              <span className="flex items-center gap-2 text-[14px] text-tx1"><Icon d={I.phone} size={15} className="text-tx2" />{c.phone}</span>
            </div>
          </Card>
          <Card title="Addresses">
            <div className="flex flex-col gap-3 px-5 py-4 text-[14px] text-tx1">
              <div><div className="mb-1 text-[11.5px] font-semibold uppercase tracking-[.08em] text-tx2">Shipping address</div>{c.name}<br />{c.addr}<br />{c.city}, {c.state} {c.pin}<br />India<br />{c.phone}</div>
              <div><div className="mb-1 text-[11.5px] font-semibold uppercase tracking-[.08em] text-tx2">Billing address</div>Same as shipping address</div>
            </div>
          </Card>
          <Card title="Invoice">
            <div className="flex items-center justify-between gap-3 px-5 py-4 text-[14px]">
              {inv ? <><span className="text-tx1">{inv}</span><Link href={`/invoices/${inv}`} className="font-semibold text-prx">View</Link></> : <><span className="text-tx2">No invoice yet.</span><button onClick={() => toast("Invoice INV-2026-0430 generated.")} className="cursor-pointer border-0 bg-transparent p-0 font-semibold text-prx">Generate</button></>}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ── Product ──
export function ProductDetail({ id }: { id: number }) {
  const router = useRouter();
  const p = CATALOG.find((x) => x.id === id);
  const [stock, setStock] = useState(() => (p ? variants(p).map((v) => v.stock) : []));
  if (!p) return <Missing what="Product" back="/products" />;
  const vs = variants(p); const total = stock.reduce((a, b) => a + b, 0); const thr = vs.length > 1 ? 4 : 5;
  const ords = ORDERS.filter((o) => o.lines.some((l) => l.pid === p.id));
  const sold = ords.filter((o) => !["Cancelled", "Refunded"].includes(o.status)).reduce((a, o) => a + o.lines.filter((l) => l.pid === p.id).reduce((b, l) => b + l.qty, 0), 0);
  const price = priceOf(p); const cost = Math.round(price * 0.37);
  const avail = total === 0 ? ["Out of stock", "bg-dgs text-dgt"] : stock.some((s) => s <= thr) ? ["Low stock", "bg-wns text-wnt"] : ["In stock", "bg-oks text-okt"];
  const stCls = p.status === "Active" ? "bg-oks text-okt" : p.status === "Draft" ? "bg-nts text-ntt" : "bg-wns text-wnt";
  const setS = (i: number, d: number) => setStock((s) => s.map((x, j) => (j === i ? Math.max(0, x + d) : x)));
  return (
    <div className="flex flex-col gap-5">
      <Head back="/products" title={p.name} sub={p.sku} avatar={<Thumb p={p} size={64} />} pills={<><Pill t={p.status} cls={stCls} /><span className={`inline-flex h-6 items-center rounded-xl px-2.5 text-[12px] font-semibold ${avail[1]}`}>{avail[0]}</span></>}>
        <Btn d={I.copy} t="Duplicate" onClick={() => { toast("Copied as a draft with zero stock. Rename it and save."); router.push(`/products/new?copy=${p.id}`); }} />
        {p.status !== "Active" ? <Btn d={I.check} t="Publish" onClick={() => toast(`1 product set to Active.`)} /> : <Btn t="Unpublish" onClick={() => toast(`1 product set to Inactive.`)} />}
        <Btn d={I.trash} t="Delete" danger onClick={() => ask({ title: `Delete “${p.name}”?`, body: "It will be removed from the storefront and this list. Past orders and invoices keep their details. This can’t be undone.", cta: "Delete product", ok: () => { toast(`${p.name} deleted.`); router.push("/products"); } })} />
        <Btn d={I.edit} t="Edit product" pri onClick={() => router.push(`/products/new?edit=${p.id}`)} />
      </Head>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,210px),1fr))] gap-4 xl:max-w-[calc(100%-320px)]">
        <Stat t="Price" v={INR(price)} s={p.sale ? `${Math.round((1 - p.sale / p.price) * 100)}% off ${INR(p.price)}` : "No sale running"} />
        <Stat t="In stock" v={String(total)} s={`${vs.length} variants · alert at ${thr}`} />
        <Stat t="Sold (recent orders)" v={String(sold)} s={`${INR(sold * price)} revenue`} />
        <Stat t="Margin" v={`${Math.round(((price - cost) / price) * 100)}%`} s={`Cost ${INR(cost)} per unit`} />
      </div>
      <div className="flex flex-wrap items-start gap-5">
        <div className="flex min-w-0 flex-[3_1_560px] flex-col gap-5">
          <Card title="Variants & stock">
            <p className="relative z-[2] m-0 px-5 pt-3 text-[13.5px] text-tx2">Use − and + for quick counts, or Adjust to record a reason.</p>
            <div className="overflow-x-auto">
              <table className="min-w-[640px]">
                <thead><tr>{["Variant", "SKU", "Price", "Stock", "Status", ""].map((h, i) => <th key={i} className={`border-b border-bd px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[.06em] text-tx2 ${i === 2 ? "text-right" : i === 3 ? "text-center" : "text-left"}`}>{h}</th>)}</tr></thead>
                <tbody>
                  {vs.map((v, i) => { const s = stock[i]; const st = s === 0 ? ["Out of stock", "bg-dgs text-dgt"] : s <= thr ? ["Low stock", "bg-wns text-wnt"] : ["In stock", "bg-oks text-okt"]; return (
                    <tr key={v.k}>
                      <td className="border-b border-bd px-5 py-2.5"><div className="text-[14px] text-tx1">{v.size}</div><div className="text-[12.5px] text-tx2">{p.color}</div></td>
                      <td className="border-b border-bd px-5 py-2.5 text-[13.5px] text-tx2">{p.sku}{v.k !== "OS" ? `-${v.k}` : ""}</td>
                      <td className="border-b border-bd px-5 py-2.5 text-right text-[14px] text-tx1">{INR(price)}</td>
                      <td className="border-b border-bd px-5 py-2.5"><span className="flex items-center justify-center gap-2">
                        <button aria-label={`Remove one ${v.size}`} disabled={s === 0} onClick={() => setS(i, -1)} className="grid h-7 w-7 cursor-pointer place-items-center rounded-md border border-bd2 bg-sf text-tx1 disabled:opacity-40"><Icon d="M5 12h14" size={13} /></button>
                        <span className="w-6 text-center text-[14px] text-tx1">{s}</span>
                        <button aria-label={`Add one ${v.size}`} onClick={() => setS(i, 1)} className="grid h-7 w-7 cursor-pointer place-items-center rounded-md border border-bd2 bg-sf text-tx1"><Icon d={I.plus} size={13} /></button>
                      </span></td>
                      <td className="border-b border-bd px-5 py-2.5"><Pill t={st[0]} cls={st[1]} /></td>
                      <td className="border-b border-bd px-5 py-2.5 text-right"><button onClick={() => openDialog({ k: "adjust", name: p.name, text: v.k })} className={`${BTN} h-8! px-3! text-[13px]!`}>Adjust</button></td>
                    </tr>); })}
                </tbody>
              </table>
            </div>
          </Card>
          <Card title="Description"><p className="m-0 px-5 py-4 text-[14px] text-tx1">{p.desc}</p></Card>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Card title="Recent stock movements"><p className="m-0 px-5 py-4 text-[14px] text-tx2">{total ? "Opening stock · Kiara Fernandes" : "No stock movements yet."}</p></Card>
            <Card title="Recent orders">
              <div className="px-5 py-2">{ords.length ? ords.slice(0, 5).map((o) => (
                <Link key={o.id} href={`/orders/${o.id}`} className="flex justify-between border-b border-bd py-2.5 text-[14px] last:border-0"><span className="font-medium text-prx">{o.id}</span><span className="text-tx2">{fD(o.date)}</span></Link>
              )) : <p className="m-0 py-2 text-[14px] text-tx2">No orders in this period.</p>}</div>
            </Card>
          </div>
        </div>
        <div className="flex min-w-[280px] flex-[1_1_300px] flex-col gap-5">
          <Card title="Details">
            <div className="px-5 py-1.5">
              <Row k="Category" v={p.cat} /><Row k="Brand" v="Fallen Saints" /><Row k="Barcode" v={`890544111${String(p.id * 61 + 5).padStart(4, "0")}`} />
              <Row k="Weight" v={`${(0.25 + (p.id % 4) * 0.03).toFixed(2)} kg`} /><Row k="Dimensions" v="32 × 26 × 4 cm" /><Row k="Shipping" v="Standard parcel" />
              <Row k="Created" v={p.status === "Draft" ? "24 Oct 2026" : "18 Sep 2026"} />
              <div className="flex flex-wrap gap-1.5 py-3">{p.tags.map((t) => <span key={t} className="rounded-md bg-sf3 px-2 py-0.5 text-[12.5px] text-tx1">{t}</span>)}</div>
            </div>
          </Card>
          <Card title="Search preview">
            <div className="flex flex-col gap-0.5 px-5 py-4"><span className="text-[13px] text-tx2">fallensaints.in › products › {p.name.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}</span><span className="text-[17px] text-prx">{p.name} — Fallen Saints</span><span className="text-[13.5px] text-tx2">{p.desc}</span></div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ── Customer ──
export function CustomerDetail({ id }: { id: number }) {
  const c = CUSTOMERS[id];
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<{ by: string; t: string; text: string }[]>(() => (c?.tags.includes("Wholesale") ? [{ by: "Imran Sheikh", t: "2026-10-02 12:10", text: "Net 15 terms. Invoice to accounts@bombaycloset.in." }] : []));
  if (!c) return <Missing what="Customer" back="/customers" />;
  const ords = ORDERS.filter((o) => o.c === id);
  const spent = ords.reduce((a, o) => a + orderTotals(o).total, 0);
  const carts = CARTS.filter((x) => x.c === id);
  return (
    <div className="flex flex-col gap-5">
      <Head back="/customers" title={c.name} sub={`${c.city}, ${c.state} · customer since ${fD(c.since)}`}
        avatar={<span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-prs text-[18px] font-semibold text-prx">{initials(c.name)}</span>}
        pills={<><Pill t={c.status} cls={c.status === "Active" ? "bg-oks text-okt" : "bg-nts text-ntt"} />{c.tags.map((g) => <span key={g} className="inline-flex h-6 items-center rounded-xl bg-infos px-2.5 text-[12px] font-semibold text-infot">{g}</span>)}</>}>
        <Btn d={I.mail} t="Email" onClick={() => openDialog({ k: "email", name: c.name, to: c.email })} />
        <Btn d={I.edit} t="Edit" onClick={() => openQuick("customer", { editId: c.id })} />
        <Btn d={I.plus} t="Create order" pri onClick={() => openQuick("order")} />
      </Head>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,210px),1fr))] gap-4 xl:max-w-[calc(100%-320px)]">
        <Stat t="Orders" v={String(ords.length)} /><Stat t="Total spent" v={INR(spent)} /><Stat t="Average order" v={ords.length ? INR(spent / ords.length) : "—"} /><Stat t="Last order" v={ords.length ? fD(ords[0].date) : "—"} />
      </div>
      <div className="flex flex-wrap items-start gap-5">
        <div className="flex min-w-0 flex-[3_1_560px] flex-col gap-5">
          <Card title="Order history">
            <div className="px-5">{ords.length ? ords.map((o) => { const t = orderTotals(o); return (
              <Link key={o.id} href={`/orders/${o.id}`} className="grid grid-cols-[1.4fr_1fr_1fr_1fr] items-center gap-3 border-b border-bd py-2.5 last:border-0">
                <span><span className="block text-[14px] font-medium text-prx">{o.id}</span><span className="text-[12.5px] text-tx2">{fDT(o.date)} · {o.lines.reduce((a, l) => a + l.qty, 0)} items</span></span>
                <span className="text-right text-[14px] text-tx1">{INR(t.total)}</span><span><Pill t={o.pay} cls={PAY_BADGE[o.pay] ?? "bg-nts text-ntt"} /></span><span><Pill t={o.status} cls={STATUS_BADGE[o.status as OrderStatus] ?? "bg-nts text-ntt"} /></span>
              </Link>); }) : <p className="m-0 py-4 text-[14px] text-tx2">No orders yet.</p>}</div>
          </Card>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Card title="Recent transactions">
              <div className="px-5 py-2">{ords.filter((o) => o.pay !== "Unpaid").slice(0, 3).map((o) => (
                <div key={o.id} className="flex justify-between gap-3 border-b border-bd py-2.5 last:border-0"><span><span className="block text-[14px] text-tx1">{txn(o)}</span><span className="text-[12.5px] text-tx2">{o.method} · {o.id} · {fDT(o.date)}</span></span><span className="text-right"><span className="block text-[14px] text-tx1">{INR(orderTotals(o).total / (o.pay === "Partially Paid" ? 2 : 1))}</span><span className={`text-[12px] font-semibold ${o.pay === "Failed" ? "text-dgt" : "text-okt"}`}>{o.pay === "Failed" ? "Failed" : "Success"}</span></span></div>
              ))}{!ords.some((o) => o.pay !== "Unpaid") && <p className="m-0 py-2 text-[14px] text-tx2">No transactions yet.</p>}</div>
            </Card>
            <Card title="Cart activity">
              <div className="px-5 py-2">{carts.length ? carts.map((x) => (
                <button key={x.id} onClick={() => openDialog({ k: "cart", name: x.id })} className="flex w-full cursor-pointer justify-between border-0 border-b border-bd bg-transparent px-0 py-2.5 text-left last:border-0"><span className="text-[14px] font-medium text-prx">{x.id}</span><span className="text-[13px] text-tx2">{x.status}</span></button>
              )) : <p className="m-0 py-2 text-[14px] text-tx2">No carts in the last 30 days.</p>}</div>
            </Card>
          </div>
        </div>
        <div className="flex min-w-[280px] flex-[1_1_300px] flex-col gap-5">
          <Card title="Personal information">
            <div className="px-5 py-1.5"><Row k="Email" v={c.email} /><Row k="Phone" v={c.phone} /><Row k="Status" v={c.status} /><Row k="Customer since" v={fD(c.since)} />
              <div className="py-3 text-[14px] text-tx1"><div className="mb-1 text-[11.5px] font-semibold uppercase tracking-[.08em] text-tx2">Default address</div>{c.addr}<br />{c.city}, {c.state} {c.pin}<br />India</div></div>
          </Card>
          <Card title="Customer notes">
            <div className="flex flex-col gap-2.5 px-5 py-4">
              <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Sizing preferences, delivery instructions…" className={`${FIELD} h-auto resize-y py-2.5`} />
              <button onClick={() => { if (!note.trim()) return; setNotes((n) => [{ by: "Kiara Fernandes", t: "2026-11-01 11:30", text: note.trim() }, ...n]); setNote(""); toast("Note saved."); }} className={`${BTN_PR} self-end`}>Save note</button>
              {notes.map((n, i) => <div key={i} className="rounded-lg bg-sf2 px-3 py-2.5"><div className="text-[12.5px] text-tx2">{n.by} · {fDT(n.t)}</div><div className="text-[14px] text-tx1">{n.text}</div></div>)}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ── Invoice ──
const words = (n: number): string => {
  n = Math.round(n); const a = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"], b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const two = (x: number) => (x < 20 ? a[x] : b[Math.floor(x / 10)] + (x % 10 ? " " + a[x % 10] : "")); const three = (x: number) => (x >= 100 ? a[Math.floor(x / 100)] + " Hundred" + (x % 100 ? " " : "") : "") + two(x % 100);
  if (!n) return "Zero"; const cr = Math.floor(n / 1e7), lk = Math.floor(n / 1e5) % 100, th = Math.floor(n / 1e3) % 100, rest = n % 1000;
  return [cr ? two(cr) + " Crore" : "", lk ? two(lk) + " Lakh" : "", th ? two(th) + " Thousand" : "", rest ? three(rest) : ""].filter(Boolean).join(" ");
};
export function InvoiceDetail({ no }: { no: string }) {
  const router = useRouter();
  const i = +no.slice(-4) - 412; const oid = INVOICE_ORDERS[i];
  const o = oid ? orderById(oid) : undefined;
  const [paid, setPaid] = useState(o?.pay === "Paid");
  if (!o) return <Missing what="Invoice" back="/invoices" />;
  const c = CUSTOMERS[o.c]; const t = orderTotals(o); const taxable = t.total - t.tax;
  const st = paid ? ["Paid", "bg-oks text-okt"] : o.pay === "Partially Paid" ? ["Partially paid", "bg-infos text-infot"] : ["Draft", "bg-nts text-ntt"];
  const L = "text-[11.5px] font-semibold uppercase tracking-[.08em] text-[#667085]";
  return (
    <div className="flex flex-col gap-5">
      <Head back="/invoices" title={no} pills={<Pill t={st[0]} cls={st[1]} />}>
        <Btn d={I.bag} t="View order" onClick={() => router.push(`/orders/${o.id}`)} />
        <Btn d={I.send} t="Send invoice" onClick={() => toast(`${no} marked as sent to ${c.email}. Prototype: no email is actually sent.`, "info")} />
        {!paid && <Btn d={I.check} t="Mark as paid" onClick={() => { setPaid(true); toast(`${no} marked as paid.`); }} />}
        <Btn d={I.print} t="Print" onClick={() => window.print()} />
        <Btn d={I.down} t="Download PDF" pri onClick={() => { toast("In the print dialog, choose “Save as PDF” as the destination.", "info"); setTimeout(() => window.print(), 300); }} />
      </Head>
      <article className="a-up mx-auto w-full max-w-[880px] rounded-xl bg-white px-12 py-11 text-[14px] text-[#344054] shadow-lg">
        <div className="flex flex-wrap justify-between gap-6 border-b border-[#E4E7EC] pb-7">
          <div className="flex gap-3.5"><span className="grid h-12 w-12 place-items-center rounded-lg bg-[#0F0E0D] text-[20px] font-extrabold text-[#CFE34B]">FS</span>
            <div><div className="text-[28px] font-bold tracking-[.02em] text-[#101828]">FALLEN SAINTS</div><div>Fallen Saints Apparel LLP</div><div>Unit 7, Todi Mill Compound, Lower Parel, Mumbai 400013</div><div>care@fallensaints.in · +91 22 4890 2211</div><div>GSTIN 27AAPFF8812K1ZQ</div></div></div>
          <div className="text-right"><div className="mb-2 text-[22px] font-medium text-[#101828]">TAX INVOICE</div>
            <div className="grid grid-cols-[auto_auto] gap-x-4 gap-y-1"><span className="text-[#667085]">Invoice no.</span><span className="text-[#101828]">{no}</span><span className="text-[#667085]">Invoice date</span><span>{fD(o.date)}</span><span className="text-[#667085]">Due date</span><span>{fD(o.date)}</span><span className="text-[#667085]">Order</span><span>{o.id}</span><span className="text-[#667085]">Terms</span><span>{c.tags.includes("Wholesale") ? "Net 15" : "Paid at checkout"}</span></div></div>
        </div>
        <div className="grid grid-cols-3 gap-6 border-b border-[#E4E7EC] py-6">
          <div><div className={L}>Customer</div><div className="mt-1.5">{c.name}<br />{c.email}<br />{c.phone}</div></div>
          {["Billing address", "Shipping address"].map((h) => <div key={h}><div className={L}>{h}</div><div className="mt-1.5">{c.name}<br />{c.addr}<br />{c.city}, {c.state} {c.pin}<br />India</div></div>)}
        </div>
        <table className="mt-6 w-full">
          <thead><tr className={L}>{["Description", "SKU · HSN", "Qty", "Unit price", "GST 12% incl.", "Amount"].map((h, k) => <th key={h} className={`border-b border-[#101828] pb-2 ${k >= 2 ? "text-right" : "text-left"}`}>{h}</th>)}</tr></thead>
          <tbody>{o.lines.map((l, k) => { const p = productById(l.pid); const amt = priceOf(p) * l.qty; return (
            <tr key={k}><td className="border-b border-[#E4E7EC] py-3"><div className="text-[#101828]">{p.name}</div><div className="text-[12.5px] text-[#667085]">{l.size === "OS" ? "One size" : `Size ${l.size}`}</div></td>
              <td className="border-b border-[#E4E7EC] py-3 text-[13px]">{p.sku}{l.size !== "OS" ? `-${l.size}` : ""} · 6109</td><td className="border-b border-[#E4E7EC] py-3 text-right">{l.qty}</td>
              <td className="border-b border-[#E4E7EC] py-3 text-right">{INR(priceOf(p))}</td><td className="border-b border-[#E4E7EC] py-3 text-right">{INR(amt * 12 / 112)}</td><td className="border-b border-[#E4E7EC] py-3 text-right font-semibold text-[#101828]">{INR(amt)}</td></tr>); })}</tbody>
        </table>
        <div className="mt-6 flex flex-wrap justify-between gap-8">
          <div className="flex max-w-[380px] flex-col gap-3">
            <div><div className={L}>Payment</div><div className="mt-1">{o.method} · {paid ? `${INR(t.total)} received` : "Payment pending"}</div></div>
            <div><div className={L}>Amount in words</div><div className="mt-1">Rupees {words(t.total)} only</div></div>
            <div><div className={L}>Terms &amp; conditions</div><div className="mt-1 text-[13px] text-[#667085]">Prices include GST. Returns and exchanges within 7 days of delivery for unworn items with tags. Wholesale invoices are due within 15 days; late payments may delay future allocations. Subject to Mumbai jurisdiction.</div></div>
          </div>
          <div className="flex min-w-[300px] flex-col gap-2">
            <div className="flex justify-between"><span className="text-[#667085]">Subtotal</span><span>{INR(t.sub)}</span></div>
            {t.disc > 0 && <div className="flex justify-between"><span className="text-[#667085]">Discount ({t.dl})</span><span>−{INR(t.disc)}</span></div>}
            <div className="flex justify-between"><span className="text-[#667085]">Shipping</span><span>{t.shipC ? INR(t.shipC) : "Free"}</span></div>
            <div className="flex justify-between"><span className="text-[#667085]">Taxable value</span><span>{INR(taxable)}</span></div>
            <div className="flex justify-between"><span className="text-[#667085]">{c.state === "Maharashtra" ? "CGST 6% + SGST 6%" : "IGST 12%"}</span><span>{INR(t.tax)}</span></div>
            <div className="mt-1 flex justify-between border-t-2 border-[#101828] pt-3 text-[20px] font-semibold text-[#101828]"><span>Total</span><span>{INR(t.total)}</span></div>
          </div>
        </div>
      </article>
    </div>
  );
}
