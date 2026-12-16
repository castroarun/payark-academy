"use client";

import { useCallback, useSyncExternalStore } from "react";
import { LESSONS, lessonKey } from "@/data/bloodwork";
import type { Lesson } from "@/data/bloodwork/types";

// ─────────────────────────────────────────────────────────────
// Bloodwork progress, saved in this browser (localStorage, one key).
// Per lesson: quiz picks, when you checked them, and the chat with Claude.
// "Read my report" values (next build) will live under their own key so
// they never end up in a backup file by accident.
// Move to the database once it's set up (see TODO.md).
// ─────────────────────────────────────────────────────────────

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  ts: number;
  /** Ask Claude extras (all optional, so older saved chats still load): marked important, own note, highlighted bits */
  star?: boolean;
  note?: string;
  marks?: string[];
}

export interface LessonRecord {
  /** Question id → picked option indexes (original order, not shuffled) */
  picks: Record<string, number[]>;
  /** When "Check my answers" was pressed; locks the picks */
  checkedAt?: number;
  /** First time the lesson was checked. "Try again" keeps it, so later lessons stay open. */
  completedAt?: number;
  chat: ChatMessage[];
  startedAt?: number;
}

export interface BloodworkProgress { lessons: Record<string, LessonRecord>; v: 1 }

export const BLOODWORK_KEY = "payark-bloodwork-v1";
const EMPTY: BloodworkProgress = { lessons: {}, v: 1 };
const EMPTY_LESSON: LessonRecord = { picks: {}, chat: [] };

let cache: BloodworkProgress | null = null;
const listeners = new Set<() => void>();

function read(): BloodworkProgress {
  if (cache) return cache;
  let p = EMPTY;
  try {
    const raw = localStorage.getItem(BLOODWORK_KEY);
    if (raw) p = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    // Unreadable or blocked storage: start fresh.
  }
  cache = p;
  return p;
}

function write(next: BloodworkProgress) {
  cache = next;
  try {
    localStorage.setItem(BLOODWORK_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked or full: kept for this visit only.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === BLOODWORK_KEY) { cache = null; l(); }
  };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
}

export const lessonRecord = (p: BloodworkProgress, l: Pick<Lesson, "unit" | "id">): LessonRecord => ({ ...EMPTY_LESSON, ...p.lessons[lessonKey(l)] });

/** A lesson is complete once its quick check has been checked. */
export const isLessonComplete = (p: BloodworkProgress, l: Pick<Lesson, "unit" | "id">) => {
  const r = p.lessons[lessonKey(l)];
  return Boolean(r?.completedAt || r?.checkedAt);
};

/** The first lesson is always open; each later one opens when the one before is complete. */
export function isLessonOpen(p: BloodworkProgress, l: Pick<Lesson, "unit" | "id">) {
  const i = LESSONS.findIndex((x) => lessonKey(x) === lessonKey(l));
  return i <= 0 || isLessonComplete(p, LESSONS[i - 1]);
}

/** The first lesson not yet complete (or the last one). */
export const currentLesson = (p: BloodworkProgress) => LESSONS.find((l) => !isLessonComplete(p, l)) ?? LESSONS[LESSONS.length - 1];

export const completedLessons = (p: BloodworkProgress) => LESSONS.filter((l) => isLessonComplete(p, l)).length;

/** A question is right only if the picked set exactly matches the correct set. */
export function questionRight(correct: number[], picked: number[] = []) {
  const a = [...picked].sort((x, y) => x - y);
  return a.length === correct.length && a.every((x, i) => x === correct[i]);
}

export function useBloodworkProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => EMPTY);
  const updateLesson = useCallback((l: Pick<Lesson, "unit" | "id">, fn: (r: LessonRecord) => LessonRecord) => {
    const p = read();
    const prev = lessonRecord(p, l);
    write({ ...p, lessons: { ...p.lessons, [lessonKey(l)]: fn({ ...prev, startedAt: prev.startedAt ?? Date.now() }) } });
  }, []);
  const replaceAll = useCallback((next: BloodworkProgress) => write({ ...EMPTY, ...next }), []);
  return { progress, updateLesson, replaceAll };
}
