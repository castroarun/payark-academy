"use client";

import Link from "next/link";
import { YEAR, YEAR_DAYS, yearHref, yearLabel } from "@/data/bible/year";
import { dayRec, useBibleProgress } from "@/lib/bible-progress";
import { Icon, ICONS } from "@/components/site/SiteParts";

/** Dashboard / Theology card for Bible in a Year: the next day whose quiz isn't done, with its podcast. */
export default function YearCard() {
  const { progress } = useBibleProgress();
  const isDone = (d: (typeof YEAR_DAYS)[number]) => {
    const r = dayRec(progress, `year/${d.day}`);
    return Boolean(d.study?.quiz.length && d.study.quiz.every((q) => r.quiz[q.id] !== undefined));
  };
  const done = YEAR_DAYS.filter(isDone).length;
  const next = YEAR_DAYS.find((d) => !isDone(d)) ?? YEAR_DAYS[YEAR_DAYS.length - 1];
  return (
    <Link href={yearHref(next.day)} className="card prac-card">
      <div className="thumb">
        {/* Drawn cover (no image file): same palette as the Bible Study cover, its own words. */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #3b1f12, #6b3a1e)", color: "#fff", padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 8 }}>
          <span style={{ alignSelf: "flex-start", background: "#f6c945", color: "#3b1f12", fontWeight: 800, fontSize: 11, letterSpacing: ".06em", padding: "3px 8px", borderRadius: 999 }}>BIBLE IN A YEAR</span>
          <b style={{ fontSize: 26, lineHeight: 1.05, fontWeight: 900 }}>GENESIS TO<br />REVELATION</b>
          <span style={{ alignSelf: "flex-start", background: "#f6c945", color: "#3b1f12", fontWeight: 800, fontSize: 15, padding: "2px 10px" }}>365 DAYS · IN ORDER</span>
          <span style={{ fontSize: 12, opacity: 0.85 }}>A podcast every day · study · Hebrew &amp; Greek</span>
        </div>
        <span className="badge">Day {next.day} · 🎧</span>
      </div>
      <div className="course-body">
        <span className="label">Theology · Bible in a Year</span>
        <h3>{YEAR.title}</h3>
        <p className="muted clamp2" style={{ fontSize: 14 }}>Next: Day {next.day}, {yearLabel(next)}{next.study ? `: ${next.study.title}` : ""}</p>
        <p className="mono faint">{done} of {YEAR.days} days</p>
        <div className="bar"><span style={{ width: `${Math.max(1, Math.round((100 * done) / YEAR.days))}%` }} /></div>
        <div className="course-next row" style={{ justifyContent: "space-between" }}>
          <span className="faint">Podcast · read · study · words · quiz</span>
          <span className="row" style={{ gap: 6, fontWeight: 600 }}>{done ? "Continue" : "Start"} <Icon d={ICONS.arrow} /></span>
        </div>
      </div>
    </Link>
  );
}
