import { NextRequest } from "next/server";

/**
 * Cross-site request protection for the cookie-authenticated mutation endpoints.
 * Browsers attach an Origin header to POST/PUT requests; a mismatch with the serving
 * host means the request was sent from another site and is rejected. Non-browser
 * clients (curl, server-to-server) send no Origin and pass through.
 */
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
