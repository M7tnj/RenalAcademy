import { randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { decryptString, encryptString, dataDir as storeDataDir } from "./crypto";
import fs from "fs";
import path from "path";

/**
 * Server-side credential + session store for Renal Academy.
 *
 * Real accounts: passwords are hashed with scrypt (16-byte random salt, 64-byte
 * derived key) and never stored in the clear. Sessions are opaque 256-bit tokens
 * kept server-side and referenced by an httpOnly cookie.
 *
 * Persistence: JSON files under $DATA_DIR (or ./.data locally). Single-process
 * deployment; writes are atomic (tmp file + rename).
 */

export const SESSION_COOKIE = "renal_session";

/** Browsers reserve the __Host- prefix for cookies that are Secure, Path=/ and domain-less. */
export function sessionCookieName(secure: boolean): string {
  return secure ? `__Host-${SESSION_COOKIE}` : SESSION_COOKIE;
}

/** Read the session cookie from either name (https deployments use the __Host- prefix). */
export function readSessionCookie(cookies: { get(name: string): { value: string } | undefined }): string | undefined {
  return cookies.get(`__Host-${SESSION_COOKIE}`)?.value || cookies.get(SESSION_COOKIE)?.value;
}
export const SESSION_TTL_S = 30 * 24 * 3600; // 30 days
const SESSION_TTL_MS = SESSION_TTL_S * 1000;

export interface StoredUser {
  name: string;
  email: string; // lowercase, canonical
  role: string;
  hash: string; // "<salt-hex>:<scrypt-hex>"
  createdAt: string;
}

export interface StoredSession {
  email: string;
  createdAt: string;
  expiresAt: string;
}

type UserDB = Record<string, StoredUser>;
type SessionDB = Record<string, StoredSession>;
type ProgressDB = Record<string, unknown>;

function dataDir(): string {
  return storeDataDir();
}

function readJSON<T>(file: string, fallback: T): T {
  try {
    const raw = fs.readFileSync(file, "utf8");
    const dec = decryptString(raw);
    if (dec !== null) return JSON.parse(dec) as T;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJSON(file: string, data: unknown): void {
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, encryptString(JSON.stringify(data)), "utf8");
  fs.renameSync(tmp, file);
}

const usersFile = () => path.join(dataDir(), "users.json");
const sessionsFile = () => path.join(dataDir(), "sessions.json");
const progressFile = () => path.join(dataDir(), "progress.json");

/* ---------------- passwords ---------------- */

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const key = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${key}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = scryptSync(password, salt, 64);
  const expected = Buffer.from(key, "hex");
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

/* ---------------- users ---------------- */

function loadUsers(): UserDB {
  return readJSON<UserDB>(usersFile(), {});
}

function saveUsers(db: UserDB): void {
  writeJSON(usersFile(), db);
}

export function getUser(email: string): StoredUser | null {
  return loadUsers()[email.toLowerCase()] || null;
}

export function createUser(name: string, email: string, role: string, password: string): StoredUser {
  const db = loadUsers();
  const key = email.toLowerCase();
  if (db[key]) throw new Error("email-taken");
  const user: StoredUser = {
    name: name.trim(),
    email: key,
    role: role.trim() || "Student",
    hash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  db[key] = user;
  saveUsers(db);
  return user;
}

export function countUsers(): number {
  return Object.keys(loadUsers()).length;
}

export interface PublicUser {
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export function publicUser(u: StoredUser): PublicUser {
  return { name: u.name, email: u.email, role: u.role, createdAt: u.createdAt };
}

/** Account list for the admin view — public fields only, never the password hash. */
export function listUsers(): PublicUser[] {
  return Object.values(loadUsers())
    .map(publicUser)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

/* ---------------- sessions ---------------- */

function loadSessions(): SessionDB {
  const db = readJSON<SessionDB>(sessionsFile(), {});
  const now = Date.now();
  let changed = false;
  for (const [tok, s] of Object.entries(db)) {
    if (new Date(s.expiresAt).getTime() < now) {
      delete db[tok];
      changed = true;
    }
  }
  if (changed) writeJSON(sessionsFile(), db);
  return db;
}

export function createSession(email: string): string {
  const db = loadSessions();
  const token = randomBytes(32).toString("hex");
  db[token] = {
    email: email.toLowerCase(),
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + SESSION_TTL_MS).toISOString(),
  };
  writeJSON(sessionsFile(), db);
  return token;
}

export function sessionUser(token: string | undefined): StoredUser | null {
  if (!token) return null;
  const db = loadSessions();
  const sess = db[token];
  if (!sess || new Date(sess.expiresAt).getTime() < Date.now()) return null;
  return getUser(sess.email);
}

export function destroySession(token: string | undefined): void {
  if (!token) return;
  const db = loadSessions();
  if (db[token]) {
    delete db[token];
    writeJSON(sessionsFile(), db);
  }
}

/* ---------------- per-user progress ---------------- */

export function getUserProgress(email: string): unknown | null {
  const db = readJSON<ProgressDB>(progressFile(), {});
  return db[email.toLowerCase()] ?? null;
}

export function setUserProgress(email: string, progress: unknown): void {
  const db = readJSON<ProgressDB>(progressFile(), {});
  db[email.toLowerCase()] = progress;
  writeJSON(progressFile(), db);
}

/* ---------------- naive throttling ---------------- */

interface FailState { count: number; until: number; }
const fails = new Map<string, FailState>();

const THRESHOLD = 6;
const WINDOW_MS = 10 * 60 * 1000;

export function isBlocked(key: string): boolean {
  const f = fails.get(key);
  if (!f) return false;
  if (Date.now() > f.until) {
    fails.delete(key);
    return false;
  }
  return f.count >= THRESHOLD;
}

export function recordFail(key: string): void {
  const f = fails.get(key) || { count: 0, until: Date.now() + WINDOW_MS };
  f.count += 1;
  if (f.count >= THRESHOLD) f.until = Date.now() + WINDOW_MS;
  fails.set(key, f);
}

export function clearFails(key: string): void {
  fails.delete(key);
}
