import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, destroySession } from "@/lib/auth-store";
import { sameOrigin } from "@/lib/http";

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "Cross-origin request rejected." }, { status: 403 });
  }
  destroySession(req.cookies.get(`__Host-${SESSION_COOKIE}`)?.value || req.cookies.get(SESSION_COOKIE)?.value);
  const res = NextResponse.json({ ok: true });
  // Clear both cookie variants: https deployments use the __Host- prefix.
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  res.cookies.set(`__Host-${SESSION_COOKIE}`, "", { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 0 });
  return res;
}
