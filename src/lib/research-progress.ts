"use client";

import { useCallback, useSyncExternalStore } from "react";
import { materialForDay } from "@/data/research";

// ─────────────────────────────────────────────────────────────
// Research Lab progress, saved in this browser (localStorage, one key).
// Per day: the journal you wrote, when you submitted it, your quiz
// answers, and the chat with Claude about that paper. Exportable as
// Markdown or JSON (see exportMarkdown) so nothing is stuck here.
// Move to Supabase once it's set up (see TODO.md).
// ─────────────────────────────────────────────────────────────

export interface ChatMessage { role: "user" | "assistant"; content: string; ts: number }

export interface DayRecord {
  journal: Record<string, string>;
  /** When the journal was submitted (unlocks the worked appraisal) */
  submittedAt?: number;
  /** Question id → chosen option index (first answer only) */
  quiz: Record<string, number>;
  quizDoneAt?: number;
  chat: ChatMessage[];
  /** For capstone days: the PMID or link of the paper you chose */
  capstonePaper?: string;
  startedAt?: number;
}

export interface ResearchProgress { days: Record<string, DayRecord>; v: 1 }

export const RESEARCH_KEY = "payark-research-v1";
const EMPTY: ResearchProgress = { days: {}, v: 1 };
const EMPTY_DAY: DayRecord = { journal: {}, quiz: {}, chat: [] };

let cache: ResearchProgress | null = null;
const listeners = new Set<() => void>();

function read(): ResearchProgress {
  if (cache) return cache;
  let p = EMPTY;
  try {
    const raw = localStorage.getItem(RESEARCH_KEY);
    if (raw) p = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    // Unreadable or blocked storage: start fresh.
  }
  cache = p;
  return p;
}

function write(next: ResearchProgress) {
  cache = next;
  try {
    localStorage.setItem(RESEARCH_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked or full: kept for this visit only.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === RESEARCH_KEY) { cache = null; l(); }
  };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
}

export const dayRecord = (p: ResearchProgress, day: number): DayRecord => ({ ...EMPTY_DAY, ...p.days[String(day)] });

/** A day is complete when its journal is submitted and its quiz (if it has one) finished. */
export const isDayComplete = (p: ResearchProgress, day: number) => {
  const r = p.days[String(day)];
  const hasQuiz = (materialForDay(day)?.quiz.length ?? 0) > 0;
  return Boolean(r?.submittedAt && (r?.quizDoneAt || !hasQuiz));
};

/** Day 1 is always open; each later day opens when the one before is complete. */
export const isDayOpen = (p: ResearchProgress, day: number) => day === 1 || isDayComplete(p, day - 1);

export const completedCount = (p: ResearchProgress) => Object.keys(p.days).filter((d) => isDayComplete(p, Number(d))).length;

/** The first day not yet complete. */
export const currentDay = (p: ResearchProgress, total = 90) => {
  for (let d = 1; d <= total; d++) if (!isDayComplete(p, d)) return d;
  return total;
};

/** Consecutive calendar days (up to today) on which you completed a day. */
export function streak(p: ResearchProgress): number {
  const dates = new Set(
    Object.values(p.days)
      .map((r) => r.submittedAt ? new Date(Math.max(r.quizDoneAt ?? 0, r.submittedAt)).toLocaleDateString("en-CA") : null)
      .filter(Boolean) as string[],
  );
  let n = 0;
  const d = new Date();
  if (!dates.has(d.toLocaleDateString("en-CA"))) d.setDate(d.getDate() - 1); // today not done yet doesn't break it
  while (dates.has(d.toLocaleDateString("en-CA"))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function useResearchProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => EMPTY);
  const updateDay = useCallback((day: number, fn: (r: DayRecord) => DayRecord) => {
    const p = read();
    const prev = dayRecord(p, day);
    write({ ...p, days: { ...p.days, [String(day)]: fn({ ...prev, startedAt: prev.startedAt ?? Date.now() }) } });
  }, []);
  const replaceAll = useCallback((next: ResearchProgress) => write({ ...EMPTY, ...next }), []);
  return { progress, updateDay, replaceAll };
}
