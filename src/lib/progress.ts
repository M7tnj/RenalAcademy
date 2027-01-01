"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchServerProgress, pushServerProgress } from "@/lib/session";

export interface Progress {
  units: string[];
  quizzes: Record<string, { score: number; total: number; at: string }>;
  exams: Record<string, { score: number; total: number; at: string; passed: boolean }>;
  cases: string[];
}

const KEY = "renal-academy-progress-v1";

const empty: Progress = { units: [], quizzes: {}, exams: {}, cases: [] };

/**
 * When a signed-in session exists, every change is also pushed to the server
 * (debounced) and merged back once at sign-in. Without a session the record
 * stays local-only.
 */
let serverSyncOn = false;
export function setServerSync(on: boolean) { serverSyncOn = on; }

let pushTimer: ReturnType<typeof setTimeout> | null = null;

function normalize(p: unknown): Progress {
  const parsed = (p || {}) as Partial<Progress>;
  return {
    units: Array.isArray(parsed.units) ? parsed.units.filter((u) => typeof u === "string") : [],
    quizzes: parsed.quizzes && typeof parsed.quizzes === "object" ? parsed.quizzes : {},
    exams: parsed.exams && typeof parsed.exams === "object" ? parsed.exams : {},
    cases: Array.isArray(parsed.cases) ? parsed.cases.filter((c) => typeof c === "string") : [],
  };
}

export function mergeProgress(a: Progress, b: Progress): Progress {
  const quizzes = { ...a.quizzes };
  for (const [id, rec] of Object.entries(b.quizzes)) {
    const cur = quizzes[id];
    if (!cur || rec.score / (rec.total || 1) > cur.score / (cur.total || 1)) quizzes[id] = rec;
  }
  const exams = { ...a.exams };
  for (const [id, rec] of Object.entries(b.exams)) {
    const cur = exams[id];
    if (!cur || rec.passed || (!cur.passed && rec.at > cur.at)) exams[id] = rec;
  }
  return {
    units: Array.from(new Set([...a.units, ...b.units])),
    quizzes,
    exams,
    cases: Array.from(new Set([...a.cases, ...b.cases])),
  };
}

export function loadProgress(): Progress {
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty;
    return normalize(JSON.parse(raw));
  } catch {
    return empty;
  }
}

export async function syncFromServer(): Promise<void> {
  if (!serverSyncOn || typeof window === "undefined") return;
  const serverRaw = await fetchServerProgress();
  if (!serverRaw) {
    await pushServerProgress(loadProgress());
    return;
  }
  const merged = mergeProgress(loadProgress(), normalize(serverRaw));
  try { window.localStorage.setItem(KEY, JSON.stringify(merged)); } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent("renal-progress-merged"));
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(empty);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  useEffect(() => {
    const onMerged = () => setProgress(loadProgress());
    window.addEventListener("renal-progress-merged", onMerged);
    return () => window.removeEventListener("renal-progress-merged", onMerged);
  }, []);

  const save = useCallback((next: Progress) => {
    setProgress(next);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore quota errors */
    }
    if (serverSyncOn) {
      if (pushTimer) clearTimeout(pushTimer);
      pushTimer = setTimeout(() => { pushServerProgress(next); }, 1200);
    }
  }, []);

  const toggleUnit = useCallback((id: string) => {
    const next = { ...progress };
    next.units = next.units.includes(id) ? next.units.filter((u) => u !== id) : [...next.units, id];
    save(next);
  }, [progress, save]);

  const recordQuiz = useCallback((id: string, score: number, total: number) => {
    const next = { ...progress, quizzes: { ...progress.quizzes, [id]: { score, total, at: new Date().toISOString() } } };
    save(next);
  }, [progress, save]);

  const recordExam = useCallback((id: string, score: number, total: number) => {
    const next = {
      ...progress,
      exams: { ...progress.exams, [id]: { score, total, at: new Date().toISOString(), passed: score / total >= 0.8 } }
    };
    save(next);
  }, [progress, save]);

  const recordCase = useCallback((id: string) => {
    const next = { ...progress, cases: progress.cases.includes(id) ? progress.cases : [...progress.cases, id] };
    save(next);
  }, [progress, save]);

  const reset = useCallback(() => save(empty), [save]);

  return { progress, toggleUnit, recordQuiz, recordExam, recordCase, reset };
}
