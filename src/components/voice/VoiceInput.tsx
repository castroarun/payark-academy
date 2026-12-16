"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { tidyDictation } from "@/lib/dictation";

// ─────────────────────────────────────────────────────────────
// Voice typing for every text box in the app (Arun, 16 Dec).
// Click into any textarea, text input or rich-text box (My notes) and a mic
// button appears at its bottom-right corner. Click it and speak: each finished
// phrase is cleaned (fillers and stutters removed, "full stop" → ".") and typed
// where the cursor is, through the browser's own insertText so React state,
// autosave and undo all keep working. Click again (or leave the box) to stop.
// Uses the browser's speech recognition (Chrome, Edge, Safari); in browsers
// without it the button doesn't appear. Chrome and Edge send the audio to
// Google / Microsoft to turn it into text.
// ─────────────────────────────────────────────────────────────

type Rec = {
  lang: string; continuous: boolean; interimResults: boolean;
  start(): void; stop(): void; abort(): void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
};
type RecCtor = new () => Rec;

const TEXT_INPUT_TYPES = new Set(["text", "search", "url", "email", ""]);

function isTypable(el: Element | null): el is HTMLElement {
  if (!el || !(el instanceof HTMLElement)) return false;
  if (el.closest("[data-no-voice]")) return false;
  if (el instanceof HTMLTextAreaElement) return !el.readOnly && !el.disabled;
  if (el instanceof HTMLInputElement) return TEXT_INPUT_TYPES.has(el.type) && !el.readOnly && !el.disabled;
  return el.isContentEditable;
}

/** Text just before the cursor, so the clean-up knows about spacing and capitals. */
function textBefore(el: HTMLElement): string {
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) {
    return el.value.slice(0, el.selectionStart ?? el.value.length).slice(-80);
  }
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) return "";
  const r = sel.getRangeAt(0).cloneRange();
  r.collapse(true);
  r.setStart(el, 0);
  return r.toString().slice(-80);
}

function insert(el: HTMLElement, text: string) {
  el.focus();
  // insertText fires a normal input event: React onChange, autosave and undo all work.
  if (document.execCommand("insertText", false, text)) return;
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const next = el.value.slice(0, start) + text + el.value.slice(end);
    Object.getOwnPropertyDescriptor(proto, "value")?.set?.call(el, next);
    el.setSelectionRange(start + text.length, start + text.length);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }
}

export default function VoiceInput() {
  // Read once in the browser. Nothing is drawn until a box has focus, so server and client markup match.
  const [Ctor] = useState<RecCtor | null>(() => {
    if (typeof window === "undefined") return null;
    const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor };
    return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
  });
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState("");
  const recRef = useRef<Rec | null>(null);
  const wantRef = useRef(false);
  const targetRef = useRef<HTMLElement | null>(null);

  const stop = useCallback(() => {
    wantRef.current = false;
    recRef.current?.stop();
    setListening(false);
    setInterim("");
  }, []);

  // Track which text box has focus.
  useEffect(() => {
    if (!Ctor) return;
    const onFocus = (e: FocusEvent) => {
      const el = e.target as Element;
      if (isTypable(el)) { targetRef.current = el; setTarget(el); setError(""); }
    };
    const onBlur = (e: FocusEvent) => {
      // Focus moving to the mic itself is prevented, so a real blur means "done here".
      if (e.target === targetRef.current) {
        setTimeout(() => {
          if (document.activeElement !== targetRef.current) {
            stop();
            targetRef.current = null;
            setTarget(null);
          }
        }, 150);
      }
    };
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onBlur);
    return () => { document.removeEventListener("focusin", onFocus); document.removeEventListener("focusout", onBlur); };
  }, [Ctor, stop]);

  // Keep the button on the box's bottom-right corner.
  useEffect(() => {
    if (!target) return;
    let raf = 0;
    const place = () => {
      const r = target.getBoundingClientRect();
      const left = Math.min(r.right - 40, window.innerWidth - 44);
      const top = Math.min(r.bottom - 40, window.innerHeight - 44);
      setPos((p) => (p && p.left === left && p.top === top ? p : { left, top }));
      raf = requestAnimationFrame(place);
    };
    place();
    return () => cancelAnimationFrame(raf);
  }, [target]);

  useEffect(() => () => { wantRef.current = false; recRef.current?.abort(); }, []);

  const start = () => {
    if (!Ctor || !targetRef.current) return;
    const rec = new Ctor();
    rec.lang = "en-IN";
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) {
          const el = targetRef.current;
          if (el) {
            const text = tidyDictation(res[0].transcript, textBefore(el));
            if (text) insert(el, text);
          }
        } else live += res[0].transcript;
      }
      setInterim(live);
    };
    rec.onerror = (e) => {
      if (e.error === "no-speech" || e.error === "aborted") return;
      wantRef.current = false;
      setError(e.error === "not-allowed" || e.error === "service-not-allowed"
        ? "Microphone blocked. Allow it from the icon in the address bar, then try again."
        : "Voice typing stopped. Click the mic to try again.");
    };
    // The browser ends a session after a long pause; keep going until the user stops.
    rec.onend = () => {
      if (wantRef.current) { try { rec.start(); return; } catch { /* fall through */ } }
      setListening(false);
      setInterim("");
    };
    recRef.current = rec;
    wantRef.current = true;
    setError("");
    try { rec.start(); setListening(true); } catch { setError("Couldn't start the microphone."); }
  };

  if (!Ctor || !target || !pos) return null;

  const bubble = error || interim || (listening ? "Listening… say \"full stop\", \"comma\", \"new line\". Click to stop." : "");
  return (
    <div data-no-voice style={{ position: "fixed", left: pos.left, top: pos.top, zIndex: 80 }}>
      {bubble && (
        <div
          role="status"
          style={{
            position: "absolute", right: 0, top: 42, maxWidth: "min(360px, 80vw)", width: "max-content",
            padding: "6px 10px", borderRadius: 10, fontSize: 13, lineHeight: 1.35,
            background: error ? "#b42318" : "#1d2939", color: "#fff", boxShadow: "0 4px 14px rgba(0,0,0,.2)",
          }}
        >
          {bubble}
        </div>
      )}
      <button
        type="button"
        // Keep the cursor in the text box: don't let the click take focus.
        onMouseDown={(e) => e.preventDefault()}
        onPointerDown={(e) => e.preventDefault()}
        onClick={() => (listening ? stop() : start())}
        aria-pressed={listening}
        aria-label={listening ? "Stop voice typing" : "Voice typing: speak instead of typing"}
        title={listening ? "Stop voice typing" : "Speak instead of typing"}
        style={{
          width: 34, height: 34, borderRadius: "50%", border: 0, cursor: "pointer",
          display: "grid", placeItems: "center",
          background: listening ? "#d92d20" : "#344054", color: "#fff",
          boxShadow: listening ? "0 0 0 6px rgba(217,45,32,.25)" : "0 2px 8px rgba(0,0,0,.2)",
          transition: "box-shadow .2s",
        }}
      >
        {listening ? (
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><rect x="2" y="2" width="10" height="10" rx="2" fill="currentColor" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        )}
      </button>
    </div>
  );
}
