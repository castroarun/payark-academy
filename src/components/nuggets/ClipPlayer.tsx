"use client";

import { useEffect, useRef, useState } from "react";
import { loadYouTubeApi, type YTPlayer } from "@/components/track/VideoPart";

// ─────────────────────────────────────────────────────────────
// Plays only the clip (start → end) of a YouTube video and shows a timeline for that
// stretch alone (0:00 → 1:00), not the whole video. YouTube's own controls are hidden;
// tap the video to pause/play, drag the bar to move within the clip, "Play again" at the end.
// If the YouTube API can't load, falls back to a plain embed (YouTube's full timeline).
// ─────────────────────────────────────────────────────────────

const mmss = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

export default function ClipPlayer({ youtubeId, start, end, title, sound }: { youtubeId: string; start: number; end: number; title: string; sound: boolean }) {
  const holder = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const [mode, setMode] = useState<"api" | "plain">("api");
  const [pos, setPos] = useState(0); // seconds into the clip
  const [state, setState] = useState<"loading" | "playing" | "paused" | "ended">("loading");
  const len = Math.max(1, end - start);
  // Sound can switch on after the first tap: unmute the running player instead of restarting it.
  const soundRef = useRef(sound);
  useEffect(() => {
    soundRef.current = sound;
    const p = player.current;
    if (p) { if (sound) p.unMute?.(); else p.mute?.(); }
  }, [sound]);

  useEffect(() => {
    if (mode !== "api" || !holder.current) return;
    let cancelled = false;
    let timer = 0;
    const mount = document.createElement("div");
    holder.current.appendChild(mount);

    const tick = () => {
      const p = player.current;
      if (!p) return;
      const t = p.getCurrentTime();
      if (typeof t !== "number") return;
      if (t >= end - 0.25) {
        p.pauseVideo();
        setPos(len);
        setState("ended");
        window.clearInterval(timer);
        return;
      }
      setPos(Math.max(0, Math.min(len, t - start)));
    };

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        player.current = new YT.Player(mount, {
          host: "https://www.youtube-nocookie.com",
          videoId: youtubeId,
          playerVars: { start, end, autoplay: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, modestbranding: 1, playsinline: 1, iv_load_policy: 3, mute: soundRef.current ? 0 : 1 },
          events: {
            onStateChange: (e) => {
              window.clearInterval(timer);
              if (e.data === YT.PlayerState.PLAYING) {
                setState("playing");
                tick();
                timer = window.setInterval(tick, 250);
              } else if (e.data === YT.PlayerState.PAUSED) {
                setState((s) => (s === "ended" ? s : "paused"));
              } else if (e.data === YT.PlayerState.ENDED) {
                setPos(len);
                setState("ended");
              }
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) setMode("plain");
      });

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      player.current?.destroy();
      player.current = null;
      mount.remove();
    };
  }, [mode, youtubeId, start, end, len]);

  if (mode === "plain") {
    const src = `https://www.youtube-nocookie.com/embed/${youtubeId}?start=${start}&end=${end}&autoplay=1&playsinline=1&rel=0&modestbranding=1${sound ? "" : "&mute=1"}`;
    return (
      <div className="ng-clip-video">
        <iframe src={src} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      </div>
    );
  }

  const seek = (v: number) => {
    const p = player.current;
    if (!p) return;
    const to = Math.max(0, Math.min(len - 1, v));
    p.seekTo(start + to, true);
    setPos(to);
    if (state === "ended") { setState("playing"); p.playVideo(); }
  };

  const toggle = () => {
    const p = player.current;
    if (!p) return;
    if (state === "ended") { p.seekTo(start, true); setPos(0); p.playVideo(); return; }
    if (state === "playing") p.pauseVideo(); else p.playVideo();
  };

  return (
    <div className="ng-clipp">
      <div className="ng-clip-video ng-clipp-frame">
        <div ref={holder} className="ng-clipp-holder" />
        <button type="button" className={`ng-clipp-tap ${state}`} onClick={toggle}
          aria-label={state === "playing" ? "Pause" : state === "ended" ? "Play again" : "Play"}>
          {state === "paused" && <span className="ng-clipp-icon">▶</span>}
          {state === "ended" && <span className="ng-clipp-again">↻ Play again</span>}
        </button>
      </div>
      <div className="ng-clipp-bar">
        <button type="button" className="ng-clipp-btn" onClick={toggle} aria-label={state === "playing" ? "Pause" : "Play"}>
          {state === "playing" ? "❚❚" : state === "ended" ? "↻" : "▶"}
        </button>
        <span className="ng-clipp-time">{mmss(pos)}</span>
        <input type="range" min={0} max={len} step={1} value={Math.round(pos)} data-no-voice
          onChange={(e) => seek(Number(e.target.value))} aria-label="Position in clip"
          style={{ ["--pct" as string]: `${(pos / len) * 100}%` }} />
        <span className="ng-clipp-time">{mmss(len)}</span>
      </div>
    </div>
  );
}
