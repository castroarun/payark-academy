"use client";

import Link from "next/link";
import { BIBLE, allDays, dayHref, dayKey, dayLabel, studyFor } from "@/data/bible";
import { dayRec, useBibleProgress } from "@/lib/bible-progress";
import { Icon, ICONS } from "@/components/site/SiteParts";

/** Dashboard / Theology card: the next day to study (first one whose quiz isn't done). */
export default function BibleCard() {
  const { progress } = useBibleProgress();
  const days = allDays();
  const isDone = (b: (typeof days)[number]) => {
    const s = studyFor(b.book.id, b.day);
    const r = dayRec(progress, dayKey(b.book.id, b.day));
    return Boolean(s?.quiz.length && s.quiz.every((q) => r.quiz[q.id] !== undefined));
  };
  const done = days.filter(isDone).length;
  const next = days.find((d) => !isDone(d)) ?? days[0];
  const s = studyFor(next.book.id, next.day);
  return (
    <Link href={dayHref(next.book.id, next.day)} className="card prac-card">
      <div className="thumb">
        {/* Cover made like the other course covers (source: scripts/bible/thumb/bible.html, rendered at 1280×720). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/thumbs/bible.jpg" alt="" loading="lazy" />
        <span className="badge">{next.book.name}</span>
      </div>
      <div className="course-body">
        <span className="label">Theology · Bible study</span>
        <h3>{BIBLE.title}</h3>
        <p className="muted clamp2" style={{ fontSize: 14 }}>Next: {dayLabel(next.book, next.day)}{s ? `, ${s.title}` : ""}</p>
        <p className="mono faint">{done} of {days.length} days studied</p>
        <div className="bar"><span style={{ width: `${Math.round((100 * done) / days.length)}%` }} /></div>
        <div className="course-next row" style={{ justifyContent: "space-between" }}>
          <span className="faint">Warm-up · read · study · words · watch · quiz · reflect</span>
          <span className="row" style={{ gap: 6, fontWeight: 600 }}>{done ? "Continue" : "Start"} <Icon d={ICONS.arrow} /></span>
        </div>
      </div>
    </Link>
  );
}
