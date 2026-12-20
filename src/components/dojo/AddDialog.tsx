"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { DOJO_TOPICS, fmtTime, thumbOf, type DojoTopic } from "@/data/dojo/channels";
import { useDojo } from "@/lib/dojo";
import { I } from "./bits";

// ─────────────────────────────────────────────────────────────
// "Add to DojoTV" (mockup B7): a video by link, or a channel by link / @handle.
// Opened from the Add button, from the bookmarklet and from the phone's Share menu
// (both land on /dojo?add=<link>).
// ─────────────────────────────────────────────────────────────

type VideoHit = { kind: "video"; id: string; title: string; channel: string; handle?: string; channelId?: string; start: number };
type ChannelHit = { kind: "channel"; id: string; name: string; handle?: string };
type Hit = VideoHit | ChannelHit;

const lookup = (q: string, kind?: "channel") =>
  fetch(`/api/dojo/lookup?q=${encodeURIComponent(q)}${kind ? "&kind=channel" : ""}`)
    .then(async (r) => (r.ok ? ((await r.json()) as Hit) : { error: ((await r.json().catch(() => ({}))) as { error?: string }).error ?? "Couldn't read that link." }))
    .catch(() => ({ error: "Couldn't reach the server." }));

export default function AddDialog({ initial, onClose }: { initial?: { text: string; tab?: "video" | "channel" }; onClose: () => void }) {
  const router = useRouter();
  const { state, upsertVideo, follow } = useDojo();
  const [tab, setTab] = useState<"video" | "channel">(initial?.tab ?? "video");
  const [q, setQ] = useState(initial?.text ?? "");
  const [busy, setBusy] = useState(Boolean(initial?.text));
  const [hit, setHit] = useState<Hit | null>(null);
  const [err, setErr] = useState("");
  const [topic, setTopic] = useState<DojoTopic>("nutrition");
  const [alsoFollow, setAlsoFollow] = useState(false);
  const [fromStart, setFromStart] = useState(false);
  const [note, setNote] = useState("");
  const [topics, setTopics] = useState<DojoTopic[]>(["nutrition"]);
  const [bring, setBring] = useState<"all" | "manual">("all");
  const [recent, setRecent] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seq = useRef(0);

  const run = (text: string, which: "video" | "channel") => {
    const n = ++seq.current;
    lookup(text, which === "channel" ? "channel" : undefined).then((r) => {
      if (n !== seq.current) return;
      setBusy(false);
      if ("error" in r) { setHit(null); setErr(r.error); return; }
      setErr("");
      setHit(r);
    });
  };
  // A link that arrived with the page (bookmarklet / Share): look it up once.
  useEffect(() => {
    if (initial?.text) run(initial.text, initial.tab ?? "video");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const change = (text: string) => {
    setQ(text);
    setErr("");
    if (timer.current) clearTimeout(timer.current);
    if (!text.trim()) { setHit(null); setBusy(false); return; }
    setBusy(true);
    timer.current = setTimeout(() => run(text, tab), 500);
  };
  const switchTab = (t: "video" | "channel") => { setTab(t); setQ(""); setHit(null); setErr(""); setBusy(false); };

  const video = hit?.kind === "video" ? hit : null;
  const channel = hit?.kind === "channel" ? hit : null;
  const following = (id?: string) => Boolean(id && state.channels.some((c) => c.id === id));

  const saveVideo = (go: boolean) => {
    if (!video) return;
    const start = fromStart ? 0 : video.start;
    upsertVideo({ id: video.id, title: video.title, channel: video.channel, channelId: video.channelId, topic, status: go ? "progress" : "later", pos: start, note: note.trim() || undefined });
    if (alsoFollow && video.channelId && !following(video.channelId)) {
      follow({ id: video.channelId, name: video.channel, handle: video.handle, topics: [topic], bring: "all", since: Date.now() });
    }
    onClose();
    if (go) router.push(`/dojo/watch/${video.id}${start ? `?t=${start}` : ""}`);
  };
  const saveChannel = () => {
    if (!channel) return;
    follow({ id: channel.id, name: channel.name, handle: channel.handle, topics: topics.length ? topics : ["other"], bring, since: recent ? 0 : Date.now() });
    onClose();
  };
  const toggleTopic = (t: DojoTopic) => setTopics((ts) => (ts.includes(t) ? ts.filter((x) => x !== t) : [...ts, t]));

  return (
    <div className="dj-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dj">
        <div className="dj-dialog" role="dialog" aria-label="Add to DojoTV" aria-modal="true">
          <div className="dj-dlg-head">
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>Add to DojoTV</h1>
            <button type="button" className="dj-ib" onClick={onClose} aria-label="Close" style={{ marginLeft: "auto" }}><I n="close" /></button>
          </div>
          <nav className="dj-tabs" role="tablist" style={{ padding: "0 24px" }}>
            <button type="button" role="tab" aria-selected={tab === "video"} className={`dj-tab${tab === "video" ? " on" : ""}`} onClick={() => switchTab("video")}>Add a video</button>
            <button type="button" role="tab" aria-selected={tab === "channel"} className={`dj-tab${tab === "channel" ? " on" : ""}`} onClick={() => switchTab("channel")}>Add a channel</button>
          </nav>

          {tab === "video" ? (
            <>
              <div className="dj-dlg-body">
                <label className="dj-input">
                  <I n="link" />
                  <input autoFocus value={q} onChange={(e) => change(e.target.value)} placeholder="Paste a YouTube link" aria-label="YouTube link" data-no-voice />
                  <span className="dj-note">{busy ? "Looking…" : video ? "Found" : ""}</span>
                </label>
                {err && <span className="dj-err">{err}</span>}
                {video && (
                  <>
                    <div className="dj-preview">
                      <span className="dj-thumb">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={thumbOf(video.id)} alt="" />
                      </span>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0, flex: "1 1 240px" }}>
                        <span className="dj-title">{video.title}</span>
                        <span className="dj-sub">{video.channel}{following(video.channelId) ? " · you follow this channel" : ""}</span>
                        {video.start > 0 && <span className="dj-note">The link starts at {fmtTime(video.start)}, so it opens there.</span>}
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      <b style={{ fontWeight: 500 }}>Topic</b>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {DOJO_TOPICS.map((t) => <button key={t.id} type="button" className={`dj-chip${topic === t.id ? " on" : ""}`} onClick={() => setTopic(t.id)}>{t.label}</button>)}
                      </div>
                    </div>
                    <div style={{ borderTop: "1px solid var(--dj-line)" }}>
                      {!following(video.channelId) && (
                        <label className="dj-check" style={{ opacity: video.channelId ? 1 : 0.5 }}>
                          <input type="checkbox" checked={alsoFollow} disabled={!video.channelId} onChange={(e) => setAlsoFollow(e.target.checked)} />
                          <span style={{ display: "flex", flexDirection: "column", gap: 2 }}><b style={{ fontWeight: 500 }}>Also follow this channel</b><span className="dj-note">{video.channelId ? "Its new videos will come to your DojoTV inbox" : "Couldn't read this channel's ID; add it from the channel tab with its link"}</span></span>
                        </label>
                      )}
                      {video.start > 0 && (
                        <label className="dj-check">
                          <input type="checkbox" checked={fromStart} onChange={(e) => setFromStart(e.target.checked)} />
                          <span style={{ display: "flex", flexDirection: "column", gap: 2 }}><b style={{ fontWeight: 500 }}>Start from the beginning</b><span className="dj-note">Otherwise it opens at {fmtTime(video.start)}, where you were</span></span>
                        </label>
                      )}
                      <label className="dj-check" style={{ borderBottom: 0 }}>
                        <span style={{ fontWeight: 500, width: 110, flex: "none" }}>Add a note</span>
                        <input className="dj-field" style={{ flex: 1, width: "auto", height: 40 }} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Why I saved this (optional)" />
                      </label>
                    </div>
                  </>
                )}
              </div>
              <div className="dj-dlg-foot">
                <span className="dj-note" style={{ flex: "1 1 260px" }}>Faster next time: Share from the YouTube app on your phone, or the &quot;Send to DojoTV&quot; button on your laptop (on DojoTV home).</span>
                <button type="button" className="dj-pill" disabled={!video} onClick={() => saveVideo(false)}>Save for later</button>
                <button type="button" className="dj-pill dark" disabled={!video} onClick={() => saveVideo(true)}>Watch now</button>
              </div>
            </>
          ) : (
            <>
              <div className="dj-dlg-body">
                <label className="dj-input">
                  <I n="search" />
                  <input autoFocus value={q} onChange={(e) => change(e.target.value)} placeholder="Channel link, @handle or a link with /channel/UC…" aria-label="Channel" data-no-voice />
                  <span className="dj-note">{busy ? "Looking…" : channel ? "Found" : ""}</span>
                </label>
                {err && <span className="dj-err">{err}</span>}
                <span className="dj-note">Tip: on YouTube, open the channel and copy its address (youtube.com/@name). Search by name isn&apos;t possible without a YouTube key.</span>
                {channel && (
                  <div style={{ padding: 16, borderRadius: 12, background: "var(--dj-chip)", display: "flex", flexDirection: "column", gap: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span className="dj-av" style={{ background: "#334155", width: 48, height: 48 }}>{channel.name.slice(0, 2).toUpperCase()}</span>
                      <span style={{ display: "flex", flexDirection: "column", gap: 2 }}><b style={{ fontSize: 16, fontWeight: 500 }}>{channel.name}</b><span className="dj-note">{channel.handle ?? channel.id}{following(channel.id) ? " · already following" : ""}</span></span>
                    </div>
                    <div className="dj-grid2">
                      <b style={{ fontWeight: 500 }}>Topics</b>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {DOJO_TOPICS.map((t) => <button key={t.id} type="button" className={`dj-chip${topics.includes(t.id) ? " on" : ""}`} style={topics.includes(t.id) ? undefined : { background: "var(--dj-panel)" }} onClick={() => toggleTopic(t.id)}>{t.label}</button>)}
                      </div>
                      <b style={{ fontWeight: 500 }}>Bring in</b>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {([["all", "Every new video"], ["manual", "Only what I add"]] as const).map(([v, l]) => <button key={v} type="button" className={`dj-chip${bring === v ? " on" : ""}`} style={bring === v ? undefined : { background: "var(--dj-panel)" }} onClick={() => setBring(v)}>{l}</button>)}
                      </div>
                      <b style={{ fontWeight: 500 }}>Recent videos</b>
                      <label style={{ display: "flex", alignItems: "center", gap: 10 }}><input type="checkbox" checked={recent} onChange={(e) => setRecent(e.target.checked)} style={{ width: 18, height: 18 }} /> Also show its latest uploads (up to 15), not only new ones</label>
                    </div>
                  </div>
                )}
              </div>
              <div className="dj-dlg-foot">
                <span className="dj-note" style={{ flex: "1 1 260px" }}>You follow {state.channels.length} channels. New uploads show on DojoTV home with a bell count.</span>
                <button type="button" className="dj-pill dark" disabled={!channel} onClick={saveChannel}>{channel && following(channel.id) ? "Update" : "Follow"}</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
