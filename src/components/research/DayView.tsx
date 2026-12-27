"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { RESEARCH, dayHref, dayTitle, journalFields, materialForDay, paperForDay, phaseOfDay } from "@/data/research";
import type { Paper, QuizQuestion } from "@/data/research/types";
import { dayRecord, isDayComplete, isDayOpen, useResearchProgress, type ChatMessage, type DayRecord } from "@/lib/research-progress";
import { Icon, ICONS, SiteTopBar } from "@/components/site/SiteParts";
import Md from "./Md";
import PaperStudy from "./PaperStudy";
import NotesPanel from "@/components/notes/NotesPanel";

// ─────────────────────────────────────────────────────────────
// One day of Research Lab: Brief → Read → Journal → Compare → Quiz → Discuss.
// Everything you type is saved in this browser as you go.
// ─────────────────────────────────────────────────────────────

type Tab = "brief" | "read" | "journal" | "compare" | "quiz" | "discuss";
const TABS: { id: Tab; label: string }[] = [
  { id: "brief", label: "Brief" },
  { id: "read", label: "Read" },
  { id: "journal", label: "Journal" },
  { id: "compare", label: "Compare" },
  { id: "quiz", label: "Quiz" },
  { id: "discuss", label: "Discuss" },
];

const PASSCODE_KEY = "payark-research-chat-pass";
const noopSubscribe = () => () => {};

function PaperCard({ p }: { p: Paper }) {
  return (
    <div className="card pad rl-paper">
      <div className="row wrap" style={{ gap: 8 }}>
        <span className="pill">{p.design}</span>
        <span className="pill">{p.topic}</span>
        {p.teachingCase && <span className="pill warn">Teaching case: has known weaknesses to find</span>}
      </div>
      <h2 className="rl-paper-title">
        <a href={p.freeUrl} target="_blank" rel="noreferrer">{p.title}</a>
      </h2>
      <p className="muted" style={{ fontSize: 14 }}>
        {p.firstAuthor} et al. · <i>{p.journal}</i> · {p.year} · PMID{" "}
        <a href={`https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/`} target="_blank" rel="noreferrer">{p.pmid}</a>
        {p.citations != null && <> · cited {p.citations.toLocaleString()} times</>}
      </p>
      {p.notes && <p className="faint" style={{ fontSize: 13 }}>Note: {p.notes}.</p>}
      <div className="row wrap">
        <a className="btn primary small" href={p.freeUrl} target="_blank" rel="noreferrer">
          Open the free full text ({p.freeSource === "PMC" ? "PubMed Central" : p.freeSource}) <Icon d={ICONS.arrow} />
        </a>
        <Link className="btn small" href={`${RESEARCH.basePath}/papers#pmid-${p.pmid}`}>See it in the paper list</Link>
      </div>
    </div>
  );
}

/** Same shuffle every time for a question, so answers don't sit in one position. */
function shuffled(q: QuizQuestion): number[] {
  const idx = q.options.map((_, i) => i);
  let h = 0;
  for (const c of q.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  for (let i = idx.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

function Timer({ minutes }: { minutes: number }) {
  const [left, setLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [running]);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <div className="row" style={{ gap: 8 }}>
      <span className={`mono rl-timer${left === 0 ? " done" : ""}`}>{mm}:{ss}</span>
      <button type="button" className="btn small" onClick={() => setRunning((r) => !r)} disabled={left === 0}>
        {running ? "Pause" : left === minutes * 60 ? "Start" : "Resume"}
      </button>
      <button type="button" className="prac-link" onClick={() => { setRunning(false); setLeft(minutes * 60); }}>Reset</button>
    </div>
  );
}

function ReadTab({ day }: { day: number }) {
  const m = materialForDay(day);
  const p = paperForDay(day);
  const passes = [
    { n: 1, title: "Pass 1: is it worth reading?", min: 5, items: m?.passes?.pass1 ?? ["Title, abstract, the last paragraph of the introduction, the first lines of the conclusion.", "Look at every figure and table.", "Write PICO from the abstract."] },
    { n: 2, title: "Pass 2: understand it", min: 20, items: m?.passes?.pass2 ?? ["Methods: who, what, compared with what, measured how.", "Results beside the figures: effect sizes and 95% confidence intervals."] },
    { n: 3, title: "Pass 3: be the sceptic", min: 15, items: m?.passes?.pass3 ?? ["Limitations, then the ones they didn't mention.", "Funding and conflicts of interest.", "Does the conclusion follow from the numbers?"] },
  ];
  if (!p && day !== 1) {
    return <div className="notice">Capstone day: pick a paper (from the spare pool in the paper list, or your own), put its link in the Journal, and read it in the same three passes.</div>;
  }
  if (day === 1) return <div className="notice">Today there&apos;s no paper. The Brief is the lesson; read it once properly, then do the Journal and the Quiz.</div>;
  // Paper + study (27 Dec): when a day has it, read here; the three passes stay below as a checklist.
  if (m?.paperStudy) {
    return (
      <div className="stack" style={{ gap: 14 }}>
        <PaperStudy study={m.paperStudy} day={day} />
        <details className="card pad">
          <summary><b>The three passes</b> (checklist and timers)</summary>
          <div className="stack" style={{ gap: 10, marginTop: 10 }}>
            {passes.map((ps) => (
              <div key={ps.n} className="stack" style={{ gap: 6 }}>
                <div className="row wrap" style={{ justifyContent: "space-between" }}><b>{ps.title}</b><Timer minutes={ps.min} /></div>
                <ul className="rl-list">{ps.items.map((it, i) => <li key={i}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </details>
      </div>
    );
  }
  return (
    <div className="stack" style={{ gap: 14 }}>
      {/* Arun, 16 Dec: "not sure what to do here?" — say it on the page. */}
      <div className="notice stack" style={{ gap: 6 }}>
        <b>How this tab works</b>
        <ol className="rl-list" style={{ margin: 0 }}>
          <li>Open the paper with the <b>Open the free full text</b> button above. It opens in a new tab; keep both open.</li>
          <li>Do the three passes below in order. Press <b>Start</b> on a pass, then do its bullet points in the paper. The timers are a guide only; nothing happens when they run out.</li>
          <li>Jot anything you notice in <b>My notes</b> at the bottom, or press <b>Ask Claude</b> if a word or number doesn&apos;t make sense.</li>
          <li>When you&apos;re done, go to the <b>Journal</b> tab and write up what you found.</li>
        </ol>
      </div>
      {passes.map((ps) => (
        <div key={ps.n} className="card pad stack" style={{ gap: 10 }}>
          <div className="row wrap" style={{ justifyContent: "space-between" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>{ps.title}</h3>
            <Timer minutes={ps.min} />
          </div>
          <ul className="rl-list">{ps.items.map((it, i) => <li key={i}>{it}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

function JournalTab({ day, rec, update }: { day: number; rec: DayRecord; update: (fn: (r: DayRecord) => DayRecord) => void }) {
  const fields = journalFields(day);
  const filled = fields.filter((f) => rec.journal[f.id]?.trim()).length;
  const set = (id: string, v: string) => update((r) => ({ ...r, journal: { ...r.journal, [id]: v } }));
  const canSubmit = filled >= Math.min(3, fields.length);
  return (
    <div className="stack" style={{ gap: 16 }}>
      <p className="muted" style={{ fontSize: 14 }}>Saves as you type. Write it before you look at the worked appraisal: the point is to find out what you&apos;d catch on your own.</p>
      {fields.map((f) => (
        <label key={f.id} className="stack rl-field" style={{ gap: 6 }}>
          <span style={{ fontWeight: 600 }}>{f.label}</span>
          {f.hint && <span className="faint" style={{ fontSize: 13 }}>{f.hint}</span>}
          {f.kind === "trust" ? (
            <div className="row" role="radiogroup" aria-label={f.label}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={rec.journal[f.id] === String(n)} className={`rl-trust${rec.journal[f.id] === String(n) ? " on" : ""}`} onClick={() => set(f.id, String(n))}>{n}</button>
              ))}
              <span className="faint" style={{ fontSize: 13 }}>1 = don&apos;t trust · 5 = would act on it</span>
            </div>
          ) : f.kind === "short" ? (
            <input className="rl-input" value={rec.journal[f.id] ?? ""} onChange={(e) => set(f.id, e.target.value)} />
          ) : (
            <textarea className="rl-input" rows={4} value={rec.journal[f.id] ?? ""} onChange={(e) => set(f.id, e.target.value)} />
          )}
        </label>
      ))}
      <div className="row wrap">
        {rec.submittedAt ? (
          <span className="pill ok">Submitted {new Date(rec.submittedAt).toLocaleString()}. You can still edit it.</span>
        ) : (
          <button type="button" className="btn primary" disabled={!canSubmit} onClick={() => update((r) => ({ ...r, submittedAt: Date.now() }))}>
            Submit and open the worked appraisal
          </button>
        )}
        {!rec.submittedAt && !canSubmit && <span className="faint" style={{ fontSize: 13 }}>Fill in at least three boxes first.</span>}
      </div>
    </div>
  );
}

function CompareTab({ day, rec }: { day: number; rec: DayRecord }) {
  const m = materialForDay(day);
  if (!rec.submittedAt) return <div className="notice">Submit your journal first. The worked appraisal opens after, so you see what you caught on your own.</div>;
  if (!m) return <div className="notice">The worked appraisal for this day isn&apos;t written yet. Use Discuss to go through your journal with Claude.</div>;
  const fields = journalFields(day);
  return (
    <div className="rl-compare">
      <section className="card pad stack" style={{ gap: 12 }}>
        <span className="label">Your journal</span>
        {fields.map((f) => (
          <div key={f.id} className="stack" style={{ gap: 2 }}>
            <b style={{ fontSize: 14 }}>{f.label}</b>
            <p className="muted" style={{ fontSize: 14, whiteSpace: "pre-wrap" }}>{rec.journal[f.id]?.trim() ? (f.kind === "trust" ? `${rec.journal[f.id]}/5` : rec.journal[f.id]) : "(blank)"}</p>
          </div>
        ))}
      </section>
      <section className="card pad stack" style={{ gap: 14 }}>
        <span className="label">Worked appraisal</span>
        {m.keyNumbers && (
          <dl className="rl-keynums">
            {m.keyNumbers.map((k) => (<div key={k.label}><dt>{k.label}</dt><dd>{k.value}</dd></div>))}
          </dl>
        )}
        {m.appraisal.map((s) => (
          <div key={s.heading} className="stack" style={{ gap: 4 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>{s.heading}</h3>
            <Md text={s.body} />
          </div>
        ))}
      </section>
    </div>
  );
}

function QuizTab({ day, rec, update }: { day: number; rec: DayRecord; update: (fn: (r: DayRecord) => DayRecord) => void }) {
  const m = materialForDay(day);
  if (!m?.quiz.length) return <div className="notice">No quiz for this day{m ? "" : " yet"}. Submitting your journal completes it.</div>;
  const answered = m.quiz.filter((q) => rec.quiz[q.id] !== undefined).length;
  const right = m.quiz.filter((q) => rec.quiz[q.id] === q.answer).length;
  const choose = (q: QuizQuestion, i: number) =>
    update((r) => {
      if (r.quiz[q.id] !== undefined) return r;
      const quiz = { ...r.quiz, [q.id]: i };
      const done = m.quiz.every((x) => quiz[x.id] !== undefined);
      return { ...r, quiz, quizDoneAt: done ? r.quizDoneAt ?? Date.now() : r.quizDoneAt };
    });
  return (
    <div className="stack" style={{ gap: 18 }}>
      <p className="muted" style={{ fontSize: 14 }}>{answered < m.quiz.length ? `${answered} of ${m.quiz.length} answered. Your first answer counts.` : `Done: ${right} of ${m.quiz.length} right.`}</p>
      {m.quiz.map((q, qi) => {
        const chosen = rec.quiz[q.id];
        const done = chosen !== undefined;
        return (
          <div key={q.id} className="card pad stack" style={{ gap: 10 }}>
            <span className="label">Question {qi + 1}</span>
            <p style={{ fontWeight: 600, fontSize: 16 }}>{q.q}</p>
            <div className="stack" style={{ gap: 8 }}>
              {shuffled(q).map((oi, k) => {
                const o = q.options[oi];
                const cls = !done ? "" : oi === q.answer ? " right" : oi === chosen ? " wrong" : "";
                return (
                  <div key={oi} className="stack" style={{ gap: 4 }}>
                    <button type="button" className={`prac-opt${cls}`} disabled={done} onClick={() => choose(q, oi)}>
                      <span className="prac-key">{"ABCD"[k]}</span>
                      <span>{o.text}</span>
                    </button>
                    {done && (oi === chosen || oi === q.answer) && <p className="faint" style={{ fontSize: 13, paddingLeft: 12 }}>{o.why}</p>}
                  </div>
                );
              })}
            </div>
            {done && (
              <details className="prac-others">
                <summary>Why the other options are wrong</summary>
                {shuffled(q).filter((oi) => oi !== q.answer && oi !== chosen).map((oi) => <p key={oi} className="muted" style={{ fontSize: 13 }}><b>{q.options[oi].text}</b> {q.options[oi].why}</p>)}
              </details>
            )}
          </div>
        );
      })}
    </div>
  );
}

function DiscussTab({ day, rec, update }: { day: number; rec: DayRecord; update: (fn: (r: DayRecord) => DayRecord) => void }) {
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
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [rec.chat.length, streaming]);

  const savePass = () => {
    try { localStorage.setItem(PASSCODE_KEY, passInput); } catch { /* storage blocked */ }
    setPass(passInput);
    setError("");
  };

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    const userMsg: ChatMessage = { role: "user", content: q, ts: Date.now() };
    const history = [...rec.chat, userMsg];
    update((r) => ({ ...r, chat: [...r.chat, userMsg] }));
    setInput("");
    setBusy(true);
    setError("");
    setStreaming("");
    try {
      const res = await fetch("/api/research/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ day, passcode: pass, journal: rec.journal, submitted: Boolean(rec.submittedAt), messages: history.map(({ role, content }) => ({ role, content })) }),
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
      update((r) => ({ ...r, chat: [...r.chat, { role: "assistant", content: full || "(No reply.)", ts: Date.now() }] }));
    } catch (e) {
      // Take the unanswered question back out of the saved chat and put it back in the box.
      update((r) => ({ ...r, chat: r.chat.filter((c) => c.ts !== userMsg.ts) }));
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
        <p className="muted" style={{ fontSize: 14 }}>The chat uses your Anthropic API key on the server. The passcode (set as RESEARCH_CHAT_PASSCODE in Vercel) stops anyone else who finds the site from using it. Asked once per browser.</p>
        {error && <div className="notice">{error}</div>}
        <div className="row">
          <input className="rl-input grow" type="password" value={passInput} onChange={(e) => setPassInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && savePass()} aria-label="Passcode" />
          <button type="button" className="btn primary" onClick={savePass} disabled={!passInput}>Save</button>
        </div>
      </div>
    );
  }

  const starters = rec.submittedAt
    ? ["What did I miss compared with the worked appraisal?", "Which number in this paper matters most, and why?", "How would I explain this result to a client?"]
    : ["Help me find the main result and its confidence interval.", "What should I check in the methods?", "Explain the statistics in the results section simply."];

  return (
    <div className="stack" style={{ gap: 12 }}>
      <p className="muted" style={{ fontSize: 14 }}>Claude sees the paper{paperForDay(day)?.pmcid ? "'s full text" : "'s abstract"}, today&apos;s brief and your journal{rec.submittedAt ? ", plus the worked appraisal" : ". It won't hand you the appraisal before you submit yours"}. The conversation is saved with this day and included in your journal export.</p>
      <div className="rl-chat">
        {rec.chat.length === 0 && !streaming && (
          <div className="row wrap" style={{ gap: 8 }}>
            {starters.map((s) => <button key={s} type="button" className="btn small" onClick={() => send(s)} disabled={busy}>{s}</button>)}
          </div>
        )}
        {rec.chat.map((c, i) => (
          <div key={i} className={`rl-msg ${c.role}`}>
            <span className="label">{c.role === "user" ? "You" : "Claude"}</span>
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
          placeholder="Ask about the paper…  (Enter to send, Shift+Enter for a new line)"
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

export default function DayView({ day }: { day: number }) {
  const { progress, updateDay } = useResearchProgress();
  const [tab, setTab] = useState<Tab>("brief");
  // False during the server render, true in the browser (progress lives in localStorage).
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const rec = dayRecord(progress, day);
  const update = (fn: (r: DayRecord) => DayRecord) => updateDay(day, fn);
  const m = materialForDay(day);
  const p = paperForDay(day);
  const phase = phaseOfDay(day);
  const open = isDayOpen(progress, day);
  const complete = isDayComplete(progress, day);

  const brief = useMemo(() => {
    if (m) return m.brief;
    if (p) return [
      { heading: "Why this paper", body: p.why },
      { heading: "The methods idea", body: p.concept },
      { heading: "Material", body: "The full brief, worked appraisal and quiz for this day aren't written yet. You can still read the paper, write your journal and discuss it with Claude." },
    ];
    return [{ heading: "Capstone", body: "Choose a paper yourself: one of the spares in the paper list, or a claim you want to check. Appraise it on your own with the journal template, then use Discuss to test your appraisal." }];
  }, [m, p]);

  if (hydrated && !open) {
    return (
      <>
        <SiteTopBar />
        <main className="dash">
          <nav className="crumb" aria-label="Breadcrumb"><Link href={RESEARCH.basePath}>← Research Lab</Link></nav>
          <div className="notice">Day {day} opens when you finish Day {day - 1} (journal submitted and quiz done).</div>
          <Link className="btn" href={dayHref(day - 1)}>Go to Day {day - 1}</Link>
        </main>
      </>
    );
  }

  return (
    <>
      <SiteTopBar />
      <main className="dash rl-day">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href={RESEARCH.basePath}>← Research Lab</Link>
          <span>/</span>
          <span>{phase.title}</span>
        </nav>
        <div className="row wrap" style={{ justifyContent: "space-between" }}>
          <div className="stack" style={{ gap: 4 }}>
            <span className="label">Day {day} of {RESEARCH.totalDays}</span>
            <h1>{m?.title ?? (p ? `${p.firstAuthor} ${p.year}` : dayTitle(day))}</h1>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <Link className="btn small" href={`${RESEARCH.basePath}/guide`}>Field guide</Link>
            {complete && <span className="pill ok">Complete</span>}
            {day > 1 && <Link className="btn small" href={dayHref(day - 1)}>← Day {day - 1}</Link>}
            {day < RESEARCH.totalDays && complete && <Link className="btn small primary" href={dayHref(day + 1)}>Day {day + 1} →</Link>}
          </div>
        </div>

        {p && <PaperCard p={p} />}

        <div className="tabs" role="tablist" aria-label="Steps for today">
          {TABS.map((t) => {
            const done =
              (t.id === "journal" && rec.submittedAt) ||
              (t.id === "quiz" && rec.quizDoneAt) ||
              (t.id === "discuss" && rec.chat.some((c) => c.role === "assistant"));
            return (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>
                {t.label}{done ? " ✓" : ""}{t.id === "compare" && !rec.submittedAt ? " 🔒" : ""}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" className="rl-panel">
          {tab === "brief" && (
            <div className="stack" style={{ gap: 16 }}>
              {brief.map((s) => (
                <section key={s.heading} className="stack" style={{ gap: 6 }}>
                  <h2 style={{ fontSize: 18, fontWeight: 700 }}>{s.heading}</h2>
                  <Md text={s.body} />
                </section>
              ))}
              {m?.links && (
                <section className="card pad stack" style={{ gap: 8 }}>
                  <span className="label">Further reading</span>
                  <ul className="rl-list">
                    {m.links.map((l) => <li key={l.url}><a href={l.url} {...(l.url.startsWith("/") ? {} : { target: "_blank", rel: "noreferrer" })}>{l.title}</a>{l.note && <span className="faint"> · {l.note}</span>}</li>)}
                  </ul>
                </section>
              )}
              <div><button type="button" className="btn primary" onClick={() => setTab(day === 1 ? "journal" : "read")}>Next: {day === 1 ? "Journal" : "Read"} <Icon d={ICONS.arrow} /></button></div>
            </div>
          )}
          {tab === "read" && <ReadTab day={day} />}
          {tab === "journal" && <JournalTab day={day} rec={rec} update={update} />}
          {tab === "compare" && <CompareTab day={day} rec={rec} />}
          {tab === "quiz" && <QuizTab day={day} rec={rec} update={update} />}
          {tab === "discuss" && <DiscussTab day={day} rec={rec} update={update} />}
        </div>

        <NotesPanel
          noteKey={`research:${day}`}
          meta={{ course: RESEARCH.title, title: `Day ${day} · ${m?.title ?? (p ? `${p.firstAuthor} ${p.year}` : dayTitle(day))}`, href: dayHref(day) }}
          hint="Your own notes on this paper, separate from the journal: what surprised you, ideas, questions to look up."
        />
      </main>
    </>
  );
}
