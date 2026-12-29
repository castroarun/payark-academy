"use client";

import Link from "next/link";
import type { CourseSummary } from "@/lib/course-summary";
import { useCourses } from "@/lib/use-courses";
import { Icon, ICONS, SiteTopBar, Thumb } from "@/components/site/SiteParts";
import PracticeCards from "@/components/practice/PracticeCards";
import Course from "./CourseCard";
import ResearchCard from "@/components/research/ResearchCard";
import BloodworkCard from "@/components/bloodwork/BloodworkCard";
import BibleCard from "@/components/bible/BibleCard";
import YearCard from "@/components/bible/YearCard";
import NuggetsBanner from "@/components/nuggets/NuggetsBanner";
import DojoBanner from "@/components/dojo/DojoBanner";

// ─────────────────────────────────────────────────────────────
// Dashboard: a "continue learning" card for the course you're furthest
// into, then the courses by section (Payments & technology, Health &
// nutrition, INFS CPT exam prep), and a few totals.
// Same look as the course player (styles in src/app/llm/llm.css).
// Every number shown is worked out from the progress saved in this browser.
// ─────────────────────────────────────────────────────────────

function Hero({ c }: { c: CourseSummary }) {
  return (
    <section className="card hero" aria-label={c.started ? "Continue learning" : "Start here"}>
      <Link href={c.continueHref} aria-label={`${c.started ? "Continue" : "Start"}: ${c.moduleLine}`}>
        <Thumb id={c.thumbId} />
      </Link>
      <div className="hero-body">
        <div className="row wrap" style={{ gap: 8 }}>
          <span className="pill ok">{c.started ? "Continue learning" : "Start here"}</span>
          <span className="faint" style={{ fontSize: 13 }}>{c.title}</span>
        </div>
        <h2>{c.moduleLine}</h2>
        <p className="muted" style={{ fontSize: 14 }}>Next: {c.stepLine}</p>
        <div className="row">
          <div className="bar grow" role="progressbar" aria-valuenow={c.modulePct} aria-valuemin={0} aria-valuemax={100} aria-label="Module progress">
            <span style={{ width: `${c.modulePct}%` }} />
          </div>
          <span className="mono faint">{c.modulePct}% of module</span>
        </div>
        <div className="row wrap" style={{ marginTop: 4 }}>
          <Link href={c.continueHref} className="btn primary">
            {c.started ? "Continue" : "Start"} <Icon d={ICONS.arrow} />
          </Link>
          <Link href={c.overviewHref} className="btn">Course overview</Link>
        </div>
      </div>
    </section>
  );
}

export default function Home({ name }: { name: string }) {
  const courses = useCourses();

  // The course you're furthest into; if nothing is started yet, the first course.
  const score = (c: CourseSummary) => c.pct + c.modulePct / 100;
  const hero = courses.reduce((best, c) => (score(c) > score(best) ? c : best), courses[0]);
  const started = courses.filter((c) => c.started).length;
  const modulesDone = courses.reduce((n, c) => n + c.modulesDone, 0);
  const videos = courses.reduce((n, c) => n + c.videosWatched, 0);

  const health = courses.filter((c) => c.category === "health");
  const other = courses.filter((c) => c.category !== "health");

  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <div className="stack" style={{ gap: 4 }}>
          <h1>Welcome back, {name}</h1>
          <p className="muted">
            {started ? "Pick up where you left off." : "Choose a course to begin. Your progress is saved as you go."}
          </p>
        </div>

        <Hero c={hero} />

        <section aria-labelledby="sec-tech">
          <div className="section-head">
            <h2 id="sec-tech">Payments &amp; technology</h2>
            <span className="faint" style={{ fontSize: 13 }}>{other.filter((c) => c.started).length} of {other.length} started</span>
          </div>
          <div className="courses">
            {other.map((c) => <Course key={c.id} c={c} />)}
          </div>
        </section>

        <section aria-labelledby="sec-health">
          <div className="section-head">
            <h2 id="sec-health">Health &amp; nutrition</h2>
            <Link href="/health" className="faint" style={{ fontSize: 13 }}>Longevity course, daily podcasts, a paper a day and lab reports</Link>
          </div>
          <div className="courses">
            {health.map((c) => <Course key={c.id} c={c} />)}
            <ResearchCard />
            <BloodworkCard />
          </div>
        </section>

        <section aria-labelledby="sec-cpt">
          <div className="section-head">
            <h2 id="sec-cpt">INFS CPT exam prep</h2>
            <Link href="/practice" className="faint" style={{ fontSize: 13 }}>Certified Personal Trainer revision: quiz rounds, mocks and viva drills</Link>
          </div>
          <PracticeCards />
        </section>

        <DojoBanner />
        <NuggetsBanner />

        <section aria-labelledby="sec-theology">
          <div className="section-head">
            <h2 id="sec-theology">Theology</h2>
            <Link href="/theology" className="faint" style={{ fontSize: 13 }}>Bible study, two chapters a day, in depth</Link>
          </div>
          <div className="courses">
            <YearCard />
            <BibleCard />
          </div>
        </section>

        <section aria-labelledby="my-progress">
          <div className="section-head">
            <h2 id="my-progress">Your progress</h2>
          </div>
          <div className="stats">
            <div className="card stat">
              <span className="label">Courses started</span>
              <b>{started} <span className="faint" style={{ fontSize: 15, fontWeight: 500 }}>of {courses.length}</span></b>
            </div>
            <div className="card stat">
              <span className="label">Modules completed</span>
              <b>{modulesDone}</b>
            </div>
            <div className="card stat">
              <span className="label">Videos watched</span>
              <b>{videos}</b>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
