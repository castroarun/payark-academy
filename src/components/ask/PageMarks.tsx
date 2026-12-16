"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { appendToNote } from "@/lib/notes";
import { ASK_OPEN_EVENT, noteFor, toNoteHtml, type AskCourse } from "@/lib/ask-notes";

// ─────────────────────────────────────────────────────────────
// Highlight text on the page itself (Arun, 16 Dec: "the same features even for
// the text on the page, not just the chat window"). On every Research Lab and
// Bloodwork page: select words in the page → a small bar offers Highlight,
// To My notes, and Ask Claude. Click a highlight to remove it.
// Highlights are painted with the browser's CSS Highlight API, so the page's own
// markup is never changed, and they're re-found when you switch tabs or steps.
// Saved per page in localStorage under MARKS_KEY.
// ─────────────────────────────────────────────────────────────

const MARKS_KEY = "payark-highlights-v1";

interface Mark { text: string; before: string; at: number }
type MarkStore = Record<string, Mark[]>;

function loadMarks(): MarkStore {
  try { return JSON.parse(localStorage.getItem(MARKS_KEY) ?? "{}") as MarkStore; } catch { return {}; }
}
function saveMarks(s: MarkStore) {
  try { localStorage.setItem(MARKS_KEY, JSON.stringify(s)); } catch { /* blocked or full */ }
}

/** Places a selection or highlight can live: the page's main text, not boxes you type in. */
function inPageText(n: Node | null): boolean {
  const el = n instanceof Element ? n : n?.parentElement;
  if (!el) return false;
  if (!el.closest("main")) return false;
  if (el.closest("textarea, input, [contenteditable=true], .ask-panel, button")) return false;
  return true;
}

/** All the non-space characters in <main>, with where each one sits. */
function flatten(root: HTMLElement) {
  const chars: { node: Text; off: number }[] = [];
  let flat = "";
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (inPageText(n) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  for (let n = walk.nextNode() as Text | null; n; n = walk.nextNode() as Text | null) {
    const t = n.data;
    for (let k = 0; k < t.length; k++) if (!/\s/.test(t[k])) { chars.push({ node: n, off: k }); flat += t[k]; }
  }
  return { chars, flat };
}

const squash = (t: string) => t.replace(/\s+/g, "");

function rangeFor(f: ReturnType<typeof flatten>, m: Mark): Range | null {
  const want = squash(m.text);
  if (!want) return null;
  let pick = -1;
  for (let at = f.flat.indexOf(want); at >= 0; at = f.flat.indexOf(want, at + 1)) {
    if (pick < 0) pick = at;
    if (m.before && f.flat.slice(Math.max(0, at - m.before.length), at) === m.before) { pick = at; break; }
  }
  if (pick < 0) return null;
  const a = f.chars[pick], b = f.chars[pick + want.length - 1];
  const r = document.createRange();
  r.setStart(a.node, a.off);
  r.setEnd(b.node, b.off + 1);
  return r;
}

type Bar =
  | { kind: "new"; text: string; before: string; x: number; y: number }
  | { kind: "existing"; index: number; text: string; x: number; y: number };

export default function PageMarks({ course }: { course: AskCourse }) {
  const path = usePathname();
  const [store, setStore] = useState<MarkStore>(() => (typeof window === "undefined" ? {} : loadMarks()));
  const [bar, setBar] = useState<Bar | null>(null);
  const [flash, setFlash] = useState("");
  const painted = useRef<{ range: Range; index: number }[]>([]);
  const marks = useMemo(() => store[path] ?? [], [store, path]);

  const update = useCallback((fn: (m: Mark[]) => Mark[]) => {
    setStore((s) => {
      const list = fn(s[path] ?? []);
      const next = { ...s };
      if (list.length) next[path] = list; else delete next[path];
      saveMarks(next);
      return next;
    });
  }, [path]);

  // Paint the highlights, and again whenever the page content changes (tabs, steps, lazy text).
  useEffect(() => {
    const reg = (globalThis as { CSS?: { highlights?: Map<string, unknown> } }).CSS?.highlights;
    const HL = (globalThis as { Highlight?: new (...r: Range[]) => unknown }).Highlight;
    const main = document.querySelector("main");
    if (!reg || !HL || !main) return;
    let t: ReturnType<typeof setTimeout> | null = null;
    const paint = () => {
      const f = flatten(main as HTMLElement);
      const found: { range: Range; index: number }[] = [];
      marks.forEach((m, index) => { const range = rangeFor(f, m); if (range) found.push({ range, index }); });
      painted.current = found;
      reg.set("page-mark", new HL(...found.map((x) => x.range)));
    };
    paint();
    const mo = new MutationObserver(() => { if (t) clearTimeout(t); t = setTimeout(paint, 150); });
    mo.observe(main, { childList: true, subtree: true, characterData: true });
    return () => { mo.disconnect(); if (t) clearTimeout(t); reg.delete("page-mark"); };
  }, [marks]);

  // Selecting text shows the bar; clicking a highlight offers to remove it.
  useEffect(() => {
    const onUp = (e: MouseEvent | TouchEvent) => {
      if ((e.target as Element)?.closest?.(".page-marks-bar")) return;
      setTimeout(() => {
        const s = window.getSelection();
        const text = s?.toString().trim() ?? "";
        if (s && s.rangeCount && text.length >= 2 && inPageText(s.anchorNode) && inPageText(s.focusNode)) {
          const range = s.getRangeAt(0);
          const r = range.getBoundingClientRect();
          // A few characters before the selection, to tell apart the same words used twice.
          const pre = document.createRange();
          const main = document.querySelector("main");
          if (main) { pre.setStart(main, 0); pre.setEnd(range.startContainer, range.startOffset); }
          const before = squash(pre.toString()).slice(-24);
          setBar({ kind: "new", text: text.slice(0, 3000), before, x: clampX(r.left), y: Math.max(8, r.top - 44) });
          return;
        }
        // A plain click: on a highlight?
        if ("clientX" in e && painted.current.length) {
          const hit = painted.current.find(({ range }) => Array.from(range.getClientRects()).some((b) => e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom));
          if (hit) { setBar({ kind: "existing", index: hit.index, text: marks[hit.index]?.text ?? "", x: clampX(e.clientX - 60), y: Math.max(8, e.clientY - 48) }); return; }
        }
        setBar(null);
      }, 0);
    };
    const onScroll = () => setBar(null);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchend", onUp);
    window.addEventListener("scroll", onScroll, true);
    return () => { document.removeEventListener("mouseup", onUp); document.removeEventListener("touchend", onUp); window.removeEventListener("scroll", onScroll, true); };
  }, [marks]);

  useEffect(() => { if (!flash) return; const t = setTimeout(() => setFlash(""), 1800); return () => clearTimeout(t); }, [flash]);

  const done = (msg: string) => { setBar(null); window.getSelection()?.removeAllRanges(); setFlash(msg); };
  const toNotes = (text: string) => {
    const n = noteFor(path, course);
    appendToNote(n.key, toNoteHtml(text, "page"), { course: n.course, title: document.title.replace(/ — PayArk Academy$/, ""), href: path });
    done("Added to My notes");
  };

  return (
    <>
      <style>{"::highlight(page-mark){background-color:#fde047;color:#111}"}</style>
      {bar && (
        <div className="ask-seltools page-marks-bar" style={{ left: bar.x, top: bar.y }} data-no-voice>
          {bar.kind === "new" ? (
            <>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { update((m) => [...m, { text: bar.text, before: bar.before, at: Date.now() }]); done("Highlighted"); }}>🖍 Highlight</button>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => toNotes(bar.text)}>➜ My notes</button>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { window.dispatchEvent(new CustomEvent(ASK_OPEN_EVENT, { detail: bar.text.slice(0, 1500) })); done(""); }}>? Ask Claude</button>
            </>
          ) : (
            <>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { update((m) => m.filter((_, i) => i !== bar.index)); done("Highlight removed"); }}>✕ Remove highlight</button>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => toNotes(bar.text)}>➜ My notes</button>
            </>
          )}
        </div>
      )}
      {flash && <div className="page-marks-flash" role="status">{flash}</div>}
    </>
  );
}

const clampX = (x: number) => Math.max(8, Math.min(x, (typeof window === "undefined" ? 1200 : window.innerWidth) - 330));
