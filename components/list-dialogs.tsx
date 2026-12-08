"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CATALOG, thumb } from "@/lib/catalog";
import { TODAY } from "@/lib/calendar-events";
import { ask, toast } from "@/lib/ui-store";
import {
  CARRIERS, CARTS, COUPONS, CUSTOMERS, INR, ORDERS, fD, fDT, firstSize, initials, orderById, priceOf, productById, shipOf, totals, variants, type Cart,
} from "@/lib/store-data";
import { BTN, BTN_PR, FIELD, FieldErr, LABEL, Modal, Opt, SELECT, Segmented } from "@/components/modal";

// Dialogs opened from list rows / toolbars (design md_import, md_cat, md_adj, md_slip, md_contact, md_track, dr_cart).
export type DialogReq =
  | { k: "import" } | { k: "category"; name?: string; text?: string } | { k: "adjust"; name?: string; text?: string }
  | { k: "slip"; name: string; text?: string } | { k: "cart"; name: string; text?: string } | { k: "email"; name: string; text?: string; to?: string; cart?: string }
  | { k: "track"; name: string; text?: string; ship?: boolean } | { k: "history"; name: string; text?: string };

let cur: DialogReq | null = null;
const subs = new Set<() => void>();
export const openDialog = (d: DialogReq | null) => { cur = d; subs.forEach((f) => f()); };
const useCur = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => cur, () => null);
const close = () => openDialog(null);

const Icon = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={d} /></svg>
);
const csv = (name: string, rows: (string | number)[][]) => {
  const blob = new Blob([rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); URL.revokeObjectURL(a.href);
};

// ── Import products ──
function ImportDialog() {
  const [rows, setRows] = useState<{ name: string; sku: string; cat: string; price: number; stock: number }[] | null>(null);
  const [fname, setFname] = useState(""); const [bad, setBad] = useState("");
  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      const lines = String(r.result).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const head = (lines.shift() ?? "").toLowerCase().split(",").map((x) => x.trim()); const ix = (k: string) => head.indexOf(k);
      setFname(file.name);
      if (ix("name") < 0 || ix("sku") < 0 || ix("price") < 0) { setRows(null); setBad("This file needs at least name, sku and price columns. Download the template to see the format."); return; }
      const out = lines.map((l) => { const c = l.split(","); return { name: (c[ix("name")] ?? "").trim(), sku: (c[ix("sku")] ?? "").trim(), cat: (c[ix("category")] ?? "T-shirts").trim(), price: +(c[ix("price")] ?? 0), stock: +(c[ix("stock")] ?? 0) }; }).filter((x) => x.name && x.sku);
      setRows(out); setBad(out.length ? "" : "No usable rows found.");
    };
    r.readAsText(file); e.target.value = "";
  };
  return (
    <Modal title="Import products" sub="Upload a CSV with one row per product. New products are added as drafts so you can check them before publishing." w={560}
      cta={rows?.length ? `Import ${rows.length} ${rows.length === 1 ? "product" : "products"}` : undefined}
      onOk={() => { if (rows?.length) { close(); toast(`${rows.length} products imported as drafts.`); } }} onClose={close}>
      <label className={LABEL}>Choose a CSV file
        <input type="file" accept=".csv,text/csv" onChange={pick} className="block w-full cursor-pointer rounded-lg border border-dashed border-bd2 bg-sf2 p-3 text-[13.5px] font-normal text-tx2 file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-pr file:px-3 file:py-1.5 file:font-semibold file:text-prt" />
      </label>
      {fname && <span className="text-[13px] text-tx2">{fname}</span>}
      {bad && <div role="alert" className="rounded-lg bg-dgs px-3 py-2 text-[13.5px] text-dgt">{bad}</div>}
      {rows && rows.length > 0 && (
        <div className="flex flex-col divide-y divide-bd rounded-lg border border-bd">
          {rows.slice(0, 5).map((r, i) => <div key={i} className="flex flex-col px-3 py-2"><span className="text-[14px] text-tx1">{r.name}</span><span className="text-[12.5px] text-tx2">{r.sku} · {r.cat} · {INR(r.price)} · {r.stock} units</span></div>)}
          {rows.length > 5 && <span className="px-3 py-2 text-[13px] text-tx2">+ {rows.length - 5} more</span>}
        </div>
      )}
      <button type="button" onClick={() => csv("product-import-template.csv", [["name", "sku", "category", "price", "stock"], ["Example Tee", "FS-EX-01", "T-shirts", "1499", "20"]])}
        className="inline-flex cursor-pointer items-center gap-1.5 self-start border-0 bg-transparent p-0 text-[14px] font-semibold text-prx hover:underline">
        <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" size={15} />Download the template
      </button>
    </Modal>
  );
}

// ── Add / edit category ──
function CategoryDialog({ name, text }: { name?: string; text?: string }) {
  const [f, setF] = useState({ name: name ?? "", desc: name ? (text ?? "").replace(name, "").split("·")[0].trim() : "", visible: true });
  const [err, setErr] = useState<string | null>(null);
  const cats = [...new Set(CATALOG.map((p) => p.cat)), "Outerwear"];
  const ok = () => {
    const n = f.name.trim();
    if (!n) return setErr("Give the category a name.");
    if (cats.some((c) => c !== name && c.toLowerCase() === n.toLowerCase())) return setErr("A category with this name already exists.");
    close(); toast(name ? "Category saved." : `Category “${n}” added.`);
  };
  return (
    <Modal title={name ? "Edit category" : "Add category"} w={480} err={err} cta={name ? "Save changes" : "Add category"} onOk={ok} onClose={close}>
      <label className={LABEL}>Name<input autoFocus value={f.name} onChange={(e) => { setF({ ...f, name: e.target.value }); setErr(null); }} placeholder="e.g. Outerwear" className={FIELD} /></label>
      <label className={LABEL}>Description<input value={f.desc} onChange={(e) => setF({ ...f, desc: e.target.value })} className={FIELD} /></label>
      <label className="flex cursor-pointer items-center gap-2.5 text-[14px] text-tx1">
        <input type="checkbox" checked={f.visible} onChange={(e) => setF({ ...f, visible: e.target.checked })} className="h-[18px] w-[18px] cursor-pointer accent-pr" />Show in the storefront menu
      </label>
    </Modal>
  );
}

// ── Adjust stock ──
const REASONS = { Add: ["Restock — purchase order received", "Customer return restocked", "Found during count", "Other"], Remove: ["Damaged or faulty", "Lost or stolen", "Sample or gift", "Cycle count correction", "Other"], Set: ["Cycle count correction", "Opening stock", "Other"] };
const MODES = ["Add stock", "Remove stock", "Set exact count"] as const;
function AdjustDialog({ name, text }: { name?: string; text?: string }) {
  const p0 = CATALOG.find((p) => p.name === name) ?? CATALOG[0];
  const size0 = text?.match(/\b(XXL|XL|S|M|L)\b/)?.[0];
  const [pid, setPid] = useState(p0.id);
  const p = productById(pid); const vs = variants(p);
  const [k, setK] = useState(size0 && vs.some((v) => v.k === size0) ? size0 : vs.length > 1 ? "M" : vs[0].k);
  const [mode, setMode] = useState<(typeof MODES)[number]>("Add stock");
  const m = mode === "Add stock" ? "Add" : mode === "Remove stock" ? "Remove" : "Set";
  const [qty, setQty] = useState<number | "">(""); const [reason, setReason] = useState(REASONS.Add[0]); const [note, setNote] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const v = vs.find((x) => x.k === k) ?? vs[0]; const q = qty === "" ? 0 : +qty; const thr = vs.length > 1 ? 10 : 5;
  const nv = m === "Add" ? v.stock + q : m === "Remove" ? v.stock - q : q;
  const ok = () => {
    if (qty === "" || q < 0 || (m !== "Set" && q === 0)) return setErr(`Enter a quantity${m === "Set" ? " of 0 or more." : " above 0."}`);
    if (nv < 0) return setErr(`You can’t remove more than the ${v.stock} on hand.`);
    close();
    if (nv === v.stock) toast(`No change — stock is already ${v.stock}.`, "info"); else toast(`${p.name} (${v.size}) is now at ${nv} units.`);
  };
  return (
    <Modal title="Adjust stock" sub="Every change is saved to the stock history with your name." w={520} err={err} cta="Save adjustment" onOk={ok} onClose={close}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className={LABEL}>Product<select value={pid} onChange={(e) => { const np = productById(+e.target.value); setPid(np.id); setK(variants(np)[0].k); setErr(null); }} className={SELECT}>{CATALOG.filter((x) => x.status !== "Inactive" || x.id === pid).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
        <label className={LABEL}>Variant<select value={k} onChange={(e) => setK(e.target.value)} className={SELECT}>{vs.map((x) => <option key={x.k} value={x.k}>{x.size} · {p.color} — {x.stock} on hand</option>)}</select></label>
      </div>
      <Segmented label="Adjustment type" value={mode} options={MODES} onChange={(x) => { setMode(x); setReason(REASONS[x === "Add stock" ? "Add" : x === "Remove stock" ? "Remove" : "Set"][0]); setErr(null); }} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className={LABEL}>{m === "Set" ? "New stock count" : "Quantity"}<input autoFocus type="number" min={0} value={qty} onChange={(e) => { setQty(e.target.value === "" ? "" : +e.target.value); setErr(null); }} className={FIELD} /></label>
        <label className={LABEL}>Reason<select value={reason} onChange={(e) => setReason(e.target.value)} className={SELECT}>{REASONS[m].map((r) => <option key={r}>{r}</option>)}</select></label>
      </div>
      <label className={LABEL}><span>Note<Opt /></span><input value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. PO-0222 from the stitching unit" className={FIELD} /></label>
      <div className="flex items-center justify-between gap-3 rounded-lg bg-sf2 px-3.5 py-2.5 text-[14px]">
        <span className="text-tx2">On hand now <span className="font-semibold text-tx1">{v.stock}</span></span>
        <Icon d="M9 18l6-6-6-6" size={15} />
        <span className="text-tx2">After <span className={`font-semibold ${nv < 0 ? "text-dgt" : nv <= thr ? "text-wnt" : "text-okt"}`}>{nv < 0 ? "—" : nv}</span></span>
        <span className="text-[13px] text-tx2">alert at {thr}</span>
      </div>
    </Modal>
  );
}

// ── Packing slip ──
function SlipDialog({ name }: { name: string }) {
  const o = orderById(name) ?? ORDERS[0]; const c = CUSTOMERS[o.c];
  const items = o.lines.reduce((a, l) => a + l.qty, 0);
  return (
    <Modal title="Packing slip" sub={`${o.id} · print and put it in the parcel`} w={640} cta="Print slip" onOk={() => window.print()} onClose={close}>
      <div className="flex flex-col gap-4 rounded-lg border border-bd2 bg-white p-5 text-[13.5px] text-[#101828]">
        <div className="flex items-start justify-between gap-3 border-b border-[#E4E7EC] pb-3.5">
          <div><div className="font-serif text-[18px] tracking-[.22em]">FALLEN SAINTS</div><div className="text-[12.5px] text-[#667085]">Unit 7, Todi Mill Compound, Lower Parel, Mumbai 400013</div></div>
          <div className="text-right"><div className="text-[12px] uppercase tracking-[.08em] text-[#667085]">Packing slip</div><div className="text-[16px] font-semibold">{o.id}</div><div className="text-[12.5px] text-[#667085]">{fD(o.date)}</div></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div><div className="mb-1 text-[11.5px] font-semibold tracking-[.08em] text-[#667085]">SHIP TO</div><div className="font-semibold">{c.name}</div><div>{c.addr}</div><div>{c.city}, {c.state} {c.pin}</div><div>{c.phone}</div></div>
          <div><div className="mb-1 text-[11.5px] font-semibold tracking-[.08em] text-[#667085]">SHIPPING</div><div>{o.shipM}</div><div className="mt-2 text-[11.5px] font-semibold tracking-[.08em] text-[#667085]">ITEMS</div><div>{items}</div></div>
        </div>
        <table className="w-full">
          <thead><tr className="text-left text-[11.5px] tracking-[.08em] text-[#667085]"><th className="w-8 border-b border-[#E4E7EC] py-1.5">✓</th><th className="border-b border-[#E4E7EC] py-1.5">ITEM</th><th className="border-b border-[#E4E7EC] py-1.5 text-right">QTY</th></tr></thead>
          <tbody>{o.lines.map((l, i) => { const p = productById(l.pid); return (
            <tr key={i}><td className="border-b border-[#F2F4F7] py-2"><span className="inline-block h-3.5 w-3.5 rounded-[3px] border border-[#98A2B3]" /></td>
              <td className="border-b border-[#F2F4F7] py-2"><div className="font-medium">{p.name}</div><div className="text-[12px] text-[#667085]">{l.size === "OS" ? "One size" : `Size ${l.size}`} · {p.sku}{l.size !== "OS" ? `-${l.size}` : ""}</div></td>
              <td className="border-b border-[#F2F4F7] py-2 text-right">{l.qty}</td></tr>); })}</tbody>
        </table>
        {o.method === "COD" && o.pay !== "Paid" && <div className="rounded-md bg-[#FEF0C7] px-3 py-2 font-semibold text-[#93370D]">Collect {INR(totals(o.lines.map((l) => ({ ...l, price: priceOf(productById(l.pid)) })), o.coupon, o.shipM, false).total)} cash on delivery</div>}
        {o.id === "FS-10482" && <div><span className="font-semibold">Note:</span> Customer asked for gift wrap — add a card.</div>}
        <div className="border-t border-[#E4E7EC] pt-3 text-[12px] text-[#667085]">Questions or returns: care@fallensaints.in · fallensaints.in/returns</div>
      </div>
    </Modal>
  );
}

// ── Email customer ──
function EmailDialog({ name, to, cart }: { name: string; to?: string; cart?: string }) {
  const cu = CUSTOMERS.find((c) => c.name === name);
  const ca = CARTS.find((c) => c.id === cart) ?? CARTS.find((c) => CUSTOMERS[c.c].name === name);
  const first = name.split(" ")[0];
  const items = ca?.items.map((i) => productById(i.pid).name).join(", ") ?? "items";
  const [subject, setSubject] = useState("About your Fallen Saints cart");
  const [body, setBody] = useState(`Hi ${first},\n\nYour ${items} ${ca && ca.items.length > 1 ? "are" : "is"} still waiting in your cart. Sizes are moving fast — reply here if you need help with fit.\n\n— Fallen Saints`);
  const [err, setErr] = useState<string | null>(null);
  return (
    <Modal title={`Email ${name}`} sub={to ?? cu?.email} w={560} err={err} cta="Send email" onClose={close}
      onOk={() => { if (!subject.trim() || !body.trim()) return setErr("Add a subject and a message."); close(); toast("Logged as sent. Prototype: no email actually leaves this page.", "info"); }}>
      <label className={LABEL}>Subject<input value={subject} onChange={(e) => { setSubject(e.target.value); setErr(null); }} className={FIELD} /></label>
      <label className={LABEL}>Message<textarea rows={7} value={body} onChange={(e) => { setBody(e.target.value); setErr(null); }} className={`${FIELD} h-auto resize-y py-2.5`} /></label>
      <span className="text-[13px] text-tx2">Prototype: sending is recorded on the cart, but no email service is connected.</span>
    </Modal>
  );
}

// ── Tracking details / Ship order (design md_track) ──
function TrackDialog({ name, ship }: { name: string; ship?: boolean }) {
  const o = orderById(name); const sh = o ? shipOf(o) : null;
  const eta0 = sh?.eta ? sh.eta.slice(0, 10) : new Date(Date.UTC(2026, 10, 1 + (o?.shipM === "Express" ? 2 : 4))).toISOString().slice(0, 10);
  const [f, setF] = useState({ carrier: sh?.carrier || "Delhivery", awb: sh?.awb || "", eta: eta0 });
  const [err, setErr] = useState<string | null>(null);
  return (
    <Modal title={ship ? `Ship order ${name}` : "Tracking details"} sub={ship ? "Add the courier details. The order moves to Shipped and the customer gets the tracking link." : "Update the courier or tracking number."}
      w={480} err={err} cta={ship ? "Mark as shipped" : "Save tracking"} onClose={close}
      onOk={() => { if (f.awb.trim().length < 6) return setErr("Enter the tracking (AWB) number — at least 6 characters."); close(); toast(ship ? `${name} shipped with ${f.carrier}.` : "Tracking saved."); }}>
      <label className={LABEL}>Courier<select value={f.carrier} onChange={(e) => setF({ ...f, carrier: e.target.value })} className={SELECT}>{CARRIERS.map((c) => <option key={c}>{c}</option>)}</select></label>
      <label className={LABEL}>Tracking (AWB) number<input autoFocus value={f.awb} placeholder="e.g. 28140040972310" onChange={(e) => { setF({ ...f, awb: e.target.value }); setErr(null); }} className={FIELD} /></label>
      <label className={LABEL}>Expected delivery<input type="date" value={f.eta} onChange={(e) => setF({ ...f, eta: e.target.value })} className={FIELD} /></label>
    </Modal>
  );
}

// ── Shipment drawer (design dr_ship) ──
const SHIP_PILL: Record<string, string> = {
  "Label created": "bg-nts text-ntt", "Picked up": "bg-infos text-infot", "In transit": "bg-prs text-prx", "Out for Delivery": "bg-prs text-prx",
  Delivered: "bg-oks text-okt", "Delivery failed": "bg-dgs text-dgt", "Awaiting pickup": "bg-wns text-wnt", "Not shipped": "bg-nts text-ntt",
};
function ShipDrawer({ name }: { name: string }) {
  const router = useRouter();
  const o = orderById(name);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); }; document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k); }, []);
  if (!o) return null;
  const c = CUSTOMERS[o.c]; const sh = shipOf(o) ?? { carrier: "", awb: "", shipped: "", eta: "", status: "Not shipped", hist: [] };
  const nx: [string, string][] = o.status === "Shipped" ? [["Out for Delivery", "Mark out for delivery"]] : o.status === "Out for Delivery" ? [["Delivered", "Mark as delivered"]] : [];
  const hist = sh.hist.slice().reverse();
  return (
    <div onClick={close} className="fixed inset-0 z-[80] bg-scrim backdrop-blur-[8px]">
      <aside role="dialog" aria-modal="true" aria-label={`Shipment · ${o.id}`} onClick={(e) => e.stopPropagation()}
        className="a-sub absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col bg-menu shadow-lg backdrop-blur-[26px] backdrop-saturate-[1.6]">
        <div className="flex flex-none items-start justify-between gap-4 border-b border-bd px-[22px] py-[18px]">
          <div><h2 className="m-0 text-[17px] font-medium text-tx1">Shipment · {o.id}</h2><p className="mb-0 mt-[3px] text-[13px] text-tx2">{sh.carrier || "No courier"}{sh.awb ? ` · ${sh.awb}` : ""}</p></div>
          <button onClick={close} aria-label="Close panel" className="grid h-9 w-9 flex-none cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-tx2 hover:bg-sf3 hover:text-tx1"><Icon d="M18 6 6 18M6 6l12 12" size={18} /></button>
        </div>
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-[22px] py-5">
          <div className="flex items-center justify-between gap-3">
            <span className={`inline-flex h-6 items-center gap-1.5 rounded-xl px-2.5 text-[12px] font-semibold ${SHIP_PILL[sh.status] ?? "bg-nts text-ntt"}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{sh.status}</span>
            <span className="text-[13.5px] text-tx2">{o.shipM} · expected {sh.eta ? fD(sh.eta) : "—"}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11.5px] font-semibold uppercase tracking-[.08em] text-tx2">Deliver to</span>
            <span className="text-[14px] leading-[1.45] text-tx1">{c.name}<br />{c.addr}<br />{c.city}, {c.state} {c.pin}<br />{c.phone}</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[11.5px] font-semibold uppercase tracking-[.08em] text-tx2">Tracking history</span>
            {hist.length === 0 ? <span className="text-[14px] text-tx2">No scans yet. Add tracking once the courier picks up the parcel.</span> : (
              <ol className="m-0 flex list-none flex-col gap-3.5 p-0">
                {hist.map((h, i) => (
                  <li key={i} className="flex gap-3">
                    <span className={`mt-[5px] h-2.5 w-2.5 flex-none rounded-full ${i === 0 ? "bg-pr" : "bg-bd2"}`} />
                    <span className="flex flex-col"><span className="text-[14px] text-tx1">{h.s}</span><span className="text-[12.5px] text-tx2">{h.loc} · {fDT(h.t)}</span></span>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <p className="m-0 text-[12.5px] text-tx2">Scans are entered by your team here. Live courier tracking isn’t connected in this prototype.</p>
        </div>
        <div className="flex flex-none flex-wrap justify-end gap-2.5 border-t border-bd bg-sf2 px-[22px] py-3.5">
          <button onClick={() => { close(); router.push(`/orders/${o.id}`); }} className={BTN}>Open order</button>
          <button onClick={() => openDialog({ k: "track", name: o.id })} className={BTN}>Edit tracking</button>
          {o.status === "Out for Delivery" && <button onClick={() => toast("Marked as a failed delivery attempt. The courier will retry.", "info")} className={`${BTN} font-semibold text-dgt! hover:bg-dgs!`}>Delivery failed</button>}
          {nx.map(([st, lab]) => <button key={st} onClick={() => { close(); toast(`${o.id} marked as ${st}.`); }} className={BTN_PR}>{lab}</button>)}
        </div>
      </aside>
    </div>
  );
}
// ── Cart drawer ──
function CartDrawer({ name }: { name: string }) {
  const router = useRouter();
  const base = CARTS.find((c) => c.id === name) ?? CARTS[0];
  const [c, setC] = useState<Cart>(() => ({ ...base, items: base.items.map((i) => ({ ...i })) }));
  const [addPid, setAddPid] = useState(1); const [addSize, setAddSize] = useState("M"); const [code, setCode] = useState("");
  const cu = CUSTOMERS[c.c]; const edit = c.status === "Active" || c.status === "Abandoned";
  const lines = c.items.map((i) => ({ pid: i.pid, qty: i.qty, price: priceOf(productById(i.pid)) }));
  const t = totals(lines, c.coupon, "Standard", false);
  const n = c.items.reduce((a, i) => a + i.qty, 0);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); }; document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k); }, []);
  const upd = (f: (x: Cart) => Cart) => setC((x) => f({ ...x, items: x.items.map((i) => ({ ...i })) }));
  const badge = { Active: "bg-oks text-okt", Abandoned: "bg-wns text-wnt", Converted: "bg-infos text-infot", Expired: "bg-nts text-ntt" }[c.status];
  const ap = productById(addPid); const avs = variants(ap); const av = avs.find((v) => v.k === addSize) ?? avs[0];

  const apply = () => {
    const cc = code.trim().toUpperCase(); if (!cc) return;
    const r = totals(lines, cc, "Standard", false);
    if (r.cErr) toast(r.cErr, "dg"); else { upd((x) => ({ ...x, coupon: cc })); setCode(""); toast(`${cc} applied. Totals updated.`); }
  };
  const convert = () => {
    if (!c.items.length) return toast("This cart is empty — add an item first.", "info");
    const short = c.items.find((i) => { const v = variants(productById(i.pid)).find((x) => x.k === i.size); return !v || v.stock < i.qty; });
    if (short) return toast(`Not enough stock for ${productById(short.pid).name} (${short.size}). Lower the quantity first.`, "dg");
    ask({ title: `Create an order from ${c.id}?`, danger: false, body: `An order for ${INR(t.total)} is created for ${cu.name} with payment pending, and stock is reserved. Use this when the customer has confirmed by phone or chat.`, cta: "Create order",
      ok: () => { close(); toast(`Order FS-10483 created from ${c.id}.`); router.push("/orders"); } });
  };

  return (
    <div onClick={close} className="fixed inset-0 z-[80] bg-scrim backdrop-blur-[8px]">
      <aside role="dialog" aria-modal="true" aria-label={`Cart ${c.id}`} onClick={(e) => e.stopPropagation()}
        className="a-sub absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col bg-menu shadow-lg backdrop-blur-[26px] backdrop-saturate-[1.6]">
        <div className="flex flex-none items-start justify-between gap-4 border-b border-bd px-[22px] py-[18px]">
          <div><h2 className="m-0 text-[17px] font-medium text-tx1">Cart {c.id}</h2><p className="mb-0 mt-[3px] text-[13px] text-tx2">{c.status} · created {fDT(c.created)} · updated {c.updated.slice(0, 10) === TODAY ? "32m ago" : fD(c.updated).toLowerCase()}</p></div>
          <button onClick={close} aria-label="Close panel" className="grid h-9 w-9 flex-none cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-tx2 hover:bg-sf3 hover:text-tx1"><Icon d="M18 6 6 18M6 6l12 12" size={18} /></button>
        </div>
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-[22px] py-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-prs text-[13px] font-semibold text-prx">{initials(cu.name)}</span>
            <div className="flex min-w-0 flex-1 flex-col">
              <button onClick={() => { close(); router.push(`/customers/${cu.id}`); }} className="cursor-pointer self-start border-0 bg-transparent p-0 text-[14.5px] font-semibold text-prx hover:underline">{cu.name}</button>
              <span className="truncate text-[13px] text-tx2">{cu.email} · {cu.phone}</span>
            </div>
            <span className={`inline-flex h-6 items-center gap-1.5 rounded-xl px-2.5 text-[12px] font-semibold ${badge}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{c.status}</span>
          </div>
          <span className="text-[11.5px] font-semibold uppercase tracking-[.08em] text-tx2">Items</span>
          <div className="-mt-2 flex flex-col divide-y divide-bd">
            {c.items.length === 0 && <span className="py-3 text-[14px] text-tx2">This cart is empty.</span>}
            {c.items.map((it, i) => {
              const p = productById(it.pid); const th = thumb(p); const v = variants(p).find((x) => x.k === it.size);
              return (
                <div key={i} className="flex items-center gap-3 py-2.5">
                  <span className="relative grid h-12 w-12 flex-none place-items-center overflow-hidden rounded-lg" style={{ background: th.tile }}>
                    {th.img ? <Image src={th.img} alt="" fill sizes="48px" className="object-contain" /> : <span className="text-[14px] font-extrabold" style={{ color: th.tc }}>{th.ini}</span>}
                  </span>
                  <div className="min-w-0 flex-1"><div className="truncate text-[14px] text-tx1">{p.name}</div><div className={`text-[12.5px] ${v && v.stock < it.qty ? "text-dgt" : "text-tx2"}`}>{it.size === "OS" ? "One size" : `Size ${it.size}`} · {INR(priceOf(p))}{v && v.stock < it.qty ? ` · only ${v.stock} left` : ""}</div></div>
                  {edit ? (
                    <span className="flex items-center gap-2">
                      <button aria-label="Decrease quantity" disabled={it.qty < 2} onClick={() => upd((x) => { x.items[i].qty--; return x; })} className="grid h-7 w-7 cursor-pointer place-items-center rounded-md border border-bd2 bg-sf text-tx1 disabled:cursor-default disabled:opacity-40"><Icon d="M5 12h14" size={13} /></button>
                      <span className="w-4 text-center text-[14px] text-tx1">{it.qty}</span>
                      <button aria-label="Increase quantity" onClick={() => upd((x) => { x.items[i].qty++; return x; })} className="grid h-7 w-7 cursor-pointer place-items-center rounded-md border border-bd2 bg-sf text-tx1"><Icon d="M12 5v14M5 12h14" size={13} /></button>
                    </span>
                  ) : <span className="text-[14px] text-tx2">× {it.qty}</span>}
                  <span className="w-16 text-right text-[14px] text-tx1">{INR(priceOf(p) * it.qty)}</span>
                  {edit && <button aria-label={`Remove ${p.name}`} onClick={() => upd((x) => { x.items.splice(i, 1); return x; })} className="grid h-7 w-7 cursor-pointer place-items-center rounded-md border-0 bg-transparent text-tx2 hover:bg-dgs hover:text-dgt"><Icon d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" size={15} /></button>}
                </div>
              );
            })}
          </div>
          {edit ? <>
            <div className="flex gap-2">
              <select aria-label="Product to add" value={addPid} onChange={(e) => { const np = productById(+e.target.value); setAddPid(np.id); setAddSize(firstSize(np)); }} className={`${SELECT} w-auto! min-w-0 flex-1`}>{CATALOG.filter((p) => p.status === "Active").map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
              <select aria-label="Size to add" value={addSize} onChange={(e) => setAddSize(e.target.value)} className={`${SELECT} w-[128px]! flex-none`}>{avs.map((v) => <option key={v.k} value={v.k}>{v.size}{v.stock ? ` · ${v.stock} left` : " · sold out"}</option>)}</select>
              <button onClick={() => {
                if (!av.stock) return toast("That size is sold out.", "info");
                upd((x) => { const e = x.items.find((i) => i.pid === addPid && i.size === av.k); if (e) e.qty++; else x.items.push({ pid: addPid, size: av.k, qty: 1 }); return x; });
                toast(`Added ${ap.name} to the cart.`);
              }} className={BTN}>Add to cart</button>
            </div>
            <span className="text-[11.5px] font-semibold uppercase tracking-[.08em] text-tx2">Coupon</span>
            {c.coupon
              ? <div className="-mt-2 flex items-center justify-between rounded-lg bg-oks px-3 py-2 text-[14px] text-okt"><span className="font-semibold">{c.coupon}</span><button onClick={() => { upd((x) => ({ ...x, coupon: null })); toast("Coupon removed."); }} className="cursor-pointer border-0 bg-transparent p-0 font-semibold text-okt hover:underline">Remove</button></div>
              : <div className="-mt-2 flex gap-2"><input aria-label="Coupon code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} onKeyDown={(e) => e.key === "Enter" && apply()} placeholder="Enter a code, e.g. SAINTS10" className={FIELD} /><button onClick={apply} className={BTN}>Apply</button></div>}
          </> : <div className="rounded-lg bg-sf2 px-3 py-2.5 text-[13.5px] text-tx2">{c.status === "Converted" ? `This cart became order ${c.order}.` : "This cart expired after 14 days without activity. It can’t be edited."}</div>}
          <div className="flex flex-col gap-2 rounded-[10px] bg-sf2 px-3.5 py-3.5 text-[14px]">
            <div className="flex justify-between"><span className="text-tx2">Subtotal · {n} items</span><span className="text-tx1">{INR(t.sub)}</span></div>
            {t.disc > 0 && <div className="flex justify-between"><span className="text-tx2">Coupon {c.coupon}</span><span className="text-okt">−{INR(t.disc)}</span></div>}
            <div className="flex justify-between"><span className="text-tx2">Shipping (standard)</span><span className="text-tx1">{t.shipC ? INR(t.shipC) : "Free"}</span></div>
            <div className="flex justify-between"><span className="text-tx2">GST included (12%)</span><span className="text-tx2">{INR(t.tax)}</span></div>
            <div className="flex justify-between border-t border-bd pt-2 text-[16px] font-semibold text-tx1"><span>Total</span><span>{INR(t.total)}</span></div>
            <span className="text-[12.5px] text-tx2">Totals recalculate automatically with current prices and coupon rules.</span>
          </div>
        </div>
        <div className="flex flex-none flex-wrap justify-end gap-2.5 border-t border-bd bg-sf2 px-[22px] py-3.5">
          <button onClick={() => openDialog({ k: "email", name: cu.name, to: cu.email, cart: c.id })} className={`${BTN} inline-flex items-center gap-2`}><Icon d="M4 4h16v16H4zM22 6l-10 7L2 6" size={15} />Contact customer</button>
          {edit && <button onClick={convert} className={BTN_PR}>Convert to order</button>}
        </div>
      </aside>
    </div>
  );
}

export function ListDialogs() {
  const d = useCur();
  if (!d) return null;
  switch (d.k) {
    case "import": return <ImportDialog />;
    case "category": return <CategoryDialog key={d.name ?? "new"} name={d.name} text={d.text} />;
    case "adjust": return <AdjustDialog key={d.name ?? "x"} name={d.name} text={d.text} />;
    case "slip": return <SlipDialog name={d.name} />;
    case "cart": return <CartDrawer key={d.name} name={d.name} />;
    case "email": return <EmailDialog key={d.name} name={d.name} to={d.to} cart={d.cart} />;
    case "track": return <TrackDialog key={d.name + (d.ship ? "s" : "")} name={d.name} ship={d.ship} />;
    case "history": return <ShipDrawer key={d.name} name={d.name} />;
  }
}
// keep COUPONS referenced for coupon validation inside totals()
void COUPONS; void FieldErr;
