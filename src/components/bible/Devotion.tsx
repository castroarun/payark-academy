"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteTopBar } from "@/components/site/SiteParts";
import Podcast from "@/components/bible/Podcast";
import { DEVOTIONS, DEVOTIONS_PATH, devotionById } from "@/data/bible/devotions";
import { PASSAGES } from "@/data/bible/passages";

const nice = (r: string) => r.replace("-", "–");
const longDate = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

function Passage({ r, ctx }: { r: string; ctx?: boolean }) {
  const v = PASSAGES[r] ?? [];
  return (
    <div className={ctx ? "dv-ctx" : ""}>
      <p className="dv-ref">{ctx ? `Setting · ${nice(r)}` : nice(r)}</p>
      <p className="dv-text">{v.map((x) => <span key={x.at}><sup>{x.at.split(":")[1]}</sup>{x.text} </span>)}</p>
    </div>
  );
}

/** One day of his devotions calendar: the podcast episode, then the day's passages (setting greyed first). */
export default function Devotion({ id }: { id: string }) {
  const d = devotionById(id);
  if (!d) return null;
  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb"><Link href={DEVOTIONS_PATH}>← Daily devotions</Link></nav>
        <div className="stack" style={{ gap: 4 }}>
          <span className="label">{longDate(d.date)}</span>
          <h1>{d.title}</h1>
          <p className="muted">{d.passages.map(nice).join(" · ")}</p>
        </div>
        <section className="card pad dv-read">
          {(d.context ?? []).map((r) => <Passage key={r} r={r} ctx />)}
          {d.passages.map((r) => <Passage key={r} r={r} />)}
          <p className="faint" style={{ fontSize: 12, margin: 0 }}>World English Bible (public domain).</p>
        </section>
        <Podcast ep={d.podcast} subtitle={d.passages.map(nice).join(", ")} />
      </main>
    </>
  );
}

/** The list of devotion days, newest first. */
export function DevotionList() {
  const [today] = useState(() => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10)); // IST date
  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/bible">← Bible Study</Link></nav>
        <div className="stack" style={{ gap: 6 }}>
          <span className="label">Theology</span>
          <h1>Daily devotions</h1>
          <p className="muted" style={{ maxWidth: 760 }}>One short podcast for each day of your devotions calendar, covering all of that day’s passages together, with any setting needed first. The passages follow below the player.</p>
        </div>
        <ol className="bb-days">
          {DEVOTIONS.map((d) => (
            <li key={d.id}>
              <Link href={`${DEVOTIONS_PATH}/${d.id}`} className="bb-dayrow">
                <span className="mono faint">{d.date.slice(8)}/{d.date.slice(5, 7)}</span>
                <span><b>{d.passages.map(nice).join(" · ")}</b><span className="muted"> · {d.title}</span></span>
                <span className="faint">{d.date === today ? "today" : d.date > today ? "coming" : ""}</span>
              </Link>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}
