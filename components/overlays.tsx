"use client";
import { useEffect } from "react";
import { closeAsk, dismissToast, useUi } from "@/lib/ui-store";

const TONE = { ok: "bg-ok", dg: "bg-dg", info: "bg-info" } as const;
const ICON = { ok: "M20 6 9 17l-5-5", dg: "M18 6 6 18M6 6l12 12", info: "M12 16v-4M12 8h.01" } as const;

/** Global toast stack + confirm dialog, mounted once in the shell. */
export function Overlays() {
  const { toasts, ask } = useUi();

  useEffect(() => {
    if (!ask) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") closeAsk(); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [ask]);

  return (
    <>
      {ask && (
        <div onClick={closeAsk} className="fixed inset-0 z-[90] grid place-items-center bg-scrim p-4 backdrop-blur-[8px]">
          <div role="alertdialog" aria-modal="true" aria-label={ask.title} onClick={(e) => e.stopPropagation()}
            className="a-pop flex w-full max-w-[440px] flex-col gap-3.5 rounded-[14px] bg-menu p-6 shadow-lg backdrop-blur-[26px] backdrop-saturate-[1.6]">
            <span className={`grid h-11 w-11 place-items-center rounded-xl ${ask.danger ? "bg-dgs text-dgt" : "bg-wns text-wnt"}`}>
              <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /></svg>
            </span>
            <div>
              <h2 className="m-0 text-[17px] font-medium text-tx1">{ask.title}</h2>
              <p className="mb-0 mt-1.5 text-pretty text-[13.5px] text-tx2">{ask.body}</p>
            </div>
            <div className="mt-1 flex justify-end gap-2.5">
              <button autoFocus onClick={closeAsk} className="h-[38px] cursor-pointer rounded-lg border border-bd2 bg-sf px-4 text-[14px] font-medium text-tx1 hover:bg-sf3">Keep it</button>
              <button onClick={() => { const ok = ask.ok; closeAsk(); ok(); }}
                className={`h-[38px] cursor-pointer rounded-lg border-0 px-4 text-[14px] font-semibold text-white ${ask.danger ? "bg-dg" : "bg-wn"}`}>{ask.cta}</button>
            </div>
          </div>
        </div>
      )}
      <div aria-live="polite" className="pointer-events-none fixed bottom-4 right-4 z-[100] flex flex-col items-end gap-2.5">
        {toasts.map((t) => (
          <div key={t.id} role="status" className="a-up pointer-events-auto flex min-w-[280px] max-w-[min(420px,calc(100vw-32px))] items-start gap-3 rounded-[10px] bg-tipbg px-3.5 py-3 text-[13.5px] text-tipc shadow-lg">
            <span className={`grid h-[22px] w-[22px] flex-none place-items-center rounded-full text-white ${TONE[t.tone]}`}>
              <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICON[t.tone]} /></svg>
            </span>
            <span className="flex-1 pt-px">{t.text}</span>
            <button onClick={() => dismissToast(t.id)} aria-label="Dismiss" className="-mr-1 grid h-6 w-6 flex-none cursor-pointer place-items-center rounded border-0 bg-transparent text-tipc opacity-60 hover:opacity-100">
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
