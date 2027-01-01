import { createCipheriv, createDecipheriv, randomBytes, scryptSync, timingSafeEqual } from "crypto";
import fs from "fs";
import path from "path";

/**
 * Encryption at rest for the server-side stores (accounts, sessions, progress, mail outbox).
 *
 * AES-256-GCM with a 32-byte key:
 *   1. ENCRYPTION_KEY environment variable (recommended on a real host) — derived with scrypt.
 *   2. Otherwise a 32-byte key is generated once and kept in DATA_DIR/encryption.key
 *      (mode 0600). This protects the JSON files from casual exposure, but anyone who can
 *      read the data directory also gets the key, so a host-managed ENCRYPTION_KEY is the
 *      stronger option.
 *
 * Files written with an older version (plaintext JSON) remain readable: decryptString
 * returns null for non-encrypted input and the caller falls back to plain parsing.
 * Changing or losing the key makes previously written files unreadable — keep it stable.
 */

export function dataDir(): string {
  const dir = process.env.DATA_DIR || path.join(process.cwd(), ".data");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

let cachedKey: Buffer | undefined;

function keyFromEnv(): Buffer | null {
  const raw = process.env.ENCRYPTION_KEY;
  if (!raw) return null;
  return scryptSync(raw, "renal-academy-at-rest-v1", 32);
}

function keyFromFile(): Buffer {
  const file = path.join(dataDir(), "encryption.key");
  try {
    const hex = fs.readFileSync(file, "utf8").trim();
    if (/^[0-9a-f]{64}$/.test(hex)) return Buffer.from(hex, "hex");
  } catch {
    /* generate below */
  }
  const hex = randomBytes(32).toString("hex");
  fs.writeFileSync(file, hex, { mode: 0o600 });
  return Buffer.from(hex, "hex");
}

function atRestKey(): Buffer {
  if (cachedKey === undefined) cachedKey = keyFromEnv() ?? keyFromFile();
  return cachedKey;
}

export function encryptionEnabled(): boolean {
  return Boolean(process.env.ENCRYPTION_KEY) || fs.existsSync(path.join(dataDir(), "encryption.key"));
}

export function encryptionSource(): "env" | "keyfile" | "none" {
  if (process.env.ENCRYPTION_KEY) return "env";
  if (fs.existsSync(path.join(dataDir(), "encryption.key"))) return "keyfile";
  return "none";
}

export function encryptString(plain: string): string {
  const key = atRestKey();
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `enc1:${iv.toString("base64")}:${tag.toString("base64")}:${enc.toString("base64")}`;
}

/** Returns null when the input is not an encrypted envelope (legacy plaintext). */
export function decryptString(blob: string): string | null {
  if (!blob.startsWith("enc1:")) return null;
  try {
    const [, ivB64, tagB64, dataB64] = blob.split(":");
    const decipher = createDecipheriv("aes-256-gcm", atRestKey(), Buffer.from(ivB64, "base64"));
    decipher.setAuthTag(Buffer.from(tagB64, "base64"));
    const dec = Buffer.concat([decipher.update(Buffer.from(dataB64, "base64")), decipher.final()]);
    return dec.toString("utf8");
  } catch {
    return null;
  }
}

/** Constant-time comparison for secrets of equal length (admin keys, tokens). */
export function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}
