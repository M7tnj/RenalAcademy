import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE, SESSION_TTL_S, createUser, createSession, isBlocked,
  publicUser, recordFail, clearFails,
} from "@/lib/auth-store";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const name = String((body as Record<string, unknown>).name ?? "").trim();
  const email = String((body as Record<string, unknown>).email ?? "").trim().toLowerCase();
  const role = String((body as Record<string, unknown>).role ?? "Student").trim();
  const password = String((body as Record<string, unknown>).password ?? "");

  const throttleKey = `register|${req.headers.get("x-forwarded-for") || "local"}`;
  if (isBlocked(throttleKey)) {
    return NextResponse.json({ error: "Too many attempts. Wait a few minutes and try again." }, { status: 429 });
  }

  if (name.length < 2) {
    return NextResponse.json({ error: "Enter your full name (at least 2 characters)." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "That does not look like an email address." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }

  try {
    const user = createUser(name, email, role, password);
    const token = createSession(user.email);
    clearFails(throttleKey);
    const res = NextResponse.json({ user: publicUser(user) });
    const secure = (req.headers.get("x-forwarded-proto") || "") === "https";
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true, sameSite: "lax", secure, maxAge: SESSION_TTL_S, path: "/",
    });
    return res;
  } catch (e) {
    const msg = e instanceof Error ? e.message : "unknown";
    if (msg === "email-taken") {
      recordFail(throttleKey);
      return NextResponse.json({ error: "An account with this email already exists. Sign in instead." }, { status: 409 });
    }
    return NextResponse.json({ error: "Could not create the account. Try again." }, { status: 500 });
  }
}
