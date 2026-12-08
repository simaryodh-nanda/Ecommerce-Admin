"use client";
import { useTheme } from "@/lib/theme";
import { createContext, useContext, useEffect, useState } from "react";

export type DecoPos = "bl" | "tl" | "tc" | "tr" | "br";
export type Deco = { src: string; pos: DecoPos; size: number; rot: number };
export type Brand = {
  name: string; style: "plain" | "patch"; logo: string;
  tex: "none" | "linen" | "paper" | "canvas" | "denim" | "img"; texImg: string; texOp: number;
  use: boolean; stitch: boolean; grain: boolean; decos: Deco[];
};

export const DEFAULT_BRAND: Brand = {
  name: "Fallen Saints", style: "plain", logo: "", tex: "none", texImg: "", texOp: 30,
  use: false, stitch: true, grain: false,
  decos: [
    { src: "/products/g-bone.png", pos: "bl", size: 240, rot: -10 },
    { src: "/products/g-front.png", pos: "tr", size: 210, rot: 8 },
    { src: "", pos: "br", size: 180, rot: -4 },
    { src: "", pos: "tc", size: 140, rot: 10 },
  ],
};

export const DECO_POS: Record<DecoPos, string> = { bl: "Bottom left", tl: "Top left", tc: "Top middle", tr: "Top right", br: "Bottom right" };

export function decoStyle(d: Deco, k = 1): React.CSSProperties {
  const sz = Math.round(d.size * k);
  const pos: Record<DecoPos, React.CSSProperties> = {
    bl: { left: -30 * k, bottom: -40 * k }, tl: { left: -20 * k, top: 60 * k }, tc: { left: "32%", top: -40 * k },
    tr: { right: -30 * k, top: 80 * k }, br: { right: "12%", bottom: -40 * k },
  };
  return { ...pos[d.pos], width: sz, height: sz, objectFit: "contain", transform: `rotate(${d.rot}deg)` };
}

const Ctx = createContext<{ brand: Brand; set: (p: Partial<Brand>) => void; reset: () => void }>({
  brand: DEFAULT_BRAND, set: () => {}, reset: () => {},
});

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [brand, setBrand] = useState(DEFAULT_BRAND);
  const { kind } = useTheme();
  useEffect(() => {
    try {
      const saved = localStorage.getItem("fs-brand");
      if (saved) setBrand({ ...DEFAULT_BRAND, ...JSON.parse(saved) });
    } catch {}
  }, []);
  useEffect(() => {
    const el = document.documentElement;
    // design: stitch only shows for brand decorations or the tees / apparel / footwear kinds
    el.dataset.stitch = brand.stitch && (brand.use || ["tees", "apparel", "footwear"].includes(kind)) ? "on" : "off";
    el.dataset.grain = brand.grain ? "on" : "off";
  }, [brand.stitch, brand.grain, brand.use, kind]);
  const set = (p: Partial<Brand>) => setBrand((b) => {
    const n = { ...b, ...p };
    // Object URLs from uploads don't survive a reload, so only persist durable values.
    const keep = { ...n, logo: n.logo.startsWith("blob:") ? "" : n.logo, texImg: n.texImg.startsWith("blob:") ? "" : n.texImg,
      decos: n.decos.map((d) => ({ ...d, src: d.src.startsWith("blob:") ? "" : d.src })) };
    try { localStorage.setItem("fs-brand", JSON.stringify(keep)); } catch {}
    return n;
  });
  const reset = () => { setBrand(DEFAULT_BRAND); try { localStorage.removeItem("fs-brand"); } catch {} };
  return <Ctx.Provider value={{ brand, set, reset }}>{children}</Ctx.Provider>;
}

export const useBrand = () => useContext(Ctx);
