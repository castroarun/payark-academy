"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PAPERS, RESEARCH, dayHref, materialForDay } from "@/data/research";
import type { Paper } from "@/data/research/types";
import { dayRecord, isDayComplete, isDayOpen, useResearchProgress } from "@/lib/research-progress";
import { SiteTopBar } from "@/components/site/SiteParts";

// ─────────────────────────────────────────────────────────────
// The paper list as a table, like the review Sheet, plus your own columns
// (done, your trust rating, quiz score). Filter by phase and topic, search,
// sort by any column.
// ─────────────────────────────────────────────────────────────

type SortKey = "day" | "year" | "citations" | "topic" | "author";

const PHASE_ORDER = ["1 · Reviews", "2 · Trials", "3 · Real world", "Spare / capstone pool"];

export default function PaperTable() {
  const { progress } = useResearchProgress();
  const [phase, setPhase] = useState("all");
  const [topic, setTopic] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "day", dir: 1 });

  const topics = useMemo(() => [...new Set(PAPERS.map((p) => p.topic))].sort(), []);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = PAPERS.filter(
      (p) =>
        (phase === "all" || p.phase === phase) &&
        (topic === "all" || p.topic === topic) &&
        (!needle || `${p.title} ${p.firstAuthor} ${p.journal} ${p.concept} ${p.why}`.toLowerCase().includes(needle)),
    );
    const val = (p: Paper): string | number =>
      sort.key === "day" ? p.day ?? 999 : sort.key === "year" ? p.year : sort.key === "citations" ? p.citations ?? 0 : sort.key === "topic" ? p.topic : p.firstAuthor;
    return [...list].sort((a, b) => (val(a) < val(b) ? -1 : val(a) > val(b) ? 1 : 0) * sort.dir);
  }, [phase, topic, q, sort]);

  const th = (key: SortKey, label: string) => (
    <th aria-sort={sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
      <button type="button" onClick={() => setSort((s) => ({ key, dir: s.key === key ? (s.dir === 1 ? -1 : 1) : 1 }))}>
        {label}{sort.key === key ? (sort.dir === 1 ? " ↑" : " ↓") : ""}
      </button>
    </th>
  );

  return (
    <>
      <SiteTopBar />
      <main className="dash rl-wide">
        <nav className="crumb" aria-label="Breadcrumb"><Link href={RESEARCH.basePath}>← Research Lab</Link></nav>
        <div className="stack" style={{ gap: 4 }}>
          <h1>Paper list</h1>
          <p className="muted" style={{ fontSize: 14 }}>
            {PAPERS.length} papers, each checked against its PubMed record on 4 Dec 2026: the right paper, not retracted, free full text (the title links to it). {PAPERS.filter((p) => p.day).length} are scheduled on Days 2–85; the rest are spares for swaps and your capstone.
          </p>
        </div>

        <div className="row wrap rl-filters">
          <select className="rl-input" value={phase} onChange={(e) => setPhase(e.target.value)} aria-label="Phase">
            <option value="all">All phases</option>
            {PHASE_ORDER.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          <select className="rl-input" value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Topic">
            <option value="all">All topics</option>
            {topics.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <input className="rl-input grow" placeholder="Search title, author, journal…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
          <span className="faint" style={{ fontSize: 13 }}>{rows.length} shown</span>
        </div>

        <div className="rl-tablewrap">
          <table className="rl-table">
            <thead>
              <tr>
                {th("day", "Day")}
                <th>You</th>
                <th>Paper (opens free full text)</th>
                {th("topic", "Topic")}
                <th>Design</th>
                <th>What it teaches</th>
                <th>Why it&apos;s on the list</th>
                {th("author", "First author")}
                {th("year", "Year")}
                <th>Journal</th>
                {th("citations", "Cited")}
                <th>Checks</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const r = p.day ? dayRecord(progress, p.day) : null;
                const m = p.day ? materialForDay(p.day) : undefined;
                const quizRight = m && r ? m.quiz.filter((x) => r.quiz[x.id] === x.answer).length : 0;
                const status = !p.day ? "Spare" : isDayComplete(progress, p.day) ? "Done" : r?.startedAt ? "Started" : "";
                return (
                  <tr key={p.pmid} id={`pmid-${p.pmid}`}>
                    <td className="mono">
                      {p.day ? (isDayOpen(progress, p.day) ? <Link href={dayHref(p.day)}>{p.day}</Link> : p.day) : "–"}
                    </td>
                    <td><div className="rl-you">
                      {status && <span className={`pill${status === "Done" ? " ok" : ""}`}>{status}</span>}
                      {r?.journal.trust && <span className="faint">trust {r.journal.trust}/5</span>}
                      {m && r?.quizDoneAt && <span className="faint">quiz {quizRight}/{m.quiz.length}</span>}
                      {p.day && !m && <span className="faint">material soon</span>}
                    </div></td>
                    <td className="rl-title"><a href={p.freeUrl} target="_blank" rel="noreferrer">{p.title}</a></td>
                    <td>{p.topic}</td>
                    <td>{p.design}{p.teachingCase && <span className="pill warn" style={{ marginLeft: 6 }}>teaching case</span>}</td>
                    <td className="rl-text">{p.concept}</td>
                    <td className="rl-text">{p.why}</td>
                    <td>{p.firstAuthor}</td>
                    <td className="mono">{p.year}</td>
                    <td><i>{p.journal}</i></td>
                    <td className="mono">{p.citations?.toLocaleString() ?? "–"}</td>
                    <td className="rl-text faint">
                      PubMed <a href={`https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/`} target="_blank" rel="noreferrer">{p.pmid}</a> · not retracted · free ({p.freeSource === "PMC" ? "PMC" : p.freeSource}){p.notes ? ` · ${p.notes}` : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
