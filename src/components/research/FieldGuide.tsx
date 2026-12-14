"use client";

import Link from "next/link";
import { RESEARCH } from "@/data/research";
import { BIAS_TERMS, CHECK_SOURCES, DESIGNS, NUMBER_TERMS, PAPER_ANATOMY, SCORECARD, type Term } from "@/data/research/guide";
import { SiteTopBar } from "@/components/site/SiteParts";
import Md from "./Md";

// The field guide: study designs (strong vs weak signs for each), the
// ten-question scorecard, bias and statistics glossaries, and where to
// check a paper's standing. Day 1 teaches it; every day links here.

const SECTIONS = [
  { id: "anatomy", label: "Parts of a paper" },
  { id: "designs", label: "Study designs" },
  { id: "scorecard", label: "Strong vs weak" },
  { id: "bias", label: "Bias" },
  { id: "numbers", label: "Numbers" },
  { id: "check", label: "Check a paper" },
];

function Terms({ items }: { items: Term[] }) {
  return (
    <dl className="rl-terms">
      {items.map((t) => (
        <div key={t.term} className="card pad">
          <dt>{t.term}</dt>
          <dd>{t.plain}</dd>
          {t.watch && <dd className="faint"><b>Watch for:</b> {t.watch}</dd>}
        </div>
      ))}
    </dl>
  );
}

export default function FieldGuide() {
  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb"><Link href={RESEARCH.basePath}>← Research Lab</Link></nav>
        <div className="stack" style={{ gap: 6 }}>
          <span className="label">Reference</span>
          <h1>Field guide: reading and judging research</h1>
          <p className="muted" style={{ maxWidth: 760 }}>Keep this open while you read. Day 1 walks through it; every day links back here.</p>
        </div>
        <nav className="row wrap rl-jump" aria-label="Sections">
          {SECTIONS.map((s) => <a key={s.id} className="btn small" href={`#${s.id}`}>{s.label}</a>)}
        </nav>

        <section id="anatomy" className="stack" style={{ gap: 12 }}>
          <h2 className="rl-h2">Parts of a paper, and what to find in each</h2>
          <div className="rl-tablewrap">
            <table className="rl-table rl-table-plain">
              <tbody>
                {PAPER_ANATOMY.map((a) => <tr key={a.part}><th scope="row">{a.part}</th><td>{a.find}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>

        <section id="designs" className="stack" style={{ gap: 12 }}>
          <h2 className="rl-h2">Study designs</h2>
          <p className="muted" style={{ fontSize: 14 }}>Roughly from the top of the evidence pyramid down. Design is a starting point: a strong cohort can beat a weak trial (Day 2). For each, what it can show, and the signs of a strong or a weak one.</p>
          <div className="rl-designs">
            {DESIGNS.map((d) => (
              <article key={d.id} className="card pad stack" style={{ gap: 10 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700 }}>{d.name}</h3>
                <Md text={d.what} />
                <p style={{ fontSize: 14 }}><b>Can show:</b> {d.canShow}</p>
                <div className="rl-sw">
                  <div><span className="label" style={{ color: "#047857" }}>Signs it&apos;s strong</span><ul className="rl-list">{d.strong.map((s) => <li key={s}>{s}</li>)}</ul></div>
                  <div><span className="label" style={{ color: "#b91c1c" }}>Signs it&apos;s weak</span><ul className="rl-list">{d.weak.map((s) => <li key={s}>{s}</li>)}</ul></div>
                </div>
                {d.example && <p className="faint" style={{ fontSize: 13 }}>In this course: {d.example}</p>}
              </article>
            ))}
          </div>
        </section>

        <section id="scorecard" className="stack" style={{ gap: 12 }}>
          <h2 className="rl-h2">Strong or weak? Ten questions for any paper</h2>
          <p className="muted" style={{ fontSize: 14 }}>Go down the list after pass 3. Mostly strong answers: a 4–5 trust rating. A few weak ones on the important questions (comparability, measurement, registration) are enough to drop it to 2–3.</p>
          <div className="rl-tablewrap">
            <table className="rl-table rl-table-plain">
              <thead><tr><th>#</th><th>Question</th><th>Strong</th><th>Weak</th></tr></thead>
              <tbody>
                {SCORECARD.map((s, i) => (
                  <tr key={s.q}><td className="mono">{i + 1}</td><td><b>{s.q}</b></td><td>{s.strong}</td><td>{s.weak}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="bias" className="stack" style={{ gap: 12 }}>
          <h2 className="rl-h2">Bias and confounding</h2>
          <Terms items={BIAS_TERMS} />
        </section>

        <section id="numbers" className="stack" style={{ gap: 12 }}>
          <h2 className="rl-h2">The numbers</h2>
          <Terms items={NUMBER_TERMS} />
        </section>

        <section id="check" className="stack" style={{ gap: 12 }}>
          <h2 className="rl-h2">Check a paper&apos;s standing</h2>
          <ul className="rl-list">
            {CHECK_SOURCES.map((c) => <li key={c.url}><a href={c.url} target="_blank" rel="noreferrer">{c.title}</a>: {c.note}</li>)}
          </ul>
        </section>
      </main>
    </>
  );
}
