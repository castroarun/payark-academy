"use client";

import { useCallback, useSyncExternalStore } from "react";
import { BIBLE } from "@/data/bible";

// Bible Study progress, this browser only. Key "payark-bible-v1". Never rename it.
// { days: { "ecclesiastes/1": { warmup, quiz, reflect, readAt, quizDoneAt } }, v: 1 }

export interface BibleDayRecord {
  warmup: Record<string, number>;
  quiz: Record<string, number>;
  reflect: Record<string, string>;
  readAt?: number;
  quizDoneAt?: number;
}
/** Arun's own marks on a verse, keyed "ecclesiastes 1:2" (added 20 Dec 2026; optional, so old saves still load). */
export interface VerseMark { color?: string; note?: string; at: number }
export interface BibleProgress { days: Record<string, BibleDayRecord>; verses?: Record<string, VerseMark>; v: 1 }

const EMPTY: BibleProgress = { days: {}, v: 1 };
const EVENT = "payark-bible-change";
let cacheRaw: string | null | undefined;
let cache: BibleProgress = EMPTY;

function read(): BibleProgress {
  let raw: string | null = null;
  try { raw = localStorage.getItem(BIBLE.storageKey); } catch { /* storage blocked */ }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try { cache = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY; } catch { cache = EMPTY; }
  return cache;
}
function subscribe(cb: () => void) {
  const on = () => cb();
  window.addEventListener(EVENT, on);
  window.addEventListener("storage", on);
  return () => { window.removeEventListener(EVENT, on); window.removeEventListener("storage", on); };
}

export const emptyDay = (): BibleDayRecord => ({ warmup: {}, quiz: {}, reflect: {} });
export const dayRec = (p: BibleProgress, key: string) => ({ ...emptyDay(), ...p.days[key] });

export function useBibleProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => EMPTY);
  const updateDay = useCallback((key: string, fn: (r: BibleDayRecord) => BibleDayRecord) => {
    const cur = read();
    const next: BibleProgress = { ...cur, days: { ...cur.days, [key]: fn(dayRec(cur, key)) } };
    try { localStorage.setItem(BIBLE.storageKey, JSON.stringify(next)); } catch { /* storage blocked */ }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  const updateVerses = useCallback((refs: string[], fn: (m: VerseMark | undefined) => VerseMark | undefined) => {
    const cur = read();
    const verses = { ...(cur.verses ?? {}) };
    for (const r of refs) {
      const next = fn(verses[r]);
      if (next && (next.color || next.note)) verses[r] = next; else delete verses[r];
    }
    try { localStorage.setItem(BIBLE.storageKey, JSON.stringify({ ...cur, verses })); } catch { /* storage blocked */ }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return { progress, updateDay, updateVerses };
}
