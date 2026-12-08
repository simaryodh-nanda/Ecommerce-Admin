"use client";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { editEvent, isAllDay, isAuto, newEvent, useCalendar } from "@/lib/calendar-store";
import { TODAY, TYPE_STYLE, type CalEvent, type EventType } from "@/lib/calendar-events";

const TYPES = Object.keys(TYPE_STYLE) as EventType[];
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MON3 = MONTHS.map((m) => m.slice(0, 3));

const iso = (d: Date) => `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
const parse = (s: string) => new Date(`${s}T00:00:00Z`);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);
const label = (s: string) => { const d = parse(s); return `${d.getUTCDate()} ${MON3[d.getUTCMonth()]}`; };

function occurs(e: CalEvent, day: string) {
  if (!e.days) return e.date === day;
  const start = parse(e.date).getTime(), t = parse(day).getTime();
  return t >= start && t < start + e.days * 86_400_000;
}

const Chev = ({ d }: { d: string }) => (
  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const when = (e: CalEvent) => (isAllDay(e) ? "All day" : e.time);

function Chip({ e, withTime, open }: { e: CalEvent; withTime?: boolean; open: (e: CalEvent) => void }) {
  return (
    <button title={`${e.title} · ${when(e)}`} onClick={(x) => { x.stopPropagation(); open(e); }}
      className={`cal-ev flex w-full min-w-0 cursor-pointer items-center gap-[5px] rounded-[7px] border-0 border-l-[2.5px] py-[3px] pl-1.5 pr-[7px] text-left text-[11px] ${TYPE_STYLE[e.type].chip}`}>
      {withTime && <span className="flex-none opacity-75">{when(e)}</span>}
      <span className="truncate">{e.title}</span>
    </button>
  );
}

// ── Week / Day timeline (design: hour ruler, one lane per day, chips placed by time) ──
const H0 = 8, HN = 13; // 08:00 → 21:00
const HOURS = Array.from({ length: HN }, (_, i) => `${String(H0 + i).padStart(2, "0")}:00`);
const toH = (t: string) => { const [h, m] = t.split(":").map(Number); return h + m / 60; };
const fmtH = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
const pos = (h: number) => (Math.min(Math.max(h, H0), H0 + HN) - H0) / HN * 100;
const durLabel = (d: number) => (d === 0.5 ? "30 min" : d === 1 ? "1 hour" : `${d} hours`);
const LANE = 38;
const GRID = "[background-image:repeating-linear-gradient(90deg,color-mix(in_srgb,var(--color-bd2)_70%,transparent)_0_1px,transparent_1px_7.6923%)]";
const GRID_WKND = "[background-image:repeating-linear-gradient(90deg,color-mix(in_srgb,var(--color-bd2)_70%,transparent)_0_1px,transparent_1px_7.6923%),repeating-linear-gradient(135deg,color-mix(in_srgb,var(--color-tx3)_7%,transparent)_0_6px,transparent_6px_14px)]";

function Ruler() {
  return (
    <div className="ml-[104px] flex h-[30px] items-end rounded-xl pb-1 [background-image:linear-gradient(90deg,color-mix(in_srgb,var(--color-wn)_14%,transparent),color-mix(in_srgb,var(--color-pr)_10%,transparent)_55%,color-mix(in_srgb,var(--color-info)_16%,transparent))]">
      {HOURS.map((h) => <span key={h} className="flex-1 border-l border-bd2 pl-[5px] text-[10.5px] text-tx2">{h}</span>)}
    </div>
  );
}

function DayRow({ day, idx, evs, now, open, pick }: { day: Date; idx: number; evs: CalEvent[]; now: number | null; open: (e: CalEvent) => void; pick: (key: string) => void }) {
  const key = iso(day);
  const isToday = key === TODAY;
  const wknd = idx >= 5;
  const allDay = evs.filter(isAllDay);
  const timed = evs.filter((e) => !isAllDay(e)).sort((a, b) => toH(a.time) - toH(b.time));
  // Stack overlapping events into lanes.
  const ends: number[] = [];
  const placed = timed.map((e) => {
    const s = toH(e.time), d = e.dur || 1;
    let lane = ends.findIndex((x) => x <= s);
    if (lane < 0) { lane = ends.length; ends.push(0); }
    ends[lane] = s + d;
    return { e, s, d, lane };
  });
  const top0 = allDay.length ? 40 : 8;
  const h = Math.max(82, top0 + Math.max(1, ends.length) * LANE + 6);
  const add = (x: MouseEvent<HTMLDivElement>) => {
    const r = x.currentTarget.getBoundingClientRect();
    const hr = Math.min(H0 + HN - 1, Math.max(H0, Math.floor(H0 + ((x.clientX - r.left) / r.width) * HN)));
    newEvent(key, "Store", fmtH(hr));
  };
  return (
    <div className="ev-in mt-2.5 flex gap-3" style={{ animationDelay: `${idx * 40}ms` }}>
      <button title="Open this day" onClick={() => pick(key)}
        className={`flex w-[92px] flex-none cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[18px] border px-1 py-2.5 transition-transform hover:-translate-y-px ${
          isToday ? "border-transparent bg-[linear-gradient(150deg,var(--color-pr),color-mix(in_srgb,var(--color-pr)_78%,white))] text-white shadow-[0_12px_26px_-14px_var(--color-pr)]" : "border-bd bg-sf shadow-xs"
        }`} style={{ minHeight: h }}>
        <small className={`text-[10px] uppercase tracking-[.12em] ${isToday ? "text-white" : "text-tx2"}`}>{WEEK[idx]}</small>
        <b className={`text-[26px] font-extralight leading-[26px] tracking-[-.03em] ${isToday ? "text-white" : "text-tx1"}`}>{day.getUTCDate()}</b>
        <em className={`text-[10.5px] not-italic ${isToday ? "text-white" : "text-tx3"}`}>{evs.length ? `${evs.length} event${evs.length > 1 ? "s" : ""}` : "—"}</em>
      </button>
      <div title="Double-click to add an event" onDoubleClick={add}
        className={`stitch relative flex-1 overflow-hidden rounded-[20px] border border-bd bg-sf shadow-xs after:inset-[4px]! after:rounded-[16px]! ${wknd ? GRID_WKND : GRID}`} style={{ minHeight: h }}>
        {isToday && now !== null && <span className="pointer-events-none absolute inset-y-0 left-0 [background-image:linear-gradient(90deg,color-mix(in_srgb,var(--color-pr)_4%,transparent),color-mix(in_srgb,var(--color-pr)_13%,transparent))]" style={{ width: `${pos(now)}%` }} />}
        {evs.length === 0 && <span className="pointer-events-none absolute inset-0 flex items-center pl-4 text-[12px] tracking-[.04em] text-tx3">Free</span>}
        {allDay.length > 0 && (
          <div className="absolute left-2.5 right-2.5 top-2 flex gap-1.5 overflow-hidden">
            {allDay.map((e) => (
              <button key={e.id} title={`${e.title} · All day`} onClick={(x) => { x.stopPropagation(); open(e); }} onDoubleClick={(x) => x.stopPropagation()}
                className={`h-6 flex-none cursor-pointer truncate rounded-xl border-0 px-2.5 text-[11.5px] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_6px_14px_-10px_rgba(0,0,0,.45)] ${TYPE_STYLE[e.type].tile}`}>{e.title}</button>
            ))}
          </div>
        )}
        {placed.map(({ e, s, d, lane }) => (
          <button key={e.id} title={`${e.title} · ${fmtH(s)}–${fmtH(s + d)}`} onClick={(x) => { x.stopPropagation(); open(e); }} onDoubleClick={(x) => x.stopPropagation()}
            className={`absolute z-[2] flex h-[30px] min-w-[30px] cursor-pointer items-center gap-[7px] overflow-hidden whitespace-nowrap rounded-[15px] border-0 py-0 pl-1 pr-3 text-left text-[11.5px] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_6px_14px_-10px_rgba(0,0,0,.45)] transition-transform hover:-translate-y-px ${TYPE_STYLE[e.type].tile}`}
            style={{ left: `${pos(s)}%`, width: `calc(${(Math.min(d, H0 + HN - s) / HN) * 100}% - 4px)`, top: top0 + lane * LANE }}>
            <i className={`grid h-[22px] w-[22px] flex-none place-items-center rounded-full text-[9.5px] font-bold not-italic text-white ${TYPE_STYLE[e.type].dot}`}>{e.type[0]}</i>
            <span className="min-w-0 truncate">{e.title}<em className="ml-1 font-normal not-italic opacity-75">{fmtH(s)}–{fmtH(s + d)}</em></span>
          </button>
        ))}
        {isToday && now !== null && now >= H0 && now <= H0 + HN && (
          <span className="pointer-events-none absolute inset-y-0 z-[3] w-0.5 bg-dg shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-dg)_18%,transparent)]" style={{ left: `${pos(now)}%` }}>
            <span className="absolute left-1 top-1 rounded-md bg-dg px-1.5 py-px text-[10px] font-semibold leading-[14px] text-white">{fmtH(now)}</span>
          </span>
        )}
      </div>
    </div>
  );
}

function RunOfDay({ evs, open }: { evs: CalEvent[]; open: (e: CalEvent) => void }) {
  const list = [...evs].sort((a, b) => (isAllDay(a) ? -1 : isAllDay(b) ? 1 : toH(a.time) - toH(b.time)));
  return (
    <div className="relative flex flex-col gap-2.5 pb-5 pl-[46px] pr-[18px] pt-1.5">
      <h3 className="-ml-7 mb-0.5 mt-1.5 text-[13px] font-medium text-tx2">Run of the day</h3>
      {list.length === 0 ? <p className="m-0 -ml-7 text-[13px] text-tx2">Nothing planned. Double-click the lane above to add an event.</p> : (
        <>
          <span aria-hidden="true" className="absolute bottom-8 left-[30px] top-[52px] border-l border-dashed border-bd2" />
          {list.map((e, i) => {
            const all = isAllDay(e), s = toH(e.time), d = e.dur || 1;
            return (
              <button key={e.id} onClick={() => open(e)} style={{ animationDelay: `${i * 60}ms` }}
                className="ev-in relative flex cursor-pointer items-center gap-3.5 rounded-[18px] border border-bd bg-sf px-4 py-3 text-left shadow-xs transition-transform hover:translate-x-0.5">
                <span aria-hidden="true" className={`absolute -left-[23px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-[3px] border-sf ring-1 ring-bd2 ${TYPE_STYLE[e.type].dot}`} />
                <span className="flex w-16 flex-none flex-col text-[14px] font-medium text-tx1">
                  {all ? "All day" : fmtH(s)}
                  {!all && <small className="text-[11px] font-normal text-tx3">{durLabel(d)}</small>}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-[13.5px] text-tx1">{e.title}</span>
                  <small className="truncate text-[11.5px] text-tx2">{e.type}{all ? "" : ` · until ${fmtH(s + d)}`}</small>
                </span>
              </button>
            );
          })}
        </>
      )}
    </div>
  );
}

export function CalendarView() {
  const [ym, setYm] = useState({ y: 2026, m: 10 });
  const [view, setView] = useState<"Month" | "Week" | "Day">("Month");
  const [sel, setSel] = useState(TODAY);
  const [on, setOn] = useState<Record<EventType, boolean>>(() => Object.fromEntries(TYPES.map((t) => [t, true])) as Record<EventType, boolean>);
  const { events: all } = useCalendar();
  const router = useRouter();
  const open = (e: CalEvent) => (isAuto(e) ? router.push("/orders") : editEvent(e));
  // Current time for the "now" line (client only, refreshed every minute).
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { const t = () => { const d = new Date(); setNow(d.getHours() + d.getMinutes() / 60); }; t(); const id = setInterval(t, 60_000); return () => clearInterval(id); }, []);
  const pick = (key: string) => { const d = parse(key); setSel(key); setYm({ y: d.getUTCFullYear(), m: d.getUTCMonth() }); setView("Day"); };

  const events = useMemo(() => all.filter((e) => on[e.type]), [all, on]);
  const forDay = (d: string) => events.filter((e) => occurs(e, d)).sort((a, b) => a.time.localeCompare(b.time));

  const first = new Date(Date.UTC(ym.y, ym.m, 1));
  const lead = (first.getUTCDay() + 6) % 7;
  const gridStart = addDays(first, -lead);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
  const selDate = parse(sel);
  const weekStart = addDays(selDate, -((selDate.getUTCDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const weekLabel = week[0].getUTCMonth() === week[6].getUTCMonth()
    ? `${week[0].getUTCDate()} – ${week[6].getUTCDate()} ${MON3[week[6].getUTCMonth()]}`
    : `${week[0].getUTCDate()} ${MON3[week[0].getUTCMonth()]} – ${week[6].getUTCDate()} ${MON3[week[6].getUTCMonth()]}`;
  const move = (dir: number) => {
    if (view === "Month") setYm(({ y, m }) => { const n = m + dir; return { y: y + Math.floor(n / 12), m: ((n % 12) + 12) % 12 }; });
    else { const n = addDays(selDate, dir * (view === "Week" ? 7 : 1)); setSel(iso(n)); setYm({ y: n.getUTCFullYear(), m: n.getUTCMonth() }); }
  };
  const today = () => { setSel(TODAY); setYm({ y: 2026, m: 10 }); };

  const upcoming = [...events].filter((e) => e.date >= TODAY).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 7);
  const count = (t: EventType) => all.filter((e) => e.type === t).length;

  return (
    <div className="flex flex-col gap-3.5">
      <div className="a-up flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="m-0 text-[24px] leading-[1.15] text-tx1">Calendar</h1>
          <p className="mb-0 mt-[3px] text-[13px] text-tx2">Pickups, deliveries, deadlines and launches. Shipped orders add their delivery dates automatically.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {([["bg-pr", all.length, "events"], ["bg-ok", count("Delivery"), "deliveries"], ["bg-dg", count("Deadline"), "deadlines"]] as const).map(([dot, n, t], i) => (
            <span key={t} className="ev-in inline-flex h-[34px] items-center gap-[7px] rounded-[17px] border border-bd bg-sf px-3 text-[12.5px] text-tx2" style={{ animationDelay: `${i * 80}ms` }}>
              <span className={`h-2 w-2 rounded-full ${dot}`} /><span className="text-tx1">{n}</span>{t}
            </span>
          ))}
          <button onClick={() => newEvent(view === "Month" ? TODAY : sel)} className="inline-flex h-[34px] cursor-pointer items-center gap-[7px] rounded-[17px] border-0 bg-pr px-4 text-[13px] text-prt hover:bg-prh">
            <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
            New event
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-3.5">
        <section className="a-up glass stitch min-w-0 flex-[3_1_640px] overflow-hidden rounded-[24px]">
          <div className="relative z-[2] flex flex-wrap items-center justify-between gap-3 px-[18px] pb-2.5 pt-4">
            <div className="flex items-baseline gap-2">
              <h2 className="m-0 text-[24px] font-medium tracking-[-.02em] text-tx1">{
                view === "Day" ? `${WEEK[(selDate.getUTCDay() + 6) % 7]}, ${selDate.getUTCDate()} ${MON3[selDate.getUTCMonth()]}`
                : view === "Week" ? weekLabel
                : MONTHS[ym.m]}</h2>
              <span className="text-[24px] tracking-[-.02em] text-tx3">{view === "Month" ? ym.y : (view === "Week" ? week[6] : selDate).getUTCFullYear()}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 rounded-[14px] bg-sf3 p-[3px]">
                <button aria-label="Previous" onClick={() => move(-1)} className="grid h-7 w-[30px] cursor-pointer place-items-center rounded-[11px] border-0 bg-transparent text-tx1 hover:bg-sf"><Chev d="M15 18l-6-6 6-6" /></button>
                <button onClick={today} className="h-7 cursor-pointer rounded-[11px] border-0 bg-transparent px-3 text-[12.5px] text-tx1 hover:bg-sf">Today</button>
                <button aria-label="Next" onClick={() => move(1)} className="grid h-7 w-[30px] cursor-pointer place-items-center rounded-[11px] border-0 bg-transparent text-tx1 hover:bg-sf"><Chev d="M9 18l6-6-6-6" /></button>
              </div>
              <div role="group" aria-label="Calendar view" className="flex gap-0.5 rounded-[14px] bg-sf3 p-[3px]">
                {(["Month", "Week", "Day"] as const).map((v) => (
                  <button key={v} aria-pressed={view === v} onClick={() => setView(v)}
                    className={`h-7 cursor-pointer rounded-[11px] border-0 px-[13px] text-[12.5px] ${view === v ? "bg-prs text-prx" : "bg-transparent text-tx2 hover:text-tx1"}`}>
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {view === "Month" ? (
            <div className="relative z-[2] overflow-x-auto">
              <div className="min-w-[620px] px-3 pb-3">
              {view === "Month" && (
                <div className="grid grid-cols-7 gap-1.5 pb-1.5">
                  {WEEK.map((d) => (
                    <div key={d} className="px-2.5 py-1 text-[11px] uppercase tracking-[.08em] text-tx3">
                      {d}
                    </div>
                  ))}
                </div>
              )}

              {view === "Month" && (
                <div className="grid grid-cols-7 gap-1.5">
                  {cells.map((d, i) => {
                    const key = iso(d);
                    const inMonth = d.getUTCMonth() === ym.m;
                    const isToday = key === TODAY;
                    const weekend = i % 7 >= 5;
                    const evs = forDay(key);
                    const types = [...new Set(evs.map((e) => e.type))].slice(0, 3);
                    return (
                      <div key={key} role="button" tabIndex={0} aria-pressed={sel === key} aria-label={`${d.getUTCDate()} ${MON3[d.getUTCMonth()]}, ${evs.length} events`}
                        onClick={() => pick(key)} onKeyDown={(e) => e.key === "Enter" && pick(key)}
                        className={`cal-cell relative flex min-h-24 min-w-0 cursor-pointer flex-col gap-[3px] rounded-2xl border p-[7px] outline-none ${
                          isToday ? "border-pr bg-prs" : !inMonth ? "border-transparent bg-transparent opacity-55" : sel === key ? "border-pr bg-sf2" : `border-bd ${weekend ? "bg-sf3" : "bg-sf2"}`
                        }`}
                        style={{ animationDelay: `${i * 7}ms` }}>
                        <div className="flex items-center justify-between gap-1">
                          {isToday
                            ? <span className="grid h-6 min-w-6 place-items-center rounded-xl bg-pr px-1.5 text-[12.5px] text-prt">{d.getUTCDate()}</span>
                            : <span className={`px-1 py-[3px] text-[12.5px] ${inMonth ? "text-tx1" : "text-tx3"}`}>{d.getUTCDate()}</span>}
                          <span className="flex gap-[3px] pr-0.5">{types.map((t) => <span key={t} className={`h-[5px] w-[5px] rounded-full ${TYPE_STYLE[t].dot}`} />)}</span>
                        </div>
                        {evs.slice(0, 2).map((e) => <Chip key={e.id} e={e} open={open} />)}
                        {evs.length > 2 && <span className="px-1.5 text-[11px] text-tx2">+{evs.length - 2} more</span>}
                        <button type="button" tabIndex={-1} aria-label={`Add event on ${d.getUTCDate()} ${MON3[d.getUTCMonth()]}`} title="Add event" onClick={(x) => { x.stopPropagation(); newEvent(key); }} className="cal-add absolute cursor-pointer border-0 p-0 bottom-1.5 right-2 grid h-[22px] w-[22px] place-items-center rounded-full bg-pr text-[15px] leading-none text-prt">+</button>
                      </div>
                    );
                  })}
                </div>
              )}

              </div>
            </div>
          ) : (
            <>
              <div className="relative z-[2] overflow-x-auto px-[18px] pb-[18px] pt-2">
                <div className="min-w-[720px]">
                  <Ruler />
                  {(view === "Week" ? week : [selDate]).map((d) => (
                    <DayRow key={iso(d)} day={d} idx={(d.getUTCDay() + 6) % 7} evs={forDay(iso(d))} now={now} open={open} pick={pick} />
                  ))}
                </div>
              </div>
              {view === "Day" && <div className="relative z-[2]"><RunOfDay evs={forDay(sel)} open={open} /></div>}
            </>
          )}
        </section>

        <div className="flex min-w-[280px] flex-[1_1_300px] flex-col gap-3.5">
          <section className="a-up glass stitch overflow-hidden rounded-[20px] [animation-delay:.06s]">
            <div className="relative z-[2] px-3.5 pt-3"><h2 className="m-0 text-[14px] font-medium text-tx1">Filter by type</h2></div>
            <div className="relative z-[2] flex flex-wrap gap-1.5 px-3.5 py-3">
              {TYPES.map((t) => (
                <button key={t} aria-pressed={on[t]} onClick={() => setOn((o) => ({ ...o, [t]: !o[t] }))}
                  className={`inline-flex h-8 cursor-pointer items-center gap-[7px] rounded-2xl border border-bd2 px-3 text-[12.5px] transition-all ${on[t] ? "bg-sf2 text-tx1" : "bg-transparent text-tx3"}`}>
                  <span className={`h-2 w-2 rounded-full ${TYPE_STYLE[t].dot} ${on[t] ? "" : "opacity-30"}`} />
                  {t}<span className="text-tx3">{count(t)}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="a-up glass stitch overflow-hidden rounded-[20px] [animation-delay:.12s]">
            <div className="relative z-[2] px-3.5 pt-3"><h2 className="m-0 text-[14px] font-medium text-tx1">Coming up</h2></div>
            <div className="relative z-[2] px-2.5 pb-2.5 pt-0.5">
              {upcoming.map((e, i) => {
                const d = parse(e.date);
                return (
                  <button key={e.id} onClick={() => open(e)}
                    className="ev-in ev-row flex w-full cursor-pointer items-center gap-3 rounded-[14px] border-0 bg-transparent px-1.5 py-2 text-left"
                    style={{ animationDelay: `${i * 60}ms` }}>
                    <span className={`flex h-[46px] w-[42px] flex-none flex-col items-center justify-center rounded-xl leading-[1.05] ${TYPE_STYLE[e.type].tile}`}>
                      <span className="text-[17px]">{d.getUTCDate()}</span>
                      <span className="text-[10px] uppercase tracking-[.06em]">{MON3[d.getUTCMonth()]}</span>
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-[13px] text-tx1">{e.title}</span>
                      <span className="text-[11.5px] text-tx2">{e.date === TODAY ? "Today" : label(e.date)} · {when(e)}</span>
                    </span>
                    <span className={`h-2 w-2 flex-none rounded-full ${TYPE_STYLE[e.type].dot}`} />
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
