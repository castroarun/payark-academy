"use client";

import Link from "next/link";
import { BLOODWORK, CASES_PLANNED, COURSE_STEPS, LESSONS, PLANNED_LESSONS, lessonHref } from "@/data/bloodwork";
import { completedLessons, currentLesson, useBloodworkProgress } from "@/lib/bloodwork-progress";
import { Icon, ICONS } from "@/components/site/SiteParts";

/** Dashboard and /health card for Bloodwork: same layout as ResearchCard. Live numbers only; none on the image. */
export default function BloodworkCard() {
  const { progress } = useBloodworkProgress();
  const done = completedLessons(progress);
  const cur = currentLesson(progress);
  const pct = Math.round((100 * done) / COURSE_STEPS); // whole course: all Part 1 lessons + Part 2 cases
  return (
    <Link href={done ? lessonHref(cur) : BLOODWORK.basePath} className="card prac-card">
      <div className="thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/thumbs/bloodwork.jpg" alt="" loading="lazy" />
        <span className="badge">{pct}% of course</span>
      </div>
      <div className="course-body">
        <span className="label">Health &amp; nutrition · Lab reports</span>
        <h3>{BLOODWORK.title}</h3>
        <p className="muted clamp2" style={{ fontSize: 14 }}>Next: {cur.title}. {cur.oneLine}</p>
        <p className="mono faint">{done} of ~{PLANNED_LESSONS} lessons · 0 of {CASES_PLANNED} cases · {LESSONS.length} written so far</p>
        <div className="bar"><span style={{ width: `${pct}%` }} /></div>
        <div className="course-next row" style={{ justifyContent: "space-between" }}>
          <span className="faint">Learn · quick check · discuss</span>
          <span className="row" style={{ gap: 6, fontWeight: 600 }}>{done ? "Continue" : "Start"} <Icon d={ICONS.arrow} /></span>
        </div>
      </div>
    </Link>
  );
}
