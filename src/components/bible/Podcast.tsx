"use client";

import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import type { Podcast as Ep } from "@/data/bible/podcast";

// ─────────────────────────────────────────────────────────────
// Listen tab: a real audio episode (two hosts, made with Gemini TTS). A normal <audio>, so it keeps
// playing with the screen off and shows on the lock screen (Media Session). The script follows along
// (approximate line times) and a tap on a line jumps there. Position kept in "payark-bible-podcast-v1".
// ─────────────────────────────────────────────────────────────

const KEY = "payark-bible-podcast-v1";
const COLOR = { Mira: "#1f5b45", Joel: "#7a4318" } as const;
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const clean = (t: string) => t.replace(/\[[^\]]*\]\s*/g, "");
const getPos = (): Record<string, number> => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };

export default function Podcast({ ep, subtitle, below }: { ep: Ep; subtitle: string; below?: (cur: number, seekLine: (i: number) => void) => ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const dur = ep.audio.seconds;
  const cur = useMemo(() => {
    let k = 0;
    ep.audio.starts.forEach((s, i) => { if (s <= t + 0.2) k = i; });
    return k;
  }, [t, ep.audio.starts]);

  // Resume where he stopped.
  useEffect(() => {
    const a = audio.current;
    const p = getPos()[ep.dayId];
    if (a && p && p < dur - 5) { a.currentTime = p; }
  }, [ep.dayId, dur]);

  // Lock-screen info and buttons.
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: ep.title, artist: `Bible Study · ${subtitle}`, album: "PayArk Academy" });
    const a = audio.current;
    const set = (k: MediaSessionAction, f: MediaSessionActionHandler) => { try { navigator.mediaSession.setActionHandler(k, f); } catch { /* unsupported */ } };
    set("seekbackward", () => { if (a) a.currentTime = Math.max(0, a.currentTime - 15); });
    set("seekforward", () => { if (a) a.currentTime = Math.min(dur, a.currentTime + 30); });
  }, [ep.title, subtitle, dur]);

  // Follow along inside the script box only, so the page itself never moves (Arun, 27 Dec).
  useEffect(() => {
    const box = listRef.current;
    const li = box?.querySelector<HTMLElement>(`[data-i="${cur}"]`);
    if (!box || !li) return;
    const top = li.offsetTop; // box is position: relative, so this is measured from the box
    if (top < box.scrollTop || top + li.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTo({ top: Math.max(0, top - 40), behavior: "smooth" });
  }, [cur]);

  const seek = (s: number) => { const a = audio.current; if (!a) return; a.currentTime = Math.max(0, Math.min(dur, s)); setT(a.currentTime); };
  const seekLine = (i: number) => { seek(ep.audio.starts[i] ?? 0); const a = audio.current; if (a && a.paused) void a.play(); };
  const toggle = () => { const a = audio.current; if (!a) return; if (a.paused) void a.play(); else a.pause(); };

  return (
    <div className={below ? "ls ls-split" : "ls"}>
      <div className="ls-left">
      <div className="ls-player">
        <div className="ls-top">
          <div>
            <div className="ls-kicker">Podcast · {subtitle} · {fmt(dur)}</div>
            <b className="ls-title">{ep.title}</b>
            <div className="ls-note">with Mira and Joel</div>
          </div>
          <button type="button" className="ls-play" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            {playing
              ? <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
              : <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>}
          </button>
        </div>
        <Stage who={ep.lines[cur]?.who} line={clean(ep.lines[cur]?.text ?? "")} playing={playing} />
        <audio
          ref={audio}
          src={ep.audio.src}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => { setPlaying(false); const p = getPos(); p[ep.dayId] = audio.current?.currentTime ?? 0; try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* full */ } }}
          onTimeUpdate={(e) => {
            const now = e.currentTarget.currentTime; setT(now);
            if (Math.floor(now) % 5 === 0) { const p = getPos(); p[ep.dayId] = now; try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* full */ } }
          }}
          onEnded={() => { const p = getPos(); delete p[ep.dayId]; try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* full */ } }}
        />
        <input type="range" className="ls-seek" min={0} max={dur} step={1} value={Math.floor(t)} onChange={(e) => seek(Number(e.target.value))} aria-label="Position" />
        <div className="ls-times"><span>{fmt(t)}</span><span>-{fmt(Math.max(0, dur - t))}</span></div>
        <div className="ls-ctrls">
          <button type="button" onClick={() => seek(t - 15)} aria-label="Back 15 seconds">↺ 15s</button>
          <button type="button" onClick={() => seek(t + 30)} aria-label="Forward 30 seconds">30s ↻</button>
          <select value={rate} onChange={(e) => { const r = Number(e.target.value); setRate(r); if (audio.current) audio.current.playbackRate = r; }} aria-label="Speed">
            {[0.8, 0.9, 1, 1.15, 1.25, 1.5].map((r) => <option key={r} value={r}>{r}×</option>)}
          </select>
        </div>
      </div>

      {below ? <details className="ls-full"><summary>Full transcript</summary>{script()}</details> : (
        <>
          <p className="ls-note">Plays with the screen off. The script follows along in the box below; tap a line to jump there (times are approximate).</p>
          {script()}
        </>
      )}
      </div>

      {below && <div className="ls-right">{below(cur, seekLine)}</div>}
    </div>
  );

  function script() {
    return (
      <ol className="ls-script" ref={listRef}>
        {ep.lines.map((l, k) => (
          <li key={k} data-i={k} className={k === cur ? "on" : ""}>
            <button type="button" onClick={() => { seek(ep.audio.starts[k] ?? 0); void audio.current?.play(); }}>
              <span className="ls-tag" style={{ color: COLOR[l.who] }}>{l.who}</span>
              <span className="ls-txt">{clean(l.text)}</span>
            </button>
          </li>
        ))}
      </ol>
    );
  }
}

/** The animation: two hosts; the one speaking now grows, glows and has moving sound bars. The caption is the
 *  current line. Plain CSS, no audio analysis, so the episode still plays with the screen off. Stops under
 *  reduced motion. */
function Stage({ who, line, playing }: { who?: "Mira" | "Joel"; line: string; playing: boolean }) {
  return (
    <div className={`ls-stage${playing ? " play" : ""}`} aria-hidden="true">
      <div className="ls-hosts">
        {(["Mira", "Joel"] as const).map((h) => (
          <div key={h} className={`ls-host${who === h ? " talk" : ""}`} style={{ ["--c" as string]: COLOR[h] }}>
            <span className="ls-ring" />
            <span className="ls-face">{h[0]}</span>
            <span className="ls-bars">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ animationDelay: `${i * 0.11}s` }} />)}</span>
            <span className="ls-name">{h}</span>
          </div>
        ))}
      </div>
      <p className="ls-cap" key={line}>{line}</p>
    </div>
  );
}
