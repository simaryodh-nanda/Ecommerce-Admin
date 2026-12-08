"use client";
import { useState } from "react";

type F =
  | { k: string; t: string; kind: "text" | "email" | "number"; hint?: string; span?: string }
  | { k: string; t: string; kind: "select"; opts: string[]; span?: string }
  | { k: string; t: string; kind: "area" }
  | { k: string; t: string; kind: "switch"; sub: string };
type Pane = { id: string; t: string; note?: { text: string; tone: "warn" | "plain" }; rows: F[][]; foot?: string };

const PANES: Pane[] = [
  { id: "details", t: "Store details", rows: [
    [{ k: "name", t: "Store name", kind: "text" }, { k: "legal", t: "Legal business name", kind: "text" }, { k: "email", t: "Support email", kind: "email" }, { k: "phone", t: "Support phone", kind: "text" }],
    [{ k: "address", t: "Business address", kind: "text" }],
    [{ k: "gstin", t: "GSTIN", kind: "text" }, { k: "currency", t: "Currency", kind: "select", opts: ["Indian rupee (₹ INR)"] }, { k: "tz", t: "Time zone", kind: "select", opts: ["Asia/Kolkata (IST)"] }],
  ] },
  { id: "checkout", t: "Checkout & tax", rows: [
    [{ k: "gst", t: "GST rate on apparel (%)", kind: "number", hint: "Applies to every product unless your accountant tells you otherwise.", span: "max-w-[260px]" }],
    [{ k: "inclGst", t: "Prices include GST", kind: "switch", sub: "Customers see one final price at checkout" }],
  ] },
  { id: "shipping", t: "Shipping", rows: [
    [{ k: "std", t: "Standard shipping (₹)", kind: "number" }, { k: "freeOver", t: "Free standard shipping over (₹)", kind: "number" }, { k: "express", t: "Express shipping (₹)", kind: "number" }],
    [{ k: "pickup", t: "Store pickup", kind: "switch", sub: "Customers collect from the Lower Parel studio" }],
  ], foot: "Couriers used: Delhivery, Blue Dart, DTDC, Ekart and India Post. Tracking numbers are added by hand on each order." },
  { id: "payments", t: "Payments", note: { text: "No payment gateway is connected in this prototype. These switches only control which methods would be offered at checkout.", tone: "warn" }, rows: [
    [{ k: "upi", t: "UPI", kind: "switch", sub: "GPay, PhonePe, Paytm and other UPI apps · Not connected" }],
    [{ k: "cards", t: "Credit & debit cards", kind: "switch", sub: "Visa, Mastercard, RuPay · Not connected" }],
    [{ k: "netbanking", t: "Net banking", kind: "switch", sub: "All major Indian banks · Not connected" }],
    [{ k: "wallets", t: "Wallets", kind: "switch", sub: "Paytm wallet, Amazon Pay · Not connected" }],
    [{ k: "cod", t: "Cash on delivery", kind: "switch", sub: "Courier collects cash at the door · Not connected" }],
    [{ k: "codMax", t: "Maximum order value for COD (₹)", kind: "number", span: "max-w-[260px]" }],
  ] },
  { id: "notifications", t: "Notifications", note: { text: "Email alerts sent to care@fallensaints.in. In-app notifications are always on.", tone: "plain" }, rows: [
    [{ k: "nOrders", t: "New orders", kind: "switch", sub: "An email for every new order" }],
    [{ k: "nLow", t: "Low stock", kind: "switch", sub: "When a size reaches its alert level" }],
    [{ k: "nReturns", t: "Return requests", kind: "switch", sub: "When a customer asks to return or exchange" }],
    [{ k: "nDaily", t: "Daily summary", kind: "switch", sub: "Sales and orders at 9:00 every morning" }],
  ] },
  { id: "invoices", t: "Invoices", rows: [
    [{ k: "prefix", t: "Invoice number prefix", kind: "text", span: "max-w-[260px]" }],
    [{ k: "terms", t: "Terms & conditions", kind: "area" }],
    [{ k: "footer", t: "Footer note", kind: "text" }],
  ] },
];

const INITIAL: Record<string, string | boolean> = {
  name: "Fallen Saints", legal: "Fallen Saints Apparel LLP", email: "care@fallensaints.in", phone: "+91 22 4890 2211",
  address: "Unit 7, Todi Mill Compound, Lower Parel, Mumbai 400013", gstin: "27AAPFF8812K1ZQ", currency: "Indian rupee (₹ INR)", tz: "Asia/Kolkata (IST)",
  gst: "12", inclGst: true, std: "99", freeOver: "2500", express: "249", pickup: true,
  upi: true, cards: true, netbanking: true, wallets: true, cod: true, codMax: "5000",
  nOrders: true, nLow: true, nReturns: true, nDaily: false,
  prefix: "INV-2026-", terms: "Returns and exchanges within 7 days of delivery for unworn items with tags.", footer: "Thank you for supporting independent Indian streetwear.",
};

const inCls = "h-10 w-full rounded-[10px] border border-bd2 bg-menu px-3 text-[14px] text-tx1 outline-none focus:border-pr focus:shadow-[0_0_0_3px_var(--color-prs)]";

export function StoreSettings() {
  const [pane, setPane] = useState("details");
  const [saved, setSaved] = useState(INITIAL);
  const [v, setV] = useState(INITIAL);
  const [toast, setToast] = useState("");
  const p = PANES.find((x) => x.id === pane)!;
  const dirty = Object.keys(v).some((k) => v[k] !== saved[k]);
  const set = (k: string, val: string | boolean) => setV((s) => ({ ...s, [k]: val }));
  const save = () => { setSaved(v); setToast("Settings saved."); setTimeout(() => setToast(""), 2200); };

  const field = (f: F) => {
    if (f.kind === "switch") {
      const on = v[f.k] === true;
      return (
        <button key={f.k} role="switch" aria-checked={on} aria-label={f.t} onClick={() => set(f.k, !on)}
          className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 border-b border-bd bg-transparent py-3.5 text-left last:border-b-0">
          <span className="flex flex-col"><span className="text-[14px] text-tx1">{f.t}</span><span className="text-[13px] text-tx2">{f.sub}</span></span>
          <span className={`relative h-[22px] w-10 flex-none rounded-[11px] transition-colors ${on ? "bg-pr" : "bg-bd2"}`}>
            <span className={`absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.25)] transition-[left] duration-200 ${on ? "left-5" : "left-0.5"}`} />
          </span>
        </button>
      );
    }
    return (
      <label key={f.k} className={`flex min-w-0 flex-1 flex-col gap-1.5 ${"span" in f && f.span ? f.span : ""}`}>
        <span className="text-[13.5px] text-tx1">{f.t}</span>
        {f.kind === "select" ? (
          <select value={String(v[f.k])} onChange={(e) => set(f.k, e.target.value)} className={`${inCls} cursor-pointer`}>
            {f.opts.map((o) => <option key={o}>{o}</option>)}
          </select>
        ) : f.kind === "area" ? (
          <textarea rows={3} value={String(v[f.k])} onChange={(e) => set(f.k, e.target.value)} className={`${inCls} h-auto resize-y py-2.5`} />
        ) : (
          <input type={f.kind} value={String(v[f.k])} onChange={(e) => set(f.k, e.target.value)} className={inCls} />
        )}
        {"hint" in f && f.hint && <span className="text-[12.5px] text-tx2">{f.hint}</span>}
      </label>
    );
  };

  return (
    <div className="flex flex-col gap-5 pb-16">
      <div className="a-up">
        <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">Store settings</h1>
        <p className="mb-0 mt-1 text-tx2">Changes apply when you press Save.</p>
      </div>
      <div className="flex flex-wrap items-start gap-5">
        <nav aria-label="Settings sections" className="a-up glass flex w-[220px] flex-none flex-col gap-1 rounded-[20px] p-2.5">
          {PANES.map((x) => (
            <button key={x.id} aria-current={pane === x.id ? "page" : undefined} onClick={() => setPane(x.id)}
              className={`relative z-[2] h-10 cursor-pointer rounded-[10px] border-0 px-3 text-left text-[14px] transition-colors ${pane === x.id ? "bg-prs font-medium text-prx" : "bg-transparent text-tx1 hover:bg-sf3"}`}>
              {x.t}
            </button>
          ))}
        </nav>
        <section key={pane} className="a-up glass stitch min-w-0 flex-1 overflow-hidden rounded-[20px]">
          <div className="relative z-[2] border-b border-bd px-5 py-4"><h2 className="m-0 text-[16px] font-medium text-tx1">{p.t}</h2></div>
          <div className="relative z-[2] flex flex-col gap-4 px-5 py-5">
            {p.note && (
              <div className={`rounded-[10px] px-3 py-2.5 text-[13px] ${p.note.tone === "warn" ? "bg-wns text-wnt" : "text-tx2"}`}>{p.note.text}</div>
            )}
            {p.rows.map((row, i) => (
              <div key={i} className={row[0].kind === "switch" ? "" : "flex flex-wrap gap-4"}>{row.map(field)}</div>
            ))}
            {p.foot && <p className="m-0 text-[13px] text-tx2">{p.foot}</p>}
          </div>
        </section>
      </div>

      {dirty && (
        <div className="ev-in glass fixed bottom-0 right-0 z-40 flex items-center gap-2.5 border-t border-bd px-6 py-3 left-0 lg:left-[calc(64px+var(--sbo)*2)]">
          <span className="relative z-[2] flex-1 text-[14px] text-tx1">You have unsaved changes</span>
          <button onClick={() => setV(saved)} className="relative z-[2] h-10 cursor-pointer rounded-[10px] border border-bd2 bg-menu px-4 text-[14px] text-tx1 hover:bg-sf3">Discard</button>
          <button onClick={save} className="relative z-[2] h-10 cursor-pointer rounded-[10px] border-0 bg-pr px-4 text-[14px] font-semibold text-prt hover:bg-prh">Save settings</button>
        </div>
      )}
      {toast && <div role="status" className="ev-in fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-xl bg-tx1 px-4 py-2.5 text-[13px] text-bg shadow-lg">{toast}</div>}
    </div>
  );
}
