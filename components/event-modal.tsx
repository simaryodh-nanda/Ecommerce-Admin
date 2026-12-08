"use client";
import { useState } from "react";
import { TYPE_STYLE, type EventType } from "@/lib/calendar-events";
import { closeDraft, deleteEvent, saveDraft, useCalendar, type EventDraft } from "@/lib/calendar-store";
import { ask } from "@/lib/ui-store";
import { FIELD, LABEL, Modal, Opt, SELECT } from "@/components/modal";

const TYPES = Object.keys(TYPE_STYLE) as EventType[];
const DURS = [[0.5, "30 minutes"], [1, "1 hour"], [1.5, "1.5 hours"], [2, "2 hours"], [3, "3 hours"], [4, "4 hours"], [8, "Full working day"]] as const;

function Form({ init }: { init: EventDraft }) {
  const [f, setF] = useState(init);
  const [err, setErr] = useState<string | null>(null);
  const up = <K extends keyof EventDraft>(k: K, v: EventDraft[K]) => { setF((x) => ({ ...x, [k]: v })); setErr(null); };

  return (
    <Modal title={f.id ? "Edit event" : "New event"} w={520} err={err} cta={f.id ? "Save event" : "Create event"} onOk={() => setErr(saveDraft(f))} onClose={closeDraft}>
      <label className={LABEL}>Title
        <input autoFocus value={f.title} onChange={(e) => up("title", e.target.value)} placeholder="e.g. Delhivery pickup — 6 parcels" className={FIELD} />
      </label>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className={LABEL}>Category
          <select value={f.type} onChange={(e) => up("type", e.target.value as EventType)} className={SELECT}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <label className={LABEL}>Date<input type="date" value={f.date} onChange={(e) => up("date", e.target.value)} className={FIELD} /></label>
      </div>
      <label className="flex cursor-pointer items-center gap-2.5 text-[14px] text-tx1">
        <input type="checkbox" checked={f.allDay} onChange={(e) => up("allDay", e.target.checked)} className="h-[18px] w-[18px] cursor-pointer accent-pr" />
        All-day event
      </label>
      {f.allDay ? (
        <label className={`${LABEL} max-w-[200px]`}>Number of days
          <input type="number" min={1} max={31} value={f.days} onChange={(e) => up("days", Number(e.target.value))} className={FIELD} />
        </label>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className={LABEL}>Start time<input type="time" value={f.time} onChange={(e) => up("time", e.target.value)} className={FIELD} /></label>
          <label className={LABEL}>Duration
            <select value={f.dur} onChange={(e) => up("dur", Number(e.target.value))} className={SELECT}>{DURS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
          </label>
        </div>
      )}
      <label className={LABEL}><span>Notes<Opt /></span>
        <textarea rows={2} value={f.note} onChange={(e) => up("note", e.target.value)} className={`${FIELD} h-auto resize-y py-2.5`} />
      </label>
      {f.id && (
        <button type="button" onClick={() => ask({ title: `Delete “${f.title}”?`, body: "It will be removed from everyone’s calendar. This can’t be undone.", cta: "Delete event", ok: () => deleteEvent(f.id!) })}
          className="inline-flex cursor-pointer items-center gap-1.5 self-start border-0 bg-transparent px-0 py-1 text-[14px] font-semibold text-dgt">
          <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" /></svg>
          Delete event
        </button>
      )}
    </Modal>
  );
}

export function EventModal() {
  const { draft } = useCalendar();
  return draft ? <Form key={`${draft.id}-${draft.date}`} init={draft} /> : null;
}
