"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { savePoster, useImage, usePosters } from "@/lib/posters";
import { current, isDue, review, topicColor, LADDER_DAYS, type Poster } from "@/data/posters";
import { PassGate } from "./bits";

// P3 of the mockups: revision like stories. Tap right for next, left to go back; "Again" or "Got it"
// sets when the poster comes back (Again = tomorrow; Got it = 1, 3, 7, then 21 days). Arrow keys work too.

function Pic({ p }: { p: Poster }) {
  const src = useImage(current(p)?.image);
  return src ? <img src={src} alt={`Poster: ${p.title}`} draggable={false} /> : <span style={{ color: "#fff8" }}>Loading…</span>;
}

export default function PosterRevise({ only, all }: { only?: string; all?: boolean }) {
  const { posters, loaded } = usePosters();
  // Fix the queue when the page opens, so answering doesn't reshuffle it.
  const [ids, setIds] = useState<string[] | null>(null);
  const [now] = useState(() => Date.now());
  if (ids === null && loaded && posters.length) {
    setIds(posters
      .filter((p) => (only ? p.id === only : all ? true : isDue(p, now)))
      .sort((a, b) => (a.collection ?? "~").localeCompare(b.collection ?? "~") || (a.rev?.due ?? 0) - (b.rev?.due ?? 0))
      .map((p) => p.id));
  }
  const queue = useMemo(() => (ids ?? []).map((id) => posters.find((p) => p.id === id)).filter((p): p is Poster => !!p), [posters, ids]);
  const [i, setI] = useState(0);
  const [msg, setMsg] = useState("");
  const p = queue[i];

  const go = (d: number) => setI((n) => Math.max(0, Math.min(queue.length, n + d)));
  const answer = async (gotIt: boolean) => {
    if (!p) return;
    const rev = review(p, gotIt);
    const days = gotIt ? LADDER_DAYS[(rev?.step ?? 1) - 1] : 1;
    setMsg(gotIt ? `Next review in ${days} day${days === 1 ? "" : "s"}` : "Back tomorrow");
    go(1);
    try { await savePoster({ ...p, rev }); } catch { setMsg("Couldn't save that answer: check your connection."); }
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  // Swipe left / right on touch screens
  const x0 = useRef<number | null>(null);

  return (
    <div className="pr" role="dialog" aria-label="Poster revision">
      <div className="top">
        <div className="bars">{queue.map((_, k) => <span key={k}><i style={{ width: k < i ? "100%" : k === i ? "45%" : 0 }} /></span>)}</div>
        <div className="who">
          <span className="av" style={{ background: p ? topicColor(p.topic) : "#333" }}>{(p?.collection ?? p?.topic ?? "P").replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase()}</span>
          <span><b style={{ fontSize: 14 }}>{p?.collection ?? p?.topic ?? "Revision"}</b><small>Revision · {Math.min(i + 1, queue.length)} of {queue.length}</small></span>
          <Link href="/posters" className="x" aria-label="Close revision">✕</Link>
        </div>
      </div>

      {!loaded || (ids === null && posters.length) ? (
        <div className="done"><PassGate />Loading…</div>
      ) : !p ? (
        <div className="done">
          <b style={{ fontSize: 20 }}>{queue.length ? "All done for now" : "Nothing to revise right now"}</b>
          <span style={{ color: "#ffffffb3" }}>{queue.length ? `You went through ${queue.length} poster${queue.length === 1 ? "" : "s"}.` : "Posters come back here when they're due."}</span>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
            {queue.length > 0 && <button type="button" className="again" style={{ height: 44, padding: "0 18px", borderRadius: 22, font: "inherit", cursor: "pointer" }} onClick={() => setI(0)}>Go through again</button>}
            {!all && <Link href="/posters/revise?all=1" className="again" style={{ height: 44, padding: "0 18px", borderRadius: 22, display: "flex", alignItems: "center", textDecoration: "none", color: "#fff" }}>Revise all posters</Link>}
            <Link href="/posters" className="got" style={{ height: 44, padding: "0 18px", borderRadius: 22, display: "flex", alignItems: "center", textDecoration: "none", background: "#fff", color: "#0f0f0f", fontWeight: 500 }}>Back to Posters</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="pic"
            onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => { if (x0.current == null) return; const dx = e.changedTouches[0].clientX - x0.current; x0.current = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
            <Pic p={p} />
            <button type="button" className="tap l" aria-label="Previous poster" onClick={() => go(-1)} />
            <button type="button" className="tap r" aria-label="Next poster" onClick={() => go(1)} />
          </div>
          <div className="bot">
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <b>{p.title}</b>
              <span className="meta">{p.topic}{p.rev ? ` · reviewed ${p.rev.count}×` : ""}</span>
            </div>
            <div className="btns">
              <button type="button" className="again" onClick={() => answer(false)}>Again</button>
              <button type="button" className="got" onClick={() => answer(true)}>Got it</button>
            </div>
            <span className="hint" role="status">{msg || "Tap right for next, left to go back (or swipe, or use the arrow keys)."}</span>
          </div>
        </>
      )}
    </div>
  );
}
