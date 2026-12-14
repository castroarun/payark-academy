"use client";

import type { Cutoff } from "@/data/bloodwork/types";
import { SOURCES, TIER_HELP, TIER_LABEL } from "@/data/bloodwork/sources";

// Cut-off table: every number with a tag saying where it comes from and how
// firm it is (Guideline / Consensus / Research-based / Lab practice). The
// tag links to the full citation underneath.

export function SourceTag({ id }: { id: string }) {
  const s = SOURCES[id];
  if (!s) return null;
  return (
    <a href={`#src-${s.id}`} className={`bw-tag ${s.tier}`} title={`${TIER_LABEL[s.tier]}: ${TIER_HELP[s.tier]}`}>
      {s.short} · {TIER_LABEL[s.tier]}
    </a>
  );
}

export default function Cutoffs({ rows, note }: { rows: Cutoff[]; note?: string }) {
  const used = [...new Set(rows.map((r) => r.source))].map((id) => SOURCES[id]).filter(Boolean);
  return (
    <div className="stack" style={{ gap: 10 }}>
      <table className="bw-cut">
        <thead>
          <tr><th>What</th><th>Number</th><th>Source</th></tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td data-l="What">{r.label}</td>
              <td data-l="Number"><b>{r.value}</b>{r.note && <span className="faint bw-note">{r.note}</span>}</td>
              <td data-l="Source"><SourceTag id={r.source} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      {note && <p className="muted" style={{ fontSize: 14 }}>{note}</p>}
      <details className="bw-sources">
        <summary>Sources for these numbers</summary>
        <ul className="rl-list">
          {used.map((s) => (
            <li key={s.id} id={`src-${s.id}`}>
              <span className={`bw-tag ${s.tier}`}>{TIER_LABEL[s.tier]}</span>{" "}
              {s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.full}</a> : s.full}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
