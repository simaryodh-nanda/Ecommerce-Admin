"use client";
import { useEffect } from "react";

// Shared dialog shell — values measured from the design: scrim blur 8px, glass panel (menu + blur 26px · saturate 1.6),
// 14px radius, 18/22 header, 20/22 body, sf2 footer, 40px fields, 38px buttons.
export const FIELD = "h-10 w-full rounded-lg border border-bd2 bg-sf px-3 text-[14px] font-normal text-tx1 outline-none transition-shadow placeholder:text-tx3 focus:border-pr focus:shadow-[0_0_0_3px_var(--color-prs)]";
export const FIELD_ERR = "border-dg focus:border-dg focus:shadow-[0_0_0_3px_var(--color-dgs)]";
export const SELECT = `${FIELD} cursor-pointer px-2.5`;
export const LABEL = "flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold text-tx1";
export const BTN = "h-[38px] cursor-pointer rounded-lg border border-bd2 bg-sf px-4 text-[14px] font-medium text-tx1 hover:bg-sf3";
export const BTN_PR = "h-[38px] cursor-pointer rounded-lg border-0 bg-pr px-4 text-[14px] font-semibold text-prt hover:bg-prh";
export const Opt = () => <span className="font-normal text-tx2"> (optional)</span>;
export const FieldErr = ({ t }: { t?: string }) => (t ? <span className="text-[12.5px] font-medium text-dgt">{t}</span> : null);

export function Modal({ title, sub, w = 520, err, cta, ctaCls = BTN_PR, onOk, onClose, children }: {
  title: string; sub?: string; w?: 440 | 480 | 520 | 560 | 600 | 640 | 720; err?: string | null; cta?: string; ctaCls?: string;
  onOk?: () => void; onClose: () => void; children: React.ReactNode;
}) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onClose]);
  const maxW = { 440: "max-w-[440px]", 480: "max-w-[480px]", 520: "max-w-[520px]", 560: "max-w-[560px]", 600: "max-w-[600px]", 640: "max-w-[640px]", 720: "max-w-[720px]" }[w];

  return (
    <div onClick={onClose} className="fixed inset-0 z-[80] grid place-items-center bg-scrim p-4 backdrop-blur-[8px]">
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}
        className={`a-pop flex max-h-[calc(100vh/var(--z)-32px)] w-full ${maxW} flex-col overflow-hidden rounded-[14px] bg-menu shadow-lg backdrop-blur-[26px] backdrop-saturate-[1.6]`}>
        <div className="flex flex-none items-start justify-between gap-4 border-b border-bd px-[22px] py-[18px]">
          <div className="min-w-0">
            <h2 className="m-0 text-[17px] font-medium text-tx1">{title}</h2>
            {sub && <p className="mb-0 mt-[3px] text-[13px] text-tx2">{sub}</p>}
          </div>
          <button onClick={onClose} aria-label="Close dialog" className="grid h-9 w-9 flex-none cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-tx2 hover:bg-sf3 hover:text-tx1">
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>
        <form id="modal-form" noValidate onSubmit={(e) => { e.preventDefault(); onOk?.(); }} className="flex flex-col gap-4 overflow-y-auto px-[22px] py-5">
          {children}
        </form>
        <div className="flex flex-none flex-wrap items-center justify-end gap-2.5 border-t border-bd bg-sf2 px-[22px] py-3.5">
          {err && <span role="alert" className="min-w-[180px] flex-1 text-[13px] font-medium text-dgt">{err}</span>}
          <button type="button" onClick={onClose} className={BTN}>Cancel</button>
          {cta && <button type="submit" form="modal-form" className={ctaCls}>{cta}</button>}
        </div>
      </div>
    </div>
  );
}

/** Segmented control used in dialogs (e.g. coupon discount type). */
export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: readonly T[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-0.5 rounded-[9px] bg-sf3 p-[3px]">
      {options.map((o) => (
        <button type="button" key={o} role="radio" aria-checked={value === o} onClick={() => onChange(o)}
          className={`h-[34px] flex-1 cursor-pointer rounded-[7px] border-0 px-1.5 text-[13.5px] font-semibold transition-colors ${value === o ? "bg-sf text-tx1 shadow-xs" : "bg-transparent text-tx2 hover:text-tx1"}`}>
          {o}
        </button>
      ))}
    </div>
  );
}
