"use client";

import { useState } from "react";

// Unit converter for the conversions in Unit 0. Lp(a) is listed on purpose
// with "no exact conversion", because that's the lesson.

const ANALYTES = [
  { id: "chol", label: "Cholesterol (total, LDL, HDL, non-HDL)", a: "mmol/L", b: "mg/dL", to: (x: number) => x * 38.67, from: (x: number) => x / 38.67 },
  { id: "tg", label: "Triglycerides", a: "mmol/L", b: "mg/dL", to: (x: number) => x * 88.57, from: (x: number) => x / 88.57 },
  { id: "glu", label: "Glucose", a: "mmol/L", b: "mg/dL", to: (x: number) => x * 18, from: (x: number) => x / 18 },
  { id: "vitd", label: "Vitamin D (25-OH)", a: "ng/mL", b: "nmol/L", to: (x: number) => x * 2.496, from: (x: number) => x / 2.496 },
  { id: "a1c", label: "HbA1c", a: "%", b: "mmol/mol", to: (x: number) => (x - 2.15) * 10.929, from: (x: number) => x / 10.929 + 2.15 },
  { id: "lpa", label: "Lp(a)", a: "mg/dL", b: "nmol/L", to: null, from: null },
] as const;

export default function UnitConverter() {
  const [id, setId] = useState<(typeof ANALYTES)[number]["id"]>("chol");
  const [val, setVal] = useState("3.4");
  const [dir, setDir] = useState<"ab" | "ba">("ab");
  const an = ANALYTES.find((x) => x.id === id)!;
  const n = Number(val.replace(",", "."));
  const fromU = dir === "ab" ? an.a : an.b;
  const toU = dir === "ab" ? an.b : an.a;
  const fn = dir === "ab" ? an.to : an.from;
  const out = fn && val.trim() && Number.isFinite(n) ? fn(n) : null;
  const digits = toU === "mg/dL" || toU === "nmol/L" || toU === "mmol/mol" ? 0 : 2;

  return (
    <section className="card pad stack bw-widget" style={{ gap: 12 }} aria-labelledby="conv-h">
      <div className="stack" style={{ gap: 2 }}>
        <span className="label">Tool</span>
        <h3 id="conv-h" style={{ fontSize: 17, fontWeight: 700 }}>Unit converter</h3>
      </div>
      <div className="row wrap" style={{ gap: 10, alignItems: "flex-end" }}>
        <label className="stack" style={{ gap: 4 }}>
          <span className="faint" style={{ fontSize: 13 }}>Test</span>
          <select className="rl-input" value={id} onChange={(e) => setId(e.target.value as typeof id)}>
            {ANALYTES.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
          </select>
        </label>
        <label className="stack" style={{ gap: 4 }}>
          <span className="faint" style={{ fontSize: 13 }}>Value in {fromU}</span>
          <input className="rl-input mono" inputMode="decimal" value={val} onChange={(e) => setVal(e.target.value)} style={{ width: 120 }} />
        </label>
        <button type="button" className="btn small" onClick={() => setDir((d) => (d === "ab" ? "ba" : "ab"))}>Swap units ⇄</button>
      </div>
      <p style={{ fontSize: 18 }} aria-live="polite">
        {an.to === null
          ? <span className="notice" style={{ display: "inline-block" }}>No exact conversion for Lp(a): mg/dL weighs the particles, nmol/L counts them. Read each against cut-offs in its own unit (roughly nmol/L ≈ mg/dL × 2–2.5).</span>
          : out === null ? <span className="faint">Enter a number.</span>
          : <><b className="mono">{out.toFixed(digits)}</b> {toU}</>}
      </p>
    </section>
  );
}
