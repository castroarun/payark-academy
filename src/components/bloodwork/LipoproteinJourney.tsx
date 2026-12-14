"use client";

import { useEffect, useState } from "react";

// ─────────────────────────────────────────────────────────────
// Animated explainer: where lipoproteins come from and where they go.
// Step through it (or press Play). Each lesson opens at its own step.
// Drawn as SVG; motion is off when the system asks for reduced motion.
// ─────────────────────────────────────────────────────────────

type Focus = "vldl" | "ldl" | "hdl" | "lpa" | "apob" | "all";

const STEPS: { id: string; title: string; text: string; show: string[] }[] = [
  { id: "vldl", title: "1 · The liver sends out VLDL", text: "VLDL is the delivery truck for triglyceride made in the liver (from surplus carbs, sugar and alcohol). Each VLDL carries exactly one ApoB.", show: ["liver", "vldl"] },
  { id: "lpl", title: "2 · Muscles and fat unload it", text: "An enzyme on the vessel wall (lipoprotein lipase) pulls triglyceride out. The particle shrinks into a remnant, then into LDL. Still one ApoB.", show: ["liver", "vldl", "remnant", "ldl"] },
  { id: "ldl", title: "3 · LDL goes back to the liver", text: "LDL receptors on the liver pull LDL out of the blood. Fewer receptors (genes, saturated fat, low thyroid) means LDL stays around longer.", show: ["liver", "ldl", "receptor"] },
  { id: "plaque", title: "4 · Some LDL gets stuck", text: "Particles that slip through the artery lining can get trapped and start plaque. The more particles, and the longer, the more plaque. That's why ApoB, the particle count, matters.", show: ["ldl", "wall", "plaque"] },
  { id: "hdl", title: "5 · HDL carries cholesterol back", text: "HDL collects spare cholesterol from tissues and returns it to the liver. It has ApoA-I, not ApoB, so it isn't counted as a harmful particle.", show: ["liver", "hdl", "wall"] },
  { id: "lpa", title: "6 · Lp(a): LDL with an extra hook", text: "Lp(a) is an LDL-like particle with apo(a) attached. It's set mostly by genes, sticks more, and carries inflammatory molecules.", show: ["lpa", "wall", "plaque"] },
  { id: "apob", title: "7 · Count the trucks", text: "VLDL, remnants, LDL and Lp(a) each carry one ApoB. ApoB counts all of them; non-HDL adds up the cholesterol they carry; LDL-C counts only LDL's cargo.", show: ["liver", "vldl", "remnant", "ldl", "lpa", "count"] },
];

function Particle({ on, cx, cy, r, label, tone }: { on: boolean; cx: number; cy: number; r: number; label: string; tone: string }) {
  return (
    <g className={`bw-p ${tone}${on ? " on" : ""}`} style={{ transform: `translate(${cx}px, ${cy}px)` }}>
      <circle r={r} />
      <text y={r + 16} textAnchor="middle">{label}</text>
      {tone !== "hdl" && <circle className="bw-apob" r={4} cx={r * 0.7} cy={-r * 0.7} />}
    </g>
  );
}

const START: Record<Focus, number> = { vldl: 0, ldl: 2, hdl: 4, lpa: 5, apob: 6, all: 6 };

export default function LipoproteinJourney({ focus = "all" }: { focus?: Focus }) {
  const [i, setI] = useState(START[focus]);
  const [play, setPlay] = useState(false);
  const s = STEPS[i];
  const on = (k: string) => s.show.includes(k);

  useEffect(() => {
    if (!play) return;
    const t = setTimeout(() => setI((x) => (x + 1) % STEPS.length), 4500);
    return () => clearTimeout(t);
  }, [play, i]);

  return (
    <section className="card pad stack bw-widget" style={{ gap: 12 }} aria-labelledby="journey-h">
      <div className="stack" style={{ gap: 2 }}>
        <span className="label">Animated explainer</span>
        <h3 id="journey-h" style={{ fontSize: 17, fontWeight: 700 }}>The lipoprotein journey</h3>
      </div>
      <svg viewBox="0 0 720 260" className="bw-journey" role="img" aria-label={`${s.title}. ${s.text}`}>
        <rect x="0" y="80" width="720" height="110" rx="14" className="bw-vessel" />
        <text x="700" y="100" textAnchor="end" className="bw-svg-label">bloodstream</text>
        <g className={`bw-organ${on("liver") || on("receptor") ? " on" : ""}`}>
          <path d="M20 20 C 90 0, 170 10, 190 50 C 200 80, 150 75, 120 70 C 80 66, 40 70, 25 55 Z" />
          <text x="100" y="42" textAnchor="middle">Liver</text>
          {on("receptor") && <g className="bw-receptors">{[60, 95, 130].map((x) => <path key={x} d={`M${x} 68 v12 m-6 0 h12`} />)}</g>}
        </g>
        <rect x="0" y="190" width="720" height="70" className={`bw-wall${on("wall") ? " on" : ""}`} />
        <text x="700" y="250" textAnchor="end" className="bw-svg-label">artery wall</text>
        <g className={`bw-plaque${on("plaque") ? " on" : ""}`}>
          <path d="M470 190 C 490 210, 560 214, 590 190 Z" />
          <circle cx="510" cy="200" r="7" /><circle cx="545" cy="203" r="6" />
        </g>
        <Particle on={on("vldl")} cx={150} cy={130} r={30} label="VLDL" tone="vldl" />
        <Particle on={on("remnant")} cx={290} cy={132} r={21} label="remnant" tone="vldl" />
        <Particle on={on("ldl")} cx={410} cy={132} r={15} label="LDL" tone="ldl" />
        <Particle on={on("lpa")} cx={530} cy={132} r={16} label="Lp(a)" tone="lpa" />
        <Particle on={on("hdl")} cx={640} cy={132} r={12} label="HDL" tone="hdl" />
        {on("lpa") && <path className="bw-hook" d="M542 118 q 12 -14 22 -4" />}
        {on("count") && <text x="360" y="72" textAnchor="middle" className="bw-svg-count">ApoB = one per particle (red dot)</text>}
      </svg>
      <div className="stack" style={{ gap: 4 }} aria-live="polite">
        <b>{s.title}</b>
        <p style={{ fontSize: 14 }}>{s.text}</p>
      </div>
      <div className="row wrap" style={{ gap: 8 }}>
        <button type="button" className="btn small" onClick={() => { setPlay(false); setI((i + STEPS.length - 1) % STEPS.length); }}>← Back</button>
        <button type="button" className="btn small primary" onClick={() => setPlay((p) => !p)}>{play ? "Pause" : "Play"}</button>
        <button type="button" className="btn small" onClick={() => { setPlay(false); setI((i + 1) % STEPS.length); }}>Next →</button>
        <span className="faint" style={{ fontSize: 13 }}>Step {i + 1} of {STEPS.length}</span>
      </div>
    </section>
  );
}
