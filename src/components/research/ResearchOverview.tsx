"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { PHASES, RESEARCH, dayHref, dayTitle, materialForDay, paperForDay } from "@/data/research";
import { completedCount, currentDay, dayRecord, isDayComplete, isDayOpen, streak, useResearchProgress, type ResearchProgress } from "@/lib/research-progress";
import { download, exportMarkdown } from "@/lib/research-export";
import { Icon, ICONS, SiteTopBar } from "@/components/site/SiteParts";

// ─────────────────────────────────────────────────────────────
// Research Lab home: today's day, progress and streak, the 90-day map by
// phase, and journal export / import.
// ─────────────────────────────────────────────────────────────

export default function ResearchOverview() {
  const { progress, replaceAll } = useResearchProgress();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const done = completedCount(progress);
  const today = currentDay(progress, RESEARCH.totalDays);
  const pct = Math.round((100 * done) / RESEARCH.totalDays);
  const todayPaper = paperForDay(today);
  const trustSum = Object.entries(progress.days).map(([, r]) => Number(r.journal.trust)).filter((n) => n > 0);

  const importJson = async (f: File) => {
    try {
      const data = JSON.parse(await f.text()) as ResearchProgress;
      if (!data || typeof data.days !== "object") throw new Error();
      if (!confirm("Replace the Research Lab progress in this browser with the file's?")) return;
      replaceAll(data);
      setMsg("Imported.");
    } catch {
      setMsg("That file isn't a Research Lab export.");
    }
  };

  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/health">← Health &amp; Nutrition</Link></nav>
        <div className="stack" style={{ gap: 6 }}>
          <span className="label">Health &amp; nutrition · Research skills</span>
          <h1>{RESEARCH.title}</h1>
          <p className="muted" style={{ maxWidth: 760 }}>{RESEARCH.tagline}</p>
        </div>

        <section className="card hero rl-hero" aria-label="Today">
          <div className="hero-body">
            <div className="row wrap" style={{ gap: 8 }}>
              <span className="pill ok">{done ? "Up next" : "Start here"}</span>
              <span className="faint" style={{ fontSize: 13 }}>Day {today} of {RESEARCH.totalDays}</span>
            </div>
            <h2>{dayTitle(today)}</h2>
            {todayPaper && <p className="muted" style={{ fontSize: 14 }}>{todayPaper.firstAuthor} et al., {todayPaper.journal} {todayPaper.year} · {todayPaper.design}</p>}
            <div className="row wrap">
              <Link className="btn primary" href={dayHref(today)}>{dayRecord(progress, today).startedAt ? "Continue" : "Start"} Day {today} <Icon d={ICONS.arrow} /></Link>
              <Link className="btn" href={`${RESEARCH.basePath}/papers`}>Paper list</Link>
              <Link className="btn" href={`${RESEARCH.basePath}/guide`}>Field guide</Link>
            </div>
          </div>
          <div className="rl-hero-stats">
            <div className="stat"><span className="label">Days done</span><b>{done}<span className="faint" style={{ fontSize: 15, fontWeight: 500 }}> / {RESEARCH.totalDays}</span></b></div>
            <div className="stat"><span className="label">Streak</span><b>{streak(progress)} <span className="faint" style={{ fontSize: 15, fontWeight: 500 }}>days</span></b></div>
            <div className="stat"><span className="label">Avg trust you gave</span><b>{trustSum.length ? (trustSum.reduce((a, b) => a + b, 0) / trustSum.length).toFixed(1) : "–"}</b></div>
            <div className="bar" style={{ gridColumn: "1 / -1" }} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Course progress"><span style={{ width: `${pct}%` }} /></div>
          </div>
        </section>

        <p className="faint" style={{ fontSize: 13 }}>
          Each block is one day: the number, the paper&apos;s first author and year, and its topic. <span className="rl-ready" aria-hidden="true" /> = the full brief, worked appraisal and quiz are written. Locked days open as you finish the one before.
        </p>

        {PHASES.map((ph) => (
          <section key={ph.id} aria-labelledby={`ph-${ph.id}`}>
            <div className="section-head">
              <h2 id={`ph-${ph.id}`}>{ph.title} <span className="faint" style={{ fontWeight: 500, fontSize: 14 }}>· {ph.days[1] !== ph.days[0] ? `Days ${ph.days[0]}–${ph.days[1]}` : `Day ${ph.days[0]}`}</span></h2>
              <span className="faint" style={{ fontSize: 13 }}>{ph.blurb}</span>
            </div>
            <div className="rl-days">
              {Array.from({ length: ph.days[1] - ph.days[0] + 1 }, (_, i) => ph.days[0] + i).map((d) => {
                const p = paperForDay(d);
                const c = isDayComplete(progress, d);
                const open = isDayOpen(progress, d);
                const ready = Boolean(materialForDay(d));
                const r = dayRecord(progress, d);
                const inner = (
                  <>
                    <span className={`num${c ? " done" : d === today ? " current" : ""}`}>{c ? "✓" : d}</span>
                    <span className="stack grow" style={{ gap: 2, minWidth: 0 }}>
                      <span className="rl-day-title">{p ? `${p.firstAuthor} ${p.year}` : dayTitle(d)}</span>
                      <span className="faint rl-day-sub">{r.journal.trust ? `Trust ${r.journal.trust}/5 · ` : ""}{p ? p.topic : d === 1 ? "Foundations lesson" : "Your pick"}{ready && !c && <span className="rl-ready" title="Ready: full brief, worked appraisal and quiz" aria-label="ready" />}</span>
                    </span>
                  </>
                );
                return open ? (
                  <Link key={d} href={dayHref(d)} className="rl-daycard" title={`Day ${d}: ${dayTitle(d)}${p?.teachingCase ? " (teaching case)" : ""}`}>{inner}</Link>
                ) : (
                  <div key={d} className="rl-daycard locked" title={`${dayTitle(d)} (opens after Day ${d - 1})`}>{inner}</div>
                );
              })}
            </div>
          </section>
        ))}

        <section className="card pad stack" style={{ gap: 10 }}>
          <span className="label">Your journal</span>
          <p className="muted" style={{ fontSize: 14 }}>Saved in this browser. Download it as a readable Markdown file, or as a backup file you can import in another browser.</p>
          <div className="row wrap">
            <button type="button" className="btn" onClick={() => download("research-lab-journal.md", exportMarkdown(progress), "text/markdown")}>Download journal (.md)</button>
            <button type="button" className="btn" onClick={() => download("research-lab-backup.json", JSON.stringify(progress, null, 1), "application/json")}>Download backup (.json)</button>
            <button type="button" className="btn" onClick={() => fileRef.current?.click()}>Import backup</button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} />
            {msg && <span className="faint" style={{ fontSize: 13 }}>{msg}</span>}
          </div>
        </section>
      </main>
    </>
  );
}
