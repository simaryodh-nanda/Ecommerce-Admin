export type EventType = "Shipment" | "Delivery" | "Deadline" | "Promotion" | "Launch" | "Appointment" | "Store";

export type CalEvent = { id: number; title: string; type: EventType; date: string; time: string; days?: number; dur?: number; note?: string };

// Scheduled events from the design; deliveries are added from shipped orders.
export const CAL_EVENTS: CalEvent[] = [
  { id: 1, title: "Inventory cycle count", type: "Store", date: "2026-11-01", time: "15:00", dur: 2, note: "Count Drop 01 sizes S and XXL." },
  { id: 16, title: "Delivery due — FS-10473", type: "Delivery", date: "2026-11-01", time: "18:00", dur: 1, note: "Jaipur" },
  { id: 2, title: "Delhivery pickup — 4 parcels", type: "Shipment", date: "2026-11-02", time: "11:00", dur: 1 },
  { id: 3, title: "Blue Dart pickup — FS-10478", type: "Shipment", date: "2026-11-03", time: "12:00", dur: 1, note: "Express." },
  { id: 4, title: "Delivery due — FS-10477", type: "Delivery", date: "2026-11-03", time: "18:00", dur: 1, note: "Pune" },
  { id: 15, title: "Delivery due — FS-10476", type: "Delivery", date: "2026-11-03", time: "18:00", dur: 1, note: "Kolkata · out for delivery" },
  { id: 5, title: "Bombay Closet Co. — wholesale review", type: "Appointment", date: "2026-11-05", time: "11:00", dur: 1.5, note: "Discuss Drop 02 allocation and Net 15 invoice." },
  { id: 6, title: "Diwali weekend sale (DIWALI20)", type: "Promotion", date: "2026-11-06", time: "00:00", days: 4, note: "20% off over ₹2,500" },
  { id: 13, title: "Fitting — Kabir Rao", type: "Appointment", date: "2026-11-09", time: "16:00", dur: 1, note: "Studio visit, Drop 02 samples." },
  { id: 7, title: "Restock deadline — Patron of Nothing", type: "Deadline", date: "2026-11-10", time: "17:00", dur: 1, note: "PO-0221 with the stitching unit." },
  { id: 8, title: "GSTR-1 filing", type: "Deadline", date: "2026-11-11", time: "12:00", dur: 1, note: "October returns." },
  { id: 9, title: "Drop 02 photo shoot", type: "Store", date: "2026-11-12", time: "09:00", dur: 8, note: "Studio in Lower Parel." },
  { id: 10, title: "Invoice due — Bombay Closet Co.", type: "Deadline", date: "2026-11-15", time: "18:00", dur: 1, note: "INV for FS-10479." },
  { id: 11, title: "Drop 02 email teaser", type: "Promotion", date: "2026-11-18", time: "10:00", dur: 1 },
  { id: 12, title: "Drop 02 launch — Requiem Hoodie", type: "Launch", date: "2026-11-20", time: "19:00", dur: 2, note: "Publish Requiem Hoodie and Gospel Cargo Pants." },
  { id: 14, title: "Black Friday — free shipping", type: "Promotion", date: "2026-11-27", time: "00:00", days: 3, note: "FREESHIP threshold dropped to ₹0." },
];

export const TYPE_STYLE: Record<EventType, { dot: string; chip: string; tile: string }> = {
  Shipment:    { dot: "bg-info", chip: "border-info bg-infos text-infot", tile: "bg-infos text-infot" },
  Delivery:    { dot: "bg-ok",   chip: "border-ok bg-oks text-okt",       tile: "bg-oks text-okt" },
  Deadline:    { dot: "bg-dg",   chip: "border-dg bg-dgs text-dgt",       tile: "bg-dgs text-dgt" },
  Promotion:   { dot: "bg-wn",   chip: "border-wn bg-wns text-wnt",       tile: "bg-wns text-wnt" },
  Launch:      { dot: "bg-pr",   chip: "border-pr bg-prs text-prx",       tile: "bg-prs text-prx" },
  Appointment: { dot: "bg-ap",   chip: "border-ap bg-aps text-apt",       tile: "bg-aps text-apt" },
  Store:       { dot: "bg-tx3",  chip: "border-tx3 bg-nts text-ntt",      tile: "bg-nts text-ntt" },
};

export const TODAY = "2026-11-01";
