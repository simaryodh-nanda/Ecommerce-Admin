// Seed data and pricing rules ported from the design source (C0, CP0, ROLE_*, totals, couponCalc).
import { CATALOG, SIZES, type CatalogProduct } from "@/lib/catalog";
import { TODAY } from "@/lib/calendar-events";

export type Customer = { id: number; name: string; email: string; phone: string; addr: string; city: string; state: string; pin: string; since: string; status: "Active" | "Inactive" | "Blocked"; tags: string[] };

const C0: [string, string, string, string, string, string, string, string, Customer["status"], string[]][] = [
  ["Aarav Mehta", "aarav.mehta@gmail.com", "+91 98201 44312", "14, Sea Breeze Apts, Carter Road, Bandra West", "Mumbai", "Maharashtra", "400050", "2024-11-02", "Active", ["VIP"]],
  ["Diya Sharma", "diya.sharma@outlook.com", "+91 98110 27654", "B-22, Hauz Khas Enclave", "New Delhi", "Delhi", "110016", "2025-03-14", "Active", ["VIP"]],
  ["Kabir Rao", "kabir.rao@gmail.com", "+91 99000 51873", "301, Prestige Lakeside, Whitefield", "Bengaluru", "Karnataka", "560066", "2025-09-05", "Active", []],
  ["Ishita Nair", "ishita.nair@yahoo.com", "+91 94470 66120", "Nair House, Panampilly Nagar", "Kochi", "Kerala", "682036", "2026-09-18", "Active", ["New"]],
  ["Rohan Kapoor", "rohan.k@gmail.com", "+91 98220 18345", "A-7, Koregaon Park Lane 5", "Pune", "Maharashtra", "411001", "2025-03-20", "Active", []],
  ["Meera Iyer", "meera.iyer@gmail.com", "+91 98400 73291", "12, 4th Cross St, Besant Nagar", "Chennai", "Tamil Nadu", "600090", "2024-03-09", "Active", ["VIP"]],
  ["Arjun Singh", "arjun.singh@proton.me", "+91 98140 22917", "House 118, Sector 9", "Chandigarh", "Chandigarh", "160009", "2025-12-01", "Active", []],
  ["Zara Khan", "zara.khan@gmail.com", "+91 98490 35562", "Flat 5B, Road No. 12, Banjara Hills", "Hyderabad", "Telangana", "500034", "2026-02-11", "Active", []],
  ["Vikram Joshi", "vikram.joshi@gmail.com", "+91 98250 61408", "22, Satellite Road", "Ahmedabad", "Gujarat", "380015", "2024-07-22", "Inactive", []],
  ["Ananya Das", "ananya.das@gmail.com", "+91 98300 44781", "7/2, Ballygunge Place", "Kolkata", "West Bengal", "700019", "2026-10-20", "Active", ["New"]],
  ["Neel Bhatt", "neel.bhatt@gmail.com", "+91 98290 17733", "C-41, C-Scheme", "Jaipur", "Rajasthan", "302001", "2025-06-30", "Active", []],
  ["Tara Menon", "tara.menon@icloud.com", "+91 98230 90215", "Casa Azul, Assagao", "North Goa", "Goa", "403507", "2024-09-12", "Active", []],
  ["Bombay Closet Co.", "orders@bombaycloset.in", "+91 22 4970 1188", "Shop 4, Kala Ghoda, Fort", "Mumbai", "Maharashtra", "400001", "2025-02-01", "Active", ["Wholesale"]],
];
export const CUSTOMERS: Customer[] = C0.map(([name, email, phone, addr, city, state, pin, since, status, tags], id) => ({ id, name, email, phone, addr, city, state, pin, since, status, tags }));

export const STATES = ["Maharashtra", "Delhi", "Karnataka", "Kerala", "Tamil Nadu", "Telangana", "Gujarat", "West Bengal", "Rajasthan", "Goa", "Chandigarh", "Punjab", "Uttar Pradesh", "Haryana"];

export type CouponType = "Percentage" | "Fixed amount" | "Free shipping";
export type Coupon = { code: string; desc: string; type: CouponType; value: number; min: number; max: number | null; limit: number | null; per: number; used: number; start: string; end: string; applies: string; on: boolean };
export const COUPONS: Coupon[] = [
  { code: "SAINTS10", desc: "10% off orders over ₹1,500", type: "Percentage", value: 10, min: 1500, max: 500, limit: 1000, per: 1, used: 312, start: "2026-09-18", end: "2026-12-31", applies: "All products", on: true },
  { code: "DROP01", desc: "₹200 off Drop 01 pieces", type: "Fixed amount", value: 200, min: 2000, max: null, limit: 500, per: 1, used: 188, start: "2026-09-18", end: "2026-11-30", applies: "Collection: Drop 01", on: true },
  { code: "FREESHIP", desc: "Free standard shipping", type: "Free shipping", value: 0, min: 999, max: null, limit: null, per: 3, used: 540, start: "2026-01-01", end: "2026-12-31", applies: "All products", on: true },
  { code: "HOODIE15", desc: "15% off hoodies", type: "Percentage", value: 15, min: 0, max: 750, limit: 200, per: 1, used: 61, start: "2026-10-15", end: "2026-11-15", applies: "Category: Hoodies", on: true },
  { code: "WELCOME12", desc: "12% off a first order", type: "Percentage", value: 12, min: 1000, max: 400, limit: null, per: 1, used: 893, start: "2026-01-01", end: "", applies: "First order", on: true },
  { code: "HALO99", desc: "₹99 off the Halo Cap", type: "Fixed amount", value: 99, min: 0, max: null, limit: 300, per: 1, used: 44, start: "2026-06-01", end: "2026-12-31", applies: "Product: Halo Cap", on: false },
  { code: "DIWALI20", desc: "20% off sitewide, Diwali weekend", type: "Percentage", value: 20, min: 2500, max: 1000, limit: 1500, per: 1, used: 0, start: "2026-11-06", end: "2026-11-09", applies: "All products", on: true },
  { code: "FALLEN500", desc: "₹500 off orders over ₹3,000", type: "Fixed amount", value: 500, min: 3000, max: null, limit: 400, per: 1, used: 377, start: "2026-06-01", end: "2026-08-31", applies: "All products", on: true },
];
export const COUPON_SCOPES = ["All products", "Category", "Product", "Collection: Drop 01", "First order"];

export const MODS = ["Dashboard", "Products", "Inventory", "Orders", "Carts", "Customers", "Marketing", "Finance", "Shipping", "Reports", "Staff", "Settings"];
export const ROLE_LIST = ["Super Admin", "Store Admin", "Order Manager", "Product Manager", "Inventory Manager", "Finance Manager", "Support Staff"] as const;
export type Role = (typeof ROLE_LIST)[number];
export const ROLE_DEF: Record<Role, string> = { "Super Admin": "FFFFFFFFFFFF", "Store Admin": "FFFFFFFFFFVF", "Order Manager": "VVVFFVNNFVNN", "Product Manager": "VFFVNNVNNVNN", "Inventory Manager": "VVFVNNNNVVNN", "Finance Manager": "VNNVNVVFNFNN", "Support Staff": "VVNVVFNNVNNN" };
export const ROLE_DESC: Record<Role, string> = {
  "Super Admin": "Everything, including staff, roles and store settings.",
  "Store Admin": "Runs the store day to day. Can view staff but not change roles.",
  "Order Manager": "Orders, carts and shipping. No finance or settings.",
  "Product Manager": "Catalogue and stock. No financial data.",
  "Inventory Manager": "Stock levels and adjustments. Read-only orders.",
  "Finance Manager": "Payments, invoices, refunds and reports.",
  "Support Staff": "Customer records and notes. Read-only orders.",
};

export const METHODS = ["UPI", "Card", "Net banking", "COD", "Wallet"];
export const SHIP_METHODS = [["Standard", "Standard (₹99, free over ₹2,500)"], ["Express", "Express (₹249)"], ["Store pickup", "Store pickup (free)"]] as const;

export const INR = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/** Variants as the design models them: sized garments get S–XXL, one-size goods get "OS". */
export const variants = (p: CatalogProduct) =>
  p.stock.length === 1 ? [{ k: "OS", size: "One size", stock: p.stock[0] }] : SIZES.map((s, i) => ({ k: s, size: s, stock: p.stock[i] ?? 0 }));
export const firstSize = (p: CatalogProduct) => (variants(p).find((v) => v.stock > 0) ?? variants(p)[0]).k;
export const priceOf = (p: CatalogProduct) => p.sale ?? p.price;
export const productById = (id: number) => CATALOG.find((p) => p.id === id) ?? CATALOG[0];

export function couponStatus(c: Coupon) {
  if (!c.on) return "Inactive";
  if (c.end && c.end < TODAY) return "Expired";
  if (c.start > TODAY) return "Scheduled";
  if (c.limit && c.used >= c.limit) return "Expired";
  return "Active";
}

type Line = { pid: number; qty: number; price: number };
function couponCalc(code: string, lines: Line[], sub: number, coupons: Coupon[]): { err?: string; amt?: number; free?: boolean } {
  const c = coupons.find((x) => x.code === code.toUpperCase().trim());
  if (!c) return { err: `No coupon called “${code}”.` };
  const st = couponStatus(c);
  if (st !== "Active") return { err: `${code} is ${st.toLowerCase()}.` };
  if (sub < (c.min || 0)) return { err: `${code} needs a subtotal of ${INR(c.min)} or more.` };
  const ok = (l: Line) => {
    const p = productById(l.pid);
    if (c.applies.startsWith("Category: ")) return p.cat === c.applies.slice(10);
    if (c.applies.startsWith("Product: ")) return p.name === c.applies.slice(9);
    if (c.applies === "Collection: Drop 01") return p.sku.includes("-D01-");
    return true;
  };
  const base = lines.filter(ok).reduce((s, l) => s + l.qty * l.price, 0);
  if (!base) return { err: `${code} doesn’t apply to these items.` };
  if (c.type === "Free shipping") return { amt: 0, free: true };
  let amt = c.type === "Percentage" ? (base * c.value) / 100 : Math.min(c.value, base);
  if (c.max) amt = Math.min(amt, c.max);
  return { amt: Math.round(amt) };
}

export function totals(lines: Line[], code: string | null, shipM: string, ws: boolean, coupons: Coupon[] = COUPONS) {
  const sub = lines.reduce((s, l) => s + l.qty * l.price, 0);
  let disc = 0, free = false, err: string | null = null, dl = "";
  if (ws) { disc = Math.round(sub * 0.4); dl = "Wholesale terms (40%)"; }
  else if (code) {
    const r = couponCalc(code, lines, sub, coupons);
    if (r.err) err = r.err; else { disc = r.amt ?? 0; free = !!r.free; dl = "Coupon " + code; }
  }
  const net = sub - disc;
  const ship = free ? 0 : shipM === "Express" ? 249 : shipM === "Store pickup" ? 0 : net >= 2500 || net === 0 ? 0 : 99;
  return { sub, disc, dl, shipC: ship, tax: Math.round((net * 12) / 112), total: net + ship, cErr: err };
}

// ── Orders & carts (design O0 / CA0) ──
export type OLine = { pid: number; size: string; qty: number };
export type Order = { id: string; c: number; date: string; lines: OLine[]; method: string; pay: string; status: string; shipM: string; coupon: string | null };
const O0: [string, number, string, [number, string, number][], string, string, string, string, string | null][] = [
  ["10482", 0, "2026-11-01 10:42", [[1, "M", 1], [8, "OS", 1]], "UPI", "Paid", "Pending", "Express", null],
  ["10481", 3, "2026-11-01 09:15", [[3, "L", 1]], "Card", "Paid", "Confirmed", "Standard", "SAINTS10"],
  ["10480", 7, "2026-10-31 21:08", [[2, "M", 2]], "COD", "Unpaid", "Pending", "Standard", null],
  ["10479", 12, "2026-10-31 16:30", [[1, "S", 6], [1, "M", 8], [2, "L", 6], [6, "M", 6]], "Net banking", "Partially Paid", "Processing", "Standard", null],
  ["10478", 1, "2026-10-31 13:02", [[5, "L", 1]], "Card", "Paid", "Packed", "Express", "HOODIE15"],
  ["10477", 4, "2026-10-30 19:44", [[4, "XL", 1], [9, "OS", 2]], "UPI", "Paid", "Shipped", "Standard", null],
  ["10476", 9, "2026-10-30 11:20", [[3, "M", 1], [11, "OS", 1]], "Wallet", "Paid", "Out for Delivery", "Standard", "DROP01"],
  ["10475", 2, "2026-10-29 22:51", [[6, "L", 2]], "Card", "Failed", "Cancelled", "Standard", null],
  ["10474", 5, "2026-10-29 15:33", [[1, "L", 1], [2, "L", 1]], "UPI", "Paid", "Delivered", "Express", null],
  ["10473", 10, "2026-10-28 18:05", [[7, "M", 1]], "COD", "Pending", "Shipped", "Standard", null],
  ["10472", 6, "2026-10-28 12:47", [[12, "L", 1], [8, "OS", 1]], "Card", "Paid", "Delivered", "Standard", null],
  ["10471", 11, "2026-10-27 20:16", [[4, "S", 1]], "UPI", "Refunded", "Refunded", "Standard", null],
  ["10470", 0, "2026-10-26 09:58", [[2, "XL", 1], [6, "XL", 1]], "Net banking", "Paid", "Delivered", "Standard", "SAINTS10"],
  ["10469", 8, "2026-10-25 14:12", [[5, "M", 1]], "Card", "Refunded", "Returned", "Express", null],
  ["10468", 3, "2026-10-24 17:40", [[1, "M", 1]], "UPI", "Paid", "Delivered", "Standard", null],
  ["10467", 7, "2026-10-23 10:05", [[11, "OS", 2], [9, "OS", 1]], "Wallet", "Paid", "Delivered", "Standard", null],
  ["10466", 1, "2026-10-22 21:30", [[3, "S", 1], [4, "M", 1]], "Card", "Paid", "Delivered", "Express", "DROP01"],
  ["10465", 4, "2026-10-21 08:44", [[7, "L", 1]], "COD", "Paid", "Delivered", "Standard", null],
  ["10464", 9, "2026-10-20 19:19", [[6, "S", 1]], "UPI", "Unpaid", "Cancelled", "Standard", null],
  ["10463", 2, "2026-10-19 13:27", [[1, "XL", 1], [8, "OS", 1]], "Card", "Paid", "Delivered", "Standard", null],
  ["10455", 12, "2026-10-02 12:00", [[3, "M", 5], [3, "L", 5], [4, "M", 4], [8, "OS", 10]], "Net banking", "Unpaid", "Delivered", "Standard", null],
];
export const ORDERS: Order[] = O0.map(([n, c, date, ls, method, pay, status, shipM, coupon]) => ({ id: "FS-" + n, c, date, lines: ls.map(([pid, size, qty]) => ({ pid, size, qty })), method, pay, status, shipM, coupon }));
export const orderById = (id: string) => ORDERS.find((o) => o.id === (id.startsWith("FS-") ? id : "FS-" + id));
export const orderTotals = (o: Order) => totals(o.lines.map((l) => ({ pid: l.pid, qty: l.qty, price: priceOf(productById(l.pid)) })), o.coupon, o.shipM, CUSTOMERS[o.c].tags.includes("Wholesale"));

export type Cart = { id: string; c: number; items: OLine[]; coupon: string | null; created: string; updated: string; status: "Active" | "Abandoned" | "Converted" | "Expired"; order?: string };
export const CARTS: Cart[] = ([
  ["CRT-5208", 2, [[3, "M", 1], [1, "L", 1]], null, "2026-11-01 08:12", "2026-11-01 10:58", "Active"],
  ["CRT-5207", 9, [[5, "M", 1]], null, "2026-10-30 22:40", "2026-10-30 22:51", "Abandoned"],
  ["CRT-5206", 6, [[4, "L", 1], [8, "OS", 1]], "SAINTS10", "2026-10-30 14:05", "2026-10-30 14:20", "Abandoned"],
  ["CRT-5205", 3, [[3, "L", 1]], "SAINTS10", "2026-11-01 08:51", "2026-11-01 09:15", "Converted", "FS-10481"],
  ["CRT-5204", 10, [[7, "XL", 1], [12, "M", 1]], null, "2026-10-29 19:20", "2026-10-29 19:41", "Abandoned"],
  ["CRT-5203", 11, [[2, "S", 1]], null, "2026-10-12 11:00", "2026-10-12 11:04", "Expired"],
  ["CRT-5202", 5, [[6, "M", 2], [9, "OS", 1]], null, "2026-10-31 23:10", "2026-11-01 07:30", "Active"],
  ["CRT-5201", 0, [[1, "M", 1], [8, "OS", 1]], null, "2026-11-01 10:20", "2026-11-01 10:42", "Converted", "FS-10482"],
] as [string, number, [number, string, number][], string | null, string, string, Cart["status"], string?][]).map(([id, c, items, coupon, created, updated, status, order]) => ({ id, c, items: items.map(([pid, size, qty]) => ({ pid, size, qty })), coupon, created, updated, status, order }));

export const CARRIERS = ["Delhivery", "Blue Dart", "DTDC", "Ekart", "India Post"];
export const MON3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const fD = (s: string) => { const [y, m, d] = s.slice(0, 10).split("-").map(Number); return `${d} ${MON3[m - 1]} ${y}`; };
export const fDT = (s: string) => { const [, m, d] = s.slice(0, 10).split("-").map(Number); return `${d} ${MON3[m - 1]}, ${s.slice(11, 16)}`; };
export const initials = (n: string) => n.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

// ── Shipments (design's seed: courier, AWB, ETA and scan history derived per order) ──
export type Scan = { t: string; s: string; loc: string };
export type Shipment = { carrier: string; awb: string; shipped: string; eta: string; status: string; hist: Scan[] };
const pad2 = (n: number) => String(n).padStart(2, "0");
const pdT = (s: string) => { const [a, b] = s.split(" "); const [y, m, d] = a.split("-").map(Number); const [h, mi] = (b || "0:0").split(":").map(Number); return new Date(y, m - 1, d, h, mi); };
const dsT = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
const addH = (s: string, h: number) => dsT(new Date(pdT(s).getTime() + h * 36e5));
const NOW = new Date(2026, 10, 1, 11, 30);
const FLOW = ["Pending", "Confirmed", "Processing", "Packed", "Shipped", "Out for Delivery", "Delivered"];
const HUB: Record<string, string> = { Mumbai: "Bhiwandi", "New Delhi": "Gurugram", Bengaluru: "Hoskote", Pune: "Chakan", Chennai: "Sriperumbudur", Kolkata: "Dankuni", Hyderabad: "Shamshabad", Jaipur: "Jaipur", Ahmedabad: "Changodar", Chandigarh: "Zirakpur", "North Goa": "Verna", Kochi: "Kalamassery" };
export function shipOf(o: Order): Shipment | null {
  const oi = ORDERS.indexOf(o);
  const ex = o.shipM === "Express" ? 0.5 : 1;
  const back = o.status === "Returned" || o.status === "Refunded";
  const reach = back ? 6 : FLOW.indexOf(o.status);
  if (reach >= 4 || back) {
    const car = CARRIERS[oi % 4]; const sh = addH(o.date, 26 * ex);
    const awb = car === "Delhivery" ? "2814" + String(40972310 + oi * 7331).padStart(10, "0") : car === "Blue Dart" ? "7" + String(5521040 + oi * 913).padStart(10, "0") : car === "DTDC" ? "D" + String(70214550 + oi * 271) : "FMPP" + String(184400 + oi * 17) + "22";
    const city = CUSTOMERS[o.c].city;
    const h: Scan[] = [{ t: addH(sh, -2), s: "Label created", loc: "Mumbai warehouse" }, { t: sh, s: "Picked up", loc: "Mumbai warehouse" }, { t: addH(sh, 14 * ex), s: "In transit", loc: (HUB[city] || "Hub") + " hub" }];
    if (reach >= 5) h.push({ t: addH(o.date, 62 * ex), s: "Out for Delivery", loc: city });
    if (reach >= 6) h.push({ t: addH(o.date, 68 * ex), s: "Delivered", loc: city });
    return { carrier: car, awb, shipped: sh, eta: addH(sh, o.shipM === "Express" ? 36 : 72), status: reach >= 6 ? "Delivered" : reach === 5 ? "Out for Delivery" : "In transit", hist: h.filter((x) => pdT(x.t) <= NOW) };
  }
  if (o.status === "Packed") return { carrier: "Blue Dart", awb: "", shipped: "", eta: "", status: "Awaiting pickup", hist: [] };
  return null;
}
