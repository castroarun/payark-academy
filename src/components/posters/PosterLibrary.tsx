"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useImage, usePosters, dueText } from "@/lib/posters";
import { POSTER_TOPICS, current, isDue, topicColor, type Poster } from "@/data/posters";
import { PassGate, PostersTitle, Thumb } from "./bits";
import UploadDialog from "./UploadDialog";

// P1 (desktop) and P5 (phone) of the mockups: search, topics, made by, collections, "Revise today", grid.

type Sort = "Newest" | "Due for revision" | "Most revised";

function StackImg({ p }: { p: Poster }) {
  const src = useImage(current(p)?.image);
  return <span style={{ backgroundImage: src ? `url("${src}")` : undefined }} />;
}

export default function PosterLibrary() {
  const { posters, loaded } = usePosters();
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("All");
  const [by, setBy] = useState<"" | "claude" | "you">("");
  const [coll, setColl] = useState("");
  const [sort, setSort] = useState<Sort>("Newest");
  const [upload, setUpload] = useState(false);

  const [now] = useState(() => Date.now());
  const due = posters.filter((p) => isDue(p, now));
  const collections = useMemo(() => {
    const m = new Map<string, number>();
    posters.forEach((p) => p.collection && m.set(p.collection, (m.get(p.collection) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [posters]);

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  let list = posters.filter((p) =>
    (topic === "All" || p.topic === topic || p.topic.startsWith(topic + " ›")) &&
    (!by || p.madeBy === by) &&
    (!coll || p.collection === coll) &&
    words.every((w) => `${p.title} ${p.tags.join(" ")} ${p.words} ${p.collection ?? ""} ${p.topic}`.toLowerCase().includes(w)));
  list = [...list].sort((a, b) =>
    sort === "Due for revision" ? (a.rev?.due ?? Infinity) - (b.rev?.due ?? Infinity)
      : sort === "Most revised" ? (b.rev?.count ?? 0) - (a.rev?.count ?? 0)
        : b.created - a.created);

  const count = (t: string) => posters.filter((p) => t === "All" || p.topic === t || p.topic.startsWith(t + " ›")).length;
  const topics = [{ id: "All", color: "#0f0f0f" }, ...POSTER_TOPICS].filter((t) => t.id === "All" || count(t.id) > 0 || t.id === topic);
  const heading = coll || (by === "claude" ? "Made by Claude" : by === "you" ? "Uploaded by you" : topic === "All" ? "All posters" : topic);
  const pick = (t: string, b: typeof by, c: string) => { setTopic(t); setBy(b); setColl(c); };

  return (
    <div className="dj-wrap">
      <div className="ps-head">
        <PostersTitle />
        <label className="dj-search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" style={{ opacity: 0.6 }}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search words inside posters" aria-label="Search posters" />
        </label>
        <button type="button" className="dj-pill" onClick={() => setUpload(true)}>Upload</button>
        <Link href="/posters/make" className="dj-pill dark">+ New poster with Claude</Link>
      </div>

      <PassGate />

      <div className="ps-main">
        <aside className="ps-side" aria-label="Filters">
          <h3>Topics</h3>
          {topics.map((t) => (
            <button key={t.id} type="button" className={`ps-sb${topic === t.id && !by && !coll ? " on" : ""}`} onClick={() => pick(t.id, "", "")}>
              <span className="ps-dot" style={{ background: t.color }} />{t.id}<span className="n">{count(t.id)}</span>
            </button>
          ))}
          <h3>Made by</h3>
          <button type="button" className={`ps-sb${by === "claude" ? " on" : ""}`} onClick={() => pick("All", "claude", "")}>Claude<span className="n">{posters.filter((p) => p.madeBy === "claude").length}</span></button>
          <button type="button" className={`ps-sb${by === "you" ? " on" : ""}`} onClick={() => pick("All", "you", "")}>You (uploaded)<span className="n">{posters.filter((p) => p.madeBy === "you").length}</span></button>
          {collections.length > 0 && <h3>Collections</h3>}
          {collections.map(([c, n]) => (
            <button key={c} type="button" className={`ps-sb${coll === c ? " on" : ""}`} onClick={() => pick("All", "", c)}>{c}<span className="n">{n}</span></button>
          ))}
        </aside>

        <section className="ps-col">
          {due.length > 0 && (
            <div className="ps-revise">
              <span className="stack">{due.slice(0, 3).map((p) => <StackImg key={p.id} p={p} />)}</span>
              <div style={{ flex: "1 1 240px" }}>
                <b>Revise today: {due.length} poster{due.length === 1 ? "" : "s"}</b>
                <p>Swipe through them like stories. &ldquo;Again&rdquo; brings one back tomorrow; each &ldquo;Got it&rdquo; waits longer (1, 3, 7, then 21 days).</p>
              </div>
              <Link href="/posters/revise" className="go">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>Start revision
              </Link>
            </div>
          )}

          <div className="ps-mobile-topics">
            {topics.map((t) => <button key={t.id} type="button" className={`dj-chip${topic === t.id && !by && !coll ? " on" : ""}`} onClick={() => pick(t.id, "", "")}>{t.id}</button>)}
            {collections.map(([c]) => <button key={c} type="button" className={`dj-chip${coll === c ? " on" : ""}`} onClick={() => pick("All", "", c)}>{c}</button>)}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>{heading}</h1>
            <span style={{ color: "var(--dj-muted)" }}>{list.length} poster{list.length === 1 ? "" : "s"}</span>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
              {(["Newest", "Due for revision", "Most revised"] as Sort[]).map((s) => (
                <button key={s} type="button" className={`dj-chip${sort === s ? " on" : ""}`} onClick={() => setSort(s)}>{s}</button>
              ))}
            </div>
          </div>

          {loaded && posters.length === 0 ? (
            <div className="ps-empty">
              <b style={{ color: "var(--dj-text)", fontSize: 16 }}>No posters yet</b>
              <span>Upload ones you&rsquo;ve made, or ask Claude to draw one from what you&rsquo;re studying.</span>
              <span style={{ display: "flex", gap: 8 }}><button type="button" className="dj-pill" onClick={() => setUpload(true)}>Upload</button><Link href="/posters/make" className="dj-pill dark">+ New poster with Claude</Link></span>
            </div>
          ) : list.length === 0 && loaded ? (
            <div className="ps-empty">Nothing matches. Try other words or another topic.</div>
          ) : (
            <div className="ps-grid">
              {list.map((p) => (
                <Link key={p.id} href={`/posters/${p.id}`} className="ps-card">
                  <span className="ps-thumb">
                    <Thumb image={current(p)?.image} alt="" title={p.title} topic={p.topic} />
                    {isDue(p, now) && <span className="ps-due">Due today</span>}
                  </span>
                  <span className="t">{p.title}</span>
                  <span className="m">
                    <span className="ps-dot" style={{ background: topicColor(p.topic), display: "inline-block", width: 8, height: 8, marginRight: 6 }} />
                    {p.madeBy === "claude" ? "Made by Claude" : "Uploaded"} · {p.topic}
                    {p.rev ? ` · ${p.rev.count ? `revised ${p.rev.count}×` : "new"}${isDue(p, now) ? "" : `, ${dueText(p.rev.due, now)}`}` : ""}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
      {upload && <UploadDialog onClose={() => setUpload(false)} />}
    </div>
  );
}
