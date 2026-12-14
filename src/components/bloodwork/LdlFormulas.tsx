"use client";

import { useState } from "react";

// ─────────────────────────────────────────────────────────────
// Slider lab: the same blood sample, three ways of getting LDL.
// Friedewald (most Indian labs): TC − HDL − TG/5, not valid at TG ≥ 400.
// Sampson/NIH (2020, preferred by the 2026 ACC/AHA guideline with
// Martin/Hopkins): valid up to TG 800. Martin/Hopkins needs a 180-cell
// factor table, so it's described rather than computed here.
// Check: TC 200, HDL 50, TG 150 → Sampson 123.4 mg/dL.
// ─────────────────────────────────────────────────────────────

export const friedewald = (tc: number, hdl: number, tg: number) => tc - hdl - tg / 5;
export const sampson = (tc: number, hdl: number, tg: number) => {
  const nonHdl = tc - hdl;
  return tc / 0.948 - hdl / 0.971 - (tg / 8.56 + (tg * nonHdl) / 2140 - (tg * tg) / 16100) - 9.44;
};

function Slider({ label, value, set, min, max, step = 1 }: { label: string; value: number; set: (n: number) => void; min: number; max: number; step?: number }) {
  return (
    <label className="stack bw-slider" style={{ gap: 4 }}>
      <span className="row" style={{ justifyContent: "space-between" }}>
        <span>{label}</span>
        <b className="mono">{value} mg/dL</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} />
    </label>
  );
}

export default function LdlFormulas() {
  const [tc, setTc] = useState(200);
  const [hdl, setHdl] = useState(45);
  const [tg, setTg] = useState(150);
  const f = friedewald(tc, hdl, tg);
  const s = sampson(tc, hdl, tg);
  const fOk = tg < 400;
  const sOk = tg <= 800;
  const max = Math.max(tc - hdl, 1);
  const bar = (v: number) => `${Math.max(0, Math.min(100, (100 * v) / max))}%`;
  const gap = fOk && sOk ? Math.round(s - f) : null;

  return (
    <section className="card pad stack bw-widget" style={{ gap: 14 }} aria-labelledby="ldlf-h">
      <div className="stack" style={{ gap: 2 }}>
        <span className="label">Slider lab</span>
        <h3 id="ldlf-h" style={{ fontSize: 17, fontWeight: 700 }}>Same blood, different LDL: Friedewald vs Sampson/NIH</h3>
        <p className="muted" style={{ fontSize: 14 }}>Move triglycerides up and watch the two formulas drift apart. Try low LDL with TG around 250, then push TG past 400.</p>
      </div>
      <div className="bw-sliders">
        <Slider label="Total cholesterol" value={tc} set={setTc} min={100} max={320} />
        <Slider label="HDL" value={hdl} set={setHdl} min={20} max={100} />
        <Slider label="Triglycerides" value={tg} set={setTg} min={50} max={900} step={5} />
      </div>
      <div className="stack" style={{ gap: 10 }}>
        <div className="bw-res">
          <span>Friedewald <span className="faint">(most Indian labs)</span></span>
          <div className="bar"><span style={{ width: fOk ? bar(f) : "0%" }} /></div>
          <b className="mono">{fOk ? `${Math.round(f)}` : "not valid"}</b>
        </div>
        <div className="bw-res">
          <span>Sampson/NIH <span className="faint">(2020)</span></span>
          <div className="bar bw-bar-alt"><span style={{ width: sOk ? bar(s) : "0%" }} /></div>
          <b className="mono">{sOk ? `${Math.round(s)}` : "not valid"}</b>
        </div>
        <div className="bw-res">
          <span>Non-HDL <span className="faint">(total − HDL)</span></span>
          <div className="bar bw-bar-muted"><span style={{ width: "100%" }} /></div>
          <b className="mono">{tc - hdl}</b>
        </div>
      </div>
      <p className="muted" style={{ fontSize: 14 }} aria-live="polite">
        {!fOk && sOk && "TG is 400 or more: Friedewald isn't valid. Sampson still works up to 800; non-HDL always works."}
        {!sOk && "TG is above 800: neither formula is valid. Labs measure LDL directly, and non-HDL and ApoB carry the information."}
        {gap !== null && (Math.abs(gap) >= 5
          ? `The formulas differ by ${Math.abs(gap)} mg/dL. Friedewald reads ${gap > 0 ? "lower" : "higher"}: enough to move someone across a goal line.`
          : "At these values the formulas nearly agree. The gap opens with higher TG and lower LDL.")}
      </p>
      <p className="faint" style={{ fontSize: 13 }}>Martin/Hopkins, the other formula the 2026 ACC/AHA guideline prefers, picks its TG factor from a 180-cell table, so it isn&apos;t shown here. It behaves much like Sampson below TG 400.</p>
    </section>
  );
}
