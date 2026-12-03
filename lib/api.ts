// Local backend (NestJS). Override with NEXT_PUBLIC_API_URL in .env.local.
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

export type ApiUser = {
  _id: string;
  type: "customer" | "admin";
  name?: string;
  email?: string;
  phone?: string;
  status: "active" | "suspended" | "deleted";
  createdAt: string;
};

export type UserList = { items: ApiUser[]; total: number; page: number; limit: number };

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

function messageFrom(body: unknown, fallback: string): string {
  if (!body || typeof body !== "object") return fallback;
  const b = body as { issues?: { path?: (string | number)[]; message?: string }[]; message?: string | string[] };
  if (Array.isArray(b.issues) && b.issues.length) {
    return b.issues.map((i) => `${i.path?.join(".") || "input"}: ${i.message}`).join("; ");
  }
  if (Array.isArray(b.message)) return b.message.join("; ");
  return b.message ?? fallback;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { "content-type": "application/json", ...init?.headers },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(`Cannot reach the backend at ${API_URL}. Is it running?`, 0);
  }
  if (res.status === 204) return undefined as T;
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(messageFrom(body, `Request failed (${res.status})`), res.status);
  return body as T;
}

export const usersApi = {
  list: (page: number, limit = 10) => request<UserList>(`/users?page=${page}&limit=${limit}`),
  create: (data: { name: string; phone: string; email?: string; password?: string }) =>
    request<ApiUser>("/users", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: { name?: string; email?: string }) =>
    request<ApiUser>(`/users/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  remove: (id: string) => request<void>(`/users/${id}`, { method: "DELETE" }),
};
