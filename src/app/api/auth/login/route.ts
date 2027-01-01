import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE, SESSION_TTL_S, getUser, verifyPassword, createSession,
  isBlocked, publicUser, recordFail, clearFails, sessionCookieName,
} from "@/lib/auth-store";
import { sameOrigin } from "@/lib/http";

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "Cross-origin request rejected." }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const email = String((body as Record<string, unknown>).email ?? "").trim().toLowerCase();
  const password = String((body as Record<string, unknown>).password ?? "");

  const throttleKey = `login|${email}|${req.headers.get("x-forwarded-for") || "local"}`;
  if (isBlocked(throttleKey)) {
    return NextResponse.json({ error: "Too many failed attempts. Wait a few minutes and try again." }, { status: 429 });
  }

  const user = getUser(email);
  if (!user || !password || !verifyPassword(password, user.hash)) {
    recordFail(throttleKey);
    return NextResponse.json({ error: "Wrong email or password." }, { status: 401 });
  }

  clearFails(throttleKey);
  const token = createSession(user.email);
  const res = NextResponse.json({ user: publicUser(user) });
  const secure = (req.headers.get("x-forwarded-proto") || "") === "https";
  res.cookies.set(sessionCookieName(secure), token, {
    httpOnly: true, sameSite: "lax", secure, maxAge: SESSION_TTL_S, path: "/",
  });
  return res;
}
