"use client";

import Link from "next/link";
import { useState } from "react";
import { getPass, setPass, useImage, usePosters } from "@/lib/posters";
import { POSTER_TOPICS, topicColor, type PosterSpec } from "@/data/posters";

/** Posters mark: a black tile with three stacked cards, the front one red. */
export function PostersMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0f0f0f" />
      <rect x="7" y="9" width="12" height="17" rx="2" fill="#555" transform="rotate(-10 13 17)" />
      <rect x="11" y="7" width="12" height="17" rx="2" fill="#999" />
      <rect x="14" y="9" width="12" height="17" rx="2" fill="#ef4444" transform="rotate(8 20 17)" />
    </svg>
  );
}

export function PostersTitle() {
  return (
    <Link href="/posters" className="ps-title"><PostersMark />Posters</Link>
  );
}

/** Asks for the passcode (the same one as the Discuss chats) when it's missing or wrong. */
export function PassGate() {
  const { status, error } = usePosters();
  const [v, setV] = useState("");
  if (status === 503) return <div className="ps-msg err">{error}</div>;
  if (status !== 401) return error ? <div className="ps-msg err">{error} <button type="button" className="ps-link" onClick={() => setPass(getPass())}>Try again</button></div> : null;
  return (
    <form className="ps-msg" style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }} onSubmit={(e) => { e.preventDefault(); if (v.trim()) setPass(v); }}>
      <span style={{ flex: "1 1 260px" }}>{getPass() ? "That passcode didn't work." : "Your posters are kept on your server."} Enter the same passcode you use for the Discuss chats.</span>
      <input className="ps-field" type="password" value={v} onChange={(e) => setV(e.target.value)} placeholder="Passcode" data-no-voice aria-label="Passcode" autoComplete="current-password" />
      <button type="submit" className="dj-pill dark">Open</button>
    </form>
  );
}

export function Thumb({ image, alt, title, topic }: { image?: string; alt: string; title?: string; topic?: string }) {
  const src = useImage(image);
  if (src) return <img src={src} alt={alt} loading="lazy" />;
  return (
    <span style={{ position: "absolute", inset: 0, padding: 16, color: "#fff", background: topic ? topicColor(topic) : "#334155", display: "flex", alignItems: "flex-start", fontFamily: "Inter, Roboto, sans-serif", fontWeight: 800, fontSize: 15, lineHeight: 1.25, opacity: 0.85 }}>{title}</span>
  );
}

export const TopicSelect = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
  <select className="ps-field" value={value} onChange={(e) => onChange(e.target.value)} aria-label="Topic">
    {POSTER_TOPICS.map((t) => <option key={t.id} value={t.id}>{t.id}</option>)}
  </select>
);

export const needsDoctorNote = (topic: string) => !/^(Bible|Mindset)$/.test(topic);

const THEMES = {
  "Navy flow": { bg: "#eef2f8", band: "#172554", bandT: "#fff", num: "#172554", head: "#172554", box: "#fff", text: "#1f2937", flow: "#fef3c7", flowT: "#1f2937", key: "#dbeafe" },
  "Clean white": { bg: "#ffffff", band: "#ffffff", bandT: "#0f0f0f", num: "#cc0000", head: "#0f0f0f", box: "#f2f2f2", text: "#303030", flow: "#f2f2f2", flowT: "#1f2937", key: "#fde8e8" },
  Dark: { bg: "#0f172a", band: "#1e293b", bandT: "#fff", num: "#f59e0b", head: "#fde68a", box: "#1e293b", text: "#e2e8f0", flow: "#334155", flowT: "#e2e8f0", key: "#1e293b" },
};

/** Draws a Claude poster from its data. The same element is saved as the image. */
export function PosterArt({ spec, topic, artRef }: { spec: PosterSpec; topic: string; artRef?: React.Ref<HTMLDivElement> }) {
  const t = THEMES[spec.style] ?? THEMES["Navy flow"];
  return (
    <div className="pa" ref={artRef} style={{ background: t.bg, color: t.text }}>
      <div className="band" style={{ background: t.band, color: t.bandT, borderBottom: spec.style === "Clean white" ? "3px solid #cc0000" : undefined }}>
        {spec.title}
        {spec.subtitle && <small>{spec.subtitle}</small>}
      </div>
      <div className="steps">
        {spec.steps.map((s, i) => (
          <div className="st" key={i}>
            <span className="num" style={{ background: t.num }}>{i + 1}</span>
            <b className="sh" style={{ color: t.head }}>{s.h}</b>
            <span className="sb" style={{ background: t.box, color: t.text }}>{s.t}</span>
          </div>
        ))}
      </div>
      {spec.keyNumber && (
        <div className="key" style={{ background: t.key }}>
          <b style={{ color: t.num }}>{spec.keyNumber.value}</b>
          <span>{spec.keyNumber.label}<br /><i style={{ opacity: 0.8 }}>{spec.keyNumber.source}</i></span>
        </div>
      )}
      {spec.flow && (
        <div className="flow" style={{ background: t.flow, color: t.flowT }}>
          <b>Overall flow</b>
          <span>{spec.flow}</span>
        </div>
      )}
      <div className="foot">
        {spec.sources.length ? `Sources: ${spec.sources.join(" · ")}` : "Sources: [needs a source]"}
        {needsDoctorNote(topic) ? " · Education only. Check with your doctor about your own results." : ""}
      </div>
    </div>
  );
}
