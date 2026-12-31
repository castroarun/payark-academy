"use client";

import { Fragment, useState } from "react";
import type { PaperStudy as PS, StudyVisual, TreeNode } from "@/data/research/types";
import Md from "./Md";
import BlockChat from "./BlockChat";

// ─────────────────────────────────────────────────────────────
// Read tab, paper + study (Arun, 27 Dec 2026): the paper's own paragraphs on the left (word for word, repeats left out),
// and beside each block the study: a tag, plain bullets with key words in bold, and a tree / funnel / scale / table
// wherever the numbers have a shape. Phone: the study sits under its block. "Study only" hides the paper.
// ─────────────────────────────────────────────────────────────

// Any kind of dash in a term matches any dash in the paper (PMC text uses ‐ U+2010).
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/[-‐–]/g, "[-‐–]");
const norm = (s: string) => s.toLowerCase().replace(/[-‐–]/g, "-");
// Bold words too common to point anywhere useful.
const STOP = new Set(["not", "before", "more", "older", "younger", "age", "strength", "measured by", "certainty", "funding", "without", "four", "small", "only one", "muscle", "read it as", "watch", "so", "ties", "note", "also asked"]);

/** Words to underline in a block's paragraphs: the study's **bold** words (and its extra marks) that appear in the paper as written. */
function termsFor(points: string | undefined, marks: string[] | undefined, paper: string): RegExp | null {
  const bold = [...(points ?? "").matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1].replace(/[:.,]$/, "").trim());
  const words = [...bold, ...(marks ?? [])]
    .flatMap((w) => [w, w.replace(/\s*\([^)]*\)\s*/g, " ").trim()]) // "lean body mass (LBM)" also matches "lean body mass"
    .filter((w) => w.length >= 3 && !STOP.has(w.toLowerCase()) && !/^[\d.,–\-\s%]+$/.test(w) && norm(paper).includes(norm(w)));
  const uniq = [...new Set(words)].sort((a, b) => b.length - a.length);
  return uniq.length ? new RegExp(`(${uniq.map(esc).join("|")})`, "gi") : null;
}

/** Paper text with reference numbers (⟦1,2⟧ from the builder) shown small and key words underlined. Styling only: the words are unchanged. */
function PaperPara({ text, re, seen }: { text: string; re: RegExp | null; seen: Set<string> }) {
  const parts = text.split(/⟦([^⟧]*)⟧/);
  return (
    <p>
      {parts.map((t, i) => {
        if (i % 2) return <sup key={i} className="ps-ref">{t}</sup>;
        if (!re) return <Fragment key={i}>{t}</Fragment>;
        return (
          <Fragment key={i}>
            {t.split(re).map((u, j) => {
              if (j % 2 === 0) return u;
              const k = norm(u);
              if (seen.has(k)) return u; // underline the first time only
              seen.add(k);
              return <mark key={j} className="ps-u">{u}</mark>;
            })}
          </Fragment>
        );
      })}
    </p>
  );
}

function Tree({ node, top = true }: { node: TreeNode; top?: boolean }) {
  return (
    <div className={`ps-tnode${top ? " top" : ""}`}>
      <div className={`ps-box ${node.tone ?? "base"}`}>
        <b>{node.title}</b>
        {node.stat && <span className="ps-stat">{node.stat}</span>}
        {node.sub && <span className="ps-sub">{node.sub}</span>}
      </div>
      {node.children && node.children.length > 0 && (
        <div className="ps-kids-wrap">
          {node.split && <div className="ps-split">{node.split}</div>}
          <div className="ps-kids">{node.children.map((c, i) => <Tree key={i} node={c} top={false} />)}</div>
        </div>
      )}
    </div>
  );
}

function Visual({ v }: { v: StudyVisual }) {
  if (v.kind === "tree") {
    return (
      <div className="ps-tree">
        <Tree node={v.root} />
        {v.legend && <div className="ps-legend"><span><i className="sig" /> 95% CI clear of {v.nullAt ?? "0"}</span><span><i className="ns" /> crosses or touches {v.nullAt ?? "0"}</span></div>}
      </div>
    );
  }
  if (v.kind === "funnel") {
    return (
      <ol className="ps-funnel">
        {v.steps.map((s, i) => (
          <li key={i} style={{ width: `${100 - i * (50 / Math.max(1, v.steps.length - 1))}%` }}><b>{s.n}</b><span>{s.label}</span></li>
        ))}
      </ol>
    );
  }
  if (v.kind === "scale") {
    const pos = (x: number) => `${((x - v.min) / (v.max - v.min)) * 100}%`;
    return (
      <div className="ps-scale">
        <div className="ps-track">
          {(v.bands ?? []).map((b, i) => <span key={i} className="ps-band" style={{ left: pos(b.from), width: `calc(${pos(b.to)} - ${pos(b.from)})` }}><em>{b.label}</em></span>)}
          {v.marks.map((m, i) => <span key={i} className={`ps-mark${m.strong ? " strong" : ""}`} style={{ left: pos(m.at) }} />)}
        </div>
        <div className="ps-ends"><span>{v.min}</span><span>{v.unit}</span><span>{v.max}</span></div>
        <ul className="ps-marks">{v.marks.map((m, i) => <li key={i} className={m.strong ? "strong" : ""}><i />{m.label}</li>)}</ul>
      </div>
    );
  }
  return (
    <div className="ps-tablewrap">
      <table className="ps-table">
        <thead><tr>{v.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>{v.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function PaperStudy({ study, day }: { study: PS; day: number }) {
  const [mode, setMode] = useState<"both" | "study">("both");
  const byId = new Map(study.text.paras.map((p) => [p.id, p]));
  const secs = study.blocks.map((b) => byId.get(b.paras[0])?.sec ?? "");
  const nd = study.text.license.includes("-nd");
  return (
    <div className="ps">
      <div className="ps-head">
        <div className="ps-mode" role="tablist" aria-label="View">
          <button type="button" className={mode === "both" ? "on" : ""} onClick={() => setMode("both")}>Paper + study</button>
          <button type="button" className={mode === "study" ? "on" : ""} onClick={() => setMode("study")}>Study only</button>
        </div>
        <p className="ps-note">
          Left: the paper, word for word, from <a href={study.text.url} target="_blank" rel="noreferrer">PubMed Central</a>. Paragraphs that only repeat what&apos;s already here are left out; tables and figures are explained on the right.
          {nd && " The licence (CC BY-NC-ND) allows sharing but not editing, so paragraphs are never trimmed."}
        </p>
      </div>
      {study.blocks.map((b, i) => {
        const paras = b.paras.map((id) => byId.get(id)).filter((p): p is NonNullable<typeof p> => !!p);
        const sec = secs[i];
        const re = termsFor(b.points, b.marks, paras.map((p) => p.text).join(" "));
        const showSec = i === 0 || sec !== secs[i - 1];
        return (
          <section key={i} className={`ps-row${mode === "study" ? " only" : ""}`}>
            {mode === "both" && (
              <div className="ps-paper">
                {showSec && <h4 className="ps-sec">{sec}</h4>}
                {(() => { const seen = new Set<string>(); return paras.map((p) => <PaperPara key={p.id} text={p.text} re={re} seen={seen} />); })()}
              </div>
            )}
            <aside className="ps-study">
              {mode === "study" && showSec && <h4 className="ps-sec">{sec}</h4>}
              <div className="ps-cardhead"><span className={`ps-tag t-${b.tag.replace(/\s/g, "").toLowerCase()}`}>{b.tag}</span><b>{b.title}</b></div>
              {b.visual && <Visual v={b.visual} />}
              {b.visual2 && <Visual v={b.visual2} />}
              {b.points && <Md text={b.points} />}
              <BlockChat
                day={day} id={b.paras.join("-")} title={b.title}
                paper={paras.map((p) => `${p.sec}\n${p.text.replace(/⟦[^⟧]*⟧/g, "")}`).join("\n\n")}
                study={[b.points ?? "", b.visual ? JSON.stringify(b.visual) : "", b.visual2 ? JSON.stringify(b.visual2) : ""].filter(Boolean).join("\n")}
              />
            </aside>
          </section>
        );
      })}
    </div>
  );
}
