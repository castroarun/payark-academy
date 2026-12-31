"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import { SiteTopBar, Icon, ICONS } from "@/components/site/SiteParts";
import Md from "@/components/research/Md";
import NotesPanel from "@/components/notes/NotesPanel";
import QuizList from "@/components/bible/QuizList";
import { XrefContext, verseText } from "@/components/bible/Passage";
import Scripture, { COLORS, RefQuotes } from "@/components/bible/Scripture";
import { findRefs } from "@/lib/bible-refs";
import Podcast from "@/components/bible/Podcast";
import ListenNotes from "@/components/bible/ListenNotes";
import type { Podcast as PodcastEp } from "@/data/bible/podcast";
import type { BibleStudy } from "@/data/bible/types";
import { BIBLE, podcastFor, bookById, chaptersForDay, dayHref, dayKey, dayLabel, daysInBook, studyFor } from "@/data/bible";
import { XREF_TEXT } from "@/data/bible/xrefs";
import { dayRec, useBibleProgress, type BibleDayRecord } from "@/lib/bible-progress";

// ─────────────────────────────────────────────────────────────
// One Bible Study day: two chapters. Steps:
// Warm-up quiz → Read (WEB text with verse notes) → Study → Words & links → Watch → Quiz → Reflect.
// A day without written study material still shows the text and notes box.
// ─────────────────────────────────────────────────────────────

type Tab = "listen" | "warmup" | "read" | "study" | "words" | "watch" | "quiz" | "reflect";
const TABS: { id: Tab; label: string }[] = [
  { id: "listen", label: "🎧 Listen" },
  { id: "warmup", label: "Warm-up" },
  { id: "read", label: "Read" },
  { id: "study", label: "Study" },
  { id: "words", label: "Words & links" },
  { id: "watch", label: "Watch" },
  { id: "quiz", label: "Quiz" },
  { id: "reflect", label: "Reflect" },
];

function NoStudy({ label }: { label: string }) {
  return <div className="notice">The study material for {label} isn’t written yet. The text is in Read, and Ask Claude (bottom right) can walk you through it meanwhile.</div>;
}

/** Everything a day page needs. Book days (Bible Study) and plan days (Bible in a Year) both build one. */
export interface DayCtx {
  key: string;
  course: string;
  crumbs: { href: string; label: string }[];
  kicker: string;
  label: string;
  bookId: string;
  bookName: string;
  chapters: number[];
  study?: BibleStudy;
  episode?: PodcastEp;
  href: string;
  prev?: { href: string; label: string };
  next?: { href: string; label: string; long: string };
  /** Bible in a Year: notes sit under the podcast, so no Read or Words & links tabs (Arun, 29 Dec 2026) */
  notesUnderPodcast?: boolean;
}

function bookCtx(bookId: string, day: number): DayCtx {
  const book = bookById(bookId)!;
  const last = daysInBook(book);
  const chapters = chaptersForDay(book, day);
  return {
    key: dayKey(bookId, day), course: BIBLE.title,
    crumbs: [{ href: "/theology", label: "← Theology" }, { href: BIBLE.basePath, label: "Bible Study" }, { href: "", label: book.name }],
    kicker: `${book.name} · Day ${day} of ${last} · chapters ${chapters.join(" & ")}`,
    label: dayLabel(book, day), bookId, bookName: book.name, chapters,
    study: studyFor(bookId, day), episode: podcastFor(bookId, day), href: dayHref(bookId, day),
    prev: day > 1 ? { href: dayHref(bookId, day - 1), label: `← Day ${day - 1}` } : undefined,
    next: day < last ? { href: dayHref(bookId, day + 1), label: `Day ${day + 1} →`, long: `Day ${day + 1}: ${dayLabel(book, day + 1)}` } : undefined,
  };
}

export default function BibleDay({ bookId, day, plan }: { bookId?: string; day?: number; plan?: DayCtx }) {
  const ctx = plan ?? bookCtx(bookId!, day!);
  const { study, episode, key, chapters, label } = ctx;
  const book = { name: ctx.bookName };
  const { progress, updateDay } = useBibleProgress();
  const rec = dayRec(progress, key);
  const update = (fn: (r: BibleDayRecord) => BibleDayRecord) => updateDay(key, fn);
  const [tab, setTab] = useState<Tab>(study ? (episode ? "listen" : "warmup") : "read");
  const quizDone = Boolean(study?.quiz.length && study.quiz.every((q) => rec.quiz[q.id] !== undefined));
  // From Words & links: jump to the verse in Read and flash it
  const showVerse = (at: string) => {
    setTab("read");
    const [c, v] = at.split(":");
    const go = (n: number) => requestAnimationFrame(() => {
      const el = document.getElementById(`v-${c}-${v}`);
      if (!el) { if (n < 10) go(n + 1); return; }
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.parentElement?.classList.add("bb-flash"); setTimeout(() => el.parentElement?.classList.remove("bb-flash"), 1800);
    });
    go(0);
  };
  const hidden = (t: Tab) => Boolean(ctx.notesUnderPodcast && episode?.links && (t === "read" || t === "words"));
  const next = (t0: Tab, text0: string) => {
    const [t, text] = hidden(t0) ? (t0 === "read" ? (["study", "Study"] as const) : (["watch", "Watch"] as const)) : ([t0, text0] as const);
    return <div><button type="button" className="btn primary" onClick={() => { setTab(t); window.scrollTo({ top: 0 }); }}>Next: {text} <Icon d={ICONS.arrow} /></button></div>;
  };

  return (
    <>
      <SiteTopBar />
      <main className="dash rl-day bb-day">
        <nav className="crumb" aria-label="Breadcrumb">
          {ctx.crumbs.map((c, i) => <Fragment key={i}>{i > 0 && <span>/</span>}{c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}</Fragment>)}
        </nav>
        <div className="row wrap" style={{ justifyContent: "space-between" }}>
          <div className="stack" style={{ gap: 4 }}>
            <span className="label">{ctx.kicker}</span>
            <h1>{study?.title ?? label}</h1>
          </div>
          <div className="row" style={{ gap: 8 }}>
            {quizDone && <span className="pill ok">Quiz done</span>}
            {ctx.prev && <Link className="btn small" href={ctx.prev.href}>{ctx.prev.label}</Link>}
            {ctx.next && <Link className="btn small primary" href={ctx.next.href}>{ctx.next.label}</Link>}
          </div>
        </div>
        {study && <p className="bb-hook">{study.hook}</p>}

        <div className="tabs" role="tablist" aria-label="Steps for today">
          {TABS.filter((t) => (t.id !== "listen" || episode) && !hidden(t.id)).map((t) => {
            const done = (t.id === "warmup" && study?.warmup.every((q) => rec.warmup[q.id] !== undefined)) || (t.id === "read" && rec.readAt) || (t.id === "quiz" && quizDone) || (t.id === "reflect" && Object.values(rec.reflect).some((v) => v.trim()));
            return <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>{t.label}{done ? " ✓" : ""}</button>;
          })}
        </div>

        <div role="tabpanel" className="rl-panel">
          {tab === "listen" && episode && <Podcast ep={episode} subtitle={label} below={ctx.notesUnderPodcast && study && episode.links ? (cur, seekLine) => <ListenNotes ep={episode} study={study} bookId={ctx.bookId} bookName={book.name} cur={cur} seekLine={seekLine} /> : undefined} />}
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
              <Scripture onOpenWords={() => { setTab("words"); window.scrollTo({ top: 0 }); }} bookId={ctx.bookId} bookName={book.name} chapters={chapters} study={study} noteKey={`bible:${key}`} noteMeta={{ course: ctx.course, title: `${label} · ${study?.title ?? "Study"}`, href: ctx.href }} />
              <div className="row wrap" style={{ gap: 8 }}>
                <button type="button" className="btn" disabled={Boolean(rec.readAt)} onClick={() => update((r) => ({ ...r, readAt: Date.now() }))}>{rec.readAt ? "Read ✓" : "I've read today's chapters"}</button>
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
                  {findRefs(s.body).some((r) => XREF_TEXT[r]) && (
                    <details className="bb-refs-more"><summary>Read the verses mentioned</summary><RefQuotes text={s.body} /></details>
                  )}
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
              <p className="muted" style={{ fontSize: 14 }}>For revising. Each card shows today’s verse beside the passage it links to, with the verses around it. In <b>Read</b> the same words and links sit beside their verse.</p>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Key words</h2>
              <div className="bb-words">
                {study.words.map((w) => (
                  <div key={w.translit} className="card pad stack" style={{ gap: 8 }}>
                    <div className="row wrap" style={{ gap: 10, alignItems: "baseline" }}>
                      <span className="bb-heb" lang="he" dir="rtl">{w.hebrew}</span>
                      <b>{w.translit}</b><span className="faint">“{w.word}”</span>
                    </div>
                    {w.at && (
                      <blockquote className="bb-today"><b>{book.name} {w.at}</b> {verseText(ctx.bookId, w.at)}
                        <button type="button" className="bb-at" onClick={() => showVerse(w.at!)}>Read in context ↗</button></blockquote>
                    )}
                    <Md text={w.body} />
                  </div>
                ))}
              </div>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Cross references</h2>
              <div className="stack" style={{ gap: 12 }}>
                {study.crossRefs.map((x) => (
                  <div key={x.ref} className="card pad stack bb-xpair" style={{ gap: 10 }}>
                    <div className="bb-xcols">
                      {x.at && (
                        <div className="stack" style={{ gap: 6 }}>
                          <span className="label">Today · {book.name} {x.at}</span>
                          <blockquote className="bb-today">{verseText(ctx.bookId, x.at)}
                            <button type="button" className="bb-at" onClick={() => showVerse(x.at!)}>Read in context ↗</button></blockquote>
                        </div>
                      )}
                      <div className="stack" style={{ gap: 6 }}>
                        <span className="label">Links to · {x.ref}</span>
                        <XrefContext refName={x.ref} />
                      </div>
                    </div>
                    <div className="bb-xnote"><Md text={x.note} /></div>
                  </div>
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
                  <p><b>{v.title}</b> <span className="faint">· {v.channel}{v.length ? ` · ${v.length}` : ""}</span></p>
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
              {(() => {
                const marks = Object.entries(progress.verses ?? {}).filter(([k]) => { const [bk, r] = k.split(" "); return bk === ctx.bookId && chapters.includes(Number(r.split(":")[0])); })
                  .sort(([a], [b]) => { const [c1, v1] = a.split(" ")[1].split(":").map(Number); const [c2, v2] = b.split(" ")[1].split(":").map(Number); return c1 - c2 || v1 - v2; });
                return marks.length ? (
                  <section className="card pad stack" style={{ gap: 8 }}>
                    <span className="label">Your highlights and notes in these chapters</span>
                    <ul className="bb-mylist">
                      {marks.map(([k, m]) => (
                        <li key={k}>
                          <span className="bb-mydot" style={{ background: COLORS.find((c) => c.id === m.color)?.bg ?? "transparent" }} />
                          <b>{k.split(" ")[1]}</b>{m.note ? <> · {m.note}</> : <span className="faint"> · highlighted</span>}
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null;
              })()}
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
              {ctx.next && <div><Link className="btn primary" href={ctx.next.href}>{ctx.next.long} <Icon d={ICONS.arrow} /></Link></div>}
            </div>
          ) : <NoStudy label={label} />)}
        </div>

        <NotesPanel
          noteKey={`bible:${key}`}
          meta={{ course: ctx.course, title: `${label} · ${study?.title ?? "Study"}`, href: ctx.href }}
          hint="Your own notes on these chapters: what struck you, questions, verses to remember."
        />
      </main>
    </>
  );
}
