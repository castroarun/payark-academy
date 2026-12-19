"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { BLOODWORK, CASES_PLANNED, COURSE_STEPS, LESSONS, PLANNED_LESSONS, PLANNED_UNITS, UNITS, lessonHref, lessonKey } from "@/data/bloodwork";
import { completedLessons, currentLesson, isLessonComplete, isLessonOpen, lessonRecord, questionRight, useBloodworkProgress, type BloodworkProgress } from "@/lib/bloodwork-progress";
import { correctSet } from "./QuickCheck";
import { download } from "@/lib/research-export";
import { Icon, ICONS, SiteTopBar } from "@/components/site/SiteParts";

// ─────────────────────────────────────────────────────────────
// Bloodwork home: where you are, Part 1 (units of marker lessons) as
// blocks, score by unit, Part 2 (case trainer, next), and backup / import
// plus a readable log of every question you've asked Claude.
// ─────────────────────────────────────────────────────────────

/** Every chat, lesson by lesson, as Markdown. */
function chatLog(p: BloodworkProgress): string {
  const out = ["# Bloodwork: questions to Claude", `Exported ${new Date().toLocaleString()}`, ""];
  for (const l of LESSONS) {
    const chat = lessonRecord(p, l).chat;
    if (!chat.length) continue;
    out.push(`## ${l.title}`, "");
    for (const m of chat) out.push(`**${m.role === "user" ? "You" : "Claude"}** · ${new Date(m.ts).toLocaleString()}`, "", m.content, "");
  }
  return out.length > 3 ? out.join("\n") : "# Bloodwork: questions to Claude\n\nNo questions yet.\n";
}

export default function BloodworkOverview() {
  const { progress, replaceAll } = useBloodworkProgress();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const done = completedLessons(progress);
  const cur = currentLesson(progress);
  const pct = Math.round((100 * done) / COURSE_STEPS); // whole course: all Part 1 lessons + Part 2 cases
  const asked = LESSONS.reduce((n, l) => n + lessonRecord(progress, l).chat.filter((c) => c.role === "user").length, 0);

  const unitScore = (lessons: typeof LESSONS) => {
    let ok = 0, n = 0;
    for (const l of lessons) {
      const r = lessonRecord(progress, l);
      if (!r.checkedAt) continue;
      for (const q of l.quiz) { n++; if (questionRight(correctSet(q), r.picks[q.id])) ok++; }
    }
    return n ? { ok, n } : null;
  };

  const importJson = async (f: File) => {
    try {
      const data = JSON.parse(await f.text()) as BloodworkProgress;
      if (!data || typeof data.lessons !== "object") throw new Error();
      if (!confirm("Replace the Bloodwork progress in this browser with the file's?")) return;
      replaceAll(data);
      setMsg("Imported.");
    } catch {
      setMsg("That file isn't a Bloodwork backup.");
    }
  };

  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/health">← Health &amp; Nutrition</Link></nav>
        <div className="stack" style={{ gap: 6 }}>
          <span className="label">Health &amp; nutrition · Lab reports</span>
          <h1>{BLOODWORK.title}</h1>
          <p className="muted" style={{ maxWidth: 760 }}>{BLOODWORK.tagline}</p>
        </div>

        <section className="card hero rl-hero" aria-label="Up next">
          <div className="hero-body">
            <div className="row wrap" style={{ gap: 8 }}>
              <span className="pill ok">{done ? "Up next" : "Start here"}</span>
              <span className="faint" style={{ fontSize: 13 }}>Lesson {LESSONS.indexOf(cur) + 1} of ~{PLANNED_LESSONS}</span>
            </div>
            <h2>{cur.title}</h2>
            <p className="muted" style={{ fontSize: 14 }}>{cur.oneLine}</p>
            <div className="row wrap">
              <Link className="btn primary" href={lessonHref(cur)}>{lessonRecord(progress, cur).startedAt ? "Continue" : "Start"} <Icon d={ICONS.arrow} /></Link>
              <Link className="btn" href={`${BLOODWORK.basePath}/glossary`}>Glossary</Link>
            </div>
          </div>
          <div className="rl-hero-stats">
            <div className="stat"><span className="label">Course done</span><b>{pct}%</b></div>
            <div className="stat"><span className="label">Lessons done</span><b>{done}<span className="faint" style={{ fontSize: 15, fontWeight: 500 }}> / ~{PLANNED_LESSONS}</span></b></div>
            <div className="stat"><span className="label">Cases done</span><b>0<span className="faint" style={{ fontSize: 15, fontWeight: 500 }}> / {CASES_PLANNED}</span></b></div>
            <div className="stat"><span className="label">Units</span><b>{UNITS.length}<span className="faint" style={{ fontSize: 15, fontWeight: 500 }}> of {UNITS.length + PLANNED_UNITS.length}</span></b></div>
            <div className="stat"><span className="label">Questions asked</span><b>{asked}</b></div>
            <div className="bar" style={{ gridColumn: "1 / -1" }} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Course progress"><span style={{ width: `${pct}%` }} /></div>
            <p className="faint" style={{ gridColumn: "1 / -1", fontSize: 12, margin: 0 }}>Whole course: ~{PLANNED_LESSONS} lessons in Part 1 ({LESSONS.length} written so far; the rest are estimates, one per marker group) and {CASES_PLANNED} cases in Part 2.</p>
          </div>
        </section>

        <div className="stack" style={{ gap: 4 }}>
          <h2 className="bw-part">Part 1 · Know your markers</h2>
          <p className="faint" style={{ fontSize: 13 }}>Each block is one lesson: Learn, a quick check, and a chat with Claude. A lesson opens when you finish the one before. Every number names its source and how firm it is.</p>
        </div>

        {UNITS.map((u) => {
          const sc = unitScore(u.lessons);
          return (
            <section key={u.id} aria-labelledby={`u-${u.id}`}>
              <div className="section-head">
                <h2 id={`u-${u.id}`}>Unit {u.n} · {u.title}</h2>
                <span className="faint" style={{ fontSize: 13 }}>
                  {u.lessons.filter((l) => isLessonComplete(progress, l)).length} of {u.lessons.length} done{sc ? ` · quick checks ${sc.ok}/${sc.n} fully right` : ""}
                </span>
              </div>
              <p className="muted" style={{ fontSize: 14, marginBottom: 10 }}>{u.blurb}</p>
              <div className="rl-days">
                {u.lessons.map((l) => {
                  const c = isLessonComplete(progress, l);
                  const open = isLessonOpen(progress, l);
                  const n = LESSONS.findIndex((x) => lessonKey(x) === lessonKey(l)) + 1;
                  const r = lessonRecord(progress, l);
                  const inner = (
                    <>
                      <span className={`num${c ? " done" : l === cur ? " current" : ""}`}>{c ? "✓" : n}</span>
                      <span className="stack grow" style={{ gap: 2, minWidth: 0 }}>
                        <span className="rl-day-title">{l.title}</span>
                        <span className="faint rl-day-sub">{l.kind === "marker" ? "Marker" : "Skill"}{r.chat.length ? ` · ${r.chat.filter((m) => m.role === "user").length} asked` : ""}</span>
                      </span>
                    </>
                  );
                  return open
                    ? <Link key={l.id} href={lessonHref(l)} className="rl-daycard" title={l.oneLine}>{inner}</Link>
                    : <div key={l.id} className="rl-daycard locked" title="Opens when you finish the lesson before">{inner}</div>;
                })}
              </div>
            </section>
          );
        })}

        <section aria-labelledby="planned">
          <div className="section-head">
            <h2 id="planned">Coming next</h2>
            <span className="faint" style={{ fontSize: 13 }}>Written and added a unit or two at a time</span>
          </div>
          <div className="rl-days">
            {PLANNED_UNITS.map((u) => (
              <div key={u.n} className="rl-daycard locked">
                <span className="num">{u.n}</span>
                <span className="stack grow" style={{ gap: 2, minWidth: 0 }}>
                  <span className="rl-day-title">{u.title}</span>
                  <span className="faint rl-day-sub" title={u.blurb}>{u.blurb}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="card pad stack" style={{ gap: 6 }} aria-labelledby="part2">
          <h2 id="part2" className="bw-part">Part 2 · Case trainer</h2>
          <p className="muted" style={{ fontSize: 14 }}>40 invented patients with realistic Indian lab reports: lipids, blood sugar, thyroid, blood count and iron, liver, kidney and mixed check-ups. Each set of cases unlocks when you finish the matching unit, starting with the 8 lipid and metabolic cases from the Blood Panel Case Trainer.</p>
        </section>

        <section className="card pad stack" style={{ gap: 10 }}>
          <span className="label">Your progress and chats</span>
          <p className="muted" style={{ fontSize: 14 }}>Saved in this browser. Download your questions to Claude as a readable file, or a backup you can import in another browser.</p>
          <div className="row wrap">
            <button type="button" className="btn" onClick={() => download("bloodwork-chats.md", chatLog(progress), "text/markdown")}>Download chat log (.md)</button>
            <button type="button" className="btn" onClick={() => download("bloodwork-backup.json", JSON.stringify(progress, null, 1), "application/json")}>Download backup (.json)</button>
            <button type="button" className="btn" onClick={() => fileRef.current?.click()}>Import backup</button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} />
            {msg && <span className="faint" style={{ fontSize: 13 }}>{msg}</span>}
          </div>
        </section>
      </main>
    </>
  );
}
