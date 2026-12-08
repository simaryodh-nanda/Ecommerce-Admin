"use client";
import { useSyncExternalStore } from "react";

// App-wide toasts and confirm dialogs, matching the design's toast stack and "ask" dialog.
export type Tone = "ok" | "dg" | "info";
export type Toast = { id: number; text: string; tone: Tone };
export type Ask = { title: string; body: string; cta: string; danger?: boolean; ok: () => void };

type State = { toasts: Toast[]; ask: Ask | null };
let state: State = { toasts: [], ask: null };
const subs = new Set<() => void>();
const set = (p: Partial<State>) => { state = { ...state, ...p }; subs.forEach((f) => f()); };
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };

export const useUi = () => useSyncExternalStore(subscribe, () => state, () => state);

let seq = 0;
export function toast(text: string, tone: Tone = "ok") {
  const t = { id: ++seq, text, tone };
  set({ toasts: [...state.toasts, t].slice(-3) });
  setTimeout(() => set({ toasts: state.toasts.filter((x) => x.id !== t.id) }), 3800);
}
export const dismissToast = (id: number) => set({ toasts: state.toasts.filter((x) => x.id !== id) });

export const ask = (a: Ask) => set({ ask: { danger: true, ...a } });
export const closeAsk = () => set({ ask: null });
