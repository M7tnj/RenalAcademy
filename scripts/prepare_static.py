#!/usr/bin/env python3
"""Prepare a static-export variant of the app for GitHub Pages.

Copies the project to ./renal-static, removes the API routes (GitHub Pages has no
server), and replaces the session module with a local, hashed-password implementation
so the login and progress UI still works without a backend.
"""
import os, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "renal-academy")
if not os.path.isdir(SRC):
    SRC = ROOT
DST = os.path.join(ROOT, "renal-static")

if os.path.exists(DST):
    shutil.rmtree(DST)
# "renal-static" must be excluded: when the app lives at the repository root,
# DST is inside SRC and copytree would otherwise recurse into its own output.
shutil.copytree(SRC, DST, ignore=shutil.ignore_patterns(
    "node_modules", ".next", ".data", "out", ".git", "renal-static", "*.log"))

api = os.path.join(DST, "src", "app", "api")
if os.path.exists(api):
    shutil.rmtree(api)

session = r'''"use client";

/** Local-only account layer for the static GitHub Pages build.
 *  Accounts live in this browser's localStorage; passwords are hashed with SHA-256
 *  through the Web Crypto API. There is no server, so this is a personal record,
 *  not a multi-device account. */

export interface AccountUser {
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

const USERS_KEY = "renal-academy-users-v1";
const SESSION_KEY = "renal-academy-session-v1";

type Stored = AccountUser & { hash: string };

function readUsers(): Record<string, Stored> {
  try {
    return JSON.parse(window.localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeUsers(users: Record<string, Stored>) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

async function sha(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function publicUser(u: Stored): AccountUser {
  return { name: u.name, email: u.email, role: u.role, createdAt: u.createdAt };
}

function current(): Stored | null {
  const email = window.localStorage.getItem(SESSION_KEY);
  if (!email) return null;
  return readUsers()[email] || null;
}

export async function fetchMe(): Promise<AccountUser | null> {
  if (typeof window === "undefined") return null;
  const u = current();
  return u ? publicUser(u) : null;
}

export async function apiLogin(email: string, password: string) {
  const users = readUsers();
  const u = users[email.trim().toLowerCase()];
  if (!u || u.hash !== await sha(password)) {
    return { ok: false, status: 401, data: { error: "Invalid email or password." } };
  }
  window.localStorage.setItem(SESSION_KEY, u.email);
  return { ok: true, status: 200, data: { user: publicUser(u) } };
}

export async function apiRegister(name: string, email: string, password: string, role: string) {
  const key = email.trim().toLowerCase();
  const users = readUsers();
  if (users[key]) {
    return { ok: false, status: 409, data: { error: "An account with this email already exists on this device." } };
  }
  users[key] = { name: name.trim(), email: key, role: role || "Student", createdAt: new Date().toISOString(), hash: await sha(password) };
  writeUsers(users);
  window.localStorage.setItem(SESSION_KEY, key);
  return { ok: true, status: 200, data: { user: publicUser(users[key]) } };
}

export async function apiLogout(): Promise<void> {
  window.localStorage.removeItem(SESSION_KEY);
}

export async function fetchServerProgress(): Promise<unknown | null> {
  return null;
}

export async function pushServerProgress(_progress?: unknown): Promise<boolean> {
  return true;
}

export function firstNameOf(user: AccountUser | null): string {
  if (!user) return "Guest";
  const n = (user.name || "").trim();
  return n.split(/\s+/)[0] || n;
}
'''

open(os.path.join(DST, "src", "lib", "session.ts"), "w").write(session)
print("static variant prepared at", DST)
