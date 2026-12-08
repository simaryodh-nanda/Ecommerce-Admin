export type OrderStatus =
  | "Pending" | "Confirmed" | "Processing" | "Packed" | "Shipped"
  | "Out for Delivery" | "Delivered" | "Cancelled" | "Refunded" | "Returned";

export type ClockOrder = {
  id: string; name: string; total: number; status: OrderStatus;
  date: string; time: string; city: string; items: number; product: string;
  pay: string; payStatus: string; ship: string;
  x: number; y: number; r: number;
};

export type Product = { tile: string; img?: string; ini?: string; tc?: string };

export const PRODUCTS: Record<string, Product> = {
  "Bad Influence Tee":     { tile: "#DDD5C6", img: "/products/g-front.png" },
  "Good Intentions Tee":   { tile: "#1A1817", img: "/products/g-bone.png" },
  "Patron of Nothing Tee": { tile: "#A23A35", img: "/products/g-tee.png" },
  "Afterlife Long Sleeve": { tile: "#CFC6B4", img: "/products/g-long.png" },
  "Altar Tee":             { tile: "#DDD5C6", ini: "AT", tc: "#1A1817" },
  "Vow Shorts":            { tile: "#3A3632", ini: "VS", tc: "#ECE6DA" },
  "Relic Tote":            { tile: "#DDD5C6", ini: "RT", tc: "#1A1817" },
  "Confession Hoodie":     { tile: "#0F0E0D", ini: "CH", tc: "#ECE6DA" },
  "Penance Crewneck":      { tile: "#3A3632", ini: "PC", tc: "#ECE6DA" },
};

// Positions (x, y in a 0–100 viewBox) and dot radii copied from the rendered design.
export const CLOCK_ORDERS: ClockOrder[] = [
  { id: "FS-10482", name: "Aarav Mehta",       total: 3047,  status: "Pending",          date: "1 Nov",  time: "10:42", city: "Mumbai",     items: 2,  product: "Bad Influence Tee",     pay: "UPI",         payStatus: "Paid",           ship: "Express shipping",  x: 57.68, y: 71.70, r: 1.23 },
  { id: "FS-10481", name: "Ishita Nair",       total: 1898,  status: "Confirmed",        date: "1 Nov",  time: "09:15", city: "Kochi",      items: 1,  product: "Patron of Nothing Tee", pay: "Card",        payStatus: "Paid",           ship: "Standard shipping", x: 63.78, y: 65.72, r: 1.18 },
  { id: "FS-10480", name: "Zara Khan",         total: 3398,  status: "Pending",          date: "31 Oct", time: "21:08", city: "Hyderabad",  items: 2,  product: "Good Intentions Tee",    pay: "UPI",         payStatus: "Paid",           ship: "Standard shipping", x: 33.92, y: 32.76, r: 1.25 },
  { id: "FS-10479", name: "Bombay Closet Co.", total: 25544, status: "Processing",       date: "31 Oct", time: "16:30", city: "Mumbai",     items: 26, product: "Bad Influence Tee",     pay: "Net banking", payStatus: "Partially Paid", ship: "Standard shipping", x: 11.20, y: 66.07, r: 2.20 },
  { id: "FS-10478", name: "Diya Sharma",       total: 2628,  status: "Packed",           date: "31 Oct", time: "13:02", city: "New Delhi",  items: 1,  product: "Confession Hoodie",     pay: "Card",        payStatus: "Paid",           ship: "Standard shipping", x: 44.04, y: 71.49, r: 1.21 },
  { id: "FS-10477", name: "Rohan Kapoor",      total: 2997,  status: "Shipped",          date: "30 Oct", time: "19:44", city: "Pune",       items: 3,  product: "Afterlife Long Sleeve", pay: "UPI",         payStatus: "Paid",           ship: "Standard shipping", x: 29.39, y: 39.95, r: 1.23 },
  { id: "FS-10476", name: "Ananya Das",        total: 2698,  status: "Out for Delivery", date: "30 Oct", time: "11:20", city: "Kolkata",    items: 2,  product: "Patron of Nothing Tee", pay: "Wallet",      payStatus: "Paid",           ship: "Standard shipping", x: 53.89, y: 72.08, r: 1.22 },
  { id: "FS-10475", name: "Kabir Rao",         total: 2497,  status: "Cancelled",        date: "29 Oct", time: "22:51", city: "Bengaluru",  items: 2,  product: "Altar Tee",             pay: "Card",        payStatus: "Failed",         ship: "Standard shipping", x: 43.46, y: 28.93, r: 1.21 },
  { id: "FS-10474", name: "Meera Iyer",        total: 3747,  status: "Delivered",        date: "29 Oct", time: "15:33", city: "Chennai",    items: 2,  product: "Bad Influence Tee",     pay: "UPI",         payStatus: "Paid",           ship: "Express shipping",  x: 30.68, y: 64.42, r: 1.26 },
  { id: "FS-10473", name: "Neel Bhatt",        total: 2799,  status: "Shipped",          date: "28 Oct", time: "18:05", city: "Jaipur",     items: 1,  product: "Penance Crewneck",      pay: "Card",        payStatus: "Paid",           ship: "Standard shipping", x: 27.41, y: 49.51, r: 1.22 },
  { id: "FS-10472", name: "Arjun Singh",       total: 2598,  status: "Delivered",        date: "28 Oct", time: "12:47", city: "Chandigarh", items: 2,  product: "Vow Shorts",            pay: "Card",        payStatus: "Paid",           ship: "Standard shipping", x: 45.47, y: 71.78, r: 1.21 },
  { id: "FS-10471", name: "Tara Menon",        total: 1998,  status: "Refunded",         date: "27 Oct", time: "20:16", city: "North Goa",  items: 1,  product: "Afterlife Long Sleeve", pay: "UPI",         payStatus: "Refunded",       ship: "Standard shipping", x: 32.50, y: 38.20, r: 1.19 },
  { id: "FS-10470", name: "Aarav Mehta",       total: 2608,  status: "Delivered",        date: "26 Oct", time: "10:20", city: "Mumbai",     items: 2,  product: "Bad Influence Tee",     pay: "UPI",         payStatus: "Paid",           ship: "Standard shipping", x: 61.30, y: 69.19, r: 1.21 },
  { id: "FS-10469", name: "Vikram Joshi",      total: 3048,  status: "Returned",         date: "25 Oct", time: "14:12", city: "Ahmedabad",  items: 1,  product: "Confession Hoodie",     pay: "Card",        payStatus: "Refunded",       ship: "Express shipping",  x: 37.46, y: 69.30, r: 1.23 },
  { id: "FS-10468", name: "Ishita Nair",       total: 1898,  status: "Delivered",        date: "24 Oct", time: "17:40", city: "Kochi",      items: 1,  product: "Bad Influence Tee",     pay: "UPI",         payStatus: "Paid",           ship: "Standard shipping", x: 29.17, y: 51.82, r: 1.18 },
  { id: "FS-10467", name: "Zara Khan",         total: 2446,  status: "Delivered",        date: "23 Oct", time: "10:05", city: "Hyderabad",  items: 3,  product: "Relic Tote",            pay: "Wallet",      payStatus: "Paid",           ship: "Standard shipping", x: 60.57, y: 69.27, r: 1.21 },
  { id: "FS-10466", name: "Diya Sharma",       total: 3947,  status: "Delivered",        date: "22 Oct", time: "21:30", city: "New Delhi",  items: 2,  product: "Patron of Nothing Tee", pay: "Card",        payStatus: "Paid",           ship: "Express shipping",  x: 35.15, y: 30.64, r: 1.27 },
  { id: "FS-10465", name: "Rohan Kapoor",      total: 2799,  status: "Delivered",        date: "21 Oct", time: "08:44", city: "Pune",       items: 1,  product: "Penance Crewneck",      pay: "COD",         payStatus: "Paid",           ship: "Standard shipping", x: 67.06, y: 64.83, r: 1.22 },
  { id: "FS-10464", name: "Ananya Das",        total: 1298,  status: "Cancelled",        date: "20 Oct", time: "19:19", city: "Kolkata",    items: 1,  product: "Altar Tee",             pay: "UPI",         payStatus: "Unpaid",         ship: "Standard shipping", x: 31.61, y: 43.40, r: 1.16 },
  { id: "FS-10463", name: "Kabir Rao",         total: 2798,  status: "Delivered",        date: "19 Oct", time: "13:27", city: "Bengaluru",  items: 2,  product: "Bad Influence Tee",     pay: "Card",        payStatus: "Paid",           ship: "Standard shipping", x: 41.63, y: 70.99, r: 1.22 },
  { id: "FS-10455", name: "Bombay Closet Co.", total: 22546, status: "Delivered",        date: "2 Oct",  time: "12:00", city: "Mumbai",     items: 24, product: "Patron of Nothing Tee", pay: "Net banking", payStatus: "Unpaid",         ship: "Standard shipping", x: 50.00, y: 90.25, r: 2.07 },
];

export type ClockFilter = "all" | "pending" | "transit" | "delivered";

export function statusGroup(s: OrderStatus): Exclude<ClockFilter, "all"> | "closed" {
  if (s === "Pending" || s === "Confirmed") return "pending";
  if (s === "Processing" || s === "Packed" || s === "Shipped" || s === "Out for Delivery") return "transit";
  if (s === "Delivered") return "delivered";
  return "closed";
}

export const GROUP_COLOR: Record<ReturnType<typeof statusGroup>, string> = {
  pending: "var(--color-wn)",
  transit: "var(--color-pr)",
  delivered: "var(--color-ok)",
  closed: "var(--color-tx3)",
};

export const STATUS_BADGE: Record<OrderStatus, string> = {
  Pending: "bg-wns text-wnt",
  Confirmed: "bg-infos text-infot",
  Processing: "bg-infos text-infot",
  Packed: "bg-prs text-prx",
  Shipped: "bg-prs text-prx",
  "Out for Delivery": "bg-prs text-prx",
  Delivered: "bg-oks text-okt",
  Cancelled: "bg-dgs text-dgt",
  Refunded: "bg-nts text-ntt",
  Returned: "bg-nts text-ntt",
};

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const inrK = (n: number) => (n >= 10000 ? `₹${(n / 1000).toFixed(1)}k` : inr(n));
