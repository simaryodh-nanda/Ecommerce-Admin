"use client";
import { useEffect, useRef, useState } from "react";
import { initTheme, pullLamp, useTheme } from "@/lib/theme";

type VT = { ready: Promise<void> };
type DocWithVT = Document & { startViewTransition?: (cb: () => void) => VT };

export function Lamp() {
  const on = !useTheme().dark;
  const [tug, setTug] = useState(0);
  const [swing, setSwing] = useState(0);
  const ac = useRef<AudioContext | null>(null);

  useEffect(() => { initTheme(); }, []);

  const pull = (e: React.MouseEvent<HTMLButtonElement>) => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top;
    setTug((t) => t + 1);

    if (!reduce) {
      try {
        const ctx = ac.current ?? (ac.current = new AudioContext());
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "square";
        o.frequency.setValueAtTime(1900, ctx.currentTime);
        o.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.03);
        g.gain.setValueAtTime(0.035, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
        o.connect(g); g.connect(ctx.destination);
        o.start(); o.stop(ctx.currentTime + 0.06);
      } catch {}
    }

    const go = () => {
      pullLamp();
      setSwing((n) => n + 1);
    };

    setTimeout(() => {
      const doc = document as DocWithVT;
      if (reduce || !doc.startViewTransition) { go(); return; }
      const vt = doc.startViewTransition(go);
      const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
          { duration: 850, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" },
        );
      }).catch(() => {});
    }, 240);
  };

  const cls = [
    tug ? (tug % 2 ? "ta" : "tb") : "",
    swing ? (swing % 2 ? "pa" : "pb") : "",
    on ? "on" : "off",
  ].join(" ");
  const label = on ? "Pull the cord: switch to dark theme" : "Pull the cord: switch to light theme";

  return (
    <div className={`lamp ${cls} fixed left-[calc(var(--sbo)+18px)] top-0 z-[60] hidden h-[76px] w-10 lg:block`}>
      <div
        aria-hidden="true"
        className={`beam pointer-events-none absolute -left-[30px] top-[34px] h-[110px] w-[100px] bg-[radial-gradient(60%_80%_at_50%_0%,rgba(255,220,150,.45),transparent_72%)] transition-opacity duration-500 [clip-path:polygon(30%_0,70%_0,100%_100%,0_100%)] ${on ? "opacity-100" : "opacity-0"}`}
      />
      <svg viewBox="0 0 70 132" width={40} height={76} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 overflow-visible">
        <line x1="35" y1="0" x2="35" y2="36" className="stroke-tx3" strokeWidth="1.6" />
        <path d="M18 52 L52 52 L62 78 L8 78 Z" className="stroke-bd2 transition-[fill] duration-500" strokeWidth="1"
          fill={on ? "rgba(214,236,224,.75)" : "var(--color-sf2)"} />
        <path d="M22 52 L48 52 L54 68 L16 68 Z" className="transition-[fill] duration-500"
          fill={on ? "rgba(255,236,190,.85)" : "var(--color-sf3)"} />
        <circle className="bulb transition-[fill] duration-[400ms]" cx="35" cy="55" r="5.5" fill={on ? "#FFE7A3" : "var(--color-bd2)"} />
        <path d="M12 52 Q12 34 35 34 Q58 34 58 52 Z" className="fill-menu stroke-bd2" strokeWidth="1.2" />
        <g className="lamp-cord-g">
          <line x1="47" y1="52" x2="47" y2="99" className="stroke-tx3" strokeWidth="1.6" />
          <circle cx="47" cy="104" r="5" className="fill-menu stroke-tx3" strokeWidth="1.6" />
        </g>
      </svg>
      <button
        onClick={pull}
        aria-label={label}
        className="lamp-cord absolute left-3 top-[27px] h-[46px] w-[30px] rounded-lg border-0 bg-transparent p-0"
      />
    </div>
  );
}
