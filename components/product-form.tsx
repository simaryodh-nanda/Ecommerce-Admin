"use client";
import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { CATALOG } from "@/lib/catalog";
import { INR } from "@/lib/store-data";
import { ask, toast } from "@/lib/ui-store";
import { BTN, BTN_PR, FIELD, FIELD_ERR, FieldErr, LABEL, Opt, SELECT } from "@/components/modal";

// Add / edit product — ported from the design's v_productForm, fErr, combos and saveProduct.
const TABS = ["Basics", "Pricing", "Variants & stock", "Shipping", "SEO"] as const;
type Tab = (typeof TABS)[number];
const TAB_FIELDS: Record<Tab, string[]> = { Basics: ["name", "cat"], Pricing: ["price", "sale", "cost"], "Variants & stock": ["sku", "thr", "colors", "vars"], Shipping: ["weight"], SEO: ["seoT", "seoD"] };
const SZ = ["XS", "S", "M", "L", "XL", "XXL", "One size"];
const LIB = ["/products/g-front.png", "/products/g-bone.png", "/products/g-tee.png", "/products/g-long.png"];
const CATS = ["T-shirts", "Long sleeves", "Hoodies", "Sweatshirts", "Bottoms", "Accessories", "Outerwear"];
const SHIP_REQS = ["Standard parcel", "Fragile — pack with care", "Oversized parcel", "Ships in its own box"];
const STATUS_HELP = { Active: "Visible on the storefront and can be bought.", Inactive: "Hidden from the storefront. Existing orders aren’t affected.", Draft: "Work in progress. Not visible to customers." };
const slug = (t: string) => t.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type V = { sku: string; price: number | ""; stock: number | ""; img: string };
type Form = {
  name: string; desc: string; imgs: string[]; cat: string; brand: string; tags: string; status: keyof typeof STATUS_HELP;
  price: number | ""; sale: number | ""; cost: number | ""; sku: string; barcode: string; thr: number | "";
  sizes: string[]; colors: string[]; mats: string[]; vars: Record<string, Partial<V>>; weight: number | ""; L: number | ""; W: number | ""; H: number | "";
  shipReq: string; seoT: string; seoD: string; handle: string; newColor: string; newMat: string;
};
const EMPTY: Form = { name: "", desc: "", imgs: [], cat: "", brand: "Fallen Saints", tags: "", status: "Active", price: "", sale: "", cost: "", sku: "", barcode: "", thr: 5, sizes: ["S", "M", "L", "XL"], colors: ["Black"], mats: [], vars: {}, weight: 0.32, L: 32, W: 26, H: 4, shipReq: "Standard parcel", seoT: "", seoD: "", handle: "", newColor: "", newMat: "" };

function combos(f: Form) {
  const sz = f.sizes.length ? f.sizes : ["One size"], cl = f.colors.length ? f.colors : [""], mt = f.mats.length ? f.mats : [""];
  return sz.flatMap((a) => cl.flatMap((b) => mt.map((c) => {
    const code = a === "One size" ? "OS" : a;
    return {
      key: [a, b, c].join("|"), label: [a, b, c].filter(Boolean).join(" / "),
      dsku: (f.sku.trim() || "SKU") + (sz.length > 1 || a !== "One size" ? "-" + code : "") + (cl.length > 1 ? "-" + b.slice(0, 3).toUpperCase() : "") + (mt.length > 1 ? "-" + c.slice(0, 3).toUpperCase() : ""),
    };
  })));
}

function fErr(f: Form, editId: number | null = null) {
  const e: Record<string, string> = {};
  if (!f.name.trim()) e.name = "Give the product a name.";
  if (!f.cat) e.cat = "Choose a category.";
  if (!(+f.price > 0)) e.price = "Enter a regular price above ₹0.";
  if (f.sale !== "" && +f.sale >= +f.price) e.sale = "The sale price must be lower than the regular price.";
  if (f.cost !== "" && +f.cost < 0) e.cost = "Cost can’t be negative.";
  if (!f.sku.trim()) e.sku = "Add a SKU so stock can be tracked.";
  else if (CATALOG.some((p) => p.id !== editId && p.sku.toUpperCase() === f.sku.trim().toUpperCase())) e.sku = "Another product already uses this SKU.";
  if (f.thr === "" || +f.thr < 0) e.thr = "Enter 0 or more.";
  if (!f.colors.length) e.colors = "Add at least one colour.";
  if (combos(f).some((c) => f.vars[c.key] && (f.vars[c.key]?.stock === "" || +(f.vars[c.key]?.stock ?? 0) < 0))) e.vars = "Every variant needs a stock quantity of 0 or more.";
  if (f.weight === "" || +f.weight <= 0) e.weight = "Enter the packed weight in kg.";
  if (f.seoT.length > 70) e.seoT = "Keep it under 70 characters so search results don’t cut it off.";
  if (f.seoD.length > 170) e.seoD = "Keep it under 170 characters.";
  return e;
}

const Icon = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={d} /></svg>
);
const Card = ({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) => (
  <section className={`a-up glass stitch overflow-hidden rounded-[20px] ${className}`}>
    {title && <div className="relative z-[2] border-b border-bd px-5 py-4"><h2 className="m-0 text-[15px] font-medium text-tx1">{title}</h2></div>}
    <div className="relative z-[2]">{children}</div>
  </section>
);

export function ProductForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const editId = Number(sp.get("edit")) || null, copyId = Number(sp.get("copy")) || null;
  const src = CATALOG.find((p) => p.id === (editId ?? copyId));
  const init = (): Form => {
    if (!src) return EMPTY;
    const sized = src.stock.length > 1;
    const sizes = sized ? ["S", "M", "L", "XL", "XXL"] : ["One size"];
    const vars = Object.fromEntries(sizes.map((s, i) => [[s, src.color, ""].join("|"), { stock: copyId ? 0 : src.stock[i] ?? 0 }]));
    return { ...EMPTY, name: copyId ? `${src.name} (copy)` : src.name, desc: src.desc, imgs: src.img ? [src.img] : [], cat: src.cat, tags: src.tags.join(", "), status: copyId ? "Draft" : src.status,
      price: src.price, sale: src.sale ?? "", cost: Math.round((src.sale ?? src.price) * 0.37), sku: copyId ? `${src.sku}-COPY` : src.sku, sizes, colors: [src.color], vars };
  };
  const [f, setF] = useState<Form>(init);
  const orig = useRef(JSON.stringify(f));
  const isEdit = !!editId && !!src;
  const [tab, setTab] = useState<Tab>("Basics");
  const [tried, setTried] = useState<false | "draft" | "full">(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const patch = (p: Partial<Form> | ((f: Form) => Partial<Form>)) => setF((x) => ({ ...x, ...(typeof p === "function" ? p(x) : p) }));
  const num = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) => patch({ [k]: e.target.value === "" ? "" : +e.target.value } as Partial<Form>);
  const str = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => patch({ [k]: e.target.value } as Partial<Form>);

  const all = tried ? fErr(f, editId) : {};
  const errs: Record<string, string> = tried === "draft" ? (all.name ? { name: all.name } : {}) : all;
  const nErr = Object.keys(errs).length;
  const cx = (k: string, base = FIELD) => `${base} ${errs[k] ? FIELD_ERR : ""}`;
  const list = useMemo(() => combos(f), [f]);
  const price = +f.sale || +f.price || 0, cost = +f.cost || 0;
  const margin = price && cost ? `${Math.round(((price - cost) / price) * 100)}% margin · ${INR(price - cost)} profit per unit` : "Add a cost price to see your margin.";
  const saleHelp = f.sale !== "" && +f.sale > 0 && +f.price > +f.sale ? `${Math.round((1 - +f.sale / +f.price) * 100)}% off — shown with the regular price struck through.` : "Leave empty if the product isn’t on sale.";
  const seoT = f.seoT || (f.name ? `${f.name} — Fallen Saints` : "Product title — Fallen Saints");
  const seoD = f.seoD || f.desc || "Add a description to show here in search results.";

  const addTo = (k: "colors" | "mats", nk: "newColor" | "newMat") => () => patch((x) => {
    const v = x[nk].trim();
    if (!v || x[k].some((y) => y.toLowerCase() === v.toLowerCase())) return { [nk]: "" };
    return { [k]: [...x[k], v], [nk]: "" };
  });
  const vset = (key: string, fld: keyof V) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const v = e.target.value;
    patch((x) => ({ vars: { ...x.vars, [key]: { sku: "", price: "", stock: 0, img: "", ...x.vars[key], [fld]: fld === "stock" || fld === "price" ? (v === "" ? "" : +v) : v } } }));
  };
  const toggleSize = (t: string) => patch((x) => {
    const on = x.sizes.includes(t);
    return { sizes: t === "One size" ? (on ? [] : ["One size"]) : on ? x.sizes.filter((s) => s !== t) : [...x.sizes.filter((s) => s !== "One size"), t].sort((a, b) => SZ.indexOf(a) - SZ.indexOf(b)) };
  });
  const upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    Array.from(e.target.files ?? []).filter((x) => x.type.startsWith("image/")).slice(0, 6).forEach((file) => {
      const r = new FileReader(); r.onload = () => patch((x) => ({ imgs: [...x.imgs, String(r.result)] })); r.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const save = (draft: boolean) => {
    const a = fErr(f, editId); const es = draft ? (a.name ? { name: a.name } : {}) : a; const n = Object.keys(es).length;
    if (n) {
      setTried(draft ? "draft" : "full");
      setTab(TABS.find((t) => TAB_FIELDS[t].some((k) => es[k as keyof typeof es])) ?? tab);
      toast(`${n === 1 ? "1 field needs" : `${n} fields need`} attention. Everything you entered is kept.`, "dg");
      return;
    }
    toast(draft ? `“${f.name.trim()}” saved as a draft.` : `“${f.name.trim()}” saved${f.status === "Active" ? " and live on the storefront." : "."}`);
    router.push(isEdit ? `/products/${editId}` : "/products");
  };
  const cancel = () => {
    if (JSON.stringify(f) !== orig.current) ask({ title: "Discard your changes?", body: "You have unsaved changes to this product. If you leave now they’ll be lost.", cta: "Discard changes", ok: () => router.push(isEdit ? `/products/${editId}` : "/products") });
    else router.push(isEdit ? `/products/${editId}` : "/products");
  };

  return (
    <div className="flex flex-col gap-5 pb-20">
      <div className="a-up flex items-start gap-3">
        <button onClick={cancel} aria-label="Back" className="mt-0.5 grid h-9 w-9 flex-none cursor-pointer place-items-center rounded-[10px] border border-bd2 bg-sf text-tx1 hover:bg-sf3"><Icon d="M15 18l-6-6 6-6" /></button>
        <div>
          <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">{isEdit ? "Edit product" : "Add product"}</h1>
          <p className="mb-0 mt-1 text-tx2">{isEdit ? "Changes go live when you save." : "Fill in the basics first — you can save a draft at any point."}</p>
        </div>
      </div>

      {nErr > 0 && (
        <div role="alert" className="flex items-center gap-2.5 rounded-[10px] bg-dgs px-3.5 py-2.5 text-[14px] text-dgt">
          <Icon d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" size={17} />
          {nErr === 1 ? "One field needs attention before you can save." : `${nErr} fields need attention before you can save. Tabs with a red count have problems.`}
        </div>
      )}

      <div className="flex flex-wrap items-start gap-5">
        <Card className="min-w-0 flex-[3_1_560px]">
          <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-bd px-3">
            {TABS.map((t) => {
              const n = TAB_FIELDS[t].filter((k) => errs[k]).length;
              return (
                <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                  className={`-mb-px inline-flex h-12 cursor-pointer items-center gap-2 whitespace-nowrap border-0 border-b-2 bg-transparent px-3 text-[14px] transition-colors ${tab === t ? "border-pr font-semibold text-prx" : "border-transparent font-medium text-tx2 hover:text-tx1"}`}>
                  {t}{n > 0 && <span className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-dg px-1 text-[11px] font-bold text-white">{n}</span>}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 px-5 py-5">
            {tab === "Basics" && <>
              <label className={LABEL}>Product name<input value={f.name} onChange={str("name")} placeholder="e.g. Requiem Hoodie" className={cx("name")} /><FieldErr t={errs.name} /></label>
              <label className={LABEL}>Description<textarea rows={4} value={f.desc} onChange={str("desc")} placeholder="Fabric, fit, print method — what a customer needs to decide." className={`${FIELD} h-auto resize-y py-2.5`} /></label>
              <div className="flex flex-col gap-2">
                <span className="text-[13px] font-semibold text-tx1">Images <span className="font-normal text-tx2">— the first image is the cover</span></span>
                <div className="flex flex-wrap gap-2.5">
                  {f.imgs.map((src, i) => (
                    <div key={src + i} className="group relative h-[104px] w-[104px] overflow-hidden rounded-[10px] border border-bd2 bg-sf">
                      <Image src={src} alt="" fill unoptimized className="object-contain p-1.5" />
                      {i === 0 && <span className="absolute left-1.5 top-1.5 rounded-md bg-tipbg px-1.5 py-0.5 text-[11px] font-semibold text-tipc">Cover</span>}
                      <span className="absolute inset-x-1.5 bottom-1.5 flex justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        {i !== 0 && <button type="button" onClick={() => patch((x) => { const a = [...x.imgs]; const [y] = a.splice(i, 1); return { imgs: [y, ...a] }; })} className="h-6 cursor-pointer rounded-md border-0 bg-menu px-1.5 text-[11px] text-tx1">Make cover</button>}
                        <button type="button" aria-label={`Remove image ${i + 1}`} onClick={() => patch((x) => ({ imgs: x.imgs.filter((_, j) => j !== i) }))} className="grid h-6 w-6 cursor-pointer place-items-center rounded-md border-0 bg-menu text-dgt"><Icon d="M18 6 6 18M6 6l12 12" size={13} /></button>
                      </span>
                    </div>
                  ))}
                  <label className="flex h-[104px] w-[104px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[10px] border border-dashed border-bd2 bg-sf2 text-[13px] text-tx2 hover:border-pr hover:text-prx">
                    <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" size={18} />Upload
                    <input ref={fileRef} type="file" accept="image/*" multiple onChange={upload} className="sr-only" />
                  </label>
                </div>
                {LIB.some((x) => !f.imgs.includes(x)) && (
                  <div className="flex flex-wrap items-center gap-2 text-[13px] text-tx2">Or add from your media library:
                    {LIB.filter((x) => !f.imgs.includes(x)).map((src) => (
                      <button type="button" key={src} aria-label="Add image from library" onClick={() => patch((x) => ({ imgs: [...x.imgs, src] }))} className="relative h-12 w-10 cursor-pointer overflow-hidden rounded-md border border-bd2 bg-[#DDD5C6] p-0 hover:border-pr">
                        <Image src={src} alt="" fill className="object-contain" sizes="40px" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className={LABEL}>Category
                  <select value={f.cat} onChange={str("cat")} className={cx("cat", SELECT)}><option value="">Choose a category…</option>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
                  <FieldErr t={errs.cat} />
                </label>
                <label className={LABEL}>Brand<input value={f.brand} onChange={str("brand")} className={FIELD} /></label>
              </div>
              <label className={LABEL}><span>Tags <span className="font-normal text-tx2">— separate with commas</span></span><input value={f.tags} onChange={str("tags")} placeholder="Drop 02, Fleece" className={FIELD} /></label>
            </>}

            {tab === "Pricing" && <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className={LABEL}>Regular price (₹)<input type="number" min={0} value={f.price} onChange={num("price")} placeholder="1799" className={cx("price")} /><FieldErr t={errs.price} /></label>
                <label className={LABEL}><span>Sale price (₹)<Opt /></span><input type="number" min={0} value={f.sale} onChange={num("sale")} className={cx("sale")} />
                  {errs.sale ? <FieldErr t={errs.sale} /> : <span className="text-[12.5px] font-normal text-tx2">{saleHelp}</span>}
                </label>
                <label className={LABEL}>Cost price (₹)<input type="number" min={0} value={f.cost} onChange={num("cost")} className={cx("cost")} />
                  {errs.cost ? <FieldErr t={errs.cost} /> : <span className={`text-[12.5px] font-normal ${price && cost && price - cost < 0 ? "text-dgt" : "text-tx2"}`}>{margin}</span>}
                </label>
              </div>
              <div className="rounded-lg bg-sf2 px-3 py-2.5 text-[13.5px] text-tx2">Prices include 12% GST. Customers only see the regular and sale price.</div>
            </>}

            {tab === "Variants & stock" && <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className={LABEL}>Base SKU<input value={f.sku} onChange={str("sku")} placeholder="FS-D02-RQ-OXB" className={cx("sku")} /><FieldErr t={errs.sku} /></label>
                <label className={LABEL}>Barcode (EAN)<input value={f.barcode} onChange={str("barcode")} className={FIELD} /></label>
                <label className={LABEL}>Low-stock alert at<input type="number" min={0} value={f.thr} onChange={num("thr")} className={cx("thr")} />
                  {errs.thr ? <FieldErr t={errs.thr} /> : <span className="text-[12.5px] font-normal text-tx2">Per size. You’ll get an alert at or below this.</span>}
                </label>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[13px] font-semibold text-tx1">Sizes</span>
                <div className="flex flex-wrap gap-2">
                  {SZ.map((t) => {
                    const on = f.sizes.includes(t);
                    return <button type="button" key={t} aria-pressed={on} onClick={() => toggleSize(t)} className={`h-9 min-w-[44px] cursor-pointer rounded-lg border px-3 text-[14px] transition-colors ${on ? "border-pr bg-prs text-prx" : "border-bd2 bg-sf text-tx1 hover:bg-sf3"}`}>{t}</button>;
                  })}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-tx1">Colours</span>
                  {f.colors.length > 0 && <div className="flex flex-wrap gap-1.5">{f.colors.map((t) => (
                    <span key={t} className="inline-flex h-7 items-center gap-1.5 rounded-2xl bg-sf3 pl-2.5 pr-1 text-[13px] text-tx1">{t}
                      <button type="button" aria-label={`Remove ${t}`} onClick={() => patch((x) => ({ colors: x.colors.filter((y) => y !== t) }))} className="grid h-5 w-5 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-tx2 hover:bg-sf hover:text-dgt"><Icon d="M18 6 6 18M6 6l12 12" size={12} /></button>
                    </span>))}</div>}
                  <div className="flex gap-2">
                    <input aria-label="New colour" value={f.newColor} onChange={str("newColor")} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTo("colors", "newColor")(); } }} placeholder="Add a colour, then Enter" className={cx("colors")} />
                    <button type="button" onClick={addTo("colors", "newColor")} className={BTN}>Add</button>
                  </div>
                  <FieldErr t={errs.colors} />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-tx1">Materials<Opt /></span>
                  <span className="text-[13px] text-tx2">Add one only if you sell the same style in different fabrics.</span>
                  {f.mats.length > 0 && <div className="flex flex-wrap gap-1.5">{f.mats.map((t) => (
                    <span key={t} className="inline-flex h-7 items-center gap-1.5 rounded-2xl bg-sf3 pl-2.5 pr-1 text-[13px] text-tx1">{t}
                      <button type="button" aria-label={`Remove ${t}`} onClick={() => patch((x) => ({ mats: x.mats.filter((y) => y !== t) }))} className="grid h-5 w-5 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-tx2 hover:bg-sf hover:text-dgt"><Icon d="M18 6 6 18M6 6l12 12" size={12} /></button>
                    </span>))}</div>}
                  <div className="flex gap-2">
                    <input aria-label="New material" value={f.newMat} onChange={str("newMat")} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTo("mats", "newMat")(); } }} placeholder="e.g. Organic cotton" className={FIELD} />
                    <button type="button" onClick={addTo("mats", "newMat")} className={BTN}>Add</button>
                  </div>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-bd">
                <div className="flex flex-wrap justify-between gap-2 bg-sf2 px-3.5 py-2.5 text-[13.5px]">
                  <span className="text-tx1">{list.length} {list.length === 1 ? "variant" : "variants"}</span>
                  <span className="text-tx2">{list.reduce((a, c) => a + (+(f.vars[c.key]?.stock ?? 0) || 0), 0).toLocaleString("en-IN")} units in total · leave price empty to use the product price</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-[640px]">
                    <thead><tr>{["Variant", "SKU", "Price (₹)", "Stock", "Image"].map((h) => <th key={h} className="border-y border-bd bg-sf2 px-3.5 py-2 text-left text-[12.5px] font-medium text-tx2">{h}</th>)}</tr></thead>
                    <tbody>
                      {list.map((c) => {
                        const v = { sku: "", price: "" as number | "", stock: 0 as number | "", img: "", ...f.vars[c.key] };
                        return (
                          <tr key={c.key}>
                            <td className="border-b border-bd px-3.5 py-1.5 text-[14px] text-tx1">{c.label}</td>
                            <td className="border-b border-bd px-2 py-1.5"><input aria-label={`${c.label} SKU`} value={v.sku} onChange={vset(c.key, "sku")} placeholder={c.dsku} className={`${FIELD} h-[34px]`} /></td>
                            <td className="border-b border-bd px-2 py-1.5"><input aria-label={`${c.label} price`} type="number" min={0} value={v.price} onChange={vset(c.key, "price")} placeholder={f.price ? String(f.sale || f.price) : "Same"} className={`${FIELD} h-[34px] w-24!`} /></td>
                            <td className="border-b border-bd px-2 py-1.5"><input aria-label={`${c.label} stock`} type="number" min={0} value={v.stock} onChange={vset(c.key, "stock")} className={`${cx("vars")} h-[34px] w-20!`} /></td>
                            <td className="border-b border-bd px-2 py-1.5">
                              <select aria-label={`${c.label} image`} value={v.img} onChange={vset(c.key, "img")} className={`${SELECT} h-[34px] w-auto!`}>
                                <option value="">Main image</option>{f.imgs.map((x, i) => <option key={i} value={x}>Image {i + 1}</option>)}
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
              <FieldErr t={errs.vars} />
            </>}

            {tab === "Shipping" && <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <label className={LABEL}>Packed weight (kg)<input type="number" min={0} step={0.01} value={f.weight} onChange={num("weight")} className={cx("weight")} /><FieldErr t={errs.weight} /></label>
                <label className={LABEL}>Length (cm)<input type="number" min={0} value={f.L} onChange={num("L")} className={FIELD} /></label>
                <label className={LABEL}>Width (cm)<input type="number" min={0} value={f.W} onChange={num("W")} className={FIELD} /></label>
                <label className={LABEL}>Height (cm)<input type="number" min={0} value={f.H} onChange={num("H")} className={FIELD} /></label>
              </div>
              <label className={LABEL}>Shipping requirements<select value={f.shipReq} onChange={str("shipReq")} className={SELECT}>{SHIP_REQS.map((s) => <option key={s}>{s}</option>)}</select></label>
            </>}

            {tab === "SEO" && <>
              <label className={LABEL}><span className="flex justify-between">SEO title<span className="font-normal text-tx2">{f.seoT.length} / 70</span></span>
                <input value={f.seoT} onChange={str("seoT")} placeholder={f.name ? `${f.name} — Fallen Saints` : "Product title — Fallen Saints"} className={cx("seoT")} /><FieldErr t={errs.seoT} />
              </label>
              <label className={LABEL}><span className="flex justify-between">SEO description<span className="font-normal text-tx2">{f.seoD.length} / 170</span></span>
                <textarea rows={3} value={f.seoD} onChange={str("seoD")} placeholder="Uses the product description if left empty." className={`${cx("seoD")} h-auto resize-y py-2.5`} /><FieldErr t={errs.seoD} />
              </label>
              <label className={LABEL}>URL handle<input value={f.handle} onChange={str("handle")} placeholder={slug(f.name) || "product-name"} className={FIELD} /></label>
              <div className="flex flex-col gap-1 rounded-xl bg-sf2 px-4 py-3.5">
                <span className="text-[11.5px] font-semibold uppercase tracking-[.06em] text-tx3">Search result preview</span>
                <span className="text-[13px] text-tx2">fallensaints.in › products › {f.handle || slug(f.name) || "product-name"}</span>
                <span className="text-[17px] text-prx">{seoT}</span>
                <span className="text-[13.5px] text-tx2">{seoD}</span>
              </div>
            </>}
          </div>
        </Card>

        <div className="flex min-w-[280px] flex-[1_1_300px] flex-col gap-5">
          <Card title="Status">
            <div className="flex flex-col gap-2.5 px-5 py-4">
              <div role="radiogroup" aria-label="Status" className="flex gap-0.5 rounded-[9px] bg-sf3 p-[3px]">
                {(["Active", "Inactive", "Draft"] as const).map((t) => (
                  <button type="button" key={t} role="radio" aria-checked={f.status === t} onClick={() => patch({ status: t })}
                    className={`h-[34px] flex-1 cursor-pointer rounded-[7px] border-0 text-[14px] transition-colors ${f.status === t ? "bg-sf font-medium text-tx1 shadow-xs" : "bg-transparent text-tx2 hover:text-tx1"}`}>{t}</button>
                ))}
              </div>
              <span className="text-[13.5px] text-tx2">{STATUS_HELP[f.status]}</span>
            </div>
          </Card>
          <Card>
            <div className="flex flex-col gap-1.5 px-5 py-4 text-[14px] text-tx2">
              <span className="text-[14px] text-tx1">Tips</span>
              <span>Save a draft any time — only the name is required.</span>
              <span>Sizes × colours × materials create the variant list automatically.</span>
              <span>Stock you enter here is logged in Inventory history.</span>
            </div>
          </Card>
        </div>
      </div>

      <div className="glass fixed bottom-0 left-0 right-0 z-40 flex items-center justify-end gap-2.5 border-t border-bd px-6 py-3 lg:left-[calc(64px+var(--sbo)*2)]">
        <button onClick={cancel} className={BTN}>Cancel</button>
        <button onClick={() => save(true)} className={BTN}>Save draft</button>
        <button onClick={() => save(false)} className={BTN_PR}>{isEdit ? "Save changes" : "Save product"}</button>
      </div>
    </div>
  );
}
