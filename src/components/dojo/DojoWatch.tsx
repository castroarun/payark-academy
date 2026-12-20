"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import NotesPanel from "@/components/notes/NotesPanel";
import ChatPanel from "@/components/bloodwork/ChatPanel";
import { VIDEO_EVENT, loadYouTubeApi, type YTPlayer } from "@/components/track/VideoPart";
import { chaptersFrom, fmtTime, thumbOf } from "@/data/dojo/channels";
import { readDojo, useDojo, type MomentKind, type VideoStatus } from "@/lib/dojo";
import { appendToNote, readNote } from "@/lib/notes";
import { toNoteHtml } from "@/lib/ask-notes";
import type { ChatMessage } from "@/lib/bloodwork-progress";
import AddDialog from "./AddDialog";
import { DojoHead, I } from "./bits";

// ─────────────────────────────────────────────────────────────
// Watching a video in DojoTV (mockup B2). Notes | video | Ask Claude, the side
// panels drag to resize and fold away (remembered in payark-dojo-layout).
// Save moment / Revisit later become one-minute Bytes; Fact-check sends the claim
// to Claude. Position and length are saved every 5 s; 95% watched = Done.
// ─────────────────────────────────────────────────────────────

const LAYOUT_KEY = "payark-dojo-layout";
const ASK_KEY = "payark-ask-v1";
type Layout = { notesW: number; askW: number; notesOpen: boolean; askOpen: boolean };
const DEF: Layout = { notesW: 300, askW: 360, notesOpen: true, askOpen: true };
type PlayerX = YTPlayer & { getDuration?: () => number };

const KIND_LABEL: Record<MomentKind, string> = { saved: "Saved", revisit: "Revisit", check: "Fact-check" };
const STATUSES: { id: VideoStatus; label: string }[] = [
  { id: "progress", label: "In progress" }, { id: "done", label: "Done" }, { id: "enough", label: "Enough" }, { id: "later", label: "Later" },
];
const STATUS_NOTE: Record<VideoStatus, string> = {
  new: "", progress: "Stays in Continue watching and resumes here.", done: "Finished: moves to History as done.",
  enough: "You got what you needed: off your list, kept in History.", later: "Saved for later: waits on DojoTV home.",
};

function loadAsk(): Record<string, ChatMessage[]> {
  try { return JSON.parse(localStorage.getItem(ASK_KEY) ?? "{}"); } catch { return {}; }
}

export default function DojoWatch({ id }: { id: string }) {
  const router = useRouter();
  const sp = useSearchParams();
  const { state, upsertVideo, setStatus, addMoment, editMoment, removeMoment } = useDojo();
  const video = state.videos[id];
  const [lookupErr, setLookupErr] = useState("");
  const [layout, setLayoutState] = useState<Layout>(() => {
    if (typeof window === "undefined") return DEF;
    try { return { ...DEF, ...JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? "{}") }; } catch { return DEF; }
  });
  const setLayout = (fn: (l: Layout) => Layout) => setLayoutState((l) => {
    const n = fn(l);
    try { localStorage.setItem(LAYOUT_KEY, JSON.stringify(n)); } catch { /* blocked */ }
    return n;
  });
  const [now, setNow] = useState(0);
  const [toast, setToast] = useState("");
  const [claimOpen, setClaimOpen] = useState(false);
  const [claim, setClaim] = useState("");
  const [draft, setDraft] = useState({ text: "", n: 0 });
  const [dialog, setDialog] = useState(false);
  const [askStore, setAskStore] = useState<Record<string, ChatMessage[]>>(() => (typeof window === "undefined" ? {} : loadAsk()));
  const holder = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const player = useRef<PlayerX | null>(null);
  const pausedByNotes = useRef(false);
  const path = `/dojo/watch/${id}`;

  // A link opened directly (not from DojoTV home): read its title and channel once.
  useEffect(() => {
    if (readDojo().videos[id]?.title) return;
    let live = true;
    fetch(`/api/dojo/lookup?q=${id}`).then((r) => r.json()).then((r) => {
      if (!live) return;
      if (r.error) { setLookupErr(r.error); return; }
      upsertVideo({ id, title: r.title, channel: r.channel, channelId: r.channelId });
    }).catch(() => { if (live) setLookupErr("Couldn't read this video's details."); });
    return () => { live = false; };
  }, [id, upsertVideo]);

  // The YouTube player, created once per video.
  useEffect(() => {
    let live = true;
    const saved = readDojo().videos[id];
    const t = Number(sp.get("t") ?? NaN);
    const start = Math.floor(Number.isFinite(t) ? t : saved?.status === "done" ? 0 : saved?.pos ?? 0);
    loadYouTubeApi().then((YT) => {
      if (!live || !holder.current) return;
      const el = document.createElement("div");
      holder.current.replaceChildren(el);
      player.current = new YT.Player(el, {
        host: "https://www.youtube-nocookie.com",
        videoId: id,
        playerVars: { start, rel: 0, playsinline: 1, modestbranding: 1, autoplay: 1 },
        events: {},
      }) as PlayerX;
    }).catch(() => {
      if (live && holder.current) holder.current.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?start=${start}&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video"></iframe>`;
    });
    return () => { live = false; try { player.current?.destroy(); } catch { /* gone */ } player.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Save the position every 5 s; tick the clock for the chapter highlight.
  useEffect(() => {
    let lastSave = 0;
    const iv = setInterval(() => {
      const p = player.current;
      if (!p?.getCurrentTime) return;
      let pos = 0, dur = 0;
      try { pos = p.getCurrentTime(); dur = p.getDuration?.() ?? 0; } catch { return; }
      setNow(pos);
      if (Date.now() - lastSave < 5000 || pos < 1) return;
      lastSave = Date.now();
      const cur = readDojo().videos[id];
      const status: VideoStatus = !cur || cur.status === "new" || cur.status === "later" ? "progress" : cur.status;
      const done = dur > 60 && pos / dur >= 0.95 && status === "progress";
      upsertVideo({ id, pos: Math.floor(pos), dur: dur ? Math.floor(dur) : cur?.dur, status: done ? "done" : status });
    }, 1000);
    return () => clearInterval(iv);
  }, [id, upsertVideo]);

  // "Pause the video while I write" from the notes box.
  useEffect(() => {
    const onCmd = (e: Event) => {
      const cmd = (e as CustomEvent<string>).detail;
      const p = player.current;
      if (!p) return;
      try {
        if (cmd === "pause" && p.getPlayerState() === 1) { p.pauseVideo(); pausedByNotes.current = true; }
        if (cmd === "resume" && pausedByNotes.current) { p.playVideo(); pausedByNotes.current = false; }
      } catch { /* player not ready */ }
    };
    window.addEventListener(VIDEO_EVENT, onCmd);
    return () => window.removeEventListener(VIDEO_EVENT, onCmd);
  }, []);

  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(""), 2500); };
  const at = () => { try { return Math.floor(player.current?.getCurrentTime() ?? now); } catch { return Math.floor(now); } };
  const seek = (s: number) => { try { player.current?.seekTo(s, true); player.current?.playVideo(); } catch { /* not ready */ } };
  const moment = (kind: MomentKind) => {
    const t = at();
    addMoment({ vid: id, title: video?.title ?? "", channel: video?.channel ?? "", at: t, kind, text: "" });
    flash(kind === "saved" ? `Moment saved at ${fmtTime(t)}: it becomes a Byte` : `Revisit at ${fmtTime(t)}: it comes back in Bytes`);
  };
  const sendClaim = () => {
    const text = claim.trim();
    if (!text) return;
    const t = at();
    addMoment({ vid: id, title: video?.title ?? "", channel: video?.channel ?? "", at: t, kind: "check", text });
    setDraft((d) => ({ text: `Fact-check this claim from "${video?.title ?? "this video"}" (${video?.channel ?? ""}, at ${fmtTime(t)}): "${text}". What does the research actually show, how strong is it, and what are the sources?`, n: d.n + 1 }));
    setLayout((l) => ({ ...l, askOpen: true }));
    setClaim(""); setClaimOpen(false);
    flash("Sent to Ask Claude: press Send there");
  };
  const fullScreen = () => { wrap.current?.requestFullscreen?.().catch(() => flash("Full screen isn't available here; use the button in the video.")); };

  // Drag a divider. The handle captures the pointer, and the video ignores the mouse meanwhile,
  // so passing over the YouTube frame doesn't swallow the drag.
  const [dragging, setDragging] = useState(false);
  const drag = (key: "notesW" | "askW", dir: 1 | -1) => (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const el = e.currentTarget;
    const x0 = e.clientX; const w0 = layout[key];
    try { el.setPointerCapture(e.pointerId); } catch { /* old browser */ }
    const move = (ev: PointerEvent) => setLayout((l) => ({ ...l, [key]: Math.max(220, Math.min(640, w0 + dir * (ev.clientX - x0))) }));
    const up = () => {
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
      document.body.style.userSelect = ""; setDragging(false);
    };
    document.body.style.userSelect = "none"; setDragging(true);
    el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
  };

  const chat = askStore[path] ?? [];
  const onChat = useCallback((fn: (c: ChatMessage[]) => ChatMessage[]) => {
    setAskStore((s) => {
      const next = { ...loadAsk(), [path]: fn(s[path] ?? []) };
      try { localStorage.setItem(ASK_KEY, JSON.stringify(next)); } catch { /* full */ }
      return next;
    });
  }, [path]);

  const chapters = chaptersFrom(video?.desc ?? "");
  const curChap = chapters.reduce((acc, c, i) => (c.at <= now ? i : acc), -1);
  const moments = state.moments.filter((m) => m.vid === id).sort((a, b) => a.at - b.at);
  const status: VideoStatus = video?.status ?? "new";
  const upNext = Object.values(state.videos).filter((v) => v.id !== id && (v.status === "progress" || v.status === "later" || v.status === "new")).sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 6);
  const noteKey = `dojo:${id}`;
  const payload = () => {
    const notes = (readNote(noteKey)?.html ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const page = [
      `Video: ${video?.title ?? id}`, `Channel: ${video?.channel ?? ""}`, `Now at: ${fmtTime(now)}${video?.dur ? ` of ${fmtTime(video.dur)}` : ""}`,
      chapters.length ? `Chapters:\n${chapters.map((c) => `${fmtTime(c.at)} ${c.title}`).join("\n")}` : "",
      video?.desc ? `Description (start):\n${video.desc.slice(0, 1500)}` : "",
      moments.length ? `His saved moments:\n${moments.map((m) => `${fmtTime(m.at)} [${KIND_LABEL[m.kind]}] ${m.text}`).join("\n")}` : "",
      notes ? `His notes:\n${notes.slice(0, 4000)}` : "",
    ].filter(Boolean).join("\n\n");
    return { course: "dojo", path, title: video?.title ?? "DojoTV", pageText: page };
  };
  const toNotes = (text: string, from: "answer" | "highlight") => appendToNote(noteKey, toNoteHtml(text, from), { course: "DojoTV", title: video?.title ?? id, href: path });

  return (
    <div>
      <div className="dj-wrap" style={{ paddingBottom: 0 }}>
        <DojoHead onAdd={() => setDialog(true)} newCount={0} showSearch={false} />
      </div>
      <div className={`dj-watch${dragging ? " dragging" : ""}`}>
        {layout.notesOpen ? (
          <>
            <aside className="dj-panel notes" style={{ width: layout.notesW }} aria-label="Notes">
              <div className="dj-panel-head">
                <b>Notes</b><span className="dj-note">saved to My notes</span>
                <button type="button" className="dj-ib sm" style={{ marginLeft: "auto" }} onClick={() => setLayout((l) => ({ ...l, notesOpen: false }))} aria-label="Hide notes" title="Hide notes"><I n="left" size={18} /></button>
              </div>
              <div className="dj-panel-body">
                <NotesPanel noteKey={noteKey} meta={{ course: "DojoTV", title: video?.title ?? id, href: path }} hint="Write as you watch. Typing pauses the video; it carries on 3 s after you stop." videoSync />
                <div className="dj-note" style={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", marginTop: 4 }}>Moments in this video</div>
                {moments.length === 0 && <span className="dj-note">Save moment, Revisit later and Fact-check (under the video) collect here. Saved and Revisit moments become one-minute Bytes.</span>}
                {moments.map((m) => (
                  <div key={m.id} className="dj-moment">
                    <button type="button" className="t" onClick={() => seek(m.at)} title="Play from here">{fmtTime(m.at)}</button>
                    <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <span className="k">{KIND_LABEL[m.kind]}</span>
                      <input value={m.text} onChange={(e) => editMoment(m.id, e.target.value)} placeholder="What was it? (optional)" aria-label="Moment note" />
                    </span>
                    <button type="button" className="dj-ib sm" onClick={() => removeMoment(m.id)} aria-label="Remove moment" title="Remove"><I n="close" size={14} /></button>
                  </div>
                ))}
              </div>
            </aside>
            <div className="dj-resize" role="separator" aria-label="Resize notes" onPointerDown={drag("notesW", 1)}><span /></div>
          </>
        ) : (
          <button type="button" className="dj-rail-btn" style={{ marginRight: 12 }} onClick={() => setLayout((l) => ({ ...l, notesOpen: true }))}>Notes ›</button>
        )}

        <section className="dj-center">
          <div className="dj-video" ref={wrap}>
            <div ref={holder}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumbOf(id, "hq")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.6 }} />
            </div>
            <div className="dj-fsbar">
              <button type="button" onClick={() => moment("saved")}>Save moment</button>
              <button type="button" onClick={() => moment("revisit")}>Revisit later</button>
              <span style={{ color: "#fffc", fontSize: 13 }}>{toast}</span>
              <button type="button" style={{ marginLeft: "auto" }} onClick={() => document.exitFullscreen?.()}>Exit full screen (Esc)</button>
            </div>
          </div>
          <h1 className="dj-vtitle">{video?.title || (lookupErr ? "Video" : "Loading…")}</h1>
          <div className="dj-sub" style={{ marginTop: -6 }}>{video?.channel}{lookupErr && ` ${lookupErr}`}</div>
          <div className="dj-tools">
            <button type="button" className="dj-pill" onClick={() => moment("saved")}><I n="bookmark" size={18} />Save moment</button>
            <button type="button" className="dj-pill" onClick={() => moment("revisit")}><I n="revisit" size={18} />Revisit later</button>
            <button type="button" className="dj-pill" onClick={() => setClaimOpen((o) => !o)} aria-expanded={claimOpen}><I n="fact" size={18} />Fact-check</button>
            <button type="button" className="dj-pill" onClick={fullScreen}><I n="full" size={18} />Full screen</button>
            <div className="dj-seg" role="radiogroup" aria-label="Status">
              {STATUSES.map((s) => (
                <button key={s.id} type="button" role="radio" aria-checked={status === s.id || (s.id === "progress" && status === "new")} className={status === s.id || (s.id === "progress" && status === "new") ? "on" : ""}
                  onClick={() => { if (!video) upsertVideo({ id }); setStatus(id, s.id); if (s.id === "done" || s.id === "enough") flash(s.id === "done" ? "Marked done" : "Marked enough: off your list"); }}>{s.label}</button>
              ))}
            </div>
          </div>
          {toast && <span className="dj-note" role="status">{toast}</span>}
          {!toast && <span className="dj-note">{STATUS_NOTE[status === "new" ? "progress" : status]}</span>}
          {claimOpen && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input className="dj-field" style={{ flex: "1 1 260px" }} autoFocus value={claim} onChange={(e) => setClaim(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") sendClaim(); }} placeholder={`What did they claim? (saved at ${fmtTime(now)})`} aria-label="Claim to fact-check" />
              <button type="button" className="dj-pill dark" onClick={sendClaim} disabled={!claim.trim()}>Send to Claude</button>
            </div>
          )}

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
            <div className="dj-box" style={{ flex: "1.2 1 300px" }}>
              <div className="dj-box-head"><b>Chapters</b><span className="dj-note" style={{ marginLeft: "auto" }}>{chapters.length ? `${chapters.length} chapters` : ""}</span></div>
              {chapters.length === 0 && <p className="dj-note" style={{ padding: "0 16px 12px", margin: 0 }}>This video&apos;s description doesn&apos;t list chapters. YouTube&apos;s own chapter marks show on the player&apos;s progress bar when it has them.</p>}
              {chapters.map((c, i) => (
                <button key={c.at} type="button" className={`dj-chap${i === curChap ? " on" : ""}`} onClick={() => seek(c.at)}>
                  <span className="t">{fmtTime(c.at)}</span><span style={{ color: i < curChap ? "var(--dj-muted)" : undefined }}>{c.title}</span>
                  <span className="dj-note">{i === curChap ? "Playing" : i < curChap ? "Watched" : ""}</span>
                </button>
              ))}
            </div>
            <div className="dj-box" style={{ flex: "1 1 280px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "baseline" }}><b>Up next</b><Link href="/dojo" className="dj-note" style={{ marginLeft: "auto" }}>All videos</Link></div>
              {upNext.length === 0 && <span className="dj-note">Your other videos show here. Open DojoTV home for new uploads.</span>}
              {upNext.map((v) => (
                <a key={v.id} href={`/dojo/watch/${v.id}`} onClick={(e) => { e.preventDefault(); router.push(`/dojo/watch/${v.id}`); }} style={{ display: "flex", gap: 12, textDecoration: "none", alignItems: "center" }}>
                  <span className="dj-thumb" style={{ width: 120, flex: "none", borderRadius: 8 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumbOf(v.id)} alt="" loading="lazy" />
                    {v.dur ? <span className="dj-bar"><span style={{ width: `${Math.round((v.pos / v.dur) * 100)}%` }} /></span> : null}
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}><span className="dj-title" style={{ fontSize: 14, lineHeight: "20px" }}>{v.title}</span><span className="dj-note">{v.channel}</span></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {layout.askOpen ? (
          <>
            <div className="dj-resize" role="separator" aria-label="Resize Ask Claude" onPointerDown={drag("askW", -1)}><span /></div>
            <aside className="dj-panel ask" style={{ width: layout.askW }} aria-label="Ask Claude">
              <div className="dj-panel-head">
                <button type="button" className="dj-ib sm" onClick={() => setLayout((l) => ({ ...l, askOpen: false }))} aria-label="Hide Ask Claude" title="Hide Ask Claude"><I n="right" size={18} /></button>
                <b>Ask Claude</b><span className="dj-note" style={{ marginLeft: "auto" }}>open chat</span>
                {chat.length > 0 && <button type="button" className="dj-pill" style={{ height: 30, padding: "0 10px" }} onClick={() => { if (window.confirm("Start a new chat for this video?")) onChat(() => []); }}>New</button>}
              </div>
              <div className="dj-panel-body" style={{ padding: 0 }}>
                <ChatPanel
                  endpoint="/api/ask"
                  payload={payload}
                  chat={chat}
                  onChat={onChat}
                  draft={draft}
                  annotate
                  onToNotes={toNotes}
                  placeholder="Ask anything…"
                  intro="Ask anything, on or off this video: a term, a side question, something else entirely. The video's title, chapters and your notes go along as context. Claude can't hear the video itself."
                  starters={["Explain a term I just heard", "Quiz me on this topic (3 questions)", "Summarise what this video is about"]}
                />
              </div>
            </aside>
          </>
        ) : (
          <button type="button" className="dj-rail-btn" style={{ marginLeft: 12 }} onClick={() => setLayout((l) => ({ ...l, askOpen: true }))}>‹ Ask Claude</button>
        )}
      </div>
      {dialog && <AddDialog onClose={() => setDialog(false)} />}
    </div>
  );
}
