"use client";

import { useCallback, useSyncExternalStore } from "react";
import { NUGGETS } from "@/data/shorts";

// Nuggets progress, this browser only. Key "payark-nuggets-v1". Never rename it.
// { items: { [shortId]: { seen, lastSeen, fav, again: { due, step } | null, check } }, sound, v: 1 }

export interface NuggetRecord {
  seen: number;
  lastSeen?: number;
  fav?: boolean;
  /** "See again": comes back after 1, 3, then 7 days until marked "Got it" */
  again?: { due: number; step: number } | null;
  check?: number;
}
export interface NuggetsState { items: Record<string, NuggetRecord>; sound: boolean; v: 1 }

export const AGAIN_DAYS = [1, 3, 7];
const DAY = 86_400_000;
const EMPTY: NuggetsState = { items: {}, sound: true, v: 1 };
const EVENT = "payark-nuggets-change";
let cacheRaw: string | null | undefined;
let cache: NuggetsState = EMPTY;

function read(): NuggetsState {
  let raw: string | null = null;
  try { raw = localStorage.getItem(NUGGETS.storageKey); } catch { /* storage blocked */ }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try { cache = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY; } catch { cache = EMPTY; }
  return cache;
}
function write(s: NuggetsState) {
  try { localStorage.setItem(NUGGETS.storageKey, JSON.stringify(s)); } catch { /* storage blocked */ }
  window.dispatchEvent(new Event(EVENT));
}
function subscribe(cb: () => void) {
  const on = () => cb();
  window.addEventListener(EVENT, on);
  window.addEventListener("storage", on);
  return () => { window.removeEventListener(EVENT, on); window.removeEventListener("storage", on); };
}

export const recOf = (s: NuggetsState, id: string): NuggetRecord => ({ ...s.items[id], seen: s.items[id]?.seen ?? 0 });
export const readNuggets = read;

export function useNuggets() {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  const update = useCallback((id: string, fn: (r: NuggetRecord) => NuggetRecord) => {
    const cur = read();
    write({ ...cur, items: { ...cur.items, [id]: fn(recOf(cur, id)) } });
  }, []);
  const setSound = useCallback((sound: boolean) => write({ ...read(), sound }), []);
  const markSeen = useCallback((id: string) => update(id, (r) => ({ ...r, seen: r.seen + 1, lastSeen: Date.now() })), [update]);
  const toggleFav = useCallback((id: string) => update(id, (r) => ({ ...r, fav: !r.fav })), [update]);
  const seeAgain = useCallback((id: string) => update(id, (r) => {
    const step = r.again ? Math.min(r.again.step + 1, AGAIN_DAYS.length - 1) : 0;
    return { ...r, again: { due: Date.now() + AGAIN_DAYS[step] * DAY, step } };
  }), [update]);
  const gotIt = useCallback((id: string) => update(id, (r) => ({ ...r, again: null })), [update]);
  const answer = useCallback((id: string, i: number) => update(id, (r) => (r.check !== undefined ? r : { ...r, check: i })), [update]);
  return { state, markSeen, toggleFav, seeAgain, gotIt, answer, setSound };
}
