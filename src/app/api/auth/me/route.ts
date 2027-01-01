import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, sessionUser, publicUser } from "@/lib/auth-store";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const user = sessionUser(token);
  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }
  return NextResponse.json({ user: publicUser(user) });
}
