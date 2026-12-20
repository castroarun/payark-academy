"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { allImages, type Poster } from "@/data/posters";

// ─────────────────────────────────────────────────────────────
// Posters in the browser. The records and images live on Arun's server (PayArk
// store, via /api/posters/*); this keeps a copy of the list in
// "payark-posters-cache-v1" so the library opens instantly and works offline
// for reading, and caches the 7-day image links in "payark-posters-links-v1".
// Every call sends the chat passcode (same key as the Discuss chats).
// ─────────────────────────────────────────────────────────────

export const PASSCODE_KEY = "payark-research-chat-pass";
const CACHE_KEY = "payark-posters-cache-v1";
const LINKS_KEY = "payark-posters-links-v1";

const ls = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* full or blocked */ } },
};

export const getPass = () => ls.get(PASSCODE_KEY) ?? "";
export const setPass = (p: string) => { ls.set(PASSCODE_KEY, p.trim()); load(true); };

export class ApiError extends Error { constructor(msg: string, public status: number) { super(msg); } }

export async function api(path: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("x-passcode", getPass());
  const r = await fetch(path, { ...init, headers });
  if (!r.ok) throw new ApiError((await r.text().catch(() => "")) || `Error ${r.status}`, r.status);
  return r;
}

// ── The list ──
interface State { posters: Poster[]; loaded: boolean; error: string; status: number }
let state: State = { posters: [], loaded: false, error: "", status: 0 };
let started = false;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const setState = (s: Partial<State>) => { state = { ...state, ...s }; emit(); };

function readCache() {
  try {
    const c = JSON.parse(ls.get(CACHE_KEY) || "null") as Poster[] | null;
    if (Array.isArray(c)) state = { ...state, posters: c };
  } catch { /* ignore */ }
}
const writeCache = () => ls.set(CACHE_KEY, JSON.stringify(state.posters));

export async function load(force = false) {
  if (started && !force) return;
  started = true;
  if (!getPass()) { setState({ loaded: true, status: 401, error: "Enter your passcode to open your posters." }); return; }
  try {
    const r = await api("/api/posters/list?since=0");
    const j = (await r.json()) as { docs: { id: string; deleted: boolean; body: Poster | null }[] };
    const posters = j.docs.filter((d) => !d.deleted && d.body).map((d) => ({ ...(d.body as Poster), id: d.id }));
    setState({ posters, loaded: true, error: "", status: 200 });
    writeCache();
  } catch (e) {
    const st = e instanceof ApiError ? e.status : 0;
    setState({ loaded: true, status: st, error: e instanceof Error ? e.message : "Couldn't reach your posters." });
  }
}

function subscribe(f: () => void) {
  subs.add(f);
  if (!started) { readCache(); queueMicrotask(() => { emit(); void load(); }); }
  return () => subs.delete(f);
}
const SERVER: State = { posters: [], loaded: false, error: "", status: 0 };

export function usePosters(): State {
  return useSyncExternalStore(subscribe, () => state, () => SERVER);
}

export async function savePoster(p: Poster) {
  const prev = state.posters;
  const exists = prev.some((x) => x.id === p.id);
  setState({ posters: exists ? prev.map((x) => (x.id === p.id ? p : x)) : [p, ...prev] });
  writeCache();
  try {
    await api(`/api/posters/item?id=${encodeURIComponent(p.id)}`, { method: "PUT", body: JSON.stringify(p), headers: { "content-type": "application/json" } });
  } catch (e) {
    setState({ posters: prev }); writeCache();
    throw e;
  }
}

export async function deletePoster(p: Poster) {
  await api(`/api/posters/item?id=${encodeURIComponent(p.id)}&files=${allImages(p).join(",")}`, { method: "DELETE" });
  setState({ posters: state.posters.filter((x) => x.id !== p.id) });
  writeCache();
}

export const newPosterId = () => "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ── Image links (signed by the server, valid 7 days; reused until a day before they run out) ──
type Links = Record<string, { url: string; exp: number }>;
let links: Links | null = null;
const pending = new Set<string>();
const linkSubs = new Set<() => void>();
let timer: ReturnType<typeof setTimeout> | null = null;

function getLinks(): Links {
  if (!links) { try { links = JSON.parse(ls.get(LINKS_KEY) || "{}") as Links; } catch { links = {}; } }
  return links;
}
const fresh = (id: string) => { const l = getLinks()[id]; return l && l.exp * 1000 > Date.now() + 86_400_000 ? l.url : ""; };

function requestLinks(ids: string[]) {
  ids.filter((i) => i && !fresh(i)).forEach((i) => pending.add(i));
  if (!pending.size || timer) return;
  timer = setTimeout(async () => {
    timer = null;
    const batch = [...pending]; pending.clear();
    try {
      const r = await api("/api/posters/sign", { method: "POST", body: JSON.stringify({ ids: batch }), headers: { "content-type": "application/json" } });
      const j = (await r.json()) as { urls: Record<string, string>; exp: number };
      const L = getLinks();
      for (const [k, url] of Object.entries(j.urls)) L[k] = { url, exp: j.exp };
      ls.set(LINKS_KEY, JSON.stringify(L));
      linkSubs.forEach((f) => f());
    } catch { /* shown as a blank tile; retried next time */ }
  }, 30);
}

/** The link to show an image (empty until it's ready). */
export function useImage(id: string | undefined): string {
  const [, bump] = useState(0);
  useEffect(() => {
    const f = () => bump((n) => n + 1);
    linkSubs.add(f);
    if (id) requestLinks([id]);
    return () => { linkSubs.delete(f); };
  }, [id]);
  return id ? fresh(id) : "";
}

// ── Images: shrink before upload (Vercel takes up to ~4.5 MB; WebP keeps posters sharp and small) ──
async function toCanvas(src: Blob, maxSide: number): Promise<HTMLCanvasElement> {
  const bmp = await createImageBitmap(src);
  const k = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
  g.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return c;
}
const toBlob = (c: HTMLCanvasElement, type: string, q: number) => new Promise<Blob | null>((res) => c.toBlob(res, type, q));

export async function shrinkForUpload(src: Blob): Promise<Blob> {
  const c = await toCanvas(src, 2200);
  for (const q of [0.88, 0.8, 0.7]) {
    const b = (await toBlob(c, "image/webp", q)) ?? (await toBlob(c, "image/jpeg", q));
    if (b && b.size < 4_000_000) return b;
  }
  throw new Error("This image is too large even after shrinking.");
}

/** A small JPEG (base64, no prefix) for Claude to read the words on the poster. */
export async function smallForReading(src: Blob): Promise<string> {
  const c = await toCanvas(src, 1500);
  const b = await toBlob(c, "image/jpeg", 0.82);
  if (!b) throw new Error("Couldn't prepare the image.");
  const buf = new Uint8Array(await b.arrayBuffer());
  let s = "";
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return btoa(s);
}

export async function uploadImage(b: Blob): Promise<string> {
  const r = await api("/api/posters/upload", { method: "POST", body: b, headers: { "content-type": b.type || "image/webp" } });
  return ((await r.json()) as { id: string }).id;
}

export const fmtDate = (t: number) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
export function dueText(due: number, now = Date.now()) {
  const d = Math.round((due - now) / 86_400_000);
  if (due <= now) return "due now";
  if (d <= 0) return "due later today";
  return d === 1 ? "next in 1 day" : `next in ${d} days`;
}
