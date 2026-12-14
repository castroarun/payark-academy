"use client";

import { useState } from "react";
import Link from "next/link";
import { BLOODWORK } from "@/data/bloodwork";
import { GLOSSARY } from "@/data/bloodwork/glossary";
import { SOURCES, TIER_HELP, TIER_LABEL } from "@/data/bloodwork/sources";
import type { Tier } from "@/data/bloodwork/types";
import { SiteTopBar } from "@/components/site/SiteParts";

// Bloodwork cheat sheet: every term A–Z with search, plus the source list
// and what the four "how firm is this number" tags mean.

export default function Glossary() {
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase();
  const terms = GLOSSARY.filter((t) => !s || `${t.term} ${t.text}`.toLowerCase().includes(s));
  return (
    <>
      <SiteTopBar />
      <main className="dash">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/health">Health &amp; Nutrition</Link><span>/</span><Link href={BLOODWORK.basePath}>Bloodwork</Link>
        </nav>
        <div className="stack" style={{ gap: 6 }}>
          <span className="label">Cheat sheet</span>
          <h1>Glossary</h1>
          <p className="muted">{GLOSSARY.length} terms in plain words, plus where the course&apos;s numbers come from.</p>
        </div>
        <section className="card pad stack" style={{ gap: 10 }} aria-labelledby="tiers">
          <h2 id="tiers" className="bw-h2">How firm is a number?</h2>
          <ul className="rl-list">
            {(Object.keys(TIER_LABEL) as Tier[]).map((t) => <li key={t}><span className={`bw-tag ${t}`}>{TIER_LABEL[t]}</span> {TIER_HELP[t]}</li>)}
          </ul>
        </section>
        <section className="stack" style={{ gap: 10 }} aria-labelledby="terms">
          <div className="row wrap" style={{ justifyContent: "space-between" }}>
            <h2 id="terms" className="bw-h2">Terms A–Z</h2>
            <input className="rl-input" type="search" placeholder="Search terms" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search terms" style={{ maxWidth: 320 }} />
          </div>
          <dl className="bw-gloss">
            {terms.map((t) => (
              <div key={t.id} id={t.id}>
                <dt>{t.term}</dt>
                <dd>{t.text}</dd>
              </div>
            ))}
            {!terms.length && <p className="faint">No match.</p>}
          </dl>
        </section>
        <section className="card pad stack" style={{ gap: 10 }} aria-labelledby="srcs">
          <h2 id="srcs" className="bw-h2">Sources</h2>
          <ul className="rl-list bw-srclist">
            {Object.values(SOURCES).map((x) => (
              <li key={x.id} id={`src-${x.id}`}>
                <span className={`bw-tag ${x.tier}`}>{x.short} · {TIER_LABEL[x.tier]}</span>{" "}
                {x.url ? <a href={x.url} target="_blank" rel="noreferrer">{x.full}</a> : x.full}
              </li>
            ))}
          </ul>
        </section>
        <p className="faint" style={{ fontSize: 13 }}>For learning, not medical advice. Take your own results to your doctor.</p>
      </main>
    </>
  );
}
