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

export default function ChatPanel({ endpoint, payload, chat, onChat, starters, intro, draft, placeholder }: {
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
      <div className="rl-chat">
        {chat.length === 0 && !streaming && (
          <div className="row wrap" style={{ gap: 8 }}>
            {starters.map((s) => <button key={s} type="button" className="btn small" onClick={() => send(s)} disabled={busy}>{s}</button>)}
          </div>
        )}
        {chat.map((c, i) => (
          <div key={i} className={`rl-msg ${c.role}`}>
            <span className="label">{c.role === "user" ? "You" : "Claude"} <span className="faint" style={{ textTransform: "none", letterSpacing: 0, fontWeight: 400 }}>· {new Date(c.ts).toLocaleString()}</span></span>
            {c.role === "assistant" ? <Md text={c.content} /> : <p style={{ whiteSpace: "pre-wrap" }}>{c.content}</p>}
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
