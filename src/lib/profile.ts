"use client";

export interface Profile {
  name: string;
  email: string;
  role: string;
  remember: boolean;
  at: string;
}

const KEY = "renal-academy-profile-v1";
const GUEST: Profile = { name: "Guest", email: "", role: "Guest", remember: false, at: "" };

export function loadProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY) ?? window.sessionStorage.getItem(KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Profile;
    if (!p || typeof p.name !== "string" || !p.name.trim()) return null;
    return p;
  } catch {
    return null;
  }
}

export function saveProfile(p: Profile) {
  const payload = JSON.stringify(p);
  try {
    window.sessionStorage.removeItem(KEY);
    if (p.remember) window.localStorage.setItem(KEY, payload);
    else window.sessionStorage.setItem(KEY, payload);
  } catch {
    /* storage unavailable */
  }
}

export function saveGuest() {
  saveProfile({ ...GUEST, at: new Date().toISOString() });
}

export function clearProfile() {
  try {
    window.localStorage.removeItem(KEY);
    window.sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

export function firstName(p: Profile | null): string {
  if (!p) return "Guest";
  const n = p.name.trim();
  return n.split(/\s+/)[0] || n;
}
