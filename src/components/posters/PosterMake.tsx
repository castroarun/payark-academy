"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toBlob } from "html-to-image";
import { api, newPosterId, savePoster, shrinkForUpload, uploadImage, usePosters } from "@/lib/posters";
import { POSTER_STYLES, current, startRev, type Poster, type PosterSpec, type PosterStyle } from "@/data/posters";
import { PassGate, PosterArt, TopicSelect } from "./bits";

// P4 of the mockups: an open chat with Claude on the left, the poster on the right. Claude answers with
// the poster as data (title, steps, flow, key number, sources); the browser draws it and, on Save, turns
// that drawing into an image on his server. ?from=<id> revises an existing poster (saved as a new version);
// ?ask=<text> starts the chat (used by "Make a poster" in Ask Claude).

interface Msg { role: "user" | "assistant"; content: string }

const QUICK = ["Fewer words", "Simpler words", "Add the sources", "Make it a quiz poster (questions, answers at the bottom)"];

export default function PosterMake({ from, ask }: { from?: string; ask?: string }) {
  const { posters, loaded } = usePosters();
  const router = useRouter();
  const base = from ? posters.find((p) => p.id === from) : undefined;
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState(ask ?? "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [spec, setSpec] = useState<PosterSpec | null>(null);
  const [style, setStyle] = useState<PosterStyle>("Navy flow");
  const [topic, setTopic] = useState("Other");
  const [tags, setTags] = useState<string[]>([]);
  const [collection, setCollection] = useState("");
  const [revise, setRevise] = useState(true);
  const [saving, setSaving] = useState(false);
  const art = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const seeded = useRef(false);

  // Revising: start from the poster's own data (Claude-made) or from its words (an uploaded image).
  useEffect(() => {
    if (!base || seeded.current) return;
    seeded.current = true;
    const s = current(base)?.spec;
    /* eslint-disable react-hooks/set-state-in-effect */
    setTopic(base.topic); setTags(base.tags); setCollection(base.collection ?? ""); setRevise(!!base.rev);
    if (s) { setSpec(s); setStyle(s.style); }
    setMsgs([{ role: "assistant", content: s ? `This is "${base.title}" as it is now. Tell me what to change; saving adds it as a new version.` : `"${base.title}" is an image you uploaded. I can draw a clean new version from its words. Say "make a version" or tell me what to change; saving adds it as version ${base.versions.length + 1}.` }]);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [base]);

  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [msgs.length, busy]);

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    const next = [...msgs, { role: "user" as const, content: t }];
    setMsgs(next); setInput(""); setBusy(true); setErr("");
    try {
      const context = base && !current(base)?.spec ? `Poster title: ${base.title}\nWords on it: ${base.words}` : undefined;
      const r = await api("/api/posters/make", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: next, spec: spec ? { ...spec, style } : undefined, context }) });
      const j = (await r.json()) as { reply: string; poster: Omit<PosterSpec, "style">; topic: string; tags: string[] };
      setSpec({ ...j.poster, style });
      if (!base) { setTopic(j.topic); setTags(j.tags); }
      setMsgs([...next, { role: "assistant", content: j.reply || "Here it is." }]);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Claude couldn't answer.");
      setMsgs(msgs); setInput(t);
    } finally { setBusy(false); }
  }

  async function save() {
    if (!spec || !art.current) return;
    setSaving(true); setErr("");
    try {
      const png = await toBlob(art.current, { pixelRatio: 2.5, cacheBust: true });
      if (!png) throw new Error("Couldn't draw the image.");
      const image = await uploadImage(await shrinkForUpload(png));
      const now = Date.now();
      const s = { ...spec, style };
      const words = [s.title, s.subtitle, ...s.steps.map((x) => `${x.h}: ${x.t}`), s.flow, s.keyNumber && `${s.keyNumber.value} ${s.keyNumber.label}`, s.sources.join(" · ")].filter(Boolean).join(" · ");
      const p: Poster = base
        ? { ...base, topic, tags, collection: collection.trim() || undefined, words: base.madeBy === "you" ? base.words : words, versions: [...base.versions, { image, at: now, spec: s, note: "with Claude" }], rev: revise ? base.rev ?? startRev(now) : null }
        : { id: newPosterId(), title: s.title, topic, tags, collection: collection.trim() || undefined, words, madeBy: "claude", versions: [{ image, at: now, spec: s }], created: now, rev: revise ? startRev(now) : null };
      await savePoster(p);
      router.push(`/posters/${p.id}`);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Couldn't save.");
      setSaving(false);
    }
  }

  return (
    <div className="dj-wrap">
      <div className="ps-head" style={{ borderBottom: "1px solid var(--dj-line)" }}>
        <Link href={base ? `/posters/${base.id}` : "/posters"} style={{ textDecoration: "none", fontWeight: 500, fontSize: 15 }}>‹ {base ? base.title : "Posters"}</Link>
        <span style={{ color: "var(--dj-muted)" }}>{base ? "Revise with Claude" : "New poster with Claude"}</span>
      </div>
      <PassGate />
      {from && loaded && !base && <div className="ps-msg err">That poster isn&rsquo;t in your library.</div>}

      <div className="ps-make">
        <section className="ps-chat" aria-label="Chat with Claude">
          <div className="hd"><b>Ask Claude</b><span style={{ color: "var(--dj-muted)", fontSize: 13, marginLeft: "auto" }}>open chat</span></div>
          <div className="log" ref={logRef}>
            {msgs.length === 0 && (
              <div className="a" style={{ color: "var(--dj-muted)" }}>
                Tell me what the poster should explain, e.g. &ldquo;How insulin resistance ends up as high triglycerides and low HDL, in six steps.&rdquo;
                {"\n\n"}I only use numbers I can name a source for; anything I can&rsquo;t source is marked [needs a source].
              </div>
            )}
            {msgs.map((m, k) => <div key={k} className={m.role === "user" ? "u" : "a"}>{m.content}</div>)}
            {busy && <div className="a" style={{ color: "var(--dj-muted)" }}>Drawing…</div>}
          </div>
          <div className="ft">
            {spec && <div className="ps-qs">{QUICK.map((q) => <button key={q} type="button" onClick={() => send(q)} disabled={busy}>{q}</button>)}</div>}
            <form className="ps-send" onSubmit={(e) => { e.preventDefault(); void send(input); }}>
              <textarea rows={1} value={input} onChange={(e) => setInput(e.target.value)} placeholder={spec ? "Ask for a change…" : "What should the poster explain?"} aria-label="Message to Claude"
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(input); } }} />
              <button type="submit" className="dj-pill dark" disabled={busy || !input.trim()}>Send</button>
            </form>
          </div>
        </section>

        <section className="ps-preview">
          {spec ? <PosterArt spec={{ ...spec, style }} topic={topic} artRef={art} /> : (
            <div className="ps-empty" style={{ width: 440, maxWidth: "100%", minHeight: 400, justifyContent: "center" }}>The poster appears here.</div>
          )}
          <div className="ps-opts">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <b>Style</b>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {POSTER_STYLES.map((s) => <button key={s} type="button" className={`dj-chip${style === s ? " on" : ""}`} onClick={() => setStyle(s)}>{s}</button>)}
              </div>
              <span className="ps-note" style={{ lineHeight: 1.5 }}>Claude draws clean designed graphics. For painted or illustrated art like your HDL posters, make it elsewhere and upload it: it&rsquo;s kept and searched the same way.</span>
            </div>
            <div className="row">
              <span>Topic</span><TopicSelect value={topic} onChange={setTopic} />
              <span>Collection</span><input className="ps-field" value={collection} onChange={(e) => setCollection(e.target.value)} placeholder="optional" aria-label="Collection" />
              <span>Tags</span><span className="ps-tags">{tags.length ? tags.map((t) => <span key={t} className="ps-tag">{t}</span>) : <span className="ps-note">added by Claude</span>}</span>
              <span>Revision</span><label style={{ display: "flex", gap: 8, alignItems: "center" }}><input type="checkbox" checked={revise} onChange={(e) => setRevise(e.target.checked)} /> Add to today&rsquo;s revision</label>
            </div>
            {err && <div className="ps-msg err">{err}</div>}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" className="dj-pill dark" disabled={!spec || saving || busy} onClick={save}>{saving ? "Saving…" : base ? `Save as version ${base.versions.length + 1}` : "Save to Posters"}</button>
              {spec && <button type="button" className="dj-pill" disabled={busy} onClick={() => send("Try again: a different layout of the same content.")}>Try again</button>}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
