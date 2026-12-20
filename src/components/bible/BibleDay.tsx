"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteTopBar, Icon, ICONS } from "@/components/site/SiteParts";
import Md from "@/components/research/Md";
import NotesPanel from "@/components/notes/NotesPanel";
import QuizList from "@/components/bible/QuizList";
import { BIBLE, bookById, chapterText, chaptersForDay, dayHref, dayKey, dayLabel, daysInBook, studyFor } from "@/data/bible";
import { XREF_TEXT } from "@/data/bible/xrefs";
import type { BibleStudy } from "@/data/bible/types";
import { dayRec, useBibleProgress, type BibleDayRecord } from "@/lib/bible-progress";

// ─────────────────────────────────────────────────────────────
// One Bible Study day: two chapters. Steps:
// Warm-up quiz → Read (WEB text with verse notes) → Study → Words & links → Watch → Quiz → Reflect.
// A day without written study material still shows the text and notes box.
// ─────────────────────────────────────────────────────────────

type Tab = "warmup" | "read" | "study" | "words" | "watch" | "quiz" | "reflect";
const TABS: { id: Tab; label: string }[] = [
  { id: "warmup", label: "Warm-up" },
  { id: "read", label: "Read" },
  { id: "study", label: "Study" },
  { id: "words", label: "Words & links" },
  { id: "watch", label: "Watch" },
  { id: "quiz", label: "Quiz" },
  { id: "reflect", label: "Reflect" },
];

function Scripture({ bookId, chapters, study }: { bookId: string; chapters: number[]; study?: BibleStudy }) {
  const [showNotes, setShowNotes] = useState(true);
  const notesAt = new Map<string, string[]>();
  for (const n of study?.notes ?? []) notesAt.set(n.ref, [...(notesAt.get(n.ref) ?? []), n.text]);
  return (
    <div className="stack" style={{ gap: 18 }}>
      {study && (
        <label className="row" style={{ gap: 8, fontSize: 14 }}>
          <input type="checkbox" checked={showNotes} onChange={(e) => setShowNotes(e.target.checked)} data-no-voice />
          Show study notes beside the verses ({study.notes.length})
        </label>
      )}
      {chapters.map((ch) => (
        <section key={ch} className="bb-text" aria-label={`Chapter ${ch}`}>
          <h2 className="bb-ch">Chapter {ch}</h2>
          {chapterText(bookId, ch).map((blk, bi) => {
            const verses = [...new Set(blk.parts.map(([v]) => v))];
            const notes = showNotes ? verses.flatMap((v) => (notesAt.get(`${ch}:${v}`) ?? []).map((t) => ({ v, t }))) : [];
            let lastV = -1;
            return (
              <div key={bi}>
                {blk.poem ? (
                  <div className="bb-poem">
                    {blk.parts.map(([v, t], li) => {
                      const num = v !== lastV; lastV = v;
                      return <p key={li}>{num && <sup className="bb-v">{v}</sup>}{t}</p>;
                    })}
                  </div>
                ) : (
                  <p className="bb-prose">
                    {blk.parts.map(([v, t], li) => {
                      const num = v !== lastV; lastV = v;
                      return <span key={li}>{num && <sup className="bb-v">{v}</sup>}{t} </span>;
                    })}
                  </p>
                )}
                {notes.map((n, i) => (
                  <aside key={i} className="bb-note"><b>{ch}:{n.v}</b> <Md text={n.t} /></aside>
                ))}
              </div>
            );
          })}
        </section>
      ))}
      <p className="faint" style={{ fontSize: 12 }}>Text: {BIBLE.translation}.</p>
    </div>
  );
}

function NoStudy({ label }: { label: string }) {
  return <div className="notice">The study material for {label} isn’t written yet. The text is in Read, and Ask Claude (bottom right) can walk you through it meanwhile.</div>;
}

export default function BibleDay({ bookId, day }: { bookId: string; day: number }) {
  const book = bookById(bookId)!;
  const study = studyFor(bookId, day);
  const key = dayKey(bookId, day);
  const { progress, updateDay } = useBibleProgress();
  const rec = dayRec(progress, key);
  const update = (fn: (r: BibleDayRecord) => BibleDayRecord) => updateDay(key, fn);
  const [tab, setTab] = useState<Tab>(study ? "warmup" : "read");
  const chapters = chaptersForDay(book, day);
  const label = dayLabel(book, day);
  const last = daysInBook(book);
  const quizDone = Boolean(study?.quiz.length && study.quiz.every((q) => rec.quiz[q.id] !== undefined));
  const next = (t: Tab, text: string) => <div><button type="button" className="btn primary" onClick={() => { setTab(t); window.scrollTo({ top: 0 }); }}>Next: {text} <Icon d={ICONS.arrow} /></button></div>;

  return (
    <>
      <SiteTopBar />
      <main className="dash rl-day bb-day">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/theology">← Theology</Link><span>/</span><Link href={BIBLE.basePath}>Bible Study</Link><span>/</span><span>{book.name}</span>
        </nav>
        <div className="row wrap" style={{ justifyContent: "space-between" }}>
          <div className="stack" style={{ gap: 4 }}>
            <span className="label">{book.name} · Day {day} of {last} · chapters {chapters.join(" & ")}</span>
            <h1>{study?.title ?? label}</h1>
          </div>
          <div className="row" style={{ gap: 8 }}>
            {quizDone && <span className="pill ok">Quiz done</span>}
            {day > 1 && <Link className="btn small" href={dayHref(bookId, day - 1)}>← Day {day - 1}</Link>}
            {day < last && <Link className="btn small primary" href={dayHref(bookId, day + 1)}>Day {day + 1} →</Link>}
          </div>
        </div>
        {study && <p className="bb-hook">{study.hook}</p>}

        <div className="tabs" role="tablist" aria-label="Steps for today">
          {TABS.map((t) => {
            const done = (t.id === "warmup" && study?.warmup.every((q) => rec.warmup[q.id] !== undefined)) || (t.id === "read" && rec.readAt) || (t.id === "quiz" && quizDone) || (t.id === "reflect" && Object.values(rec.reflect).some((v) => v.trim()));
            return <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>{t.label}{done ? " ✓" : ""}</button>;
          })}
        </div>

        <div role="tabpanel" className="rl-panel">
          {tab === "warmup" && (study ? (
            <div className="stack" style={{ gap: 16 }}>
              <p className="muted" style={{ fontSize: 14 }}>Before you read: guess. Not scored. It wakes up the questions the chapters answer.</p>
              <QuizList questions={study.warmup} answers={rec.warmup} onAnswer={(id, i) => update((r) => (r.warmup[id] !== undefined ? r : { ...r, warmup: { ...r.warmup, [id]: i } }))} />
              {next("read", "Read")}
            </div>
          ) : <NoStudy label={label} />)}

          {tab === "read" && (
            <div className="stack" style={{ gap: 16 }}>
              {study && (
                <section className="card pad stack" style={{ gap: 6 }}>
                  <span className="label">Look for these as you read</span>
                  <ul className="rl-list">{study.lookFor.map((l) => <li key={l}><Md text={l} /></li>)}</ul>
                </section>
              )}
              <Scripture bookId={bookId} chapters={chapters} study={study} />
              <div className="row wrap" style={{ gap: 8 }}>
                <button type="button" className="btn" disabled={Boolean(rec.readAt)} onClick={() => update((r) => ({ ...r, readAt: Date.now() }))}>{rec.readAt ? "Read ✓" : "I've read both chapters"}</button>
                {study && next("study", "Study")}
              </div>
            </div>
          )}

          {tab === "study" && (study ? (
            <div className="stack" style={{ gap: 18 }}>
              {study.study.map((s) => (
                <section key={s.heading} className="stack" style={{ gap: 6 }}>
                  <h2 style={{ fontSize: 18, fontWeight: 700 }}>{s.heading}</h2>
                  <Md text={s.body} />
                </section>
              ))}
              <section className="card pad stack" style={{ gap: 8 }}>
                <span className="label">Did you know?</span>
                <ul className="rl-list">{study.didYouKnow.map((d) => <li key={d}><Md text={d} /></li>)}</ul>
              </section>
              {next("words", "Words & links")}
            </div>
          ) : <NoStudy label={label} />)}

          {tab === "words" && (study ? (
            <div className="stack" style={{ gap: 18 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Key words</h2>
              <div className="bb-words">
                {study.words.map((w) => (
                  <div key={w.translit} className="card pad stack" style={{ gap: 6 }}>
                    <div className="row wrap" style={{ gap: 10, alignItems: "baseline" }}>
                      <span className="bb-heb" lang="he" dir="rtl">{w.hebrew}</span>
                      <b>{w.translit}</b><span className="faint">“{w.word}”</span>
                    </div>
                    <Md text={w.body} />
                  </div>
                ))}
              </div>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Cross references</h2>
              <p className="muted" style={{ fontSize: 14 }}>Open each one to read the verse (WEB), then the link to today’s chapters.</p>
              <div className="stack" style={{ gap: 8 }}>
                {study.crossRefs.map((x) => (
                  <details key={x.ref} className="card pad bb-xref">
                    <summary><b>{x.ref}</b></summary>
                    {XREF_TEXT[x.ref] && <blockquote className="bb-quote">{XREF_TEXT[x.ref]}</blockquote>}
                    <Md text={x.note} />
                  </details>
                ))}
              </div>
              {next("watch", "Watch")}
            </div>
          ) : <NoStudy label={label} />)}

          {tab === "watch" && (study ? (
            <div className="stack" style={{ gap: 18 }}>
              {study.videos.length === 0 && <div className="notice">No video for these chapters: none explained them well enough to add. The Day 1 overview covers the whole book, and Ask Claude (bottom right) can walk you through any verse.</div>}
              {study.videos.map((v) => (
                <section key={v.youtubeId} className="stack" style={{ gap: 8 }}>
                  <div className="bb-video">
                    <iframe src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?rel=0`} title={v.title} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                  </div>
                  <p><b>{v.title}</b> <span className="faint">· {v.channel} · {v.length}</span></p>
                  <p className="muted" style={{ fontSize: 14 }}>{v.note}</p>
                </section>
              ))}
              {next("quiz", "Quiz")}
            </div>
          ) : <NoStudy label={label} />)}

          {tab === "quiz" && (study ? (
            <div className="stack" style={{ gap: 16 }}>
              <QuizList questions={study.quiz} answers={rec.quiz} scored onAnswer={(id, i) => update((r) => {
                if (r.quiz[id] !== undefined) return r;
                const quiz = { ...r.quiz, [id]: i };
                return { ...r, quiz, quizDoneAt: study.quiz.every((q) => quiz[q.id] !== undefined) ? r.quizDoneAt ?? Date.now() : r.quizDoneAt };
              })} />
              {next("reflect", "Reflect")}
            </div>
          ) : <NoStudy label={label} />)}

          {tab === "reflect" && (study ? (
            <div className="stack" style={{ gap: 16 }}>
              <p className="muted" style={{ fontSize: 14 }}>Write a few lines for each. Saved in this browser as you type.</p>
              {study.reflect.map((q, i) => (
                <label key={i} className="stack" style={{ gap: 6 }}>
                  <span style={{ fontWeight: 600 }}>{q}</span>
                  <textarea className="rl-input" rows={4} value={rec.reflect[String(i)] ?? ""} onChange={(e) => { const v = e.target.value; update((r) => ({ ...r, reflect: { ...r.reflect, [String(i)]: v } })); }} />
                </label>
              ))}
              <section className="card pad stack" style={{ gap: 6 }}>
                <span className="label">Sources for today’s study</span>
                <ul className="rl-list">{study.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>)}</ul>
              </section>
              {day < last && <div><Link className="btn primary" href={dayHref(bookId, day + 1)}>Day {day + 1}: {dayLabel(book, day + 1)} <Icon d={ICONS.arrow} /></Link></div>}
            </div>
          ) : <NoStudy label={label} />)}
        </div>

        <NotesPanel
          noteKey={`bible:${key}`}
          meta={{ course: BIBLE.title, title: `${label} · ${study?.title ?? "Study"}`, href: dayHref(bookId, day) }}
          hint="Your own notes on these chapters: what struck you, questions, verses to remember."
        />
      </main>
    </>
  );
}
