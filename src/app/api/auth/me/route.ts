import { NextRequest, NextResponse } from "next/server";
import { sessionUser, publicUser, readSessionCookie } from "@/lib/auth-store";

export async function GET(req: NextRequest) {
  const token = readSessionCookie(req.cookies);
  const user = sessionUser(token);
  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }
  return NextResponse.json({ user: publicUser(user) });
}
