"use client";

import Link from "next/link";
import { RESEARCH, dayHref, dayTitle, paperForDay } from "@/data/research";
import { completedCount, currentDay, streak, useResearchProgress } from "@/lib/research-progress";
import { Icon, ICONS } from "@/components/site/SiteParts";

/** Dashboard card for Research Lab: today's day, days done and streak. */
export default function ResearchCard() {
  const { progress } = useResearchProgress();
  const done = completedCount(progress);
  const today = currentDay(progress, RESEARCH.totalDays);
  const p = paperForDay(today);
  const pct = Math.round((100 * done) / RESEARCH.totalDays);
  return (
    <div className="courses">
      <Link href={dayHref(today)} className="card prac-card">
        <div className="prac-card-top">
          <div className="stack" style={{ gap: 2 }}>
            <span className="label">Day</span>
            <b className="prac-big" style={{ fontSize: 40 }}>{today}<span className="faint" style={{ fontSize: 18, fontWeight: 500 }}> / {RESEARCH.totalDays}</span></b>
          </div>
          <div className="prac-split">
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span className="faint" style={{ fontSize: 12 }}>{done} {done === 1 ? "day" : "days"} done</span>
              <span className="mono faint">{streak(progress)}-day streak</span>
            </div>
            <div className="bar"><span style={{ width: `${pct}%` }} /></div>
          </div>
        </div>
        <div className="course-body">
          <span className="label">Research skills · Health &amp; fitness</span>
          <h3>{RESEARCH.title}</h3>
          <p className="muted clamp2" style={{ fontSize: 14 }}>Today: {p ? `${p.firstAuthor} ${p.year}, ${dayTitle(today)}` : dayTitle(today)}</p>
          <div className="course-next row" style={{ justifyContent: "space-between" }}>
            <span className="faint">Brief · read · journal · compare · quiz · discuss</span>
            <span className="row" style={{ gap: 6, fontWeight: 600 }}>{done ? "Continue" : "Start"} <Icon d={ICONS.arrow} /></span>
          </div>
        </div>
      </Link>
    </div>
  );
}
