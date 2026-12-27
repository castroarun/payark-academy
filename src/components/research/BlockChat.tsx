"use client";

import { useState, useSyncExternalStore } from "react";
import Md from "./Md";

// ─────────────────────────────────────────────────────────────
// Ask Claude about one block of the paper (Arun, 27 Dec 2026): a collapsible chat under each study card.
// Every question and answer is kept in this browser, per day and block: localStorage "payark-research-blockchat-v1",
// { "<day>/<block>": [{ role, content, ts }] }. Uses /api/research/chat with the block's text as focus.
// ─────────────────────────────────────────────────────────────

const KEY = "payark-research-blockchat-v1";
const PASS = "payark-research-chat-pass";
type Msg = { role: "user" | "assistant"; content: string; ts: number };
type Store = Record<string, Msg[]>;

let cache: Store | null = null;
const subs = new Set<() => void>();
const read = (): Store => { if (cache) return cache; try { cache = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { cache = {}; } return cache!; };
const write = (s: Store) => { cache = s; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* full */ } subs.forEach((f) => f()); };
const EMPTY: Store = {};
function useStore() {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, read, () => EMPTY);
}

export default function BlockChat({ day, id, title, paper, study }: { day: number; id: string; title: string; paper: string; study: string }) {
  const store = useStore();
  const k = `${day}/${id}`;
  const log = store[k] ?? [];
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [live, setLive] = useState("");
  const [err, setErr] = useState("");
  const [pass, setPass] = useState(() => { try { return typeof window === "undefined" ? "" : localStorage.getItem(PASS) || ""; } catch { return ""; } });
  const [passIn, setPassIn] = useState("");

  const ask = async () => {
    const text = q.trim();
    if (!text || busy) return;
    if (!pass) { setErr("Enter the chat passcode first."); return; }
    const user: Msg = { role: "user", content: text, ts: Date.now() };
    const history = [...log, user];
    write({ ...read(), [k]: history });
    setQ(""); setBusy(true); setErr(""); setLive("");
    try {
      const res = await fetch("/api/research/chat", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ day, passcode: pass, submitted: false, block: { title, paper, study }, messages: history.map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok || !res.body) {
        const m = await res.text();
        if (res.status === 401) { setPass(""); try { localStorage.removeItem(PASS); } catch { /* */ } }
        throw new Error(m || `Error ${res.status}`);
      }
      const rd = res.body.getReader(); const dec = new TextDecoder(); let full = "";
      for (;;) { const { done, value } = await rd.read(); if (done) break; full += dec.decode(value, { stream: true }); setLive(full); }
      write({ ...read(), [k]: [...history, { role: "assistant", content: full || "(No reply.)", ts: Date.now() }] });
    } catch (e) {
      write({ ...read(), [k]: log });
      setQ(text);
      setErr(e instanceof Error ? e.message : "Something went wrong.");
    } finally { setLive(""); setBusy(false); }
  };

  const clear = () => { if (confirm("Delete this block's questions and answers?")) { const s = { ...read() }; delete s[k]; write(s); } };

  return (
    <details className="ps-chat" open={open} onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}>
      <summary><span>💬 Ask Claude about this block</span>{log.length > 0 && <span className="ps-chat-n">{Math.ceil(log.length / 2)} saved</span>}</summary>
      <div className="ps-chat-body">
        {!pass && (
          <form className="row" style={{ gap: 6 }} onSubmit={(e) => { e.preventDefault(); const v = passIn.trim(); if (!v) return; setPass(v); try { localStorage.setItem(PASS, v); } catch { /* */ } setPassIn(""); setErr(""); }}>
            <input type="password" className="rl-input" placeholder="Chat passcode" value={passIn} onChange={(e) => setPassIn(e.target.value)} data-no-voice aria-label="Chat passcode" />
            <button type="submit" className="btn small">Save</button>
          </form>
        )}
        {log.length > 0 && (
          <ol className="ps-chat-log">
            {log.map((m) => (
              <li key={m.ts} className={m.role}>
                <span className="ps-chat-who">{m.role === "user" ? "You" : "Claude"} · {new Date(m.ts).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
                {m.role === "user" ? <p>{m.content}</p> : <Md text={m.content} />}
              </li>
            ))}
          </ol>
        )}
        {live && <div className="ps-chat-log"><div className="assistant"><span className="ps-chat-who">Claude</span><Md text={live} /></div></div>}
        <form className="ps-chat-ask" onSubmit={(e) => { e.preventDefault(); void ask(); }}>
          <textarea className="rl-input" rows={2} placeholder="e.g. Why does the interval touching zero matter here?" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); void ask(); } }} aria-label="Your question about this block" aria-describedby={`err-${k}`} />
          <div className="row" style={{ gap: 8, justifyContent: "space-between" }}>
            <span id={`err-${k}`} className="ps-chat-err" aria-live="polite">{err}</span>
            <div className="row" style={{ gap: 8 }}>
              {log.length > 0 && <button type="button" className="btn small" onClick={clear}>Clear</button>}
              <button type="submit" className="btn small primary" disabled={busy || !q.trim()}>{busy ? "Thinking…" : "Ask"}</button>
            </div>
          </div>
        </form>
      </div>
    </details>
  );
}
