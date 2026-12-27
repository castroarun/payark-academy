"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import ChatPanel from "@/components/bloodwork/ChatPanel";
import type { ChatMessage } from "@/lib/bloodwork-progress";
import { appendToNote } from "@/lib/notes";
import { ASK_OPEN_EVENT, noteFor, toNoteHtml, type AskCourse } from "@/lib/ask-notes";

// ─────────────────────────────────────────────────────────────
// "Ask Claude" on every page of Research Lab and Bloodwork (Arun, 15 Dec:
// "discuss should be available across all pages, not only the last one").
// A floating button opens a side panel (full screen on a phone). Claude sees
// what is on the page right now (the text of <main>, read when you send) and
// any words you highlighted before opening it.
// Each page keeps its own conversation in localStorage under ASK_KEY
// (path → messages). The Discuss tabs on day and lesson pages are separate
// and unchanged.
// ─────────────────────────────────────────────────────────────

const ASK_KEY = "payark-ask-v1";
const MAX_PAGE = 60_000; // long enough for a whole Research Lab paper + study (27 Dec 2026)
const WIDTH_KEY = "payark-ask-width";
const MIN_W = 360;


type Store = Record<string, ChatMessage[]>;

function load(): Store {
  try { return JSON.parse(localStorage.getItem(ASK_KEY) ?? "{}") as Store; } catch { return {}; }
}
function save(s: Store) {
  try { localStorage.setItem(ASK_KEY, JSON.stringify(s)); } catch { /* storage full or blocked */ }
}

/** The visible text of the page's main area, tidied and capped. */
function pageText(): string {
  const main = document.querySelector("main");
  const text = (main as HTMLElement | null)?.innerText ?? "";
  return text.replace(/\n{3,}/g, "\n\n").trim().slice(0, MAX_PAGE);
}

function selectedText(): string {
  const sel = typeof window !== "undefined" ? window.getSelection()?.toString().trim() ?? "" : "";
  return sel.slice(0, 1500);
}

export default function AskClaude({ course }: { course: AskCourse }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  // Read once on the client. Nothing from it is drawn until the panel opens, so server and client markup match.
  const [store, setStore] = useState<Store>(() => (typeof window === "undefined" ? {} : load()));
  const [draft, setDraft] = useState<{ text: string; n: number }>({ text: "", n: 0 });
  const selRef = useRef("");
  // Panel width: drag the left edge, or Wide/Narrow. Remembered in this browser.
  const [width, setWidth] = useState<number>(() => {
    if (typeof window === "undefined") return 460;
    const v = Number(localStorage.getItem(WIDTH_KEY));
    return v >= MIN_W ? v : 460;
  });
  const setW = (w: number) => {
    const max = Math.max(MIN_W, window.innerWidth - 40);
    const next = Math.round(Math.min(max, Math.max(MIN_W, w)));
    setWidth(next);
    try { localStorage.setItem(WIDTH_KEY, String(next)); } catch { /* blocked */ }
  };
  const wide = typeof window !== "undefined" && width >= Math.min(900, window.innerWidth - 40);
  const startDrag = (e: React.PointerEvent) => {
    e.preventDefault();
    const move = (ev: PointerEvent) => setW(window.innerWidth - ev.clientX);
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); document.body.style.userSelect = ""; };
    document.body.style.userSelect = "none";
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const toNotes = (text: string, from: "answer" | "highlight") => {
    const n = noteFor(path, course);
    appendToNote(n.key, toNoteHtml(text, from), { course: n.course, title: document.title.replace(/ — PayArk Academy$/, ""), href: path });
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const chat = store[path] ?? [];
  const onChat = useCallback((fn: (c: ChatMessage[]) => ChatMessage[]) => {
    setStore((s) => {
      const next = { ...s, [path]: fn(s[path] ?? []) };
      save(next);
      return next;
    });
  }, [path]);

  // "Ask Claude" from the page-highlight bar opens the panel with the words already in the box.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      if (text) setDraft((d) => ({ text: `Explain this in simple words: "${text}"`, n: d.n + 1 }));
      setOpen(true);
    };
    window.addEventListener(ASK_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(ASK_OPEN_EVENT, onOpen);
  }, []);

  const openPanel = () => {
    const sel = selRef.current || selectedText();
    selRef.current = "";
    if (sel) setDraft((d) => ({ text: `Explain this in simple words: "${sel}"`, n: d.n + 1 }));
    setOpen(true);
  };

  const clear = () => {
    setStore((s) => {
      const next = { ...s };
      delete next[path];
      save(next);
      return next;
    });
  };

  const payload = () => ({ course, path, title: document.title, pageText: pageText() });

  return (
    <>
      {!open && (
        <button
          type="button"
          className="ask-fab"
          // Read the highlighted words before the click can clear them.
          onPointerDown={() => { selRef.current = selectedText(); }}
          onClick={openPanel}
          aria-label="Ask Claude about this page"
        >
          <span aria-hidden>?</span> Ask Claude
        </button>
      )}
      {open && (
        <aside className="ask-panel" role="dialog" aria-label="Ask Claude about this page" style={{ width: `min(${width}px, 100vw)` }}>
          <div className="ask-resize" onPointerDown={startDrag} title="Drag to resize" aria-hidden />
          <div className="ask-head">
            <div className="stack" style={{ gap: 2 }}>
              <b>Ask Claude</b>
              <span className="faint" style={{ fontSize: 12 }}>About this page. Questions, answers, stars and notes are saved here, per page.</span>
            </div>
            <div className="row" style={{ gap: 6 }}>
              <button type="button" className="btn small ask-widebtn" onClick={() => setW(wide ? 460 : 900)} title={wide ? "Make the panel narrower" : "Make the panel wider"}>{wide ? "⇥ Narrow" : "⇤ Wide"}</button>
              {chat.length > 0 && <button type="button" className="btn small" onClick={() => { if (window.confirm("Start a new chat? This page's saved questions, answers, stars and notes will be cleared.")) clear(); }}>New chat</button>}
              <button type="button" className="btn small" onClick={() => setOpen(false)} aria-label="Close">✕</button>
            </div>
          </div>
          <div className="ask-body">
            <ChatPanel
              endpoint="/api/ask"
              payload={payload}
              chat={chat}
              onChat={onChat}
              draft={draft}
              annotate
              onToNotes={toNotes}
              placeholder="Ask about this page…"
              intro="Claude sees what's on this page right now, including the tab or step you're on. Tips: highlight words on the page before pressing Ask Claude to ask about them. Under each answer you can mark it important, add a note or send it to My notes; select words in an answer to highlight them."
              starters={["Explain this page in simpler words", "Give me an everyday example", "What should I remember from this?"]}
            />
          </div>
        </aside>
      )}
    </>
  );
}
