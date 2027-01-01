import { NextRequest, NextResponse } from "next/server";
import { sessionUser, getUserProgress, setUserProgress, readSessionCookie } from "@/lib/auth-store";
import { sameOrigin } from "@/lib/http";

function unauthorized() {
  return NextResponse.json({ error: "Not signed in." }, { status: 401 });
}

export async function GET(req: NextRequest) {
  const token = readSessionCookie(req.cookies);
  const user = sessionUser(token);
  if (!user) return unauthorized();
  return NextResponse.json({ progress: getUserProgress(user.email) });
}

export async function PUT(req: NextRequest) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "Cross-origin request rejected." }, { status: 403 });
  }
  const token = readSessionCookie(req.cookies);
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
