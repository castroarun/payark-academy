"use client";

import Link from "next/link";
import { SiteTopBar } from "@/components/site/SiteParts";
import { BIBLE, BOOKS, dayHref, dayKey, dayLabel, daysInBook, studyFor } from "@/data/bible";
import { dayRec, useBibleProgress } from "@/lib/bible-progress";

/** Bible Study home: each book, its days (two chapters each), and what's done. */
export default function BibleOverview() {
  const { progress } = useBibleProgress();
  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/theology">← Theology</Link></nav>
        <div className="stack" style={{ gap: 6 }}>
          <span className="label">Theology</span>
          <h1>{BIBLE.title}</h1>
          <p className="muted" style={{ maxWidth: 760 }}>Two chapters a day, studied, not just read. Each day: a warm-up, the text with notes beside the verses, the setting and the author’s aim, key Hebrew words, cross references, a video where one helps, a hard quiz and a few questions to reflect on. Every day is open: go to wherever you are in your reading.</p>
        </div>
        <Link href="/bible/year" className="card pad bb-dayrow" style={{ gridTemplateColumns: "auto 1fr auto", alignItems: "center" }}>
          <span style={{ fontSize: 22 }}>📖</span>
          <span><b>Bible in a Year</b><span className="muted"> · the whole Bible in 365 days, each day with a Mira-and-Joel podcast</span></span>
          <span className="faint">open →</span>
        </Link>
        <Link href="/bible/devotions" className="card pad bb-dayrow" style={{ gridTemplateColumns: "auto 1fr auto", alignItems: "center" }}>
          <span style={{ fontSize: 22 }}>🎧</span>
          <span><b>Daily devotions</b><span className="muted"> · a short two-host podcast for each day of your devotions calendar</span></span>
          <span className="faint">open →</span>
        </Link>
        {BOOKS.map((b) => (
          <section key={b.id} className="card pad stack" style={{ gap: 12 }}>
            <div className="stack" style={{ gap: 4 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700 }}>{b.name}</h2>
              <p className="muted">{b.intro}</p>
            </div>
            <ol className="bb-days">
              {Array.from({ length: daysInBook(b) }, (_, i) => i + 1).map((d) => {
                const s = studyFor(b.id, d);
                const r = dayRec(progress, dayKey(b.id, d));
                const done = s && s.quiz.length > 0 && s.quiz.every((q) => r.quiz[q.id] !== undefined);
                return (
                  <li key={d}>
                    <Link href={dayHref(b.id, d)} className="bb-dayrow">
                      <span className="mono faint">Day {d}</span>
                      <span><b>{dayLabel(b, d)}</b>{s ? <span className="muted"> · {s.title}</span> : <span className="faint"> · text ready, study coming</span>}</span>
                      <span className="faint">{done ? "✓ done" : r.readAt ? "read" : ""}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
        <p className="faint" style={{ fontSize: 13 }}>Text: {BIBLE.translation}. Facts about authorship, dates and history name their sources at the end of each day; where scholars and traditions disagree, the study gives the main views.</p>
      </main>
    </>
  );
}
