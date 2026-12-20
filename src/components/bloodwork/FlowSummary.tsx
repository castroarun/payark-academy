"use client";

import type { Flow, FlowIcon } from "@/data/bloodwork/flows";

// ─────────────────────────────────────────────────────────────
// "Flow summary" poster at the top of each Bloodwork lesson, styled after Arun's own infographic posters
// (OneDrive\Pictures\Posters\H*.png, 20 Dec 2026): dark title bar, numbered steps with arrows, explainer
// panels, and a "Key takeaway" box. Drawn in HTML/SVG so it stays sharp on a phone. Content: flows.ts.
// ─────────────────────────────────────────────────────────────

const P: Record<FlowIcon, string> = {
  person: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  tag: "M3 12V4h8l10 10-8 8zM7.5 7.5h.01",
  table: "M3 5h18v14H3zM3 10h18M3 15h18M9 5v14",
  calc: "M6 3h12v18H6zM9 7h6M9 11h1M12 11h1M15 11h0M9 15h1M12 15h1M15 15h0M9 18h6",
  stamp: "M9 4h6l-1 7h-4zM5 14h14v3H5zM7 20h10",
  pen: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
  people: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20a6 6 0 0 1 12 0M12 20a6 6 0 0 1 10 0",
  bell: "M2 19c4 0 5-13 10-13s6 13 10 13M7 19v-4M17 19v-4",
  warn: "M12 4l9 16H3zM12 10v4M12 17h.01",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
  repeat: "M4 12a8 8 0 0 1 14-5l2-2v6h-6l2-2a5 5 0 0 0-9 3M20 12a8 8 0 0 1-14 5l-2 2v-6h6l-2 2a5 5 0 0 0 9-3",
  ruler: "M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2",
  scale: "M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8",
  equals: "M5 9h14M5 15h14",
  barcode: "M4 5v14M7 5v14M9 5v14M12 5v14M15 5v14M17 5v14M20 5v14",
  meal: "M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-2 2-2 6 0 8v10",
  dumbbell: "M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12",
  thermo: "M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 9v6",
  pill: "M10 4a5 5 0 0 1 7 7l-6 6a5 5 0 0 1-7-7zM7 10l7 7",
  wave: "M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0 2 4 2 4",
  liver: "M3 9c0-3 4-4 9-4s9 1 9 4c0 4-4 6-8 8-2 1-4 1-5-1-1-2-1-3-2-3-2 0-3-2-3-4zM12 5c0 4-1 7-4 10",
  cell: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  particle: "M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM9 10h.01M14 9h.01M12 13h.01M15 14h.01M9 15h.01",
  sum: "M18 5H7l6 7-6 7h11",
  minus: "M5 12h14",
  receptor: "M4 20h16M8 20v-6a4 4 0 0 1 8 0v6M12 14V6M9 4h6",
  artery: "M2 8c6-3 14-3 20 0M2 16c6 3 14 3 20 0M8 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0",
  recycle: "M7 19H4l3-5M17 19h3l-3-5M12 4l2 4h-4zM7 14l5-6 5 6",
  cross: "M6 6l12 12M18 6L6 18",
  truck: "M2 7h11v9H2zM13 10h5l3 3v3h-8zM6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  tube: "M9 3h6M10 3v14a2 2 0 0 0 4 0V3M10 11h4",
  dna: "M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12M8 7h8M8 17h8",
  family: "M7 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM12 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM2 20a5 5 0 0 1 10 0M12 20a5 5 0 0 1 10 0",
  check: "M5 12l5 5 9-10",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  sugar: "M5 8l7-4 7 4v8l-7 4-7-4zM5 8l7 4 7-4M12 12v8",
};

const TONE: Record<string, string> = { blue: "#2563eb", teal: "#0d9488", amber: "#d97706", red: "#dc2626", violet: "#7c3aed", green: "#16a34a", rose: "#e11d48", slate: "#475569" };

function Ico({ name, color, size = 30 }: { name: FlowIcon; color: string; size?: number }) {
  return (
    <span className="fs-ico" style={{ background: `${color}1a`, color }}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[name]} /></svg>
    </span>
  );
}

export default function FlowSummary({ flow }: { flow: Flow }) {
  return (
    <section className="fs" aria-label={`Flow summary: ${flow.title}`}>
      <h2 className="fs-title">{flow.title}</h2>
      <ol className="fs-steps">
        {flow.steps.map((s, i) => {
          const c = TONE[s.tone ?? flow.tone ?? "blue"];
          return (
            <li key={i} className="fs-step" style={{ ["--fs-c" as string]: c }}>
              <div className="fs-step-head">
                <span className="fs-n" style={{ background: c }}>{i + 1}</span>
                <b>{s.title}</b>
              </div>
              <Ico name={s.icon} color={c} />
              <p>{s.body}</p>
              {i < flow.steps.length - 1 && <span className="fs-arrow" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
      {flow.panels && flow.panels.length > 0 && (
        <div className="fs-panels">
          {flow.panels.map((p) => {
            const c = TONE[p.tone ?? "slate"];
            return (
              <div key={p.heading} className="fs-panel" style={{ borderColor: `${c}55`, background: `${c}0d` }}>
                <h3 style={{ color: c }}>{p.heading}</h3>
                <ul>{p.bullets.map((b) => <li key={b} style={{ ["--fs-c" as string]: c }}>{b}</li>)}</ul>
              </div>
            );
          })}
        </div>
      )}
      <div className="fs-take">
        <h3>Key takeaway</h3>
        <ul>
          {flow.takeaway.map((t) => (
            <li key={t}><span className="fs-tick" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d={P.check} /></svg></span>{t}</li>
          ))}
        </ul>
      </div>
      <p className="fs-foot">Summary of this lesson; sources are in the lesson below. Education only: talk to your doctor about your own results.</p>
    </section>
  );
}
