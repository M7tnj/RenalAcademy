import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, sessionUser, getUserProgress, setUserProgress } from "@/lib/auth-store";

function unauthorized() {
  return NextResponse.json({ error: "Not signed in." }, { status: 401 });
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const user = sessionUser(token);
  if (!user) return unauthorized();
  return NextResponse.json({ progress: getUserProgress(user.email) });
}

export async function PUT(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const user = sessionUser(token);
  if (!user) return unauthorized();

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Progress must be an object." }, { status: 400 });
  }
  const raw = JSON.stringify(body);
  if (raw.length > 256 * 1024) {
    return NextResponse.json({ error: "Progress payload too large." }, { status: 413 });
  }
  setUserProgress(user.email, body);
  return NextResponse.json({ ok: true });
}
