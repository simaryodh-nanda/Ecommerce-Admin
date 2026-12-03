"use client";
import { useEffect, useState } from "react";
import { ApiError, usersApi, type ApiUser, type UserList } from "@/lib/api";

const LIMIT = 10;
const input = "h-10 w-full rounded-lg border border-bd bg-white px-3 text-tx1 focus-visible:outline-2 focus-visible:outline-pr";
const primary = "h-10 rounded-lg bg-pr px-4 font-semibold text-white disabled:opacity-50";
const secondary = "h-10 rounded-lg border border-bd bg-white px-4 font-medium text-tx1";

type FormState = { name: string; phone: string; email: string; password: string };
const empty: FormState = { name: "", phone: "", email: "", password: "" };

const STATUS_STYLE: Record<ApiUser["status"], string> = {
  active: "bg-oks text-okt",
  suspended: "bg-wns text-wnt",
  deleted: "bg-dgs text-dgt",
};

export function UsersManager() {
  const [data, setData] = useState<UserList | null>(null);
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ApiUser | "new" | null>(null);
  const [toDelete, setToDelete] = useState<ApiUser | null>(null);

  const [reload, setReload] = useState(0);

  useEffect(() => {
    let cancelled = false;
    usersApi
      .list(page, LIMIT)
      .then((d) => {
        if (cancelled) return;
        setData(d);
        setError(null);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof ApiError ? e.message : "Something went wrong");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [page, reload]);

  const pages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;

  const afterChange = () => {
    setEditing(null);
    setToDelete(null);
    setReload((r) => r + 1);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="m-0 text-[22px] font-bold text-tx1">Users</h1>
          <p className="m-0 mt-1 text-tx2">{data ? `${data.total} total` : "Manage customers and admins"}</p>
        </div>
        <button className={primary} onClick={() => setEditing("new")}>
          Add user
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-dg bg-dgs px-4 py-3 text-dgt">
          {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-bd bg-white">
        <table className="w-full min-w-[720px] text-left">
          <thead className="border-b border-bd bg-sf2 text-xs uppercase tracking-wide text-tx2">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Phone</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Joined</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && !data && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-tx2">Loading…</td>
              </tr>
            )}
            {data?.items.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-tx2">No users yet. Add the first one.</td>
              </tr>
            )}
            {data?.items.map((u) => (
              <tr key={u._id} className="border-b border-bd last:border-0">
                <td className="px-4 py-3 font-medium text-tx1">{u.name ?? "—"}</td>
                <td className="px-4 py-3">{u.phone ?? "—"}</td>
                <td className="px-4 py-3">{u.email ?? "—"}</td>
                <td className="px-4 py-3 capitalize">{u.type}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_STYLE[u.status]}`}>{u.status}</span>
                </td>
                <td className="px-4 py-3">{new Date(u.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
                <td className="px-4 py-3 text-right">
                  <button className="mr-3 font-semibold text-pr hover:underline" onClick={() => setEditing(u)}>Edit</button>
                  <button className="font-semibold text-dgt hover:underline" onClick={() => setToDelete(u)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-tx2">Page {page} of {pages}</span>
        <div className="flex gap-2">
          <button className={secondary} disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
          <button className={secondary} disabled={page >= pages} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
      </div>

      {editing && <UserForm user={editing === "new" ? null : editing} onClose={() => setEditing(null)} onSaved={afterChange} />}
      {toDelete && <ConfirmDelete user={toDelete} onClose={() => setToDelete(null)} onDeleted={afterChange} />}
    </div>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/40 p-4" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg" onMouseDown={(e) => e.stopPropagation()}>
        <h2 className="m-0 mb-4 text-lg font-bold text-tx1">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function UserForm({ user, onClose, onSaved }: { user: ApiUser | null; onClose: () => void; onSaved: () => void }) {
  const isNew = user === null;
  const [f, setF] = useState<FormState>(user ? { ...empty, name: user.name ?? "", email: user.email ?? "" } : empty);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    try {
      if (isNew) {
        await usersApi.create({
          name: f.name.trim(),
          phone: f.phone.trim(),
          ...(f.email.trim() && { email: f.email.trim() }),
          ...(f.password && { password: f.password }),
        });
      } else {
        await usersApi.update(user._id, { name: f.name.trim(), ...(f.email.trim() && { email: f.email.trim() }) });
      }
      onSaved();
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : "Something went wrong");
      setBusy(false);
    }
  };

  return (
    <Modal title={isNew ? "Add user" : "Edit user"} onClose={onClose}>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">Name
          <input className={input} value={f.name} onChange={set("name")} required maxLength={100} autoFocus />
        </label>
        {isNew && (
          <label className="flex flex-col gap-1">Phone (international format)
            <input className={input} value={f.phone} onChange={set("phone")} required placeholder="+919876543210" inputMode="tel" />
          </label>
        )}
        <label className="flex flex-col gap-1">Email (optional)
          <input className={input} type="email" value={f.email} onChange={set("email")} />
        </label>
        {isNew && (
          <label className="flex flex-col gap-1">Password (optional, min 8 characters)
            <input className={input} type="password" value={f.password} onChange={set("password")} minLength={8} maxLength={128} autoComplete="new-password" />
          </label>
        )}
        {err && <p role="alert" className="m-0 text-xs text-dgt">{err}</p>}
        <div className="mt-2 flex justify-end gap-2">
          <button type="button" className={secondary} onClick={onClose}>Cancel</button>
          <button type="submit" className={primary} disabled={busy}>{busy ? "Saving…" : "Save"}</button>
        </div>
      </form>
    </Modal>
  );
}

function ConfirmDelete({ user, onClose, onDeleted }: { user: ApiUser; onClose: () => void; onDeleted: () => void }) {
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true);
    try {
      await usersApi.remove(user._id);
      onDeleted();
    } catch (e) {
      setErr(e instanceof ApiError ? e.message : "Something went wrong");
      setBusy(false);
    }
  };
  return (
    <Modal title="Delete user" onClose={onClose}>
      <p className="m-0 mb-4 text-tx">
        Delete <strong>{user.name ?? user.phone}</strong>? The account is deactivated and its phone and email are freed.
      </p>
      {err && <p role="alert" className="mb-3 mt-0 text-xs text-dgt">{err}</p>}
      <div className="flex justify-end gap-2">
        <button className={secondary} onClick={onClose}>Cancel</button>
        <button className="h-10 rounded-lg bg-dg px-4 font-semibold text-white disabled:opacity-50" disabled={busy} onClick={run}>
          {busy ? "Deleting…" : "Delete"}
        </button>
      </div>
    </Modal>
  );
}
