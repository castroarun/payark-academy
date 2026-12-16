"use client";

import { useCallback, useSyncExternalStore } from "react";

// ─────────────────────────────────────────────────────────────
// My notes: free-form notes per lesson (Podcast Lab day, Research Lab day,
// Bloodwork lesson), saved in this browser under one localStorage key.
// A note keeps its formatted HTML (sanitised on load) plus where it came
// from, so /notes can list every note and export them as Markdown.
// Move to Supabase with the rest of progress once it's set up (TODO.md).
// ─────────────────────────────────────────────────────────────

export interface NoteRecord {
  html: string;
  /** e.g. "Podcast Lab" */
  course: string;
  /** e.g. "Day 3 · The Human Skills of Nutrition Coaching" */
  title: string;
  /** Link back to the lesson */
  href: string;
  createdAt: number;
  updatedAt: number;
}

export interface NotesStore { notes: Record<string, NoteRecord>; v: 1 }

export const NOTES_KEY = "payark-notes-v1";
const EMPTY: NotesStore = { notes: {}, v: 1 };

let cache: NotesStore | null = null;
const listeners = new Set<() => void>();

function read(): NotesStore {
  if (cache) return cache;
  let s = EMPTY;
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    if (raw) s = { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    // Unreadable or blocked storage: start fresh.
  }
  cache = s;
  return s;
}

function write(next: NotesStore) {
  cache = next;
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked or full: kept for this visit only.
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === NOTES_KEY) { cache = null; l(); }
  };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
}

/** True when the note has any visible text (an empty editor leaves tags like <p><br></p>). */
export const hasText = (html: string) => html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim().length > 0;

/** The saved note, read straight from storage (safe to call in an effect). */
export const readNote = (key: string): NoteRecord | undefined => read().notes[key];

export function useNotes() {
  const store = useSyncExternalStore(subscribe, read, () => EMPTY);
  const saveNote = useCallback((key: string, html: string, meta: Pick<NoteRecord, "course" | "title" | "href">) => {
    const s = read();
    const prev = s.notes[key];
    const notes = { ...s.notes };
    if (!hasText(html)) delete notes[key];
    else notes[key] = { ...meta, html, createdAt: prev?.createdAt ?? Date.now(), updatedAt: Date.now() };
    write({ ...s, notes });
  }, []);
  const replaceAll = useCallback((next: NotesStore) => write({ ...EMPTY, ...next }), []);
  return { store, saveNote, replaceAll };
}

// ── A small on/off setting remembered in this browser ──

const flagListeners = new Set<() => void>();
export function useLocalFlag(key: string, fallback: boolean): [boolean, (v: boolean) => void] {
  const value = useSyncExternalStore(
    (l) => { flagListeners.add(l); return () => { flagListeners.delete(l); }; },
    () => {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : v === "1";
      } catch {
        return fallback;
      }
    },
    () => fallback,
  );
  const set = useCallback((v: boolean) => {
    try { localStorage.setItem(key, v ? "1" : "0"); } catch { /* blocked: this visit only */ }
    flagListeners.forEach((l) => l());
  }, [key]);
  return [value, set];
}

// ── Sanitising: only the formatting the editor makes is kept ──

const ALLOWED = new Set(["P", "DIV", "BR", "OL", "UL", "LI", "H3", "H4", "BLOCKQUOTE", "B", "STRONG", "I", "EM", "U", "S", "CODE", "HR"]);

export function sanitizeNoteHtml(html: string): string {
  if (typeof window === "undefined") return "";
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const root = doc.body.firstElementChild as HTMLElement | null;
  if (!root) return "";
  const clean = (el: Element) => {
    for (const child of Array.from(el.children)) {
      if (!ALLOWED.has(child.tagName)) {
        // Keep the text, drop the tag.
        child.replaceWith(...Array.from(child.childNodes));
        continue;
      }
      for (const a of Array.from(child.attributes)) {
        const keep =
          (child.tagName === "UL" && a.name === "class" && a.value === "checklist") ||
          (child.tagName === "LI" && a.name === "data-checked") ||
          (child.tagName === "OL" && a.name === "start" && /^\d+$/.test(a.value));
        if (!keep) child.removeAttribute(a.name);
      }
      clean(child);
    }
  };
  // Run twice: unwrapping a tag can bring its children up a level.
  clean(root);
  clean(root);
  return root.innerHTML;
}

// ── Markdown export ──

function inlineMd(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return (node.textContent ?? "").replace(/ /g, " ");
  if (!(node instanceof HTMLElement)) return "";
  const inner = Array.from(node.childNodes).map(inlineMd).join("");
  switch (node.tagName) {
    case "B": case "STRONG": return inner.trim() ? `**${inner}**` : inner;
    case "I": case "EM": return inner.trim() ? `*${inner}*` : inner;
    case "S": return inner.trim() ? `~~${inner}~~` : inner;
    case "CODE": return `\`${inner}\``;
    case "BR": return "\n";
    default: return inner;
  }
}

function blockMd(el: Element, depth = 0): string[] {
  const out: string[] = [];
  for (const node of Array.from(el.childNodes)) {
    if (node.nodeType === Node.TEXT_NODE) {
      const t = (node.textContent ?? "").trim();
      if (t) out.push(t);
      continue;
    }
    if (!(node instanceof HTMLElement)) continue;
    const pad = "  ".repeat(depth);
    switch (node.tagName) {
      case "H3": out.push(`### ${inlineMd(node).trim()}`); break;
      case "H4": out.push(`#### ${inlineMd(node).trim()}`); break;
      case "BLOCKQUOTE": out.push(inlineMd(node).trim().split("\n").map((l) => `> ${l}`).join("\n")); break;
      case "HR": out.push("---"); break;
      case "OL": case "UL": {
        const check = node.classList.contains("checklist");
        let n = Number(node.getAttribute("start") ?? 1);
        for (const li of Array.from(node.children)) {
          if (li.tagName === "OL" || li.tagName === "UL") {
            // Chrome's indent puts a nested list straight inside the parent list.
            const wrap = document.createElement("div");
            wrap.appendChild(li.cloneNode(true));
            out.push(...blockMd(wrap, depth + 1));
            continue;
          }
          const text = Array.from(li.childNodes).filter((c) => !(c instanceof HTMLElement && (c.tagName === "OL" || c.tagName === "UL"))).map(inlineMd).join("").trim();
          const mark = node.tagName === "OL" ? `${n++}.` : check ? (li.getAttribute("data-checked") === "true" ? "- [x]" : "- [ ]") : "-";
          out.push(`${pad}${mark} ${text}`);
          for (const sub of Array.from(li.children)) if (sub.tagName === "OL" || sub.tagName === "UL") {
            const wrap = document.createElement("div");
            wrap.appendChild(sub.cloneNode(true));
            out.push(...blockMd(wrap, depth + 1));
          }
        }
        break;
      }
      default: {
        const t = inlineMd(node).trim();
        if (t) out.push(t);
      }
    }
  }
  return out;
}

export function noteToMarkdown(html: string): string {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const root = doc.body.firstElementChild;
  if (!root) return "";
  // Keep list items together; blank line between other blocks.
  const lines = blockMd(root);
  return lines.reduce((acc, l, i) => {
    if (i === 0) return l;
    const listy = (s: string) => /^\s*(\d+\.|-)\s/.test(s);
    return acc + (listy(l) && listy(lines[i - 1]) ? "\n" : "\n\n") + l;
  }, "");
}

export function allNotesMarkdown(store: NotesStore): string {
  const out = ["# My notes · PayArk Academy", "", `Exported ${new Date().toLocaleString()}`, ""];
  const byCourse = new Map<string, [string, NoteRecord][]>();
  for (const [k, n] of Object.entries(store.notes)) {
    if (!byCourse.has(n.course)) byCourse.set(n.course, []);
    byCourse.get(n.course)!.push([k, n]);
  }
  for (const [course, list] of byCourse) {
    out.push(`## ${course}`, "");
    for (const [, n] of list.sort((a, b) => a[1].createdAt - b[1].createdAt)) {
      out.push(`### ${n.title}`, `*Last edited ${new Date(n.updatedAt).toLocaleString()}*`, "", noteToMarkdown(n.html), "");
    }
  }
  return out.join("\n");
}

export function download(name: string, text: string, type = "text/markdown") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ── Adding to a note from elsewhere (Ask Claude: "To My notes") ──

export const NOTES_APPEND_EVENT = "payark-notes-append";
export interface NotesAppendDetail { key: string; html: string; handled: boolean }

/**
 * Add HTML to the end of a note. If that note's editor is open on the page, it
 * takes the text itself (so nothing typed there is overwritten); otherwise the
 * stored note is updated directly.
 */
export function appendToNote(key: string, html: string, meta: Pick<NoteRecord, "course" | "title" | "href">) {
  const detail: NotesAppendDetail = { key, html, handled: false };
  window.dispatchEvent(new CustomEvent(NOTES_APPEND_EVENT, { detail }));
  if (detail.handled) return;
  const s = read();
  const prev = s.notes[key];
  const next = (prev?.html ?? "") + sanitizeNoteHtml(html);
  write({ ...s, notes: { ...s.notes, [key]: { ...(prev ?? meta), html: next, createdAt: prev?.createdAt ?? Date.now(), updatedAt: Date.now() } } });
}
