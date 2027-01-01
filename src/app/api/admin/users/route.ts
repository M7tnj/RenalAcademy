import { NextRequest, NextResponse } from "next/server";
import { listUsers } from "@/lib/auth-store";
import { readOutbox, mailMode } from "@/lib/mail";
import { encryptionSource, safeEqual } from "@/lib/crypto";

/**
 * Account list for the owner.
 * The key is supplied as the x-admin-key header or the ?key= query parameter and must
 * match the ADMIN_KEY environment variable. Password hashes are never returned.
 */
export async function GET(req: NextRequest) {
  const key = process.env.ADMIN_KEY;
  if (!key) {
    return NextResponse.json({
      error: "ADMIN_KEY is not set on this server. Set it in the environment to enable the account list.",
    }, { status: 503 });
  }
  const supplied = req.headers.get("x-admin-key") || new URL(req.url).searchParams.get("key") || "";
  if (!safeEqual(supplied, key)) {
    return NextResponse.json({ error: "Invalid admin key." }, { status: 401 });
  }
  const users = listUsers();
  const outbox = readOutbox().slice(-50).reverse();
  return NextResponse.json({
    users,
    total: users.length,
    mailMode: mailMode(),
    outbox,
    encryption: encryptionSource(),
  });
}
