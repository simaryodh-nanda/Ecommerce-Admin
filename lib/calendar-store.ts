"use client";
import { useSyncExternalStore } from "react";
import { toast } from "@/lib/ui-store";
import { CAL_EVENTS, TODAY, type CalEvent, type EventType } from "@/lib/calendar-events";

// Shared calendar state so the navbar's Create menu can open the event dialog on any page.
export type EventDraft = { id: number | null; title: string; type: EventType; date: string; time: string; dur: number; allDay: boolean; days: number; note: string };

type State = { events: CalEvent[]; draft: EventDraft | null };

let state: State = { events: CAL_EVENTS, draft: null };
const subs = new Set<() => void>();
const set = (p: Partial<State>) => { state = { ...state, ...p }; subs.forEach((f) => f()); };
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };

export const useCalendar = () => useSyncExternalStore(subscribe, () => state, () => state);

/** Delivery-due events come from shipped orders; opening one goes to the order instead. */
export const isAuto = (e: CalEvent) => /^Delivery due — FS-/.test(e.title);
export const isAllDay = (e: CalEvent) => e.dur === 0 || (!!e.days && e.time === "00:00");

export function newEvent(date = TODAY, type: EventType = "Store", time = "10:00") {
  set({ draft: { id: null, title: "", type, date, time, dur: 1, allDay: false, days: 1, note: "" } });
}

export function editEvent(e: CalEvent) {
  const all = isAllDay(e);
  set({ draft: { id: e.id, title: e.title, type: e.type, date: e.date, time: all ? "10:00" : e.time, dur: e.dur || 1, allDay: all, days: e.days || 1, note: e.note ?? "" } });
}

export const closeDraft = () => set({ draft: null });

export function saveDraft(d: EventDraft): string | null {
  if (!d.title.trim()) return "Give the event a title.";
  if (!d.date) return "Choose a date.";
  const e: CalEvent = {
    id: d.id ?? Math.max(0, ...state.events.map((x) => x.id)) + 1,
    title: d.title.trim(), type: d.type, date: d.date,
    time: d.allDay ? "00:00" : d.time,
    dur: d.allDay ? 0 : d.dur || 1,
    days: d.allDay ? Math.max(1, d.days || 1) : undefined,
    note: d.note.trim() || undefined,
  };
  set({ events: d.id ? state.events.map((x) => (x.id === d.id ? e : x)) : [...state.events, e], draft: null });
  toast(d.id ? "Event saved." : `“${e.title}” added to the calendar.`);
  return null;
}

export function deleteEvent(id: number) {
  set({ events: state.events.filter((e) => e.id !== id), draft: null });
  toast("Event deleted.");
}
