"use client";

import { useEffect, useRef, useState } from "react";
import type { ChatMessage } from "@/lib/bloodwork-progress";
import Md from "@/components/research/Md";

// ─────────────────────────────────────────────────────────────
// "Discuss" chat for Bloodwork, built like Research Lab's Discuss tab:
// - same passcode, stored under the same key, so it's asked once for both
// - the reply streams in; the conversation is saved with the lesson
// - if a send fails, the question comes back out of the saved chat and
//   into the box
// The server builds the prompt from its own copy of the lesson; this
// component only sends which lesson, the picks and the conversation.
// ─────────────────────────────────────────────────────────────

const PASSCODE_KEY = "payark-research-chat-pass";

export default function ChatPanel({ endpoint, payload, chat, onChat, starters, intro, draft, placeholder, annotate = false, onToNotes }: {
  endpoint: string;
  /** Extra JSON sent with every message (which lesson, picks, checked), or a function read at send time */
  payload: Record<string, unknown> | (() => Record<string, unknown>);
  chat: ChatMessage[];
  onChat: (fn: (c: ChatMessage[]) => ChatMessage[]) => void;
  starters: string[];
  intro: string;
  /** Text to put in the box (e.g. the words he highlighted); a new `n` puts it in again */
  draft?: { text: string; n: number };
  placeholder?: string;
  /** Show the answer tools: mark important, own note, highlight, send to My notes */
  annotate?: boolean;
  /** Where "To My notes" sends text (plain text; `from` says what it is) */
  onToNotes?: (text: string, from: "answer" | "highlight") => void;
}) {
  const [pass, setPass] = useState("");
  const [passInput, setPassInput] = useState("");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [streaming, setStreaming] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { setPass(localStorage.getItem(PASSCODE_KEY) ?? ""); } catch { /* storage blocked */ }
  }, []);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [chat.length, streaming]);

  // ── Highlights and the selection toolbar (annotate mode) ──
  const chatRef = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState<{ i: number; text: string; x: number; y: number } | null>(null);
  const clearSel = () => { setSel(null); window.getSelection()?.removeAllRanges(); };
  const onSelect = () => {
    if (!annotate) return;
    setTimeout(() => {
      const s = window.getSelection();
      const text = s?.toString().trim() ?? "";
      if (!s || s.rangeCount === 0 || text.length < 2) { setSel(null); return; }
      const box = (n: Node | null) => (n instanceof Element ? n : n?.parentElement)?.closest<HTMLElement>("[data-msg]");
      const a = box(s.anchorNode), b = box(s.focusNode);
      if (!a || a !== b || !a.classList.contains("assistant") || !chatRef.current?.contains(a)) { setSel(null); return; }
      const r = s.getRangeAt(0).getBoundingClientRect();
      setSel({ i: Number(a.dataset.msg), text: text.slice(0, 2000), x: Math.max(8, Math.min(r.left, window.innerWidth - 220)), y: Math.max(8, r.top - 40) });
    }, 0);
  };
  useEffect(() => {
    if (!sel) return;
    const off = (e: Event) => { if (!(e.target as Element)?.closest?.(".ask-seltools")) setSel(null); };
    document.addEventListener("scroll", off, true);
    return () => document.removeEventListener("scroll", off, true);
  }, [sel]);
  // Paint saved highlights with the browser's highlight API: no change to the answer's own markup.
  useEffect(() => {
    const reg = (globalThis as { CSS?: { highlights?: Map<string, unknown> } }).CSS?.highlights;
    const HL = (globalThis as { Highlight?: new (...r: Range[]) => unknown }).Highlight;
    const root = chatRef.current;
    if (!annotate || !reg || !HL || !root) return;
    const ranges: Range[] = [];
    chat.forEach((c, i) => {
      if (!c.marks?.length) return;
      const el = root.querySelector<HTMLElement>(`[data-msg="${i}"] .ask-msg-body`);
      if (el) c.marks.forEach((m) => { const r = findRange(el, m); if (r) ranges.push(r); });
    });
    reg.set("ask-mark", new HL(...ranges));
    return () => { reg.delete("ask-mark"); };
  });
  useEffect(() => { if (draft?.text) setInput(draft.text); }, [draft?.text, draft?.n]);

  const savePass = () => {
    try { localStorage.setItem(PASSCODE_KEY, passInput); } catch { /* storage blocked */ }
    setPass(passInput);
    setError("");
  };

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    const userMsg: ChatMessage = { role: "user", content: q, ts: Date.now() };
    const history = [...chat, userMsg];
    onChat((c) => [...c, userMsg]);
    setInput("");
    setBusy(true);
    setError("");
    setStreaming("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...(typeof payload === "function" ? payload() : payload), passcode: pass, messages: history.map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok || !res.body) {
        const msg = await res.text();
        if (res.status === 401) { setPass(""); try { localStorage.removeItem(PASSCODE_KEY); } catch { /* */ } }
        throw new Error(msg || `Error ${res.status}`);
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let full = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        full += dec.decode(value, { stream: true });
        setStreaming(full);
      }
      onChat((c) => [...c, { role: "assistant", content: full || "(No reply.)", ts: Date.now() }]);
    } catch (e) {
      // Take the unanswered question back out of the saved chat and put it back in the box.
      onChat((c) => c.filter((m) => m.ts !== userMsg.ts));
      setInput(q);
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setStreaming("");
      setBusy(false);
    }
  };

  if (!pass) {
    return (
      <div className="card pad stack" style={{ gap: 10, maxWidth: 520 }}>
        <b>Enter the chat passcode</b>
        <p className="muted" style={{ fontSize: 14 }}>The same passcode as Research Lab&apos;s Discuss tab (RESEARCH_CHAT_PASSCODE in Vercel). It stops anyone else who finds the site from using your API key. Asked once per browser.</p>
        {error && <div className="notice">{error}</div>}
        <div className="row">
          <input className="rl-input grow" type="password" value={passInput} onChange={(e) => setPassInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && savePass()} aria-label="Passcode" />
          <button type="button" className="btn primary" onClick={savePass} disabled={!passInput}>Save</button>
        </div>
      </div>
    );
  }

  return (
    <div className="stack" style={{ gap: 12 }}>
      <p className="muted" style={{ fontSize: 14 }}>{intro}</p>
      {/* The build's CSS parser doesn't know ::highlight yet, so this one rule lives here. */}
      {annotate && <style>{"::highlight(ask-mark){background-color:#fde047;color:#111}"}</style>}
      <div className="rl-chat" ref={chatRef} onMouseUp={onSelect} onTouchEnd={onSelect}>
        {chat.length === 0 && !streaming && (
          <div className="row wrap" style={{ gap: 8 }}>
            {starters.map((s) => <button key={s} type="button" className="btn small" onClick={() => send(s)} disabled={busy}>{s}</button>)}
          </div>
        )}
        {chat.map((c, i) => (
          <div key={i} className={`rl-msg ${c.role}${c.star ? " starred" : ""}`} data-msg={i}>
            <span className="label">{c.role === "user" ? "You" : "Claude"} <span className="faint" style={{ textTransform: "none", letterSpacing: 0, fontWeight: 400 }}>· {new Date(c.ts).toLocaleString()}</span>{c.star && <span aria-label="Marked important"> ★</span>}</span>
            <div className="ask-msg-body">{c.role === "assistant" ? <Md text={c.content} /> : <p style={{ whiteSpace: "pre-wrap" }}>{c.content}</p>}</div>
            {annotate && c.role === "assistant" && (
              <MsgTools
                c={c}
                patch={(p) => onChat((all) => all.map((m, j) => (j === i ? { ...m, ...p } : m)))}
                toNotes={onToNotes ? () => onToNotes(c.content, "answer") : undefined}
              />
            )}
          </div>
        ))}
        {(busy || streaming) && (
          <div className="rl-msg assistant">
            <span className="label">Claude</span>
            {streaming ? <Md text={streaming} /> : <p className="faint">Thinking…</p>}
          </div>
        )}
        <div ref={endRef} />
      </div>
      {sel && (
        <div className="ask-seltools" style={{ left: sel.x, top: sel.y }} data-no-voice>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { onChat((all) => all.map((m, j) => (j === sel.i ? { ...m, marks: [...(m.marks ?? []), sel.text] } : m))); clearSel(); }}>🖍 Highlight</button>
          {onToNotes && <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { onToNotes(sel.text, "highlight"); clearSel(); }}>➜ My notes</button>}
        </div>
      )}
      {error && <div className="notice">{error}</div>}
      <div className="row" style={{ alignItems: "flex-end" }}>
        <textarea
          className="rl-input grow"
          rows={2}
          placeholder={placeholder ?? "Ask anything about this lesson…  (Enter to send, Shift+Enter for a new line)"}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
          aria-label="Your question"
        />
        <button type="button" className="btn primary" onClick={() => send(input)} disabled={busy || !input.trim()}>Send</button>
      </div>
    </div>
  );
}

/** A DOM range covering `needle` inside `root`, matching while ignoring spaces and line breaks. */
function findRange(root: HTMLElement, needle: string): Range | null {
  const want = needle.replace(/\s+/g, "");
  if (!want) return null;
  const chars: { node: Text; off: number }[] = [];
  let flat = "";
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode() as Text | null; n; n = walk.nextNode() as Text | null) {
    const t = n.data;
    for (let k = 0; k < t.length; k++) if (!/\s/.test(t[k])) { chars.push({ node: n, off: k }); flat += t[k]; }
  }
  const at = flat.indexOf(want);
  if (at < 0) return null;
  const first = chars[at], last = chars[at + want.length - 1];
  const r = document.createRange();
  r.setStart(first.node, first.off);
  r.setEnd(last.node, last.off + 1);
  return r;
}

/** Under each answer: important, a note of your own, send to My notes, and the list of highlights. */
function MsgTools({ c, patch, toNotes }: { c: ChatMessage; patch: (p: Partial<ChatMessage>) => void; toNotes?: () => void }) {
  const [noteOpen, setNoteOpen] = useState(!!c.note);
  const [sent, setSent] = useState(false);
  return (
    <div className="ask-tools stack" style={{ gap: 6 }}>
      <div className="row wrap" style={{ gap: 6 }}>
        <button type="button" className={`btn small${c.star ? " on" : ""}`} aria-pressed={!!c.star} onClick={() => patch({ star: !c.star })}>{c.star ? "★ Important" : "☆ Mark important"}</button>
        <button type="button" className="btn small" onClick={() => setNoteOpen((v) => !v)}>✎ {c.note ? "My note" : "Add note"}</button>
        {toNotes && <button type="button" className="btn small" onClick={() => { toNotes(); setSent(true); setTimeout(() => setSent(false), 2000); }}>{sent ? "✓ Added" : "➜ To My notes"}</button>}
      </div>
      {noteOpen && (
        <textarea className="rl-input" rows={2} placeholder="Your note on this answer…" value={c.note ?? ""} onChange={(e) => patch({ note: e.target.value })} />
      )}
      {!!c.marks?.length && (
        <div className="row wrap" style={{ gap: 6 }}>
          <span className="faint" style={{ fontSize: 12 }}>Highlights:</span>
          {c.marks.map((m, k) => (
            <span key={k} className="ask-markchip">
              {m.length > 60 ? m.slice(0, 57) + "…" : m}
              <button type="button" aria-label="Remove highlight" onClick={() => patch({ marks: c.marks!.filter((_, j) => j !== k) })}>×</button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
