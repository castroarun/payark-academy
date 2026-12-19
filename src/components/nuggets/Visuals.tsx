"use client";

import { useEffect, useState } from "react";
import type { IconName, Visual } from "@/data/shorts/types";

// The animated visual for one scene of a made Nugget. Each scene mounts fresh (key = scene),
// so the CSS entrance animations in llm.css (.ng-*) replay every time.

const ICON_PATHS: Record<IconName, string> = {
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  dumbbell: "M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12",
  tube: "M9 3h6M10 3v13a2 2 0 0 0 4 0V3M10 10h4",
  book: "M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h6",
  brain: "M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 3 5 3 3 0 0 0 5 1V5a3 3 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-3 5 3 3 0 0 1-5 1",
  steps: "M7 16c-2 0-3-2-3-5s1-6 3-6 3 3 3 6-1 5-3 5zM5 19h4M17 13c-2 0-3-2-3-4s1-5 3-5 3 3 3 5-1 4-3 4zM15 16h4",
  egg: "M12 3c3.5 0 6 6 6 10a6 6 0 0 1-12 0c0-4 2.5-10 6-10z",
  chart: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6",
  warn: "M12 4l9 16H3zM12 10v4M12 17h.01",
  check: "M5 12l5 5 9-10",
  scroll: "M7 4h11v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1h10v1a2 2 0 0 0 2 2M7 4a2 2 0 0 0-2 2v11M10 8h5M10 12h5",
  knee: "M9 3v7l3 3-2 8M15 3v6l-1 4 3 8",
  back: "M12 3v18M9 6h6M8 10h8M9 14h6M10 18h4",
  gauge: "M4 16a8 8 0 1 1 16 0M12 16l4-5",
  lab: "M9 3v6L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L15 9V3M8 3h8M7 15h10",
  flame: "M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-3 5-3 8a6 6 0 0 0 6 6z",
};

export function NgIcon({ name, size = 28 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

function CountUp({ value, decimals = 0, prefix = "", suffix = "" }: { value: number; decimals?: number; prefix?: string; suffix?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 900);
      setV(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  const text = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-IN");
  return <span>{prefix}{text}{suffix}</span>;
}

export default function SceneVisual({ show }: { show: Visual }) {
  switch (show.k) {
    case "title":
      return (
        <div className="ng-v ng-title">
          {show.icon && <span className="ng-icon ng-pop"><NgIcon name={show.icon} size={44} /></span>}
          <h2 className="ng-up">{show.text}</h2>
          {show.sub && <p className="ng-up ng-d2">{show.sub}</p>}
        </div>
      );
    case "big":
      return (
        <div className="ng-v ng-big">
          {show.icon && <span className="ng-icon ng-pop"><NgIcon name={show.icon} size={36} /></span>}
          <div className="ng-num"><CountUp value={show.value} decimals={show.decimals} prefix={show.prefix} suffix={show.suffix} /></div>
          <p className="ng-up ng-d2">{show.label}</p>
        </div>
      );
    case "bars": {
      const max = show.max ?? Math.max(...show.items.map((i) => i.value));
      return (
        <div className="ng-v ng-bars">
          {show.items.map((it, i) => (
            <div key={it.label} className="ng-bar-row ng-up" style={{ animationDelay: `${i * 0.18}s` }}>
              <div className="ng-bar-label"><span>{it.label}</span><b>{it.note ?? `${it.value}${show.unit && !show.unit.includes(" ") ? show.unit : ""}`}</b></div>
              <div className="ng-bar-track"><span className={`ng-bar${it.hl ? " hl" : ""}`} style={{ width: `${max ? Math.max(2, (100 * it.value) / max) : 2}%`, animationDelay: `${0.2 + i * 0.18}s` }} /></div>
            </div>
          ))}
          {show.unit && show.unit.includes(" ") && <p className="ng-unit ng-up ng-d3">{show.unit}</p>}
        </div>
      );
    }
    case "list":
      return (
        <div className="ng-v ng-list">
          {show.icon && <span className="ng-icon ng-pop"><NgIcon name={show.icon} size={34} /></span>}
          <ul>{show.items.map((it, i) => <li key={it} className="ng-up" style={{ animationDelay: `${0.15 + i * 0.35}s` }}>{it}</li>)}</ul>
        </div>
      );
    case "formula":
      return (
        <div className="ng-v ng-formula">
          {show.lines.map((l, i) => <div key={l} className="ng-up" style={{ animationDelay: `${i * 0.5}s` }}>{l}</div>)}
          {show.result && <div className="ng-result ng-pop" style={{ animationDelay: `${show.lines.length * 0.5 + 0.2}s` }}>{show.result}</div>}
        </div>
      );
    case "versus":
      return (
        <div className="ng-v ng-versus">
          {[show.left, show.right].map((s, i) => (
            <div key={i} className={`ng-vs-side ${i ? "ng-from-r" : "ng-from-l"}`}>
              <span>{s.label}</span><b>{s.value}</b>{s.sub && <small>{s.sub}</small>}
            </div>
          ))}
          <span className="ng-vs ng-pop" style={{ animationDelay: "0.4s" }}>vs</span>
        </div>
      );
    case "catch":
      return (
        <div className="ng-v ng-catch ng-rise">
          <span className="ng-catch-tag"><NgIcon name="warn" size={18} /> The catch</span>
          <p>{show.text}</p>
        </div>
      );
    case "words":
      return (
        <div className="ng-v ng-words">
          {show.icon && <span className="ng-icon ng-pop"><NgIcon name={show.icon} size={36} /></span>}
          <p>{show.text.split(" ").map((w, i) => <span key={i} className="ng-up" style={{ animationDelay: `${i * 0.12}s` }}>{w} </span>)}</p>
        </div>
      );
  }
}
