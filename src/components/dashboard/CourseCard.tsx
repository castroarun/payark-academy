"use client";

import Link from "next/link";
import { categoryLabel } from "@/data/categories";
import type { CourseSummary } from "@/lib/course-summary";
import { Thumb } from "@/components/site/SiteParts";

/** One video course as a card: thumbnail, progress and what's next. Used on the dashboard and section pages. */
export default function Course({ c }: { c: CourseSummary }) {
  return (
    <Link href={c.started ? c.continueHref : c.overviewHref} className="card course">
      <Thumb id={c.thumbId} badge={`${c.moduleCount} modules`} />
      <div className="course-body">
        <span className="label">{categoryLabel(c.category)}</span>
        <h3>{c.title}</h3>
        <p className="muted clamp2" style={{ fontSize: 14 }}>{c.tagline}</p>
        <p className="mono faint">{c.meta}</p>
        <div className="row">
          <div className="bar grow" role="progressbar" aria-valuenow={c.pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${c.title} progress`}>
            <span style={{ width: `${c.pct}%` }} />
          </div>
          <span className="mono faint">{c.pct}%</span>
        </div>
        <div className="course-next">
          <div className="row" style={{ gap: 8 }}>
            <span className="dot" style={{ background: c.color }} aria-hidden="true" />
            <span className="grow" style={{ fontWeight: 600 }}>
              {c.started ? "Next" : "Starts with"}: {c.moduleLine}
            </span>
          </div>
          <p className="faint" style={{ marginTop: 2, paddingLeft: 16 }}>
            {c.modulesDone} of {c.moduleCount} modules done
          </p>
        </div>
      </div>
    </Link>
  );
}
