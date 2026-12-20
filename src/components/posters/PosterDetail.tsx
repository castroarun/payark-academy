"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { deletePoster, dueText, fmtDate, savePoster, useImage, usePosters } from "@/lib/posters";
import { LADDER_DAYS, isDue, startRev, type Poster } from "@/data/posters";
import { PassGate, TopicSelect, needsDoctorNote } from "./bits";

// P2 of the mockups: the poster large, its versions, details, revision, words; edit and delete.

export default function PosterDetail({ id }: { id: string }) {
  const { posters, loaded } = usePosters();
  const router = useRouter();
  const sorted = [...posters].sort((a, b) => b.created - a.created);
  const i = sorted.findIndex((p) => p.id === id);
  const p = sorted[i];
  const [v, setV] = useState<number | null>(null);
  const [edit, setEdit] = useState(false);
  const [err, setErr] = useState("");

  const ver = p ? p.versions[Math.min(v ?? p.versions.length - 1, p.versions.length - 1)] : undefined;
  const src = useImage(ver?.image);
  const prev = sorted[i - 1], next = sorted[i + 1];

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea,select")) return;
      if (e.key === "ArrowLeft" && prev) router.push(`/posters/${prev.id}`);
      if (e.key === "ArrowRight" && next) router.push(`/posters/${next.id}`);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [prev, next, router]);

  if (!p) {
    return (
      <div className="dj-wrap" style={{ paddingTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        <Link href="/posters" style={{ fontWeight: 500, textDecoration: "none" }}>‹ Posters</Link>
        <PassGate />
        {loaded && <div className="ps-empty">This poster isn&rsquo;t in your library (it may have been deleted).</div>}
      </div>
    );
  }

  const update = async (patch: Partial<Poster>) => {
    setErr("");
    try { await savePoster({ ...p, ...patch }); } catch (e) { setErr(e instanceof Error ? e.message : "Couldn't save."); }
  };
  const remove = async () => {
    if (!window.confirm(`Delete "${p.title}" and its images from your server? This can't be undone.`)) return;
    try { await deletePoster(p); router.push("/posters"); } catch (e) { setErr(e instanceof Error ? e.message : "Couldn't delete."); }
  };
  const vi = p.versions.indexOf(ver!);

  return (
    <div className="dj-wrap">
      <div className="ps-head" style={{ borderBottom: "1px solid var(--dj-line)" }}>
        <Link href="/posters" style={{ textDecoration: "none", fontWeight: 500, fontSize: 15 }}>‹ Posters</Link>
        <span style={{ color: "var(--dj-muted)" }}>{p.topic}{p.collection ? ` · ${p.collection}` : ""} · {i + 1} of {sorted.length}</span>
        <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          <button type="button" className="dj-ib sm" style={{ background: "var(--dj-chip)" }} aria-label="Previous poster" title="Previous (←)" disabled={!prev} onClick={() => prev && router.push(`/posters/${prev.id}`)}>‹</button>
          <button type="button" className="dj-ib sm" style={{ background: "var(--dj-chip)" }} aria-label="Next poster" title="Next (→)" disabled={!next} onClick={() => next && router.push(`/posters/${next.id}`)}>›</button>
        </span>
      </div>

      <div className="ps-one">
        <section className="ps-stage">
          {src ? <a href={src} target="_blank" rel="noreferrer" title="Open full size"><img src={src} alt={`Poster: ${p.title}`} /></a> : <div style={{ width: "100%", maxWidth: 620, aspectRatio: "2 / 3", borderRadius: 8, background: "var(--dj-bg)" }} />}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
            {p.versions.map((x, k) => (
              <button key={k} type="button" className={`dj-chip${k === vi ? " on" : ""}`} onClick={() => setV(k)}>
                v{k + 1} · {k === 0 ? (p.madeBy === "you" ? "your original" : "first draft") : x.note || fmtDate(x.at)}
              </button>
            ))}
          </div>
        </section>

        <aside className="ps-info">
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <h1>{p.title}</h1>
            <span style={{ color: "var(--dj-muted)" }}>{p.madeBy === "claude" ? "Made by Claude" : "Uploaded by you"} · {fmtDate(p.created)} · {p.versions.length} version{p.versions.length === 1 ? "" : "s"}</span>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Link href={`/posters/make?from=${p.id}`} className="dj-pill dark">Revise with Claude</Link>
            {isDue(p) && <Link href={`/posters/revise?only=${p.id}`} className="dj-pill">Revise now</Link>}
            <button type="button" className="dj-pill" onClick={() => setEdit((e) => !e)}>{edit ? "Done editing" : "Edit details"}</button>
            {src && <a className="dj-pill" href={src} download={`${p.title}.webp`} target="_blank" rel="noreferrer">Download</a>}
            <button type="button" className="dj-pill" onClick={remove}>Delete</button>
          </div>
          {err && <div className="ps-msg err">{err}</div>}

          {edit ? <EditForm p={p} onSave={(x) => { void update(x); setEdit(false); }} /> : (
            <div className="ps-kv">
              <span>Topic</span><span><span className="ps-tag" style={{ fontWeight: 500 }}>{p.topic}</span></span>
              <span>Tags</span><span className="ps-tags">{p.tags.length ? p.tags.map((t) => <span key={t} className="ps-tag">{t}</span>) : <span style={{ color: "var(--dj-muted)" }}>none</span>}</span>
              {p.linked && <><span>Linked to</span><Link href={p.linked.href} className="ps-link">{p.linked.label}</Link></>}
              <span>Collection</span><span>{p.collection ?? <span style={{ color: "var(--dj-muted)" }}>none</span>}</span>
              <span>Revision</span>
              <span>
                {p.rev ? <>Reviewed {p.rev.count} time{p.rev.count === 1 ? "" : "s"} · <b style={{ fontWeight: 500 }}>{dueText(p.rev.due)}</b> · <button type="button" className="ps-link" onClick={() => update({ rev: null })}>stop revising</button></>
                  : <button type="button" className="ps-link" onClick={() => update({ rev: startRev() })}>Add to revision</button>}
              </span>
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <b>Words on this poster</b>
            <span className="ps-note">{p.madeBy === "you" ? "Read from the image by Claude when you uploaded it, so search finds it by any word." : "The poster's own text, used by search."}</span>
            <p className="ps-words">{p.words || "(none yet: add them under Edit details)"}</p>
          </div>
          {needsDoctorNote(p.topic) && <span className="ps-note">Health poster: education only. Check with your doctor about your own results.</span>}
          <span className="ps-note">Revision ladder: &ldquo;Again&rdquo; = tomorrow; &ldquo;Got it&rdquo; = {LADDER_DAYS.join(", ")} days.</span>
        </aside>
      </div>
    </div>
  );
}

function EditForm({ p, onSave }: { p: Poster; onSave: (patch: Partial<Poster>) => void }) {
  const [f, setF] = useState({ title: p.title, topic: p.topic, tags: p.tags.join(", "), collection: p.collection ?? "", words: p.words });
  return (
    <form className="ps-kv" onSubmit={(e) => { e.preventDefault(); onSave({ title: f.title.trim() || p.title, topic: f.topic, tags: f.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean), collection: f.collection.trim() || undefined, words: f.words.trim() }); }}>
      <span>Title</span><input className="ps-field" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} aria-label="Title" />
      <span>Topic</span><TopicSelect value={f.topic} onChange={(topic) => setF({ ...f, topic })} />
      <span>Tags</span><input className="ps-field" value={f.tags} onChange={(e) => setF({ ...f, tags: e.target.value })} aria-label="Tags" placeholder="comma, separated" />
      <span>Collection</span><input className="ps-field" value={f.collection} onChange={(e) => setF({ ...f, collection: e.target.value })} aria-label="Collection" />
      <span>Words</span><textarea className="ps-field" rows={5} value={f.words} onChange={(e) => setF({ ...f, words: e.target.value })} aria-label="Words on the poster" />
      <span /><span><button type="submit" className="dj-pill dark">Save changes</button></span>
    </form>
  );
}
