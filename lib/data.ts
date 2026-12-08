export type NavItem = { t: string; href: string };
export type NavGroup = { t: string; badge?: number; items: NavItem[] };

export const NAV: NavGroup[] = [
  { t: "Overview", items: [{ t: "Dashboard", href: "/" }, { t: "Calendar", href: "/calendar" }] },
  { t: "Store management", badge: 11, items: [
    { t: "Products", href: "/products" }, { t: "Categories", href: "/categories" }, { t: "Inventory", href: "/inventory" },
    { t: "Orders", href: "/orders" }, { t: "Shopping carts", href: "/carts" }, { t: "Customers", href: "/customers" }, { t: "Reviews", href: "/reviews" },
  ] },
  { t: "Sales & marketing", badge: 3, items: [
    { t: "Chat assistant", href: "/chat" }, { t: "Online store", href: "/online-store" }, { t: "Discounts & coupons", href: "/discounts" },
    { t: "Promotions", href: "/promotions" }, { t: "Abandoned carts", href: "/abandoned-carts" }, { t: "Marketing campaigns", href: "/campaigns" },
  ] },
  { t: "Finance", badge: 1, items: [
    { t: "Payments", href: "/payments" }, { t: "Transactions", href: "/transactions" }, { t: "Invoices", href: "/invoices" }, { t: "Refunds", href: "/refunds" },
  ] },
  { t: "Fulfillment", badge: 1, items: [
    { t: "Shipping", href: "/shipping" }, { t: "Delivery management", href: "/delivery" }, { t: "Returns & exchanges", href: "/returns" },
  ] },
  { t: "Analytics", items: [
    { t: "Sales reports", href: "/reports/sales" }, { t: "Product reports", href: "/reports/products" },
    { t: "Customer reports", href: "/reports/customers" }, { t: "Revenue reports", href: "/reports/revenue" },
  ] },
  { t: "Administration", badge: 5, items: [
    { t: "Staff & roles", href: "/staff" }, { t: "Brand studio", href: "/brand" }, { t: "Store settings", href: "/settings" },
    { t: "Notifications", href: "/notifications" }, { t: "Help & support", href: "/help" },
  ] },
];

export const navLabel = (path: string) => NAV.flatMap((g) => g.items).find((i) => i.href === path)?.t;

export const REVENUE_KPI = {
  value: "₹10.28 L",
  delta: "↑ 14.4%",
  // 28 daily bars (% heights) from the design's revenue sparkline
  spark: [79.2, 85.6, 70.8, 88.3, 68.7, 71.2, 98.3, 66.6, 87.1, 80.2, 84.2, 90.1, 70.8, 99.5, 62.7, 77.2, 62.8, 84.5, 66.1, 87.7, 78, 86.6, 87.7, 78, 65.1, 69, 85.6, 100],
};

export const KPI_TILES = [
  { label: "All orders", value: "21", badge: "last 30 days", tone: "",   ic: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0" },
  { label: "Pending",    value: "3",  badge: "14% of orders", tone: "dg", ic: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2" },
  { label: "In transit", value: "5",  badge: "24% of orders", tone: "wn", ic: "M1 3h15v13H1zM16 8h4l3 3v5h-7zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" },
  { label: "Delivered",  value: "9",  badge: "43% of orders", tone: "ok", ic: "M20 6L9 17l-5-5" },
] as const;

export const FUNNEL = [
  { label: "Store visits",     ic: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", value: "17,462", pct: 100,  sub: "sessions",  bar: "bg-pr" },
  { label: "Added to cart",    ic: "M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM20 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6", value: "2,162", pct: 35.2, sub: "−88% drop", bar: "bg-pr" },
  { label: "Reached checkout", ic: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM2 10h20M6 15h4", value: "709", pct: 20.2, sub: "−67% drop", bar: "bg-pr" },
  { label: "Paid orders",      ic: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0", value: "454", pct: 16.1, sub: "−36% drop", bar: "bg-ok" },
];
export const CONVERSION = "2.6%";
