import { NextResponse } from "next/server";

const COOKIE = "fs_session";

// Design-phase mock: sets a placeholder session. Replace the value with the JWT/session id
// returned by the backend's /auth/otp/verify or Google OAuth callback.
export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "mock-session", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 8 });

  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE);

  return res;
}
