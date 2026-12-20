"use client";

import { useCallback, useSyncExternalStore } from "react";
import { DEFAULT_CHANNELS, type DojoTopic } from "@/data/dojo/channels";

// ─────────────────────────────────────────────────────────────
// Dojo, this browser only. Key "payark-dojo-v1". Never rename it.
// channels he follows, videos he touched (status, position), saved moments,
// hidden ("Not for me") ids and when he last looked at the inbox.
// Notes live in My notes under "dojo:<videoId>"; Ask Claude chats in payark-ask-v1.
// ─────────────────────────────────────────────────────────────

export const DOJO_KEY = "payark-dojo-v1";

export type VideoStatus = "new" | "progress" | "done" | "enough" | "later";
export type MomentKind = "saved" | "revisit" | "check";

export interface DojoChannel {
  id: string;
  name: string;
  handle?: string;
  topics: DojoTopic[];
  /** "all": every new upload comes to the inbox; "manual": only videos he adds */
  bring: "all" | "manual";
  /** Only uploads after this time come in (0 = include its recent videos) */
  since: number;
  addedAt: number;
}
export interface DojoVideo {
  id: string;
  title: string;
  channel: string;
  channelId?: string;
  topic: DojoTopic;
  status: VideoStatus;
  /** Seconds watched so far (resume point) and the video length, once the player knows it */
  pos: number;
  dur?: number;
  note?: string;
  published?: string;
  desc?: string;
  addedAt: number;
  updatedAt: number;
}
export interface DojoMoment {
  id: string;
  vid: string;
  title: string;
  channel: string;
  at: number;
  kind: MomentKind;
  text: string;
  created: number;
}
export interface DojoState {
  channels: DojoChannel[];
  videos: Record<string, DojoVideo>;
  moments: DojoMoment[];
  hidden: string[];
  /** When he last opened Dojo home (for "New since…" and the bell count) */
  lastSeen: number;
  v: 1;
}

const seedChannels = (): DojoChannel[] => DEFAULT_CHANNELS.map((c) => ({ ...c, bring: "all", since: 0, addedAt: 0 }));
const EMPTY: DojoState = { channels: seedChannels(), videos: {}, moments: [], hidden: [], lastSeen: 0, v: 1 };
const EVENT = "payark-dojo-change";
let cacheRaw: string | null | undefined;
let cache: DojoState = EMPTY;

function read(): DojoState {
  let raw: string | null = null;
  try { raw = localStorage.getItem(DOJO_KEY); } catch { /* storage blocked */ }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try { cache = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY; } catch { cache = EMPTY; }
  return cache;
}
function write(s: DojoState) {
  try { localStorage.setItem(DOJO_KEY, JSON.stringify(s)); } catch { /* storage blocked */ }
  window.dispatchEvent(new Event(EVENT));
}
function subscribe(cb: () => void) {
  const on = () => cb();
  window.addEventListener(EVENT, on);
  window.addEventListener("storage", on);
  return () => { window.removeEventListener(EVENT, on); window.removeEventListener("storage", on); };
}
export const readDojo = read;

export function useDojo() {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  const set = useCallback((fn: (s: DojoState) => DojoState) => write(fn(read())), []);

  /** Add or update a video; keeps what is already saved unless `patch` changes it. */
  const upsertVideo = useCallback((v: Partial<DojoVideo> & Pick<DojoVideo, "id">) => set((s) => {
    const cur = s.videos[v.id];
    const now = Date.now();
    const base: DojoVideo = cur ?? { id: v.id, title: "", channel: "", topic: "other", status: "new", pos: 0, addedAt: now, updatedAt: now };
    const next: DojoVideo = { ...base, ...v, updatedAt: now };
    return { ...s, videos: { ...s.videos, [v.id]: next } };
  }), [set]);
  const setStatus = useCallback((id: string, status: VideoStatus) => set((s) => (s.videos[id] ? { ...s, videos: { ...s.videos, [id]: { ...s.videos[id], status, updatedAt: Date.now() } } } : s)), [set]);
  const removeVideo = useCallback((id: string) => set((s) => {
    const videos = { ...s.videos };
    delete videos[id];
    return { ...s, videos, hidden: s.hidden.includes(id) ? s.hidden : [...s.hidden, id] };
  }), [set]);
  const hide = useCallback((id: string) => set((s) => ({ ...s, hidden: s.hidden.includes(id) ? s.hidden : [...s.hidden, id] })), [set]);
  const addMoment = useCallback((m: Omit<DojoMoment, "id" | "created">) => {
    const id = `m${Date.now().toString(36)}`;
    set((s) => ({ ...s, moments: [{ ...m, id, created: Date.now() }, ...s.moments] }));
    return id;
  }, [set]);
  const editMoment = useCallback((id: string, text: string) => set((s) => ({ ...s, moments: s.moments.map((m) => (m.id === id ? { ...m, text } : m)) })), [set]);
  const removeMoment = useCallback((id: string) => set((s) => ({ ...s, moments: s.moments.filter((m) => m.id !== id) })), [set]);
  const follow = useCallback((c: Omit<DojoChannel, "addedAt">) => set((s) => ({ ...s, channels: [...s.channels.filter((x) => x.id !== c.id), { ...c, addedAt: Date.now() }] })), [set]);
  const unfollow = useCallback((id: string) => set((s) => ({ ...s, channels: s.channels.filter((c) => c.id !== id) })), [set]);
  const seen = useCallback((t: number) => set((s) => ({ ...s, lastSeen: t })), [set]);
  return { state, set, upsertVideo, setStatus, removeVideo, hide, addMoment, editMoment, removeMoment, follow, unfollow, seen };
}

/** Feed fetch shared by the pages (one request per minute at most). */
let feedCache: { key: string; at: number; data: Promise<{ videos: import("@/data/dojo/channels").FeedVideo[]; failed: string[] }> } | null = null;
export function fetchFeed(ids: string[]) {
  const key = ids.slice().sort().join(",");
  if (feedCache && feedCache.key === key && Date.now() - feedCache.at < 60_000) return feedCache.data;
  const data = ids.length
    ? fetch(`/api/dojo/feed?ids=${encodeURIComponent(key)}`).then((r) => (r.ok ? r.json() : { videos: [], failed: ids })).catch(() => ({ videos: [], failed: ids }))
    : Promise.resolve({ videos: [], failed: [] });
  feedCache = { key, at: Date.now(), data };
  return data;
}
