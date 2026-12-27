"use client";

import Link from "next/link";
import { SiteTopBar } from "@/components/site/SiteParts";
import { YEAR, YEAR_DAYS, yearHref, yearLabel } from "@/data/bible/year";
import { dayRec, useBibleProgress } from "@/lib/bible-progress";

/** Bible in a Year home: the whole Bible in 365 days, in The Bible Recap's reading order. */
export default function YearOverview() {
  const { progress } = useBibleProgress();
  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/theology">← Theology</Link></nav>
        <div className="stack" style={{ gap: 6 }}>
          <span className="label">Theology</span>
          <h1>{YEAR.title}</h1>
          <p className="muted" style={{ maxWidth: 780 }}>
            The whole Bible in 365 days, read in the order events happened, following the reading plan of <a href={YEAR.planUrl} target="_blank" rel="noreferrer">The Bible Recap</a>.
            Each day: a podcast with Mira and Joel that goes through the chapters with the key verses read out, then the text with notes beside the verses, the setting, Hebrew and Greek words, cross references, a video where one helps, a quiz and a few questions to reflect on.
          </p>
        </div>
        <ol className="bb-days">
          {YEAR_DAYS.map((d) => {
            const r = dayRec(progress, `year/${d.day}`);
            const done = d.study && d.study.quiz.every((q) => r.quiz[q.id] !== undefined);
            return (
              <li key={d.day}>
                <Link href={yearHref(d.day)} className="bb-dayrow">
                  <span className="mono faint">Day {d.day}</span>
                  <span><b>{yearLabel(d)}</b>{d.study && <span className="muted"> · {d.study.title}</span>}</span>
                  <span className="faint">{done ? "✓ done" : r.readAt ? "read" : ""}</span>
                </Link>
              </li>
            );
          })}
        </ol>
        <p className="faint" style={{ fontSize: 13 }}>New days are added a few at a time, ahead of where you are. Text: World English Bible (public domain). Only the reading order comes from The Bible Recap; the study and the episodes are our own.</p>
      </main>
    </>
  );
}
