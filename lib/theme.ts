"use client";
import { useSyncExternalStore } from "react";

export type ThemeId = "light" | "midnight" | "evening" | "glass";
export type Kind = "tees" | "apparel" | "footwear" | "beauty" | "none";

// [id, label, description, swatch background, swatch accent] — from the design's theme menu.
export const THEME_LIST: [ThemeId, string, string, string, string][] = [
  ["light", "Light", "Soft mint, forest green", "#F2F7F4", "#0F7F55"],
  ["midnight", "Midnight", "Deep navy, muted blue", "#0B1220", "#6E9BF2"],
  ["evening", "Evening", "Warm charcoal, emerald", "#161514", "#4FB58F"],
  ["glass", "Glass", "Frosted Amethyst (previous)", "#1A1430", "#B6A4F7"],
];

export const KIND_LIST: [Kind, string, string, string][] = [
  ["tees", "T-shirts & streetwear", "Jersey knits, tees & hang tags", "repeating-linear-gradient(90deg,#BDB8AE 0 2px,#CFCAC0 2px 4px)"],
  ["apparel", "Full apparel", "Denim, gingham, cord & canvas", "repeating-linear-gradient(45deg,#4A6A96 0 3px,#3A5580 3px 6px)"],
  ["footwear", "Footwear", "Sole treads & laces", "radial-gradient(circle,#555 30%,#777 32%) 0 0/6px 6px"],
  ["beauty", "Beauty & cosmetics", "Powder & lipstick swatches", "radial-gradient(circle at 35% 40%,#F2B5B9,#C9737E)"],
  ["none", "No decoration", "Just the theme", "var(--color-sf2)"],
];

const DARK: Record<ThemeId, boolean> = { light: false, midnight: true, evening: true, glass: true };
const read = (k: string, d: string) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };

export function applyTheme(id: ThemeId, alt = false) {
  const el = document.documentElement;
  const attr = id === "glass" && alt ? "glass-mist" : id === "light" ? "" : id;
  if (attr) el.dataset.theme = attr; else delete el.dataset.theme;
  el.dataset.themeId = id;
  el.classList.toggle("dark", id === "glass" ? !alt : DARK[id]);
  write("fs-theme", id); write("fs-alt", alt ? "1" : "0");
  if (id === "glass") return;
  write(DARK[id] ? "fs-last-dark" : "fs-last-light", id);
}

export function applyKind(k: Kind) {
  document.documentElement.dataset.kind = k;
  write("fs-kind", k);
}

export function initTheme() {
  const saved = read("fs-theme", "light");
  const id = (THEME_LIST.some(([t]) => t === saved) ? saved : saved === "dark" ? "midnight" : "light") as ThemeId;
  applyTheme(id, read("fs-alt", "0") === "1");
  applyKind(read("fs-kind", "tees") as Kind);
}

// The lamp's pull, as in the design: Glass flips between its dark and light variants;
// other themes swap to the last-used theme on the other side.
export function pullLamp() {
  const el = document.documentElement;
  const id = (el.dataset.themeId ?? "light") as ThemeId;
  if (id === "glass") return applyTheme("glass", el.dataset.theme !== "glass-mist");
  if (DARK[id]) applyTheme(read("fs-last-light", "light") as ThemeId);
  else applyTheme(read("fs-last-dark", "midnight") as ThemeId);
}

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "data-theme-id", "data-kind"] });
  return () => mo.disconnect();
};
const snap = () => {
  const el = document.documentElement;
  return `${el.dataset.themeId ?? "light"}|${el.classList.contains("dark") ? 1 : 0}|${el.dataset.kind ?? "tees"}`;
};

export function useTheme() {
  const s = useSyncExternalStore(subscribe, snap, () => "light|0|tees");
  const [id, dark, kind] = s.split("|");
  return { id: id as ThemeId, dark: dark === "1", kind: kind as Kind, label: THEME_LIST.find(([t]) => t === id)?.[1] ?? "Light" };
}
