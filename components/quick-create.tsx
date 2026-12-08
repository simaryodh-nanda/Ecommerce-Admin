"use client";
import { useMemo, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { CATALOG } from "@/lib/catalog";
import { TODAY } from "@/lib/calendar-events";
import { toast } from "@/lib/ui-store";
import {
  COUPONS, COUPON_SCOPES, CUSTOMERS, INR, METHODS, MODS, ROLE_DEF, ROLE_DESC, ROLE_LIST, SHIP_METHODS, STATES,
  couponStatus, firstSize, priceOf, productById, totals, variants, type Coupon, type CouponType, type Role,
} from "@/lib/store-data";
import { FIELD, FIELD_ERR, FieldErr, LABEL, Modal, Opt, SELECT, Segmented } from "@/components/modal";

// ── open/close store (the navbar Create menu and page buttons call openQuick) ──
export type QuickKind = "order" | "customer" | "coupon" | "staff";
export type QuickSeed = { editId?: number; code?: string; name?: string; text?: string };
let open: QuickKind | null = null;
let seed: QuickSeed = {};
const subs = new Set<() => void>();
export const openQuick = (k: QuickKind | null, s: QuickSeed = {}) => { open = k; seed = s; subs.forEach((f) => f()); };
const useOpen = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => open, () => null);
const close = () => openQuick(null);

const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
const Trash = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" /></svg>
);

// ── Create order ──
type OLine = { pid: number; size: string; qty: number };
function OrderModal() {
  const router = useRouter();
  const [c, setC] = useState("");
  const [lines, setLines] = useState<OLine[]>([{ pid: 1, size: "M", qty: 1 }]);
  const [method, setMethod] = useState("UPI");
  const [shipM, setShipM] = useState("Standard");
  const [coupon, setCoupon] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const cust = c === "" ? null : CUSTOMERS[+c];
  const ws = !!cust?.tags.includes("Wholesale");
  const setLine = (i: number, p: Partial<OLine> | null) => { setErr(null); setLines((ls) => (p ? ls.map((l, j) => (j === i ? { ...l, ...p } : l)) : ls.filter((_, j) => j !== i))); };
  const rows = lines.map((l) => {
    const p = productById(l.pid); const vs = variants(p); const v = vs.find((x) => x.k === l.size) ?? vs[0];
    return { p, vs, low: l.qty > v.stock ? (v.stock ? `Only ${v.stock} in stock for this size.` : "This size is sold out.") : "" };
  });
  const t = totals(lines.map((l) => ({ pid: l.pid, qty: l.qty, price: priceOf(productById(l.pid)) })), ws ? null : coupon.trim() || null, shipM, ws);
  const cErr = coupon.trim() && t.cErr ? t.cErr : ws && coupon ? "Wholesale orders use trade pricing — coupons don’t apply." : "";
  const sum = [["Subtotal", INR(t.sub)], t.disc ? [t.dl, "−" + INR(t.disc)] : null, ["Shipping", t.shipC ? INR(t.shipC) : "Free"], ["GST included", INR(t.tax)]].filter(Boolean) as string[][];

  const ok = () => {
    if (c === "") return setErr("Choose a customer first.");
    if (rows.some((r) => r.low)) return setErr("Some items don’t have enough stock. Lower the quantity or pick another size.");
    close(); toast("Order #10483 created."); router.push("/orders");
  };

  return (
    <Modal title="Create order" sub="For phone, Instagram or in-person sales. Stock is reserved as soon as you create it." w={640} err={err} cta={`Create order · ${INR(t.total)}`} onOk={ok} onClose={close}>
      <label className={LABEL}>Customer
        <select value={c} onChange={(e) => { setC(e.target.value); setErr(null); }} className={SELECT}>
          <option value="">Choose a customer…</option>
          {CUSTOMERS.filter((x) => x.status === "Active").map((x) => <option key={x.id} value={x.id}>{x.name} · {x.email}</option>)}
        </select>
      </label>
      {ws && <div className="rounded-lg bg-infos px-3 py-2 text-[13px] text-infot">Trade pricing (40% off) applied for this wholesale customer.</div>}

      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold text-tx1">Items</span>
        {lines.map((l, i) => (
          <div key={i} className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <select aria-label="Product" value={l.pid} onChange={(e) => { const p = productById(+e.target.value); setLine(i, { pid: p.id, size: firstSize(p) }); }} className={`${SELECT} w-auto! min-w-0 flex-1`}>
                {CATALOG.filter((p) => p.status === "Active").map((p) => <option key={p.id} value={p.id}>{p.name} — {INR(priceOf(p))}</option>)}
              </select>
              <select aria-label="Size" value={l.size} onChange={(e) => setLine(i, { size: e.target.value })} className={`${SELECT} w-[128px]! flex-none`}>
                {rows[i].vs.map((v) => <option key={v.k} value={v.k}>{v.size}{v.stock ? ` · ${v.stock} left` : " · sold out"}</option>)}
              </select>
              <input aria-label="Quantity" type="number" min={1} value={l.qty} onChange={(e) => setLine(i, { qty: Math.max(1, Math.floor(+e.target.value) || 1) })} className={`${FIELD} w-[68px]! flex-none`} />
              <button type="button" aria-label="Remove item" disabled={lines.length < 2} onClick={() => setLine(i, null)}
                className="grid h-9 w-9 flex-none cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-tx2 hover:bg-dgs hover:text-dgt disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-tx2"><Trash /></button>
            </div>
            {rows[i].low && <span className="text-[12.5px] font-medium text-dgt">{rows[i].low}</span>}
          </div>
        ))}
        <button type="button" onClick={() => setLines((ls) => [...ls, { pid: 6, size: firstSize(productById(6)), qty: 1 }])}
          className="inline-flex cursor-pointer items-center gap-1.5 self-start border-0 bg-transparent px-0 py-1 text-[14px] font-semibold text-prx hover:underline">
          <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          Add another item
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className={LABEL}>Payment method
          <select value={method} onChange={(e) => setMethod(e.target.value)} className={SELECT}>{METHODS.map((m) => <option key={m}>{m}</option>)}</select>
        </label>
        <label className={LABEL}>Shipping
          <select value={shipM} onChange={(e) => setShipM(e.target.value)} className={SELECT}>{SHIP_METHODS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
        </label>
        <label className={LABEL}><span>Coupon<Opt /></span>
          <input value={coupon} onChange={(e) => { setCoupon(e.target.value.toUpperCase()); setErr(null); }} placeholder="SAINTS10" className={`${FIELD} uppercase ${cErr ? FIELD_ERR : ""}`} />
          <FieldErr t={cErr} />
        </label>
      </div>

      <div className="flex flex-col gap-1.5 rounded-[10px] bg-sf2 px-3.5 py-3 text-[13.5px]">
        {sum.map(([k, v]) => <div key={k} className="flex justify-between gap-3"><span className="text-tx2">{k}</span><span className={v.startsWith("−") ? "text-okt" : "text-tx1"}>{v}</span></div>)}
        <div className="mt-1 border-t border-bd pt-2 text-[12.5px] text-tx2">
          {method === "COD" ? "Cash on delivery — payment is recorded when the courier collects it." : "The order will show “Payment pending” until you mark it as paid."}
        </div>
      </div>
    </Modal>
  );
}

// ── Add customer ──
function CustomerModal() {
  const router = useRouter();
  const ed = seed.editId != null ? CUSTOMERS[seed.editId] : null;
  const [f, setF] = useState(ed ? { name: ed.name, email: ed.email, phone: ed.phone, addr: ed.addr, city: ed.city, state: ed.state, pin: ed.pin, status: ed.status as string, tags: ed.tags.join(", ") } : { name: "", email: "", phone: "+91 ", addr: "", city: "", state: "Maharashtra", pin: "", status: "Active", tags: "" });
  const [tried, setTried] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const up = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setF((x) => ({ ...x, [k]: e.target.value })); setErr(null); };
  const e: Record<string, string> = {};
  if (tried) {
    if (!f.name.trim()) e.name = "Enter a name.";
    if (!emailOk(f.email)) e.email = "Enter a valid email, like name@example.com.";
    else if (CUSTOMERS.some((c) => c !== ed && c.email.toLowerCase() === f.email.trim().toLowerCase())) e.email = "A customer with this email already exists.";
    if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a 10-digit mobile number.";
    if (f.pin && !/^\d{6}$/.test(f.pin.trim())) e.pin = "PIN codes have 6 digits.";
  }
  const ok = () => {
    const ee: Record<string, boolean> = {
      name: !f.name.trim(), email: !emailOk(f.email) || CUSTOMERS.some((c) => c !== ed && c.email.toLowerCase() === f.email.trim().toLowerCase()),
      phone: f.phone.replace(/\D/g, "").length < 10, pin: !!f.pin && !/^\d{6}$/.test(f.pin.trim()),
    };
    if (Object.values(ee).some(Boolean)) { setTried(true); return setErr("Check the highlighted fields — your entries are kept."); }
    close(); if (ed) { toast("Customer saved."); return; } toast(`${f.name.trim()} added.`); router.push("/customers");
  };
  const fld = (k: string) => `${FIELD} ${e[k] ? FIELD_ERR : ""}`;
  return (
    <Modal title={ed ? "Edit customer" : "Add customer"} w={600} err={err} cta={ed ? "Save changes" : "Add customer"} onOk={ok} onClose={close}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className={LABEL}>Full name<input autoFocus value={f.name} onChange={up("name")} className={fld("name")} /><FieldErr t={e.name} /></label>
        <label className={LABEL}>Email<input type="email" value={f.email} onChange={up("email")} className={fld("email")} /><FieldErr t={e.email} /></label>
        <label className={LABEL}>Mobile<input type="tel" value={f.phone} onChange={up("phone")} className={fld("phone")} /><FieldErr t={e.phone} /></label>
        <label className={LABEL}>Status
          <select value={f.status} onChange={up("status")} className={SELECT}>
            <option>Active</option><option>Inactive</option><option value="Blocked">Blocked — can’t check out</option>
          </select>
        </label>
      </div>
      <label className={LABEL}>Address<input value={f.addr} onChange={up("addr")} placeholder="House / flat, street, area" className={FIELD} /></label>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className={LABEL}>City<input value={f.city} onChange={up("city")} className={FIELD} /></label>
        <label className={LABEL}>State<select value={f.state} onChange={up("state")} className={SELECT}>{STATES.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className={LABEL}>PIN code<input inputMode="numeric" value={f.pin} onChange={up("pin")} className={fld("pin")} /><FieldErr t={e.pin} /></label>
      </div>
      <label className={LABEL}><span>Tags <span className="font-normal text-tx2">— comma separated, e.g. VIP, Wholesale</span></span><input value={f.tags} onChange={up("tags")} className={FIELD} /></label>
    </Modal>
  );
}

// ── Create coupon ──
const TYPES: readonly CouponType[] = ["Percentage", "Fixed amount", "Free shipping"];
function CouponModal() {
  const ec = seed.code ? COUPONS.find((c) => c.code === seed.code) : undefined;
  const sc = ec ? (ec.applies.startsWith("Category: ") ? "Category" : ec.applies.startsWith("Product: ") ? "Product" : ec.applies) : "All products";
  const [m, setM] = useState(ec
    ? { code: ec.code, desc: ec.desc, ctype: ec.type, value: String(ec.value), min: ec.min ? String(ec.min) : "", max: ec.max ? String(ec.max) : "", limit: ec.limit ? String(ec.limit) : "", per: String(ec.per), start: ec.start, end: ec.end, scope: sc, scopeCat: ec.applies.startsWith("Category: ") ? ec.applies.slice(10) : "T-shirts", scopeProd: ec.applies.startsWith("Product: ") ? ec.applies.slice(9) : "Halo Cap", on: ec.on }
    : { code: "", desc: "", ctype: "Percentage" as CouponType, value: "10", min: "", max: "", limit: "", per: "1", start: TODAY, end: "", scope: "All products", scopeCat: "T-shirts", scopeProd: "Halo Cap", on: true });
  const [err, setErr] = useState<string | null>(null);
  const set = <K extends keyof typeof m>(k: K, v: (typeof m)[K]) => { setM((x) => ({ ...x, [k]: v })); setErr(null); };
  const cats = useMemo(() => [...new Set(CATALOG.map((p) => p.cat))], []);
  const prev = m.ctype === "Free shipping" ? "Free standard shipping" : m.ctype === "Percentage" ? `${+m.value || 0}% off${m.max ? `, up to ${INR(+m.max)}` : ""}` : `${INR(+m.value || 0)} off`;
  const preview = m.code ? `${m.code} — ${prev}${m.min ? ` on orders over ${INR(+m.min)}` : ""}.` : "Add a code to preview.";

  const ok = () => {
    if (!/^[A-Z0-9]{4,16}$/.test(m.code)) return setErr("Codes need 4–16 letters or numbers, no spaces.");
    if (COUPONS.some((c) => c !== ec && c.code === m.code)) return setErr(`${m.code} already exists.`);
    if (m.ctype !== "Free shipping" && !(+m.value > 0)) return setErr("Enter a discount above 0.");
    if (m.ctype === "Percentage" && +m.value > 90) return setErr("Percentage discounts can’t go above 90%.");
    if (!m.start) return setErr("Choose a start date.");
    if (m.end && m.end < m.start) return setErr("The end date must be after the start date.");
    const applies = m.scope === "Category" ? `Category: ${m.scopeCat}` : m.scope === "Product" ? `Product: ${m.scopeProd}` : m.scope;
    const c: Coupon = { code: m.code, desc: m.desc || prev, type: m.ctype, value: m.ctype === "Free shipping" ? 0 : +m.value, min: +m.min || 0, max: +m.max || null, limit: +m.limit || null, per: +m.per || 1, used: 0, start: m.start, end: m.end, applies, on: m.on };
    if (ec) { Object.assign(ec, { ...c, used: ec.used }); close(); toast(`${m.code} saved.`); return; }
    COUPONS.unshift(c);
    close(); toast(`${m.code} created — ${couponStatus(c).toLowerCase()}.`);
  };

  return (
    <Modal title={ec ? `Edit ${ec.code}` : "Create coupon"} w={640} err={err} cta={ec ? "Save changes" : "Create coupon"} onOk={ok} onClose={close}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className={LABEL}>
          <span className="flex items-center justify-between gap-2">Coupon code
            <button type="button" onClick={() => set("code", "FS" + Math.random().toString(36).slice(2, 8).toUpperCase())} className="cursor-pointer border-0 bg-transparent p-0 text-[13px] font-medium text-prx hover:underline">Generate</button>
          </span>
          <input autoFocus value={m.code} onChange={(e) => set("code", e.target.value.toUpperCase().replace(/\s/g, ""))} placeholder="DIWALI20" className={`${FIELD} tracking-[.04em]`} />
        </label>
        <label className={LABEL}><span>Internal description<Opt /></span><input value={m.desc} onChange={(e) => set("desc", e.target.value)} className={FIELD} /></label>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] font-semibold text-tx1">Discount type</span>
        <Segmented label="Discount type" value={m.ctype} options={TYPES} onChange={(v) => set("ctype", v)} />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {m.ctype !== "Free shipping" && (
          <label className={LABEL}>{m.ctype === "Percentage" ? "Discount (%)" : "Discount (₹)"}<input type="number" min={0} value={m.value} onChange={(e) => set("value", e.target.value)} className={FIELD} /></label>
        )}
        <label className={LABEL}>Minimum spend (₹)<input type="number" min={0} value={m.min} onChange={(e) => set("min", e.target.value)} placeholder="None" className={FIELD} /></label>
        {m.ctype === "Percentage" && (
          <label className={LABEL}>Maximum discount (₹)<input type="number" min={0} value={m.max} onChange={(e) => set("max", e.target.value)} placeholder="No cap" className={FIELD} /></label>
        )}
        <label className={LABEL}>Total usage limit<input type="number" min={0} value={m.limit} onChange={(e) => set("limit", e.target.value)} placeholder="Unlimited" className={FIELD} /></label>
        <label className={LABEL}>Uses per customer<input type="number" min={1} value={m.per} onChange={(e) => set("per", e.target.value)} className={FIELD} /></label>
        <label className={LABEL}>Starts<input type="date" value={m.start} onChange={(e) => set("start", e.target.value)} className={FIELD} /></label>
        <label className={LABEL}><span>Expires<Opt /></span><input type="date" value={m.end} onChange={(e) => set("end", e.target.value)} className={FIELD} /></label>
      </div>
      <label className={LABEL}>Applies to
        <select value={m.scope} onChange={(e) => set("scope", e.target.value)} className={SELECT}>{COUPON_SCOPES.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      {m.scope === "Category" && <label className={LABEL}>Category<select value={m.scopeCat} onChange={(e) => set("scopeCat", e.target.value)} className={SELECT}>{cats.map((c) => <option key={c}>{c}</option>)}</select></label>}
      {m.scope === "Product" && <label className={LABEL}>Product<select value={m.scopeProd} onChange={(e) => set("scopeProd", e.target.value)} className={SELECT}>{CATALOG.filter((p) => p.status === "Active").map((p) => <option key={p.id}>{p.name}</option>)}</select></label>}
      <label className="flex cursor-pointer items-center gap-2.5 text-[14px] text-tx1">
        <input type="checkbox" checked={m.on} onChange={(e) => set("on", e.target.checked)} className="h-[18px] w-[18px] cursor-pointer accent-pr" />
        Active — customers can use it between the dates above
      </label>
      <div className="rounded-lg bg-sf2 px-3 py-2.5 text-[13.5px] text-tx">{preview}</div>
    </Modal>
  );
}

// ── Invite a team member ──
function StaffModal() {
  const who = seed.name;
  const curRole = (ROLE_LIST.find((r) => seed.text?.includes(r)) ?? "Support Staff") as Role;
  const mail = seed.text?.match(/[w.]+@[w.]+/)?.[0] ?? "";
  const [f, setF] = useState<{ name: string; email: string; role: Role }>({ name: who ?? "", email: mail, role: who ? curRole : "Support Staff" });
  const [err, setErr] = useState<string | null>(null);
  const ok = () => {
    if (who) { close(); toast(f.role === "Super Admin" && curRole === "Super Admin" ? "Super Admin always has full access." : `${who} is now ${f.role}.`, f.role === curRole && curRole === "Super Admin" ? "info" : "ok"); return; }
    if (!f.name.trim()) return setErr("Enter their name.");
    if (!emailOk(f.email)) return setErr("Enter a valid email address.");
    close(); toast(`Invite logged for ${f.email.trim()}. Prototype: no email is sent.`, "info");
  };
  const perms = ROLE_DEF[f.role];
  return (
    <Modal title={who ? `Change role for ${who}` : "Invite a team member"} sub={who ? mail : "They’ll get an email with a link to set a password."} w={560} err={err} cta={who ? "Save role" : "Send invite"} onOk={ok} onClose={close}>
      {!who && <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className={LABEL}>Name<input autoFocus value={f.name} onChange={(e) => { setF({ ...f, name: e.target.value }); setErr(null); }} className={FIELD} /></label>
        <label className={LABEL}>Work email<input type="email" value={f.email} onChange={(e) => { setF({ ...f, email: e.target.value }); setErr(null); }} placeholder="name@fallensaints.in" className={FIELD} /></label>
      </div>}
      <label className={LABEL}>Role
        <select value={f.role} onChange={(e) => setF({ ...f, role: e.target.value as Role })} className={SELECT}>{ROLE_LIST.map((r) => <option key={r}>{r}</option>)}</select>
        <span className="text-[13px] font-normal text-tx2">{ROLE_DESC[f.role]}</span>
      </label>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-x-4 gap-y-1.5 rounded-[10px] bg-sf2 px-3.5 py-3 text-[13px]">
        {MODS.map((mo, i) => (
          <div key={mo} className="flex justify-between gap-2">
            <span className="text-tx">{mo}</span>
            <span className={`font-semibold ${perms[i] === "F" ? "text-okt" : perms[i] === "V" ? "text-infot" : "text-tx3"}`}>{perms[i] === "F" ? "Full" : perms[i] === "V" ? "View" : "—"}</span>
          </div>
        ))}
      </div>
    </Modal>
  );
}

export function QuickCreate() {
  const k = useOpen();
  if (k === "order") return <OrderModal />;
  if (k === "customer") return <CustomerModal key={seed.editId ?? "new"} />;
  if (k === "coupon") return <CouponModal key={seed.code ?? "new"} />;
  if (k === "staff") return <StaffModal key={seed.name ?? "new"} />;
  return null;
}
