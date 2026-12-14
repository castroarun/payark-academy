"use client";

import Link from "next/link";
import { useCourses } from "@/lib/use-courses";
import { SiteTopBar } from "@/components/site/SiteParts";
import Course from "@/components/dashboard/CourseCard";
import ResearchCard from "@/components/research/ResearchCard";
import BloodworkCard from "@/components/bloodwork/BloodworkCard";

// ─────────────────────────────────────────────────────────────
// Health & Nutrition: one home for the health courses.
//  - Longevity & Healthspan: the science of ageing better (video course)
//  - Podcast Lab: one expert podcast a day
//  - Research Lab: one research paper a day, with journal and chat
//  - Bloodwork: learn to read an Indian lab report, marker by marker
// ─────────────────────────────────────────────────────────────

const WHAT = [
  { name: "Longevity & Healthspan", what: "The science of ageing better: blood and fitness markers, cardio, strength, protein, sleep, supplements and longevity drugs, ending in a 90-day plan." },
  { name: "Podcast Lab", what: "One expert podcast a day: nutrition first, then training, then mindset." },
  { name: "Research Lab", what: "One research paper a day for 90 days: learn to judge evidence, with a journal, a worked appraisal, a quiz and a chat." },
  { name: "Bloodwork", what: "Learn to read an Indian lab report: what each marker means, where its cut-offs come from, a quick check and a chat per marker, then case studies." },
];

export default function HealthHub() {
  const health = useCourses().filter((c) => c.category === "health");
  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/">← All courses</Link></nav>
        <div className="stack" style={{ gap: 6 }}>
          <span className="label">Section</span>
          <h1>Health &amp; Nutrition</h1>
          <p className="muted" style={{ maxWidth: 760 }}>Four ways in: a structured course, a daily podcast, a daily research paper, and a course on reading your lab reports.</p>
        </div>
        <div className="courses">
          {health.map((c) => <Course key={c.id} c={c} />)}
          <ResearchCard />
          <BloodworkCard />
        </div>
        <section className="card pad stack" style={{ gap: 10 }} aria-labelledby="what">
          <h2 id="what" style={{ fontSize: 17, fontWeight: 700 }}>What each one is</h2>
          <ul className="rl-list">
            {WHAT.map((w) => <li key={w.name}><b>{w.name}:</b> {w.what}</li>)}
          </ul>
        </section>
      </main>
    </>
  );
}
