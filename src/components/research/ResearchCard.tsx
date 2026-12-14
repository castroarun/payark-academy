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
        <div className="thumb">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/thumbs/research-lab.jpg" alt="" loading="lazy" />
          <span className="badge">Day {today} / {RESEARCH.totalDays}</span>
        </div>
        <div className="course-body">
          <span className="label">Research skills · Health &amp; fitness</span>
          <h3>{RESEARCH.title}</h3>
          <p className="muted clamp2" style={{ fontSize: 14 }}>Today: {p ? `${p.firstAuthor} ${p.year}, ${dayTitle(today)}` : dayTitle(today)}</p>
          <p className="mono faint">{done} of {RESEARCH.totalDays} days done · {streak(progress)}-day streak</p>
          <div className="bar"><span style={{ width: `${pct}%` }} /></div>
          <div className="course-next row" style={{ justifyContent: "space-between" }}>
            <span className="faint">Brief · read · journal · compare · quiz · discuss</span>
            <span className="row" style={{ gap: 6, fontWeight: 600 }}>{done ? "Continue" : "Start"} <Icon d={ICONS.arrow} /></span>
          </div>
        </div>
      </Link>
    </div>
  );
}
