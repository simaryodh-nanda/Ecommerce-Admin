"use client";
import { useState } from "react";
import { CATALOG, SIZES, thumb } from "@/lib/catalog";

type SecType = "announce" | "hero" | "products" | "collection" | "imagetext" | "testimonials" | "lookbook" | "newsletter" | "faq" | "footer";
type Sec = { id: string; type: SecType; on: boolean } & Record<string, string | boolean>;

const IMGS = ["/products/g-front.png", "/products/g-bone.png", "/products/g-tee.png", "/products/g-long.png"];
const TY: Record<SecType, [string, string]> = {
  announce: ["Announcement bar", "M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1zM16 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13"],
  hero: ["Hero banner", "M3 3h18v18H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21"],
  products: ["Product grid", "M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"],
  collection: ["Featured collection", "M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01"],
  imagetext: ["Image with text", "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5"],
  testimonials: ["Testimonials", "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"],
  lookbook: ["Lookbook", "M12 2l10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5"],
  newsletter: ["Newsletter", "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6"],
  faq: ["FAQ", "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"],
  footer: ["Footer", "M3 6h18M3 12h18M3 18h18"],
};
type Field = [string, string, "text" | "area" | "choice" | "image" | "toggle", string[]?];
const F: Record<SecType, Field[]> = {
  announce: [["text", "Message", "text"], ["tone", "Colour", "choice", ["dark", "accent", "light"]]],
  hero: [["title", "Headline", "text"], ["sub", "Subheading", "area"], ["btn", "Button label", "text"], ["img", "Image", "image"], ["align", "Layout", "choice", ["left", "center"]], ["size", "Height", "choice", ["S", "M", "L"]]],
  products: [["title", "Heading", "text"], ["cat", "Products from", "choice", ["All", "T-shirts", "Hoodies", "Accessories"]], ["cols", "Columns", "choice", ["2", "3", "4"]], ["count", "How many", "choice", ["4", "8"]], ["sizes", "Show sizes", "toggle"]],
  collection: [["title", "Heading", "text"], ["tag", "Collection", "choice", ["Drop 01", "Drop 00", "Accessories"]]],
  imagetext: [["title", "Heading", "text"], ["body", "Text", "area"], ["btn", "Button label", "text"], ["img", "Image", "image"], ["side", "Image side", "choice", ["left", "right"]]],
  testimonials: [["title", "Heading", "text"], ["q1", "Review 1", "area"], ["n1", "Name 1", "text"], ["q2", "Review 2", "area"], ["n2", "Name 2", "text"], ["q3", "Review 3", "area"], ["n3", "Name 3", "text"]],
  lookbook: [["title", "Heading", "text"], ["layout", "Layout", "choice", ["grid", "strip"]]],
  newsletter: [["title", "Heading", "text"], ["sub", "Subheading", "text"], ["btn", "Button label", "text"], ["tone", "Colour", "choice", ["accent", "dark", "light"]]],
  faq: [["title", "Heading", "text"], ["q1", "Question 1", "text"], ["a1", "Answer 1", "area"], ["q2", "Question 2", "text"], ["a2", "Answer 2", "area"], ["q3", "Question 3", "text"], ["a3", "Answer 3", "area"]],
  footer: [["note", "Bottom note", "text"], ["insta", "Instagram link", "toggle"], ["yt", "YouTube link", "toggle"]],
};
const DEF: Record<SecType, Record<string, string | boolean>> = {
  announce: { text: "New announcement", tone: "dark" }, hero: { title: "New headline", sub: "Say something about this collection.", btn: "Shop now", img: IMGS[0], align: "left", size: "M" },
  products: { title: "Shop all", cols: "4", count: "4", cat: "All", sizes: true }, collection: { title: "Featured", tag: "Drop 00" },
  imagetext: { title: "Tell your story", body: "Write a few lines about your brand.", btn: "Read more", img: IMGS[1], side: "left" },
  testimonials: { title: "Reviews", q1: "Love it.", n1: "Customer", q2: "Great fit.", n2: "Customer", q3: "Fast delivery.", n3: "Customer" },
  lookbook: { title: "Lookbook", layout: "grid" }, newsletter: { title: "Join the list", sub: "Hear about drops first.", btn: "Subscribe", tone: "accent" },
  faq: { title: "FAQ", q1: "Question?", a1: "Answer.", q2: "Question?", a2: "Answer.", q3: "Question?", a3: "Answer." }, footer: { note: "© 2026", insta: true, yt: false },
};
const SECS: Sec[] = [
  { id: "s1", type: "announce", on: true, text: "Free shipping on orders over ₹999 · Drop 02 lands 20 Nov", tone: "dark" },
  { id: "s2", type: "hero", on: true, title: "Wear your saints.", sub: "Heavyweight 240 GSM tees, cut oversized and made in India.", btn: "Shop Drop 01", img: IMGS[0], align: "left", size: "M" },
  { id: "s3", type: "products", on: true, title: "Best sellers", cols: "4", count: "4", cat: "All", sizes: true },
  { id: "s4", type: "collection", on: true, title: "Drop 01", tag: "Drop 01" },
  { id: "s5", type: "imagetext", on: true, title: "Made slow, worn loud", body: "Every piece is cut and sewn in Tiruppur from combed cotton, garment-dyed and finished by hand.", btn: "Our story", img: IMGS[1], side: "left" },
  { id: "s6", type: "testimonials", on: true, title: "What people say", q1: "Best heavyweight tee I own. Holds its shape after 30 washes.", n1: "Aarav M., Mumbai", q2: "Fits exactly like the size chart. Delivered to Pune in two days.", n2: "Diya S., Pune", q3: "The embroidery quality is unreal for the price.", n3: "Kabir R., Bengaluru" },
  { id: "s7", type: "lookbook", on: true, title: "Lookbook · Autumn 26", layout: "grid" },
  { id: "s8", type: "newsletter", on: true, title: "Get first dibs on drops", sub: "One email per drop. No spam.", btn: "Subscribe", tone: "accent" },
  { id: "s9", type: "faq", on: true, title: "Questions", q1: "How do your tees fit?", a1: "Oversized with a dropped shoulder. Size down for a regular fit.", q2: "How long does delivery take?", a2: "2 to 4 days in metro cities, up to 7 elsewhere.", q3: "Can I return or exchange?", a3: "Yes, within 7 days of delivery. Exchanges are free." },
  { id: "s10", type: "footer", on: true, note: "© 2026 Fallen Saints. Made in India.", insta: true, yt: true },
];
const SCH = {
  bone: ["#F4EFE6", "#161412", "#B4532E", "#FFF8F0", "#6E655A", "#FFFFFF", "rgba(22,20,18,.12)", "#E9E1D3"],
  night: ["#111113", "#F1EEE8", "#CFE34B", "#111113", "#9A958C", "#1B1B1E", "rgba(255,255,255,.12)", "#1E1E22"],
  lime: ["#FAFAF5", "#111111", "#CFE34B", "#111111", "#666666", "#FFFFFF", "rgba(0,0,0,.1)", "#EEF3C8"],
};
const TONE: Record<string, string> = { dark: "bg-[var(--sfg)] text-[var(--sbg)]", accent: "bg-[var(--sac)] text-[var(--sacfg)]", light: "bg-[var(--salt)] text-[var(--sfg)]" };
const TONE_INV: Record<string, string> = { dark: "bg-[var(--sbg)] text-[var(--sfg)]", accent: "bg-[var(--sacfg)] text-[var(--sac)]", light: "bg-[var(--sfg)] text-[var(--salt)]" };

const Icon = ({ d, size = 15 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={d} /></svg>
);
const ib = "grid h-6 w-6 cursor-pointer place-items-center rounded-lg border-0 bg-transparent p-0 text-tx2 hover:bg-sf3 hover:text-tx1 disabled:cursor-default disabled:opacity-30";
const pill = (on: boolean) => `inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[14px] border px-2.5 text-[12px] ${on ? "border-pr bg-prs text-prx" : "border-bd bg-transparent text-tx2 hover:text-tx1"}`;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export function SiteBuilder({ botOn = true, botColor = "#B4532E" }: { botOn?: boolean; botColor?: string }) {
  const [secs, setSecs] = useState<Sec[]>(SECS);
  const [sel, setSel] = useState<string | null>("s2");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [scheme, setScheme] = useState<keyof typeof SCH>("bone");
  const [font, setFont] = useState<"grotesk" | "serif" | "sans">("grotesk");
  const [radius, setRadius] = useState<"square" | "round" | "pill">("round");
  const [lib, setLib] = useState(false);
  const [toast, setToast] = useState("");
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(""), 2200); };

  const upd = (id: string, p: Record<string, string | boolean>) => setSecs((a) => a.map((x) => (x.id === id ? { ...x, ...p } : x)));
  const move = (i: number, dir: number) => setSecs((a) => { const b = [...a]; const j = i + dir; if (j < 0 || j >= b.length) return a; [b[i], b[j]] = [b[j], b[i]]; return b; });
  const cur = secs.find((x) => x.id === sel) ?? null;
  const mob = device === "mobile";
  const sc = SCH[scheme];
  const vars = { "--sbg": sc[0], "--sfg": sc[1], "--sac": sc[2], "--sacfg": sc[3], "--smut": sc[4], "--scard": sc[5], "--sline": sc[6], "--salt": sc[7], "--sr": { square: "0px", round: "12px", pill: "22px" }[radius] } as React.CSSProperties;
  const add = (t: SecType) => {
    const id = `s${Date.now()}`;
    setSecs((a) => { const b = [...a]; const at = cur ? a.findIndex((x) => x.id === cur.id) + 1 : a.length; b.splice(at, 0, { id, type: t, on: true, ...DEF[t] } as Sec); return b; });
    setSel(id); setLib(false); flash(`${TY[t][0]} added.`);
  };
  const upload = (cb: (u: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; if (f) cb(URL.createObjectURL(f)); e.target.value = ""; };
  const S = (x: Sec, k: string) => String(x[k] ?? "");

  const products = (x: Sec) => {
    const list = x.type === "collection"
      ? CATALOG.filter((p) => p.status === "Active" && p.tags.includes(S(x, "tag"))).slice(0, 4)
      : CATALOG.filter((p) => p.status === "Active" && (S(x, "cat") === "All" || p.cat === S(x, "cat"))).slice(0, Number(S(x, "count")));
    const cols = mob ? 2 : x.type === "collection" ? 4 : Number(S(x, "cols"));
    return (
      <div className="px-[30px] py-7">
        <div className="mb-3.5 flex items-end justify-between">
          <h3 className="st-h m-0 text-[24px]">{S(x, "title")}</h3>
          <span className="text-[12.5px] text-[var(--smut)] underline">View all</span>
        </div>
        <div className="grid gap-3.5" style={{ gridTemplateColumns: `repeat(${cols},minmax(0,1fr))` }}>
          {list.map((p) => {
            const th = thumb(p);
            return (
              <div key={p.id} className="st-card flex flex-col gap-1.5">
                <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[var(--sr)]" style={{ background: th.tile }}>
                  {th.img
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={th.img} alt="" className="h-[88%] w-[88%] object-contain" />
                    : <span className="font-display text-[28px] font-extrabold [font-stretch:62%]" style={{ color: th.tc }}>{th.ini}</span>}
                  {p.sale && <span className="absolute left-2 top-2 rounded-[var(--sr)] bg-[var(--sac)] px-2 py-0.5 text-[10.5px] text-[var(--sacfg)]">Sale</span>}
                  <span className="st-add absolute inset-x-2 bottom-2 grid h-8 place-items-center rounded-[var(--sr)] bg-[var(--sfg)] text-[12px] text-[var(--sbg)]">Add to cart</span>
                </div>
                <span className="text-[13px]">{p.name}</span>
                <span className="text-[13px]">₹{(p.sale ?? p.price).toLocaleString("en-IN")}{p.sale && <s className="ml-1 text-[var(--smut)]">₹{p.price.toLocaleString("en-IN")}</s>}</span>
                {x.type === "products" && x.sizes === true && (
                  <span className="flex flex-wrap gap-1">
                    {(p.stock.length > 1 ? SIZES : ["One size"]).map((z) => (
                      <span key={z} className="grid h-5 min-w-[22px] place-items-center rounded-[calc(var(--sr)/2)] border border-[var(--sline)] px-1 text-[10px] text-[var(--smut)]">{z}</span>
                    ))}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const render = (x: Sec) => {
    switch (x.type) {
      case "announce":
        return <div className={`px-4 py-[9px] text-center text-[12px] tracking-[.04em] ${TONE[S(x, "tone")]}`}>{S(x, "text")}</div>;
      case "hero": {
        const c = S(x, "align") === "center" || mob;
        const size = S(x, "size") as "S" | "M" | "L";
        return (
          <div className="st-split grid items-center gap-5 bg-[var(--salt)] px-[34px] py-7"
            style={{ gridTemplateColumns: c ? "1fr" : "1.1fr 1fr", minHeight: { S: 240, M: 340, L: 440 }[size], textAlign: c ? "center" : "left" }}>
            <div className={`flex flex-col gap-3 ${c ? "items-center" : "items-start"}`}>
              <span className="text-[11px] uppercase tracking-[.18em] text-[var(--sac)]">New season</span>
              <h2 className="st-h m-0 leading-[.95]" style={{ fontSize: mob ? 34 : { S: 40, M: 52, L: 64 }[size] }}>{S(x, "title")}</h2>
              <p className="m-0 max-w-[380px] text-[14px] text-[var(--smut)]">{S(x, "sub")}</p>
              <span className="st-btn">{S(x, "btn")} →</span>
            </div>
            {S(x, "img") && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={S(x, "img")} alt="" className="w-full object-contain drop-shadow-[0_20px_24px_rgba(0,0,0,.25)]" style={{ height: { S: 180, M: 260, L: 340 }[size] }} />
            )}
          </div>
        );
      }
      case "products": case "collection": return products(x);
      case "imagetext":
        return (
          <div className="st-split grid grid-cols-2 items-center gap-7 px-[34px] py-[30px]">
            <div className={`grid aspect-square place-items-center overflow-hidden rounded-[var(--sr)] bg-[var(--salt)] ${S(x, "side") === "right" && !mob ? "order-2" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {S(x, "img") && <img src={S(x, "img")} alt="" className="h-4/5 w-4/5 object-contain" />}
            </div>
            <div className="flex flex-col items-start gap-3">
              <h3 className="st-h m-0 text-[28px]">{S(x, "title")}</h3>
              <p className="m-0 text-[14px] leading-[1.6] text-[var(--smut)]">{S(x, "body")}</p>
              <span className="st-btn st-btn-o">{S(x, "btn")}</span>
            </div>
          </div>
        );
      case "testimonials":
        return (
          <div className="bg-[var(--salt)] p-[30px]">
            <h3 className="st-h mb-4 mt-0 text-center text-[24px]">{S(x, "title")}</h3>
            <div className="grid gap-3" style={{ gridTemplateColumns: mob ? "1fr" : "repeat(3,minmax(0,1fr))" }}>
              {[1, 2, 3].map((n) => (
                <div key={n} className="flex flex-col gap-2.5 rounded-[var(--sr)] border border-[var(--sline)] bg-[var(--scard)] p-4">
                  <span className="tracking-[2px] text-[var(--sac)]">★★★★★</span>
                  <span className="text-[13px] leading-[1.5]">“{S(x, `q${n}`)}”</span>
                  <span className="text-[12px] text-[var(--smut)]">{S(x, `n${n}`)}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case "lookbook": {
        const strip = S(x, "layout") === "strip";
        const items = IMGS.slice(0, strip || mob ? 4 : 3);
        return (
          <div className="p-[30px]">
            <h3 className="st-h mb-3.5 mt-0 text-[24px]">{S(x, "title")}</h3>
            <div className="grid gap-2.5" style={{ gridTemplateColumns: mob ? "1fr 1fr" : strip ? "repeat(4,1fr)" : "1.4fr 1fr 1fr" }}>
              {items.map((src, i) => (
                <div key={src} className={`relative grid place-items-center overflow-hidden rounded-[var(--sr)] ${i % 2 ? "bg-[var(--salt)]" : "bg-[var(--scard)]"}`} style={{ aspectRatio: strip ? "3/4" : "1" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-[86%] w-[86%] object-contain" />
                  <span className="absolute bottom-2 left-2.5 rounded-[var(--sr)] bg-[var(--scard)] px-2 py-0.5 text-[11px] text-[var(--sfg)]">Look 0{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }
      case "newsletter":
        return (
          <div className={`px-[30px] py-9 text-center ${TONE[S(x, "tone")]}`}>
            <h3 className="st-h m-0 text-[26px]">{S(x, "title")}</h3>
            <p className="mb-4 mt-1.5 text-[13.5px] opacity-80">{S(x, "sub")}</p>
            <div className="mx-auto flex max-w-[420px] justify-center gap-2">
              <span className="flex h-10 flex-1 items-center rounded-[var(--sr)] border border-black/10 bg-white/85 px-3 text-left text-[13px] text-[#777]">you@email.com</span>
              <span className={`grid h-10 place-items-center rounded-[var(--sr)] px-[18px] text-[13px] ${TONE_INV[S(x, "tone")]}`}>{S(x, "btn")}</span>
            </div>
          </div>
        );
      case "faq":
        return (
          <div className="mx-auto max-w-[720px] p-[30px]">
            <h3 className="st-h mb-3 mt-0 text-[24px]">{S(x, "title")}</h3>
            {[1, 2, 3].map((n) => (
              <div key={n} className="border-t border-[var(--sline)] py-3">
                <div className="flex justify-between gap-2.5 text-[14px]"><span>{S(x, `q${n}`)}</span><span className="text-[var(--smut)]">{n === 1 ? "−" : "+"}</span></div>
                {n === 1 && <p className="mb-0 mt-2 text-[13px] leading-[1.55] text-[var(--smut)]">{S(x, `a${n}`)}</p>}
              </div>
            ))}
          </div>
        );
      case "footer":
        return (
          <div className="bg-[var(--sfg)] px-[30px] pb-[18px] pt-7 text-[var(--sbg)]">
            <div className="st-split grid grid-cols-[1.4fr_1fr_1fr] gap-5">
              <div>
                <span className="st-h text-[20px]">Fallen Saints</span>
                <p className="mb-0 mt-2 max-w-[260px] text-[12.5px] opacity-70">Heavyweight streetwear, made in India.</p>
                <div className="mt-3 flex gap-2">
                  {x.insta === true && <span className="grid h-7 w-7 place-items-center rounded-full border border-white/30 text-[10px]">IG</span>}
                  {x.yt === true && <span className="grid h-7 w-7 place-items-center rounded-full border border-white/30 text-[10px]">YT</span>}
                </div>
              </div>
              {[["Shop", "T-shirts", "Hoodies", "Accessories"], ["Help", "Shipping", "Returns", "Size guide"]].map(([h, ...items]) => (
                <div key={h} className="flex flex-col gap-1.5 text-[12.5px] opacity-85">
                  <span className="text-[11px] uppercase tracking-[.1em] opacity-60">{h}</span>
                  {items.map((i) => <span key={i}>{i}</span>)}
                </div>
              ))}
            </div>
            <div className="mt-[18px] border-t border-white/15 pt-3 text-[11.5px] opacity-60">{S(x, "note")}</div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="a-up flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">Online store</h1>
          <p className="mb-0 mt-[3px] text-[13px] text-tx2">Build your customer-facing website. Click any part of the preview to edit it.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Device" className="flex gap-0.5 rounded-[14px] border border-bd bg-sf p-[3px]">
            {([["desktop", "Desktop", "M3 4h18v12H3zM8 20h8M12 16v4"], ["mobile", "Mobile", "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2"]] as const).map(([v, t, ic]) => (
              <button key={v} aria-pressed={device === v} onClick={() => setDevice(v)}
                className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[11px] border-0 px-3 text-[12.5px] ${device === v ? "bg-prs text-prx" : "bg-transparent text-tx2 hover:text-tx1"}`}>
                <Icon d={ic} size={14} />{t}
              </button>
            ))}
          </div>
          <button onClick={() => flash("Opening the live store preview isn’t part of this prototype.")}
            className="inline-flex h-[34px] cursor-pointer items-center gap-[7px] rounded-[17px] border border-bd bg-sf px-3.5 text-[13px] text-tx1 hover:border-bd2">
            <Icon d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />View store
          </button>
          <button onClick={() => flash(`Website published · ${secs.filter((x) => x.on).length} sections live.`)}
            className="inline-flex h-[34px] cursor-pointer items-center gap-[7px] rounded-[17px] border-0 bg-pr px-4 text-[13px] text-prt hover:bg-prh">
            <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />Publish
          </button>
        </div>
      </div>

      <div className="grid h-[calc(100vh/var(--z)-170px)] min-h-[560px] gap-3 max-[1180px]:h-auto max-[1180px]:grid-cols-1 min-[1181px]:grid-cols-[250px_minmax(0,1fr)_290px]">
        <section className="a-up glass stitch flex min-h-0 flex-col overflow-hidden rounded-[20px]">
          <div className="relative z-[2] flex items-center justify-between px-3.5 pb-2 pt-3.5">
            <h2 className="m-0 text-[14px] text-tx1">Home page</h2>
            <span className="text-[11.5px] text-tx3">{secs.length} sections</span>
          </div>
          <div className="relative z-[2] flex min-h-0 flex-1 flex-col gap-[3px] overflow-auto px-2 pb-2">
            {secs.map((x, i) => {
              const on = sel === x.id;
              return (
                <div key={x.id} className={`flex items-center gap-1 rounded-xl border py-1 pl-2 pr-1 ${on ? "border-pr bg-prs" : "border-transparent"} ${x.on ? "" : "opacity-50"}`}>
                  <button onClick={() => setSel(x.id)} className="flex h-[30px] min-w-0 flex-1 cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-left text-[12.5px] text-tx1">
                    <Icon d={TY[x.type][1]} size={14} /><span className="truncate">{TY[x.type][0]}</span>
                  </button>
                  <button aria-label={`Move ${TY[x.type][0]} up`} disabled={i === 0} onClick={() => move(i, -1)} className={ib}><Icon d="M18 15l-6-6-6 6" size={13} /></button>
                  <button aria-label={`Move ${TY[x.type][0]} down`} disabled={i === secs.length - 1} onClick={() => move(i, 1)} className={ib}><Icon d="M6 9l6 6 6-6" size={13} /></button>
                  <button aria-label={x.on ? `Hide ${TY[x.type][0]}` : `Show ${TY[x.type][0]}`} title={x.on ? "Hide" : "Show"} onClick={() => upd(x.id, { on: !x.on })} className={ib}>
                    <Icon size={13} d={x.on ? "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" : "M17.94 17.94A10 10 0 0 1 12 20c-7 0-11-8-11-8a18 18 0 0 1 5.06-5.94M9.9 4.24A9 9 0 0 1 12 4c7 0 11 8 11 8a18 18 0 0 1-2.16 3.19M1 1l22 22"} />
                  </button>
                </div>
              );
            })}
          </div>
          <div className="relative z-[2] border-t border-bd p-2.5">
            <button aria-expanded={lib} onClick={() => setLib((l) => !l)}
              className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-[7px] rounded-[14px] border-[1.5px] border-dashed border-bd2 bg-transparent text-[13px] text-prx hover:bg-prs">
              <Icon d="M12 5v14M5 12h14" size={14} />Add section
            </button>
            {lib && (
              <div className="a-up mt-2 grid grid-cols-2 gap-1.5">
                {(Object.keys(TY) as SecType[]).map((k) => (
                  <button key={k} onClick={() => add(k)} className="flex cursor-pointer flex-col items-start gap-1 rounded-xl border border-bd bg-sf2 p-[9px] text-left text-[11.5px] text-tx1 hover:border-pr">
                    <Icon d={TY[k][1]} size={14} />{TY[k][0]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="a-up glass min-h-0 overflow-auto rounded-[20px] bg-sf2 p-4 [animation-delay:.05s]">
          <div className={`st-root st-font-${font} ${mob ? "st-mobile" : ""} relative z-[2] mx-auto overflow-hidden rounded-[14px] bg-[var(--sbg)] text-[var(--sfg)] shadow-[0_20px_50px_-24px_rgba(0,0,0,.4)] transition-[max-width] duration-[350ms] ease-[cubic-bezier(.2,.8,.2,1)]`}
            style={{ ...vars, maxWidth: mob ? 390 : 1100 }}>
            {botOn && (
              <span aria-hidden="true" className="cb-bob absolute bottom-4 right-4 z-[3] flex rounded-[28px] p-[5px] shadow-[0_12px_26px_-10px_rgba(0,0,0,.45)]" style={{ background: botColor }}>
                <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white">
                  <svg viewBox="0 0 48 48" width={26} height={26} aria-hidden="true"><path d="M24 4c11 0 20 7 20 19s-8 21-20 21S4 35 4 23 13 4 24 4z" fill={botColor} /><circle cx="18" cy="23" r="2.6" fill="#fff" /><circle cx="30" cy="23" r="2.6" fill="#fff" /><path d="M20 30q4 3 8 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
                </span>
              </span>
            )}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--sline)] px-[22px] py-3.5">
              <span className="st-h text-[18px]">Fallen Saints</span>
              <span className="st-nav flex gap-4 text-[12.5px] text-[var(--smut)]"><span>Shop</span><span>Drops</span><span>Lookbook</span><span>About</span></span>
              <span className="flex items-center gap-3"><Icon d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3" size={16} /><Icon d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0" size={16} /></span>
            </div>
            {secs.filter((x) => x.on).map((x) => (
              <div key={x.id} data-on={sel === x.id} onClick={(e) => { e.stopPropagation(); setSel(x.id); }} className="st-sec relative cursor-pointer">
                <span className="st-tag">{TY[x.type][0]}</span>
                {render(x)}
              </div>
            ))}
          </div>
        </section>

        <section className="a-up glass stitch flex min-h-0 flex-col gap-3.5 overflow-auto rounded-[20px] p-3.5 [animation-delay:.1s]">
          <div className="relative z-[2]">
            <h2 className="mb-2.5 mt-0 text-[14px] text-tx1">Store style</h2>
            {([
              ["Colours", [["bone", "Bone & ink", "#E9E1D3"], ["night", "Night & lime", "#111113"], ["lime", "Lime pop", "#CFE34B"]], scheme, (v: string) => setScheme(v as keyof typeof SCH)],
              ["Headings", [["grotesk", "Condensed"], ["serif", "Serif"], ["sans", "Clean sans"]], font, (v: string) => setFont(v as typeof font)],
              ["Corners", [["square", "Square"], ["round", "Rounded"], ["pill", "Pill"]], radius, (v: string) => setRadius(v as typeof radius)],
            ] as const).map(([t, opts, val, setVal]) => (
              <div key={t} className="mb-2.5">
                <div className="mb-[5px] text-[11.5px] text-tx2">{t}</div>
                <div className="flex flex-wrap gap-1">
                  {opts.map((o) => (
                    <button key={o[0]} aria-pressed={val === o[0]} onClick={() => setVal(o[0])} className={pill(val === o[0])}>
                      {o.length > 2 && <span className="h-3 w-3 rounded-full shadow-[0_0_0_1px_var(--color-bd2)]" style={{ background: (o as readonly string[])[2] }} />}
                      {o[1]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="relative z-[2] h-px bg-bd" />
          {cur ? (
            <div className="relative z-[2] flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="m-0 text-[14px] text-tx1">{TY[cur.type][0]}</h2>
                <button onClick={() => { setSecs((a) => a.filter((x) => x.id !== cur.id)); setSel(null); flash("Section removed."); }}
                  className="h-7 cursor-pointer rounded-[14px] border-0 bg-dgs px-2.5 text-[12px] text-dgt">Remove</button>
              </div>
              {F[cur.type].map(([k, t, kind, opts]) => (
                <div key={k} className="flex flex-col gap-[5px]">
                  <span className="text-[11.5px] text-tx2">{t}</span>
                  {kind === "text" && <input aria-label={t} value={S(cur, k)} onChange={(e) => upd(cur.id, { [k]: e.target.value })} className="h-[34px] rounded-[10px] border border-bd2 bg-sf2 px-2.5 text-[13px] text-tx1 outline-none focus:border-pr focus:shadow-[0_0_0_3px_var(--color-prs)]" />}
                  {kind === "area" && <textarea aria-label={t} rows={3} value={S(cur, k)} onChange={(e) => upd(cur.id, { [k]: e.target.value })} className="resize-y rounded-[10px] border border-bd2 bg-sf2 px-2.5 py-2 text-[13px] text-tx1 outline-none focus:border-pr focus:shadow-[0_0_0_3px_var(--color-prs)]" />}
                  {kind === "choice" && (
                    <div className="flex flex-wrap gap-1">
                      {opts!.map((o) => <button key={o} aria-pressed={S(cur, k) === o} onClick={() => upd(cur.id, { [k]: o })} className={pill(S(cur, k) === o)}>{cap(o)}</button>)}
                    </div>
                  )}
                  {kind === "image" && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {IMGS.map((src) => (
                        <button key={src} aria-label="Use image" onClick={() => upd(cur.id, { [k]: src })}
                          className={`h-[42px] w-[42px] cursor-pointer overflow-hidden rounded-[10px] border-2 bg-sf2 p-0 ${S(cur, k) === src ? "border-pr" : "border-transparent"}`}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={src} alt="" className="h-full w-full object-contain" />
                        </button>
                      ))}
                      <label className="relative inline-flex h-[30px] cursor-pointer items-center rounded-[10px] border border-dashed border-bd2 px-2.5 text-[12px] text-tx1">
                        Upload<input type="file" accept="image/*" onChange={upload((u) => upd(cur.id, { [k]: u }))} className="absolute h-px w-px opacity-0" />
                      </label>
                    </div>
                  )}
                  {kind === "toggle" && (
                    <button role="switch" aria-checked={cur[k] === true} aria-label={t} onClick={() => upd(cur.id, { [k]: !cur[k] })}
                      className={`relative h-[22px] w-[38px] cursor-pointer rounded-[11px] border-0 p-0 ${cur[k] ? "bg-pr" : "bg-bd2"}`}>
                      <span className={`absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.25)] transition-[left] duration-200 ${cur[k] ? "left-[18px]" : "left-0.5"}`} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="relative z-[2] m-0 text-[13px] text-tx2">Click a section in the preview, or in the list on the left, to edit its text, images and layout.</p>
          )}
        </section>
      </div>
      {toast && <div role="status" className="ev-in fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-xl bg-tx1 px-4 py-2.5 text-[13px] text-bg shadow-lg">{toast}</div>}
    </div>
  );
}
