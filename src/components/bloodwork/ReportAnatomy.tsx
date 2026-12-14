"use client";

import { useState } from "react";

// ─────────────────────────────────────────────────────────────
// "Tap the report": an invented lipid report laid out like a typical
// Indian lab's. Each numbered spot explains one part. Sample data, no real
// lab or person. Numbers are consistent: Friedewald LDL = 212 − 38 − 168/5
// = 140; VLDL = 168/5 ≈ 34; ratio 212/38 = 5.6; non-HDL 174.
// ─────────────────────────────────────────────────────────────

const SPOTS = [
  { n: 1, title: "Patient details", text: "Name, age and sex. Many ranges depend on age and sex (HDL, ferritin, haemoglobin), so check these are right." },
  { n: 2, title: "Sample ID and times", text: "The barcode ties the tube to you. Collected → received → reported: a long gap can lower glucose (without a fluoride tube) and raise potassium." },
  { n: 3, title: "Fasting status", text: "Fasting or random. It matters for triglycerides, glucose and insulin; most lipid results are fine either way." },
  { n: 4, title: "Test names", text: "Older Indian names: S. = serum. You'll also meet SGPT (ALT) and SGOT (AST) on liver panels." },
  { n: 5, title: "Result and flag", text: "Bold, H or L means outside the printed range, not 'dangerous'. No flag doesn't mean 'at goal' either." },
  { n: 6, title: "Unit", text: "mg/dL here. The same test in mmol/L gives a very different number." },
  { n: 7, title: "Biological reference interval", text: "The printed range. For lipids these are decision bands from guidelines; for most tests they're the middle 95% of healthy people." },
  { n: 8, title: "Method", text: "CHOD-PAP and GPO-PAP are enzymatic methods for cholesterol and triglycerides. 'Calculated' means a formula, not a measurement." },
  { n: 9, title: "Calculated lines", text: "LDL, VLDL, the ratio and non-HDL are all worked out from the three measured numbers. VLDL here is just TG ÷ 5." },
  { n: 10, title: "Accreditation note", text: "NABL accreditation is test by test. Starred tests are outside this lab's accredited scope." },
  { n: 11, title: "Signature", text: "A pathologist or biochemist signs the final report. Unsigned means draft." },
];

function Spot({ n, on, set }: { n: number; on: number; set: (n: number) => void }) {
  return (
    <button type="button" className={`bw-spot${on === n ? " on" : ""}`} onClick={() => set(n)} aria-label={`Explain part ${n}`} aria-pressed={on === n}>{n}</button>
  );
}

export default function ReportAnatomy() {
  const [on, setOn] = useState(5);
  const s = SPOTS.find((x) => x.n === on)!;
  const row = (name: string, res: string, flag: string, unit: string, ref: string, method: string, star = false) => (
    <tr>
      <td>{name}{star && " *"}</td>
      <td className={flag ? "bw-flagged" : ""}>{res} {flag && <b>{flag}</b>}</td>
      <td>{unit}</td>
      <td>{ref}</td>
      <td className="faint">{method}</td>
    </tr>
  );
  return (
    <section className="card pad stack bw-widget" style={{ gap: 12 }} aria-labelledby="anat-h">
      <div className="stack" style={{ gap: 2 }}>
        <span className="label">Tap the report</span>
        <h3 id="anat-h" style={{ fontSize: 17, fontWeight: 700 }}>A typical lipid report, part by part</h3>
        <p className="faint" style={{ fontSize: 13 }}>Invented sample: no real lab or person.</p>
      </div>
      <div className="bw-anat">
        <div className="bw-paper" aria-label="Sample lab report">
          <div className="bw-paper-head">
            <div><b>Example Diagnostics</b><span className="faint"> · Department of Biochemistry</span></div>
            <span className="bw-nabl">NABL</span>
          </div>
          <div className="bw-paper-meta">
            <span>Name: Example Patient · 43 Y / M <Spot n={1} on={on} set={setOn} /></span>
            <span>Sample ID: 2612-0042 · Collected 07:40 · Received 08:15 · Reported 13:05 <Spot n={2} on={on} set={setOn} /></span>
            <span>Sample: Serum · Status: Fasting <Spot n={3} on={on} set={setOn} /></span>
          </div>
          <div className="bw-paper-title">LIPID PROFILE</div>
          <div className="bw-paper-scroll">
            <table className="bw-paper-table">
              <thead>
                <tr>
                  <th>Test <Spot n={4} on={on} set={setOn} /></th>
                  <th>Result <Spot n={5} on={on} set={setOn} /></th>
                  <th>Unit <Spot n={6} on={on} set={setOn} /></th>
                  <th>Bio. ref. interval <Spot n={7} on={on} set={setOn} /></th>
                  <th>Method <Spot n={8} on={on} set={setOn} /></th>
                </tr>
              </thead>
              <tbody>
                {row("S. Cholesterol", "212", "H", "mg/dL", "Desirable < 200", "CHOD-PAP")}
                {row("S. Triglycerides", "168", "H", "mg/dL", "Normal < 150", "GPO-PAP")}
                {row("HDL Cholesterol – Direct", "38", "L", "mg/dL", "> 40", "Direct enzymatic")}
                {row("LDL Cholesterol", "140", "H", "mg/dL", "Optimal < 100", "Calculated")}
                {row("VLDL Cholesterol", "34", "", "mg/dL", "< 30", "Calculated", true)}
                {row("Non-HDL Cholesterol", "174", "H", "mg/dL", "< 130", "Calculated", true)}
                {row("CHOL/HDL Ratio", "5.6", "", "", "< 5.0", "Calculated", true)}
              </tbody>
            </table>
          </div>
          <div className="bw-paper-foot">
            <span>Calculated values: LDL by Friedewald (TC − HDL − TG/5). <Spot n={9} on={on} set={setOn} /></span>
            <span>* Tests marked * are not in the NABL scope of accreditation. <Spot n={10} on={on} set={setOn} /></span>
            <span>— End of report — · Consultant Pathologist (MD) <Spot n={11} on={on} set={setOn} /></span>
          </div>
        </div>
        <aside className="bw-anat-note" aria-live="polite">
          <span className="label">Part {s.n} of {SPOTS.length}</span>
          <b style={{ fontSize: 16 }}>{s.title}</b>
          <p style={{ fontSize: 14 }}>{s.text}</p>
          <div className="row" style={{ gap: 8 }}>
            <button type="button" className="btn small" onClick={() => setOn(on > 1 ? on - 1 : SPOTS.length)}>← Prev</button>
            <button type="button" className="btn small" onClick={() => setOn(on < SPOTS.length ? on + 1 : 1)}>Next →</button>
          </div>
        </aside>
      </div>
    </section>
  );
}
