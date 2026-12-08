"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import { useBehavior, type RowCtx } from "@/lib/list-behaviors";

export type Part =
  | { k: "thumb"; tile: string; img?: string; ini?: string; tc?: string }
  | { k: "av"; t: string; cls: string }
  | { k: "text"; lines: { t: string; link: boolean; cls: string }[] }
  | { k: "pill"; t: string; dot: boolean; cls: string }
  | { k: "bar"; w: string; cls: string }
  | { k: "acts"; items: { tip: string; d: string; cls: string }[] };

export type Row = { cells: { al: string; parts: Part[] }[] };

export type ListSpec = {
  title: string; sub: string; note: string; ph: string; count: string; selectable: boolean;
  acts: { t: string; pri: boolean; d: string; tip: string }[];
  stats: { t: string; v: string; s: string; sCls: string; d: string; iCls: string }[];
  filters: { lab: string; opts: string[] }[];
  head: { t: string; al: string; sort: boolean; dir: string }[];
  tabs: { t: string; n: string; rows: Row[] }[];
  rows: Row[];
  defaultTab: number;
  routeTabs?: Record<string, number>;
};

const PAGE = 10;

const Icon = ({ d, size = 16, className = "" }: { d: string; size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${className}`}>
    <path d={d} />
  </svg>
);

const cellText = (r: Row, i: number) =>
  r.cells[i]?.parts.map((p) => (p.k === "text" ? p.lines[0]?.t : p.k === "pill" || p.k === "av" ? p.t : "")).join(" ").trim() ?? "";
const rowText = (r: Row) =>
  r.cells.flatMap((c) => c.parts.flatMap((p) => (p.k === "text" ? p.lines.map((l) => l.t) : p.k === "pill" || p.k === "av" ? [p.t] : []))).join(" ");
const firstTip = (r: Row) => r.cells.flatMap((c) => c.parts).flatMap((p) => (p.k === "acts" ? p.items.map((a) => a.tip) : []))[0] ?? "";
const num = (s: string) => { const n = parseFloat(s.replace(/[₹,%\s]/g, "")); return Number.isFinite(n) ? n : null; };
const date = (s: string) => { const t = Date.parse(s); return Number.isFinite(t) ? t : null; };

function compare(a: string, b: string) {
  const na = num(a), nb = num(b);
  if (na != null && nb != null && /^[₹\d.,%\s-]+$/.test(a) && /^[₹\d.,%\s-]+$/.test(b)) return na - nb;
  const da = date(a), db = date(b);
  if (da != null && db != null) return da - db;
  return a.localeCompare(b);
}

function PartView({ p, al, onAct, onLink }: { p: Part; al: string; onAct?: (tip: string) => void; onLink?: () => void }) {
  switch (p.k) {
    case "thumb":
      return (
        <span className="grid h-10 w-10 flex-none place-items-center overflow-hidden rounded-lg" style={{ background: p.tile }}>
          {p.img
            ? <Image src={p.img} alt="" width={40} height={40} className="h-[90%]" style={{ width: "auto" }} />
            : <span className="text-[14px] font-extrabold [font-stretch:62%]" style={{ color: p.tc }}>{p.ini}</span>}
        </span>
      );
    case "av":
      return <span className={`grid h-8 w-8 flex-none place-items-center rounded-full text-[11.5px] font-bold ${p.cls}`}>{p.t}</span>;
    case "text":
      return (
        <span className={`flex min-w-0 flex-col ${al === "right" ? "items-end" : "items-start"}`}>
          {p.lines.map((l, i) =>
            l.link
              ? <button key={i} onClick={(e) => { e.stopPropagation(); onLink?.(); }} className="cursor-pointer border-0 bg-transparent p-0 text-left text-[14px] font-semibold text-prx hover:underline">{l.t}</button>
              : <span key={i} className={l.cls}>{l.t}</span>,
          )}
        </span>
      );
    case "pill":
      return (
        <span className={`inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 text-[12px] font-semibold ${p.cls}`}>
          {p.dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
          {p.t}
        </span>
      );
    case "bar":
      return (
        <span className="h-1.5 w-[72px] flex-none overflow-hidden rounded-[3px] bg-sf3">
          <span className={`block h-full rounded-[3px] ${p.cls}`} style={{ width: p.w }} />
        </span>
      );
    case "acts":
      return (
        <span className="flex gap-0.5">
          {p.items.map((a) => (
            <button key={a.tip} title={a.tip} aria-label={a.tip} onClick={(e) => { e.stopPropagation(); onAct?.(a.tip); }}
              className={`grid h-8 w-8 cursor-pointer place-items-center rounded-lg border-0 bg-transparent transition-colors hover:bg-sf3 ${a.cls}`}>
              <Icon d={a.d} size={16} />
            </button>
          ))}
        </span>
      );
  }
}

export function ListPage({ spec, tab: initialTab }: { spec: ListSpec; tab?: number }) {
  const [tab, setTab] = useState(initialTab ?? spec.defaultTab);
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<number[]>(() => spec.filters.map(() => 0));
  const [sort, setSort] = useState<{ col: number; dir: 1 | -1 } | null>(null);
  const [page, setPage] = useState(0);
  const [sel, setSel] = useState<Set<number>>(new Set());
  const [gone, setGone] = useState<Set<string>>(new Set());

  const keyOf = (r: Row) => r.cells.flatMap((c) => c.parts).find((p) => p.k === "text")?.lines[0]?.t ?? "";
  const base = (spec.tabs.length ? spec.tabs[tab]?.rows ?? [] : spec.rows).filter((r) => !gone.has(keyOf(r)));
  const allText = useMemo(() => base.map(rowText).join(" | "), [base]);

  const rows = useMemo(() => {
    let r = base.map((row, i) => ({ row, i }));
    const ql = q.trim().toLowerCase();
    if (ql) r = r.filter(({ row }) => rowText(row).toLowerCase().includes(ql));
    filters.forEach((fi, k) => {
      const opt = spec.filters[k].opts[fi];
      if (fi === 0 || !allText.includes(opt)) return;
      r = r.filter(({ row }) => rowText(row).includes(opt));
    });
    if (sort) r = [...r].sort((a, b) => compare(cellText(a.row, sort.col), cellText(b.row, sort.col)) * sort.dir);
    return r;
  }, [base, q, filters, sort, spec.filters, allText]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const cur = Math.min(page, pages - 1);
  const shown = rows.slice(cur * PAGE, cur * PAGE + PAGE);
  const filtered = q !== "" || filters.some((f) => f !== 0);
  const reset = () => { setQ(""); setFilters(spec.filters.map(() => 0)); setPage(0); };
  const allChecked = shown.length > 0 && shown.every(({ i }) => sel.has(i));
  const toggle = (i: number) => setSel((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const sortCol = (c: number) => { setSort((s) => (s?.col === c ? { col: c, dir: s.dir === 1 ? -1 : 1 } : { col: c, dir: spec.head[c].dir === "desc" ? 1 : -1 })); setPage(0); };
  const arrow = (c: number) => (sort ? (sort.col === c ? (sort.dir === 1 ? "↑" : "↓") : "") : spec.head[c].dir === "desc" ? "↓" : spec.head[c].dir === "asc" ? "↑" : "");

  const exportCsv = (name: string) => {
    const list = sel.size ? rows.filter(({ i }) => sel.has(i)) : rows;
    const head = spec.head.map((h) => h.t).filter(Boolean);
    const body = list.map(({ row }) => row.cells.map((_, ci) => cellText(row, ci)).slice(0, head.length));
    const blob = new Blob([[head, ...body].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`; a.click(); URL.revokeObjectURL(a.href);
    return list.length;
  };
  const ctx = (row: Row, i: number): RowCtx => ({ key: keyOf(row), text: rowText(row), index: i, remove: () => { setGone((g) => new Set(g).add(keyOf(row))); setSel((s) => { const n = new Set(s); n.delete(i); return n; }); } });
  const bh = useBehavior(spec.title, { exportCsv, count: rows.length, removeKeys: (ks) => setGone((g) => new Set([...g, ...ks])) });

  return (
    <div className="flex flex-col gap-5">
      <div className="a-up flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 max-w-[720px]">
          <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">{spec.title}</h1>
          <p className="mb-0 mt-1 text-pretty text-tx2">{spec.sub}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {spec.acts.map((a) => (
            <button key={a.t} title={a.tip} onClick={() => bh.act?.(a.t)}
              className={`inline-flex h-[38px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-[10px] px-3.5 text-[14px] transition-colors ${
                a.pri ? "border-0 bg-pr font-semibold text-prt hover:bg-prh" : "border border-bd2 bg-menu font-medium text-tx1 hover:bg-sf3"
              }`}>
              <Icon d={a.d} size={16} />
              {a.t}
            </button>
          ))}
        </div>
      </div>

      {spec.note && (
        <div role="note" className="flex items-start gap-2.5 rounded-[10px] bg-infos px-3.5 py-2.5 text-[13.5px] text-infot">
          <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01" size={17} className="mt-px" />
          <span className="text-pretty">{spec.note}</span>
        </div>
      )}

      {spec.stats.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,210px),1fr))] gap-4">
          {spec.stats.map((s, i) => (
            <div key={s.t} className="kt ev-in cursor-default bg-sf" style={{ animationDelay: `${i * 60}ms` }}>
              <span className="kt-stitch" aria-hidden="true" />
              <span className={`relative grid h-10 w-10 flex-none place-items-center rounded-[10px] ${s.iCls}`}><Icon d={s.d} size={19} /></span>
              <div className="relative min-w-0">
                <div className="text-[13px] text-tx2">{s.t}</div>
                <div className="whitespace-nowrap text-[21px] font-medium leading-[1.2] tracking-[-.02em] text-tx1">{s.v}</div>
                <div className={`text-[12.5px] ${s.sCls}`}>{s.s}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <section className="a-up glass stitch overflow-hidden rounded-[20px] [animation-delay:.08s]">
        {spec.tabs.length > 0 && (
          <div role="tablist" className="relative z-[2] flex gap-1 overflow-x-auto border-b border-bd px-3">
            {spec.tabs.map((t, i) => (
              <button key={t.t} role="tab" aria-selected={tab === i}
                onClick={() => { setTab(i); setPage(0); setSel(new Set()); }}
                className={`-mb-px inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap border-0 border-b-2 bg-transparent px-3 text-[14px] font-medium transition-colors ${
                  tab === i ? "border-pr text-prx" : "border-transparent text-tx2 hover:text-tx1"
                }`}>
                {t.t}
                <span className={`rounded-[10px] px-[7px] text-[12px] ${tab === i ? "bg-prs text-prx" : "bg-sf3 text-tx2"}`}>{t.n}</span>
              </button>
            ))}
          </div>
        )}

        <div className="relative z-[2] flex flex-wrap items-center gap-2.5 border-b border-bd px-4 py-3.5">
          <div className="relative max-w-[380px] flex-[1_1_240px]">
            <Icon d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3" size={16} className="pointer-events-none absolute left-3 top-[11px] text-tx3" />
            <input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={spec.ph} aria-label="Search this list"
              className="h-[38px] w-full rounded-[10px] border border-bd2 bg-menu pl-9 pr-3 text-[14px] text-tx1 outline-none placeholder:text-tx3 focus:border-pr focus:shadow-[0_0_0_3px_var(--color-prs)]" />
          </div>
          {spec.filters.map((f, k) => (
            <select key={f.lab} aria-label={f.lab} value={filters[k]}
              onChange={(e) => { const v = Number(e.target.value); setFilters((fs) => fs.map((x, j) => (j === k ? v : x))); setPage(0); }}
              className="h-[38px] cursor-pointer rounded-[10px] border border-bd2 bg-menu pl-3 pr-8 text-[14px] text-tx1 outline-none focus:border-pr focus:shadow-[0_0_0_3px_var(--color-prs)]">
              {f.opts.map((o, i) => <option key={o} value={i}>{o}</option>)}
            </select>
          ))}
          {filtered && (
            <button onClick={reset} className="h-[38px] cursor-pointer border-0 bg-transparent px-2.5 font-medium text-prx">Clear filters</button>
          )}
          <div className="flex-1" />
          <span className="text-[13px] text-tx2">{rows.length} {spec.count}</span>
        </div>

        {sel.size > 0 && (
          <div className="relative z-[2] flex flex-wrap items-center gap-2 border-b border-bd bg-prs px-4 py-2.5">
            <span className="mr-1 font-semibold text-prx">{sel.size} selected</span>
            {(bh.bulk ?? [["Export selected", () => { const n = exportCsv(spec.title); bh.bulkExport ? bh.bulkExport(n) : null; }]]).map(([t, fn, danger]) => (
              <button key={t} onClick={() => fn(rows.filter(({ i }) => sel.has(i)).map(({ row, i }) => ctx(row, i)))}
                className={`h-8 cursor-pointer rounded-lg border bg-menu px-3 text-[13px] ${danger ? "border-dg/40 text-dgt hover:bg-dgs" : "border-bd2 text-tx1 hover:bg-sf3"}`}>{t}</button>
            ))}
            <button onClick={() => setSel(new Set())} className="ml-auto h-8 cursor-pointer border-0 bg-transparent px-2 text-[13px] text-tx2 hover:text-tx1">Clear selection</button>
          </div>
        )}

        {shown.length > 0 ? (
          <div className="relative z-[2] overflow-x-auto">
            <table className="min-w-[900px]">
              <thead>
                <tr>
                  {spec.selectable && (
                    <th className="w-11 border-b border-bd bg-sf2 py-2.5 pl-4 text-left">
                      <input type="checkbox" checked={allChecked} aria-label="Select all on this page"
                        onChange={() => setSel((s) => { const n = new Set(s); shown.forEach(({ i }) => (allChecked ? n.delete(i) : n.add(i))); return n; })}
                        className="m-0 h-4 w-4 cursor-pointer accent-pr" />
                    </th>
                  )}
                  {spec.head.map((h, c) => (
                    <th key={h.t || c} className={`whitespace-nowrap border-b border-bd bg-sf2 px-3.5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[.06em] text-tx2 ${h.al === "right" ? "text-right" : "text-left"}`}>
                      {h.sort
                        ? <button onClick={() => sortCol(c)} title={`Sort by ${h.t}`} className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-semibold uppercase tracking-[.06em] text-tx2 hover:text-tx1">
                            {h.t}<span className="text-[13px] text-prx">{arrow(c)}</span>
                          </button>
                        : h.t}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {shown.map(({ row, i }) => (
                  <tr key={i} onClick={() => bh.open?.(ctx(row, i))} className={`${bh.open ? "cursor-pointer" : ""} transition-colors hover:bg-sf2 ${sel.has(i) ? "bg-prs" : ""}`}>
                    {spec.selectable && (
                      <td className="border-b border-bd py-2 pl-4">
                        <input type="checkbox" checked={sel.has(i)} onClick={(e) => e.stopPropagation()} onChange={() => toggle(i)} aria-label="Select row" className="m-0 block h-4 w-4 cursor-pointer accent-pr" />
                      </td>
                    )}
                    {row.cells.map((c, ci) => (
                      <td key={ci} className={`whitespace-nowrap border-b border-bd px-3.5 py-2 align-middle ${c.al === "right" ? "text-right" : "text-left"}`}>
                        <div className={`flex items-center gap-2.5 ${c.al === "right" ? "justify-end" : ""}`}>
                          {c.parts.map((p, pi) => <PartView key={pi} p={p} al={c.al} onAct={(tip) => bh.rowAct?.(tip, ctx(row, i))} onLink={() => (bh.link ?? bh.open ?? (() => bh.rowAct?.(firstTip(row), ctx(row, i))))(ctx(row, i))} />)}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="relative z-[2] flex flex-col items-center gap-2.5 px-6 py-14 text-center">
            <span className="grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-sf3 text-tx2">
              <Icon d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3" size={24} />
            </span>
            <div className="text-[16px] font-semibold text-tx1">{filtered ? "No matches" : "Nothing here yet"}</div>
            <p className="m-0 max-w-[440px] text-pretty text-tx2">{filtered ? "Try a different search or clear the filters." : "Items will appear here as they come in."}</p>
            {filtered && <button onClick={reset} className="mt-1 h-9 cursor-pointer rounded-[10px] border-0 bg-pr px-4 font-semibold text-prt hover:bg-prh">Clear filters</button>}
          </div>
        )}

        {rows.length > PAGE && (
          <div className="relative z-[2] flex flex-wrap items-center justify-between gap-2.5 px-4 py-3">
            <span className="text-[13px] text-tx2">Showing {cur * PAGE + 1}–{Math.min(rows.length, cur * PAGE + PAGE)} of {rows.length}</span>
            <nav aria-label="Pagination" className="flex gap-1">
              <button aria-label="Previous page" disabled={cur === 0} onClick={() => setPage(cur - 1)}
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-bd2 bg-menu text-tx1 disabled:cursor-default disabled:opacity-40">
                <Icon d="M15 18l-6-6 6-6" size={15} />
              </button>
              {Array.from({ length: pages }, (_, n) => (
                <button key={n} aria-current={n === cur ? "page" : undefined} onClick={() => setPage(n)}
                  className={`h-8 min-w-8 cursor-pointer rounded-lg px-2 text-[13px] font-semibold ${n === cur ? "border-0 bg-pr text-prt" : "border border-transparent bg-transparent text-tx1 hover:bg-sf3"}`}>
                  {n + 1}
                </button>
              ))}
              <button aria-label="Next page" disabled={cur === pages - 1} onClick={() => setPage(cur + 1)}
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-bd2 bg-menu text-tx1 disabled:cursor-default disabled:opacity-40">
                <Icon d="M9 18l6-6-6-6" size={15} />
              </button>
            </nav>
          </div>
        )}
      </section>
    </div>
  );
}
