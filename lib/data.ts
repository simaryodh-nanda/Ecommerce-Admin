export const NAV = [
  { t: "Overview", items: ["Dashboard", "Calendar"] },
  { t: "Store management", items: ["Products", "Categories", "Inventory", "Orders", "Shopping carts", "Customers"] },
  { t: "Sales & marketing", items: ["Discounts & coupons", "Promotions", "Abandoned carts", "Marketing campaigns"] },
  { t: "Finance", items: ["Payments", "Transactions", "Invoices", "Refunds"] },
  { t: "Fulfillment", items: ["Shipping", "Delivery management", "Returns & exchanges"] },
  { t: "Analytics", items: ["Sales reports", "Product reports", "Customer reports", "Revenue reports"] },
  { t: "Administration", items: ["Staff & roles", "Store settings", "Notifications", "Help & support"] },
];

export const KPIS = [
  { label: "Total revenue", value: "₹10.28 L", delta: "↑ 14.4%", note: "vs previous 30 days", tone: "ok", spark: [5, 3, 6, 4, 7, 5, 6, 7, 4, 5, 8] },
  { label: "Total orders", value: "454", delta: "↑ 13.2%", note: "vs previous 30 days", tone: "ok", spark: [6, 4, 7, 3, 6, 5, 7, 6, 4, 5, 8] },
  { label: "Average order value", value: "₹2,265", delta: "↑ 1.1%", note: "vs previous 30 days", tone: "ok", spark: [5, 7, 6, 4, 6, 5, 7, 5, 6, 7, 4] },
  { label: "Total customers", value: "1,286", delta: "+141 new", note: "↑ 13.7% new vs prev.", tone: "ok", spark: [1, 2, 3, 3, 4, 5, 6, 6, 7, 8, 9] },
  { label: "Pending orders", value: "2", delta: "Needs action", note: "1 COD to confirm", tone: "wn" },
  { label: "Total products", value: "14", delta: "11 live", note: "2 drafts for Drop 02", tone: "ok" },
];

// 30 daily points ending 1 Nov
export const SALES = Array.from({ length: 30 }, (_, i) => {
  const r = Math.sin(i * 1.7) * 0.5 + Math.cos(i * 0.9) * 0.5;
  const revenue = Math.round(34000 + r * 8000 + i * 120);
  return { revenue, orders: Math.round(revenue / 2265) };
});

export const REVENUE_ROWS = [
  { label: "Gross sales", value: "₹11,00,455" },
  { label: "Discounts", value: "−₹71,992", tone: "neg" },
  { label: "Returns & refunds", value: "−₹28,797", tone: "neg" },
  { label: "Shipping collected", value: "₹17,252" },
  { label: "GST included (12%)", value: "₹1,07,107", tone: "muted" },
  { label: "Net sales", value: "₹10,16,917", tone: "bold" },
];
export const REVENUE_SPLIT = [
  { label: "Net", pct: 89, bg: "bg-pr", stroke: "stroke-pr" },
  { label: "Discounts", pct: 6, bg: "bg-wn", stroke: "stroke-wn" },
  { label: "Refunds", pct: 3, bg: "bg-dg", stroke: "stroke-dg" },
  { label: "Shipping", pct: 2, bg: "bg-info", stroke: "stroke-info" },
];

export const ORDERS = [
  { id: "FS-10482", name: "Aarav Mehta", at: "1 Nov, 10:42", total: "₹3,047", pay: "Paid", status: "Pending" },
  { id: "FS-10481", name: "Ishita Nair", at: "1 Nov, 09:15", total: "₹1,898", pay: "Paid", status: "Confirmed" },
  { id: "FS-10479", name: "Bombay Closet Co.", at: "31 Oct, 16:30", total: "₹25,544", pay: "Partially Paid", status: "Processing" },
  { id: "FS-10478", name: "Diya Sharma", at: "31 Oct, 13:02", total: "₹2,628", pay: "Paid", status: "Packed" },
  { id: "FS-10477", name: "Rohan Kapoor", at: "30 Oct, 19:44", total: "₹2,997", pay: "Paid", status: "Shipped" },
];

export const STATUS = [
  { label: "Delivered", n: 281, bg: "bg-ok", stroke: "stroke-ok" },
  { label: "Shipped", n: 59, bg: "bg-pr", stroke: "stroke-pr" },
  { label: "Processing", n: 41, bg: "bg-info", stroke: "stroke-info" },
  { label: "Pending", n: 27, bg: "bg-wn", stroke: "stroke-wn" },
  { label: "Cancelled", n: 27, bg: "bg-tx3", stroke: "stroke-tx3" },
  { label: "Returned", n: 18, bg: "bg-dg", stroke: "stroke-dg" },
];

export const BEST = [
  { name: "Patron of Nothing Tee", units: 142 },
  { name: "Bone Long Sleeve", units: 98 },
  { name: "Saint Graphic Tee", units: 76 },
  { name: "Front Print Tee", units: 61 },
  { name: "Halo Hoodie", units: 44 },
];

export const LOW = [
  { name: "Patron of Nothing Tee", note: "16 units left across 5 sizes", tag: "Low stock" },
  { name: "Halo Hoodie · L", note: "3 left", tag: "Low stock" },
  { name: "Bone Long Sleeve · XL", note: "0 left", tag: "Out of stock" },
];
