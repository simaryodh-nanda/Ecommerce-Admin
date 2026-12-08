"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CLOCK_ORDERS, PRODUCTS, STATUS_BADGE, inr, type ClockOrder } from "@/lib/orders";
import { products as productList } from "@/lib/lists/products";

type Role = "guest" | "customer" | "admin";
type Card = { t: string; s: string; b: string; bCls: string; tile: string; img?: string };
type Msg = { from: "me" | "bot"; t: string; cards?: Card[]; verify?: boolean };

const AV = {
  blob: "M24 4c11 0 20 7 20 19s-8 21-20 21S4 35 4 23 13 4 24 4z",
  tee: "M16 6q8 5 16 0l12 7-4 9-4-2v22H12V20l-4 2-4-9z",
  star: "M24 4l5.6 11.4 12.6 1.8-9.1 8.9 2.2 12.5L24 32.7 12.7 38.6l2.2-12.5-9.1-8.9 12.6-1.8z",
};
const COLORS = [["#B4532E", "Rust"], ["#1F2A44", "Ink"], ["#5B7F26", "Olive"], ["#0E8A7E", "Teal"], ["#7559D9", "Violet"]] as const;
const TABS = [
  ["look", "Look", "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"],
  ["know", "Knowledge", "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6"],
  ["data", "Data & privacy", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"],
  ["install", "Install", "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"],
] as const;
const EXT: Record<string, string> = { xlsx: "bg-[#1D7A45]", xls: "bg-[#1D7A45]", csv: "bg-[#2E7D5B]", pdf: "bg-[#C0392B]", docx: "bg-[#2B5797]", txt: "bg-[#6B6257]" };
const SCOPES = [
  ["orders", "Orders", "Status, tracking and returns for the signed-in customer"],
  ["products", "Products & stock", "Prices and \"in stock\" or \"low stock\" for everyone"],
  ["payments", "Payments", "Payment status on the customer's own orders"],
  ["customers", "Customers", "Contact details, for staff only, always masked"],
] as const;
const ROLES = [
  ["Guest", "bg-tx3", ["Products, sizes and prices", "Shipping and return policies", "Your FAQs and files"]],
  ["Signed-in customer", "bg-ok", ["Everything a guest sees", "Only their own orders and returns", "Their own payment status"]],
  ["Staff", "bg-pr", ["Everything above", "Any order, sales and stock", "Customer details (masked)"]],
] as const;

// Catalog derived from the products list (name, price, stock, availability, thumbnail).
const CATALOG = productList.rows.map((r) => {
  const name = r.cells[0].parts.find((p) => p.k === "text");
  const thumb = r.cells[0].parts.find((p) => p.k === "thumb");
  const price = r.cells[3].parts.find((p) => p.k === "text");
  const stock = r.cells[4].parts.find((p) => p.k === "text");
  const pill = r.cells[4].parts.find((p) => p.k === "pill");
  const status = r.cells[5].parts.find((p) => p.k === "pill");
  return {
    name: name?.k === "text" ? name.lines[0].t : "",
    price: price?.k === "text" ? price.lines[0].t : "",
    stock: stock?.k === "text" ? Number(stock.lines[0].t) : 0,
    avail: pill?.k === "pill" ? pill.t : "In stock",
    draft: status?.k === "pill" && status.t === "Draft",
    tile: thumb?.k === "thumb" ? thumb.tile : "#DDD5C6",
    img: thumb?.k === "thumb" ? thumb.img : undefined,
  };
});
const AVAIL_CLS: Record<string, string> = { "In stock": "bg-oks text-okt", "Low stock": "bg-wns text-wnt", "Out of stock": "bg-dgs text-dgt" };

const orderCard = (o: ClockOrder): Card => ({
  t: `${o.id} · ${inr(o.total)}`, s: `${o.items > 1 ? `${o.items} items` : o.product} · ${o.date}`,
  b: o.status, bCls: STATUS_BADGE[o.status], tile: PRODUCTS[o.product].tile, img: PRODUCTS[o.product].img,
});

type Bot = {
  on: boolean; name: string; avatar: keyof typeof AV; color: string; launcher: "bubble" | "pill"; side: "right" | "left";
  greet: string; tone: "friendly" | "neutral" | "playful"; chips: string[]; qa: { q: string; a: string }[]; notes: string;
  files: { name: string; size: number; rows: number }[]; scopes: Record<(typeof SCOPES)[number][0], boolean>; verify: "session" | "otp" | "email"; as: Role;
};

function answer(b: Bot, q: string): Msg {
  const role = b.as, L = q.toLowerCase();
  const hi = b.tone === "playful" ? " ✨" : b.tone === "friendly" ? " 🙂" : "";
  const has = (...w: string[]) => w.some((x) => L.includes(x));
  const words = L.replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 3);
  let best: { q: string; a: string } | null = null, bs = 0;
  b.qa.forEach((x) => {
    const qw = x.q.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 3);
    const sc = qw.length ? qw.filter((w) => words.includes(w)).length / qw.length : 0;
    if (sc > bs) { bs = sc; best = x; }
  });
  if (best && bs >= 0.6) return { from: "bot", t: (best as { a: string }).a };

  if (has("revenue", "sales", "how many orders", "pending orders", "low stock", "staff", "profit", "top customer", "all orders")) {
    if (role !== "admin") return { from: "bot", t: "That is private store information, so I can't share it here. I can help with products, sizes, delivery or your own orders." };
    if (has("low stock")) {
      const low = CATALOG.filter((p) => p.avail === "Low stock").map((p) => `${p.name} (${p.stock})`);
      return { from: "bot", t: `Running low: ${low.slice(0, 4).join(", ")}${low.length > 4 ? ` and ${low.length - 4} more.` : "."}` };
    }
    const today = CLOCK_ORDERS.filter((o) => o.date === "1 Nov");
    const pend = CLOCK_ORDERS.filter((o) => o.status === "Pending");
    return { from: "bot", t: `Today so far: ${today.length} orders worth ${inr(today.reduce((a, o) => a + o.total, 0))}. ${pend.length} orders are waiting for confirmation:`, cards: pend.slice(0, 3).map(orderCard) };
  }

  const idm = q.match(/(?:fs-?)?(10\d{3})/i);
  if (idm || has("order", "track", "where is", "shipped", "package", "parcel")) {
    if (!b.scopes.orders) return { from: "bot", t: "I can't look up orders right now. Please email support@fallensaints.in and the team will help." };
    if (role === "guest") return { from: "bot", t: "Happy to check that! For your privacy I first need to confirm it's you.", verify: true };
    const mineAll = CLOCK_ORDERS.filter((o) => o.name === "Aarav Mehta");
    if (idm) {
      const o = CLOCK_ORDERS.find((x) => x.id === `FS-${idm[1]}`);
      if (!o) return { from: "bot", t: `I couldn't find order FS-${idm[1]}. Could you double-check the number?` };
      if (role === "customer" && !mineAll.includes(o)) return { from: "bot", t: `I can only share orders placed from your account, and FS-${idm[1]} isn't one of them. If it's yours, sign in with the email you used for it.` };
      return { from: "bot", t: role === "admin" ? `Here it is (customer: ${o.name}):` : `Here it is${hi}`, cards: [orderCard(o)] };
    }
    const mine = role === "admin" ? CLOCK_ORDERS.slice(0, 3) : mineAll.slice(0, 3);
    return { from: "bot", t: role === "admin" ? "Latest orders across the store:" : `Here are your latest orders${hi}`, cards: mine.map(orderCard) };
  }
  if (has("return", "exchange", "refund")) return { from: "bot", t: `You can return or exchange within 7 days of delivery. Exchanges are free, and refunds reach you in 5 to 7 days.${role === "customer" ? " Want me to start one for an order on your account?" : ""}` };
  if (has("size", "fit", "chart")) return { from: "bot", t: "Our tees are oversized with a dropped shoulder, so go one size down for a regular fit. Chest: S 42\", M 44\", L 46\", XL 48\"." };
  if (has("ship", "deliver", "days")) return { from: "bot", t: "Delivery takes 2 to 4 days in metro cities and up to 7 days elsewhere. Shipping is free over ₹999." };
  if (has("email", "phone", "address", "customer")) {
    if (role !== "admin") return { from: "bot", t: "I can't share anyone's personal details. You can update your own address from My account." };
    if (!b.scopes.customers) return { from: "bot", t: "Customer details are switched off for the assistant. Turn on Customers in Data & privacy to allow it." };
    return { from: "bot", t: "Latest customer: Aarav Mehta, a***@gmail.com, Mumbai." };
  }
  const prod = b.scopes.products ? CATALOG.find((p) => !p.draft && p.name.toLowerCase().split(" ").filter((w) => w.length > 3).some((w) => L.includes(w))) : null;
  if (prod) {
    const t = role === "admin" ? `${prod.name} has ${prod.stock} units in stock.`
      : prod.avail === "Out of stock" ? `Sorry, ${prod.name} is sold out right now.`
      : `${prod.name}${prod.avail === "Low stock" ? " is almost gone, so grab it soon" : " is in stock"}${hi}`;
    return { from: "bot", t, cards: [{ t: prod.name, s: prod.price, b: role === "admin" ? `${prod.stock} in stock` : prod.avail, bCls: AVAIL_CLS[prod.avail], tile: prod.tile, img: prod.img }] };
  }
  if (best && bs >= 0.34) return { from: "bot", t: (best as { a: string }).a };
  if (/^(hi|hey|hello)\b/.test(L)) return { from: "bot", t: `Hey${hi} How can I help?` };
  return { from: "bot", t: "I'm not sure about that yet. Want me to pass it to the team? They usually reply within a few hours." };
}

const Icon = ({ d, size = 15, sw = 1.8 }: { d: string; size?: number; sw?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

function Mascot({ kind, color, size = 44 }: { kind: keyof typeof AV; color: string; size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      {kind === "star"
        ? <path d={AV.star} fill={color} stroke={color} strokeWidth={3} strokeLinejoin="round" />
        : <path d={AV[kind]} fill={color} />}
      {kind === "blob" && <>
        <circle cx="17" cy="22" r="3" fill="#fff" /><circle cx="31" cy="22" r="3" fill="#fff" />
        <circle cx="17.6" cy="22.6" r="1.4" fill="#1d1a16" /><circle cx="31.6" cy="22.6" r="1.4" fill="#1d1a16" />
        <path d="M19 30q5 4 10 0" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <ellipse cx="12" cy="28" rx="3" ry="2" fill="#fff" opacity=".35" /><ellipse cx="36" cy="28" rx="3" ry="2" fill="#fff" opacity=".35" />
      </>}
      {kind === "tee" && <>
        <path d="M18 7q6 5 12 0" stroke="#fff" strokeWidth="1.6" fill="none" opacity=".6" />
        <circle cx="19" cy="25" r="2.4" fill="#fff" /><circle cx="29" cy="25" r="2.4" fill="#fff" />
        <circle cx="19.4" cy="25.5" r="1.1" fill="#1d1a16" /><circle cx="29.4" cy="25.5" r="1.1" fill="#1d1a16" />
        <path d="M21 31q3 2.6 6 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      </>}
      {kind === "star" && <>
        <circle cx="20" cy="22" r="2.2" fill="#fff" /><circle cx="28" cy="22" r="2.2" fill="#fff" />
        <path d="M21 27q3 2.4 6 0" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </>}
    </svg>
  );
}

const chipCls = (on: boolean) => `h-[30px] cursor-pointer rounded-[15px] border px-3 text-[12.5px] ${on ? "border-pr bg-prs text-prx" : "border-bd bg-transparent text-tx2 hover:text-tx1"}`;
const inCls = "h-9 rounded-[10px] border border-bd2 bg-sf2 px-2.5 text-[13px] text-tx1 outline-none focus:border-pr focus:shadow-[0_0_0_3px_var(--color-prs)]";
const lab = "flex flex-col gap-1.5 text-[12.5px] text-tx2";

function Switch({ on }: { on: boolean }) {
  return (
    <span className={`relative h-[22px] w-[38px] flex-none rounded-[11px] transition-colors duration-200 ${on ? "bg-pr" : "bg-bd2"}`}>
      <span className={`absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.25)] transition-[left] duration-200 ${on ? "left-[18px]" : "left-0.5"}`} />
    </span>
  );
}

export function ChatAssistant() {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("look");
  const [b, setB0] = useState<Bot>({
    on: true, name: "Saint", avatar: "blob", color: "#B4532E", launcher: "bubble", side: "right",
    greet: "Hi, I'm Saint! Ask me about sizes, delivery or your order.", tone: "friendly",
    chips: ["Where is my order?", "Size guide", "Return policy", "Is the Halo Cap in stock?"],
    qa: [
      { q: "Do you ship internationally?", a: "Not yet. We ship across India only." },
      { q: "Is cash on delivery available?", a: "Yes, cash on delivery is available on orders under ₹5,000." },
      { q: "How should I wash my tee?", a: "Cold wash inside out and dry in shade. Please don't tumble dry." },
    ],
    notes: "", files: [{ name: "size-chart.xlsx", size: 18400, rows: 12 }, { name: "returns-policy.pdf", size: 96000, rows: 0 }],
    scopes: { orders: true, products: true, payments: true, customers: false }, verify: "otp", as: "customer",
  });
  const set = (p: Partial<Bot>) => setB0((x) => ({ ...x, ...p }));
  const [open, setOpen] = useState(true);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" }); }, [msgs, typing]);

  const flash = (t: string) => { setToast(t); timers.current.push(setTimeout(() => setToast(""), 2200)); };
  const send = (txt: string) => {
    const q = txt.trim(); if (!q) return;
    setMsgs((m) => [...m, { from: "me", t: q }]); setDraft(""); setTyping(true);
    timers.current.push(setTimeout(() => { setTyping(false); setMsgs((m) => [...m, answer(b, q)]); }, 650 + Math.min(900, q.length * 12)));
  };
  const upFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files ?? []).forEach((f) => {
      const ext = (f.name.split(".").pop() ?? "").toLowerCase();
      const add = (rows: number, qa: { q: string; a: string }[] = []) => setB0((x) => ({ ...x, files: [...x.files, { name: f.name, size: f.size, rows }], qa: [...x.qa, ...qa] }));
      if (ext === "csv" || ext === "txt") {
        const rd = new FileReader();
        rd.onload = () => {
          const qa = String(rd.result).split(/\r?\n/).map((l) => l.split(/,(.+)/)).filter((x) => x.length > 1 && x[0].trim() && x[1].trim())
            .map((x) => ({ q: x[0].trim().replace(/^"|"$/g, ""), a: x[1].trim().replace(/^"|"$/g, "") }));
          add(qa.length, qa); flash(qa.length ? `${qa.length} questions added from ${f.name}.` : `${f.name} added.`);
        };
        rd.readAsText(f);
      } else { add(0); flash(`${f.name} added to the assistant's knowledge.`); }
    });
    e.target.value = "";
  };
  const code1 = `<script src="https://cdn.fallensaints.in/chat.js" defer></script>\n<script>\n  window.FSChat = {\n    bot: "fs_saint_01",\n    name: "${b.name}",\n    color: "${b.color}",\n    position: "${b.side}",\n    greeting: "${b.greet.replace(/"/g, '\\"')}"\n  };\n</script>`;
  const code2 = "// On your server (never in the browser)\nconst signature = hmacSHA256(customer.id, process.env.FS_CHAT_SECRET);\n\n// On your site, after the customer logs in\nFSChat.identify({\n  customerId: customer.id,\n  name: customer.firstName,\n  signature\n});";
  const copy = (txt: string, what: string) => { navigator.clipboard?.writeText(txt).catch(() => {}); flash(`${what} copied.`); };
  const shown: Msg[] = [{ from: "bot", t: b.greet }, ...msgs];
  const who = b.as === "guest" ? "Usually replies instantly" : b.as === "customer" ? "Signed in as Aarav M." : "Staff mode · full store access";

  return (
    <div className="flex flex-col gap-3.5" style={{ ["--bc" as string]: b.color }}>
      <div className="a-up flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">Chat assistant</h1>
          <p className="mb-0 mt-[3px] text-[13px] text-tx2">A small helper on your website that answers from your own FAQs, files and store data, and only ever shows people what they are allowed to see.</p>
        </div>
        <button role="switch" aria-checked={b.on} onClick={() => set({ on: !b.on })}
          className="flex h-[38px] cursor-pointer items-center gap-2.5 rounded-[19px] border border-bd bg-sf px-3.5 text-[13px] text-tx1">
          Show on my website<Switch on={b.on} />
        </button>
      </div>

      <div className="grid items-start gap-3.5 xl:grid-cols-[minmax(0,1.15fr)_minmax(360px,.85fr)]">
        <section className="a-up glass stitch flex min-w-0 flex-col rounded-[22px]">
          <div role="tablist" aria-label="Assistant settings" className="relative z-[2] flex gap-1 border-b border-bd px-2.5 pt-2.5">
            {TABS.map(([k, t, ic]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
                className={`inline-flex h-[38px] cursor-pointer items-center gap-[7px] border-0 border-b-2 bg-transparent px-3.5 text-[13px] ${tab === k ? "border-pr text-tx1" : "border-transparent text-tx2 hover:text-tx1"}`}>
                <Icon d={ic} />{t}
              </button>
            ))}
          </div>

          <div className="relative z-[2] flex flex-col gap-[18px] p-[18px]">
            {tab === "look" && <>
              <div className="flex flex-wrap gap-4">
                <label className={`${lab} min-w-[240px] max-w-[50%] flex-1`}>Name<input value={b.name} onChange={(e) => set({ name: e.target.value || "Saint" })} className={inCls} /></label>
                <div className={lab}>Tone<div className="flex flex-wrap items-center gap-1.5">
                  {(["friendly", "neutral", "playful"] as const).map((v) => <button key={v} aria-pressed={b.tone === v} onClick={() => set({ tone: v })} className={chipCls(b.tone === v)}>{v[0].toUpperCase() + v.slice(1)}</button>)}
                </div></div>
              </div>
              <div className={lab}>Mascot<div className="flex flex-wrap gap-2.5">
                {(["blob", "tee", "star"] as const).map((v) => (
                  <button key={v} aria-pressed={b.avatar === v} aria-label={v} onClick={() => set({ avatar: v })}
                    className={`flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 bg-sf2 px-2.5 py-2 text-[11.5px] text-tx2 ${b.avatar === v ? "border-pr" : "border-transparent"}`}>
                    <Mascot kind={v} color={b.color} />{v[0].toUpperCase() + v.slice(1)}
                  </button>
                ))}
              </div></div>
              <div className="flex flex-wrap gap-4">
                <div className={`${lab} flex-1`}>Colour<div className="flex flex-wrap items-center gap-1.5">
                  {COLORS.map(([v, t]) => (
                    <button key={v} aria-pressed={b.color === v} aria-label={t} title={t} onClick={() => set({ color: v })}
                      className={`h-[30px] w-[30px] cursor-pointer rounded-full border-[3px] p-0 ${b.color === v ? "border-tx1" : "border-transparent"}`} style={{ background: v }} />
                  ))}
                </div></div>
                <div className={`${lab} flex-1`}>Button<div className="flex flex-wrap items-center gap-1.5">
                  {([["bubble", "Bubble"], ["pill", "Bubble + text"]] as const).map(([v, t]) => <button key={v} aria-pressed={b.launcher === v} onClick={() => set({ launcher: v })} className={chipCls(b.launcher === v)}>{t}</button>)}
                </div></div>
                <div className={`${lab} flex-1`}>Corner<div className="flex flex-wrap items-center gap-1.5">
                  {([["right", "Right"], ["left", "Left"]] as const).map(([v, t]) => <button key={v} aria-pressed={b.side === v} onClick={() => set({ side: v })} className={chipCls(b.side === v)}>{t}</button>)}
                </div></div>
              </div>
              <label className={lab}>Greeting<textarea rows={2} value={b.greet} onChange={(e) => set({ greet: e.target.value })} className={`${inCls} h-auto resize-y py-2`} /></label>
              <label className={lab}><span>Suggested questions <span className="text-tx3">(comma separated, max 4)</span></span>
                <input value={b.chips.join(", ")} onChange={(e) => set({ chips: e.target.value.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 4) })} className={inCls} />
              </label>
            </>}

            {tab === "know" && <>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[14px] text-tx1">Questions &amp; answers</span>
                  <button onClick={() => set({ qa: [...b.qa, { q: "", a: "" }] })} className="h-[30px] cursor-pointer rounded-[15px] border border-pr bg-transparent px-3 text-[12.5px] text-prx">+ Add</button>
                </div>
                <div className="flex flex-col gap-2">
                  {b.qa.map((x, i) => (
                    <div key={i} className="grid grid-cols-[1fr_1.4fr_auto] items-start gap-1.5">
                      <input value={x.q} aria-label="Question" placeholder="Question" className={inCls} onChange={(e) => set({ qa: b.qa.map((y, j) => (j === i ? { ...y, q: e.target.value } : y)) })} />
                      <textarea value={x.a} aria-label="Answer" placeholder="Answer" rows={1} className={`${inCls} h-auto min-h-9 resize-y py-2`} onChange={(e) => set({ qa: b.qa.map((y, j) => (j === i ? { ...y, a: e.target.value } : y)) })} />
                      <button aria-label="Remove question" onClick={() => set({ qa: b.qa.filter((_, j) => j !== i) })} className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-tx2 hover:bg-sf3 hover:text-tx1"><Icon d="M18 6 6 18M6 6l12 12" size={14} sw={2} /></button>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[14px] text-tx1">Files</span>
                <p className="mb-2 mt-0.5 text-[12px] text-tx2">Size charts, policies, product sheets. A CSV or text file with one &quot;question, answer&quot; per line becomes Q&amp;A automatically.</p>
                <label className="relative flex h-16 cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-[1.5px] border-dashed border-bd2 text-[13px] text-tx2 transition-colors hover:border-pr hover:bg-prs">
                  <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" size={20} />
                  <span>Upload .xlsx, .csv, .pdf, .docx or .txt</span>
                  <input type="file" multiple accept=".xlsx,.xls,.csv,.pdf,.docx,.txt" onChange={upFile} className="absolute h-px w-px opacity-0" />
                </label>
                <div className="mt-2 flex flex-col gap-1.5">
                  {b.files.map((f, i) => {
                    const ext = (f.name.split(".").pop() ?? "").toLowerCase();
                    return (
                      <div key={f.name + i} className="ev-in flex items-center gap-2.5 rounded-xl border border-bd bg-sf2 px-2.5 py-2">
                        <span className={`grid h-[34px] w-[34px] flex-none place-items-center rounded-[9px] text-[9.5px] text-white ${EXT[ext] ?? "bg-[#6B6257]"}`}>{ext.toUpperCase()}</span>
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="truncate text-[13px] text-tx1">{f.name}</span>
                          <span className="text-[11.5px] text-tx2">{(f.size / 1024).toFixed(0)} KB{f.rows ? ` · ${f.rows} Q&A rows` : ""}</span>
                        </span>
                        <span className="rounded-[9px] bg-oks px-2 py-0.5 text-[11px] text-okt">Learned</span>
                        <button aria-label="Remove file" onClick={() => set({ files: b.files.filter((_, j) => j !== i) })} className="grid h-6 w-6 cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-tx2 hover:bg-sf3"><Icon d="M18 6 6 18M6 6l12 12" size={13} sw={2} /></button>
                      </div>
                    );
                  })}
                </div>
              </div>
              <label className={lab}>Anything else it should know
                <textarea rows={3} value={b.notes} onChange={(e) => set({ notes: e.target.value })} placeholder="e.g. We ship from Mumbai. COD available under ₹5,000." className={`${inCls} h-auto resize-y py-2`} />
              </label>
            </>}

            {tab === "data" && <>
              <div>
                <span className="text-[14px] text-tx1">Store data it can use</span>
                <div className="mt-2 flex flex-col gap-1.5">
                  {SCOPES.map(([k, t, s]) => (
                    <button key={k} role="switch" aria-checked={b.scopes[k]} onClick={() => set({ scopes: { ...b.scopes, [k]: !b.scopes[k] } })}
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-[14px] border border-bd bg-sf2 px-3 py-2.5 text-left">
                      <span className="flex flex-col"><span className="text-[13px] text-tx1">{t}</span><span className="text-[11.5px] text-tx2">{s}</span></span>
                      <Switch on={b.scopes[k]} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[14px] text-tx1">Who sees what</span>
                <div className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-2">
                  {ROLES.map(([t, c, items]) => (
                    <div key={t} className="rounded-[14px] border border-bd bg-sf2 p-3">
                      <div className="flex items-center gap-[7px] text-[13px] text-tx1"><span className={`h-2 w-2 rounded-full ${c}`} />{t}</div>
                      <ul className="mb-0 mt-2 pl-4 text-[12px] leading-[1.6] text-tx2">{items.map((i) => <li key={i}>{i}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </div>
              <div className={lab}>How customers prove who they are<div className="flex flex-wrap items-center gap-1.5">
                {([["session", "Store login"], ["otp", "Phone OTP"], ["email", "Email + order number"]] as const).map(([v, t]) => <button key={v} aria-pressed={b.verify === v} onClick={() => set({ verify: v })} className={chipCls(b.verify === v)}>{t}</button>)}
              </div></div>
              <div className="rounded-[14px] bg-prs px-3.5 py-3 text-[12.5px] leading-[1.6] text-tx1">
                <div className="mb-1 flex items-center gap-[7px] text-prx"><Icon d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" size={14} sw={2} />Always on, can&apos;t be switched off</div>
                Never shows one customer&apos;s orders, address, phone or payments to anyone else · Never tells customers about revenue, exact stock or staff · Store-wide answers only after a staff login · Phone numbers and emails are masked in chat
              </div>
            </>}

            {tab === "install" && <>
              {([["1. Add to your website", "Paste before the closing </body> tag. Already added to your Online store.", code1, "Website snippet"],
                ["2. Let signed-in customers see their own orders", "Create the signature on your server with your secret key, never in the browser. Without a valid signature the assistant treats the visitor as a guest.", code2, "Identity snippet"]] as const).map(([t, s, code, what]) => (
                <div key={t}>
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] text-tx1">{t}</span>
                    <button onClick={() => copy(code, what)} className="h-[30px] cursor-pointer rounded-[15px] border border-pr bg-transparent px-3 text-[12.5px] text-prx">Copy</button>
                  </div>
                  <p className="mb-2 mt-0.5 text-[12px] text-tx2">{s}</p>
                  <pre className="m-0 whitespace-pre-wrap break-words rounded-[14px] bg-[#17161B] px-3.5 py-3 font-mono text-[12px] leading-[1.55] text-[#E8E4DC]">{code}</pre>
                </div>
              ))}
            </>}
          </div>
        </section>

        <section className="a-up glass stitch relative flex min-w-0 flex-col gap-2.5 rounded-[22px] p-3.5 [animation-delay:.06s]">
          <div className="relative z-[2] flex flex-wrap items-center justify-between gap-2">
            <h2 className="m-0 text-[14px] text-tx1">Try it</h2>
            <div role="group" aria-label="Test as" className="flex gap-0.5 rounded-[13px] bg-sf3 p-[3px]">
              {([["guest", "Guest"], ["customer", "Customer · Aarav"], ["admin", "Staff"]] as const).map(([v, t]) => (
                <button key={v} aria-pressed={b.as === v} onClick={() => { set({ as: v }); setMsgs([]); }}
                  className={`h-[26px] cursor-pointer rounded-[10px] border-0 px-2.5 text-[12px] ${b.as === v ? "bg-prs text-prx" : "bg-transparent text-tx2 hover:text-tx1"}`}>{t}</button>
              ))}
            </div>
          </div>

          <div className="relative z-[2] h-[560px] overflow-hidden rounded-[18px] border border-bd bg-sf2">
            <div aria-hidden="true" className="absolute inset-0 flex flex-col gap-2.5 p-4 opacity-55 blur-[1px]">
              <div className="h-[26px] rounded-lg bg-sf3" /><div className="flex-1 rounded-xl bg-sf3" />
              <div className="grid h-[90px] grid-cols-3 gap-2"><span className="rounded-[10px] bg-sf3" /><span className="rounded-[10px] bg-sf3" /><span className="rounded-[10px] bg-sf3" /></div>
            </div>

            {open && (
              <div role="dialog" aria-label={`Chat with ${b.name}`}
                className={`cb-panel absolute bottom-[84px] flex h-[440px] w-[min(340px,calc(100%-32px))] flex-col overflow-hidden rounded-[22px] bg-[#FFFDF9] font-sans shadow-[0_24px_60px_-18px_rgba(20,15,10,.45)] ${b.side === "left" ? "left-4" : "right-4"}`}>
                <div className="flex items-center gap-2.5 bg-[var(--bc)] px-3.5 py-3 text-white">
                  <span className="cb-bob grid h-[34px] w-[34px] place-items-center rounded-full bg-white">
                    <svg viewBox="0 0 48 48" width={28} height={28} aria-hidden="true">
                      <path d={AV[b.avatar]} fill={b.color} /><circle cx="18" cy="23" r="2.6" fill="#fff" /><circle cx="30" cy="23" r="2.6" fill="#fff" />
                      <path d="M20 30q4 3 8 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col leading-[1.2]"><span className="text-[14px]">{b.name}</span><span className="text-[11px] opacity-85">{who}</span></span>
                  <button onClick={() => setMsgs([])} aria-label="Restart chat" title="Restart chat" className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border-0 bg-white/20 text-white"><Icon d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" size={13} sw={2.2} /></button>
                  <button onClick={() => setOpen(false)} aria-label="Minimise chat" className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border-0 bg-white/20 text-white"><Icon d="M5 12h14" size={13} sw={2.2} /></button>
                </div>

                <div ref={scroller} className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto p-3">
                  {shown.map((m, i) => (
                    <div key={i} className={`cb-m flex max-w-[86%] flex-col gap-1.5 ${m.from === "me" ? "items-end self-end" : "self-start"}`}>
                      <div className={`px-3 py-[9px] text-[13px] leading-[1.45] ${m.from === "me" ? "rounded-[16px_16px_6px_16px] bg-[var(--bc)] text-white" : "rounded-[16px_16px_16px_6px] bg-[#F3EDE4] text-[#1D1A16]"}`}>{m.t}</div>
                      {m.cards?.map((k) => (
                        <button key={k.t} className="flex w-full cursor-pointer items-center gap-[9px] rounded-[14px] border border-[#EEE5D8] bg-white p-2">
                          <span className="grid h-9 w-9 flex-none place-items-center overflow-hidden rounded-[9px]" style={{ background: k.tile }}>
                            {k.img && <Image src={k.img} alt="" width={36} height={36} className="h-full w-full object-contain" />}
                          </span>
                          <span className="flex min-w-0 flex-1 flex-col text-left">
                            <span className="text-[12.5px] text-[#1d1a16]">{k.t}</span>
                            <span className="text-[11px] text-[#6b6257]">{k.s}</span>
                          </span>
                          <span className={`whitespace-nowrap rounded-lg px-[7px] py-0.5 text-[10.5px] ${k.bCls}`}>{k.b}</span>
                        </button>
                      ))}
                      {m.verify && b.as === "guest" && (
                        <button onClick={() => { set({ as: "customer" }); setMsgs((ms) => [...ms, { from: "bot", t: "Verified ✓ You're signed in as Aarav. Ask me again and I'll show orders on your account." }]); }}
                          className="h-8 cursor-pointer self-start rounded-2xl border-0 bg-[var(--bc)] px-3.5 text-[12.5px] text-white">Verify with phone OTP</button>
                      )}
                    </div>
                  ))}
                  {typing && <div className="cb-m self-start"><div className="cb-typing flex gap-1 rounded-[16px_16px_16px_6px] bg-[#F3EDE4] px-3.5 py-3"><i /><i /><i /></div></div>}
                </div>

                {msgs.length === 0 && (
                  <div className="flex flex-wrap gap-1.5 px-3 pb-2">
                    {b.chips.map((t) => (
                      <button key={t} onClick={() => send(t)}
                        className="h-7 cursor-pointer rounded-[14px] border border-[color-mix(in_srgb,var(--bc)_40%,transparent)] bg-white px-[11px] text-[12px] text-[var(--bc)] transition-colors hover:bg-[color-mix(in_srgb,var(--bc)_10%,#fff)]">{t}</button>
                    ))}
                  </div>
                )}
                <div className="flex gap-2 border-t border-[#eee5d8] px-3 py-2.5">
                  <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(draft)}
                    aria-label={`Message ${b.name}`} placeholder={`Ask ${b.name} anything…`}
                    className="h-9 min-w-0 flex-1 rounded-[18px] border border-[#eee5d8] bg-white px-3 text-[13px] text-[#1d1a16] outline-none" />
                  <button onClick={() => send(draft)} aria-label="Send" className="grid h-9 w-9 flex-none cursor-pointer place-items-center rounded-full border-0 bg-[var(--bc)] text-white">
                    <Icon d="M22 2 11 13M22 2l-7 20-4-9-9-4z" size={15} sw={2} />
                  </button>
                </div>
              </div>
            )}

            <button onClick={() => setOpen((o) => !o)} aria-label={open ? "Close chat" : `Open chat with ${b.name}`}
              className={`absolute bottom-[18px] flex cursor-pointer items-center gap-2 rounded-[28px] border-0 bg-[var(--bc)] p-[5px] text-white shadow-[0_12px_26px_-10px_rgba(0,0,0,.45)] ${b.side === "left" ? "left-4" : "right-4"}`}>
              <span className="cb-bob grid h-[38px] w-[38px] place-items-center rounded-full bg-white"><Mascot kind={b.avatar} color={b.color} size={30} /></span>
              {b.launcher === "pill" && <span className="pr-3 text-[13px]">Chat with {b.name}</span>}
            </button>
          </div>

          {toast && <div role="status" className="ev-in absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-xl bg-tx1 px-3.5 py-2 text-[12.5px] text-bg shadow-lg">{toast}</div>}
        </section>
      </div>
    </div>
  );
}
