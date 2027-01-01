"use client";

export interface AccountUser {
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

async function postJSON(url: string, body: unknown): Promise<{ ok: boolean; status: number; data: Record<string, unknown> }> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    credentials: "same-origin",
  });
  let data: Record<string, unknown> = {};
  try { data = await res.json(); } catch { /* empty body */ }
  return { ok: res.ok, status: res.status, data };
}

export async function fetchMe(): Promise<AccountUser | null> {
  try {
    const res = await fetch("/api/auth/me", { credentials: "same-origin", cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return (data.user as AccountUser) || null;
  } catch {
    return null;
  }
}

export async function apiLogin(email: string, password: string) {
  return postJSON("/api/auth/login", { email, password });
}

export async function apiRegister(name: string, email: string, password: string, role: string) {
  return postJSON("/api/auth/register", { name, email, password, role });
}

export async function apiLogout(): Promise<void> {
  try {
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
  } catch { /* best effort */ }
}

export async function fetchServerProgress(): Promise<unknown | null> {
  try {
    const res = await fetch("/api/progress", { credentials: "same-origin", cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return (data.progress as unknown) ?? null;
  } catch {
    return null;
  }
}

export async function pushServerProgress(progress: unknown): Promise<boolean> {
  try {
    const res = await fetch("/api/progress", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(progress),
      credentials: "same-origin",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function firstNameOf(user: AccountUser | null): string {
  if (!user) return "Guest";
  const n = (user.name || "").trim();
  return n.split(/\s+/)[0] || n;
}
