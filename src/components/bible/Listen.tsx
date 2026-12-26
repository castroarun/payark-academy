"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { verseText } from "@/components/bible/Passage";
import type { BibleStudy } from "@/data/bible/types";
import type { QuizQuestion } from "@/data/research/types";
import type { Host, ListenEpisode } from "@/data/bible/listen";

// ─────────────────────────────────────────────────────────────
// Listen: plays a Bible Study day as a two-host podcast with the device's own voices
// (speechSynthesis: free, works offline, but robotic, and it stops if the screen turns off, so the
// screen is kept awake while playing). Settings and the place you stopped are kept in
// "payark-bible-listen-v1". A natural-voice version (recorded MP3s) can replace the speech later
// without changing the script.
// ─────────────────────────────────────────────────────────────

const KEY = "payark-bible-listen-v1";
const NAMES: Record<Host, string> = { guide: "Mira", curious: "Joel", reader: "Reader" };
const ROLE: Record<Host, string> = { guide: "guide", curious: "asks", reader: "Scripture" };
const COLOR: Record<Host, string> = { guide: "#1f5b45", curious: "#7a4318", reader: "#334155" };

interface Step { who: Host | "think"; text: string; section: string; ref?: string; secs?: number }
interface Saved { voices: Partial<Record<Host, string>>; rate: number; pos: Record<string, number> }

const load = (): Saved => {
  try { return { voices: {}, rate: 1, pos: {}, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return { voices: {}, rate: 1, pos: {} }; }
};
const save = (s: Saved) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ } };

const LETTERS = ["A", "B", "C", "D", "E"];
/** Markdown-ish text → speakable text. */
const plain = (s: string) => s
  .replace(/\*\*/g, "")
  .replace(/(\d+):(\d+)[–-](\d+)/g, "chapter $1, verses $2 to $3")
  .replace(/(\d+):(\d+)/g, "chapter $1, verse $2")
  .replace(/(\d+)[–-](\d+)/g, "$1 to $2")
  .replace(/[–—]/g, ", ")
  .replace(/\s+/g, " ").trim();

function buildSteps(ep: ListenEpisode, study: BibleStudy, bookId: string): Step[] {
  const quiz = new Map<string, QuizQuestion>([...study.warmup, ...study.quiz].map((q) => [q.id, q]));
  const out: Step[] = [];
  let section = "";
  for (const it of ep.items) {
    if (it.t === "section") { section = it.title; continue; }
    if (it.t === "say") { out.push({ who: it.who, text: it.text, section }); continue; }
    if (it.t === "think") { out.push({ who: "think", text: it.label ?? "Think", section, secs: it.secs }); continue; }
    if (it.t === "read") {
      const [c, a] = it.from.split(":").map(Number);
      const b = Number(it.to.split(":")[1]);
      for (let v = a; v <= b; v++) {
        const t = verseText(bookId, `${c}:${v}`);
        if (t) out.push({ who: "reader", text: t, section, ref: `${c}:${v}` });
      }
      continue;
    }
    const q = quiz.get(it.id);
    if (!q) continue;
    out.push({ who: "curious", text: q.q, section });
    out.push({ who: "guide", text: q.options.map((o, i) => `${LETTERS[i]}: ${o.text}`).join("\n"), section });
    out.push({ who: "think", text: "Pick your answer", section, secs: it.think ?? 6 });
    const right = q.options[q.answer];
    out.push({ who: "guide", text: `The answer is ${LETTERS[q.answer]}. ${right.text} ${right.why}`, section });
  }
  return out;
}

/** Pick sensible default voices: English, different for each host where possible. */
function defaults(voices: SpeechSynthesisVoice[]): Record<Host, string> {
  const en = voices.filter((v) => /^en[-_]/i.test(v.lang) || /^en$/i.test(v.lang));
  const pool = en.length ? en : voices;
  const find = (tests: RegExp[], not: string[] = []) => {
    for (const t of tests) { const v = pool.find((x) => t.test(`${x.name} ${x.lang}`) && !not.includes(x.voiceURI)); if (v) return v.voiceURI; }
    return pool.find((x) => !not.includes(x.voiceURI))?.voiceURI ?? pool[0]?.voiceURI ?? "";
  };
  const guide = find([/female/i, /en-GB/i, /samantha|zira|susan|serena|karen/i]);
  const curious = find([/\bmale\b/i, /en-US/i, /david|daniel|alex|mark|guy/i], [guide]);
  const reader = find([/en-IN|en-AU|en-IE/i, /george|ravi|moira/i], [guide, curious]);
  return { guide, curious, reader };
}

export default function Listen({ ep, study, bookId, bookName }: { ep: ListenEpisode; study: BibleStudy; bookId: string; bookName: string }) {
  const steps = useMemo(() => buildSteps(ep, study, bookId), [ep, study, bookId]);
  const sections = useMemo(() => [...new Set(steps.map((s) => s.section))], [steps]);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [saved, setSaved] = useState<Saved>(() => (typeof window === "undefined" ? { voices: {}, rate: 1, pos: {} } : load()));
  const [i, setI] = useState(() => Math.min(saved.pos[ep.dayId] ?? 0, Math.max(steps.length - 1, 0)));
  const [playing, setPlaying] = useState(false);
  const [left, setLeft] = useState(0);
  const [showVoices, setShowVoices] = useState(false);
  const run = useRef(0);
  const listRef = useRef<HTMLOListElement>(null);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    if (!supported) return;
    const get = () => setVoices(window.speechSynthesis.getVoices());
    get();
    window.speechSynthesis.addEventListener("voiceschanged", get);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", get);
  }, [supported]);

  const chosen = useMemo(() => ({ ...defaults(voices), ...saved.voices }), [voices, saved.voices]);
  const update = useCallback((p: Partial<Saved>) => setSaved((s) => { const n = { ...s, ...p }; save(n); return n; }), []);

  // Remember where you are.
  useEffect(() => { update({ pos: { ...load().pos, [ep.dayId]: i } }); }, [i, ep.dayId, update]);
  // Keep the current line in view.
  useEffect(() => { listRef.current?.querySelector(`[data-i="${i}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [i]);

  // Keep the screen on while playing (speech stops when it sleeps).
  useEffect(() => {
    if (!playing) return;
    type Lock = { release: () => Promise<void> };
    let lock: Lock | null = null;
    const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<Lock> } };
    nav.wakeLock?.request("screen").then((l) => { lock = l; }).catch(() => {});
    return () => { void lock?.release(); };
  }, [playing]);

  const stop = useCallback(() => { run.current++; if (supported) window.speechSynthesis.cancel(); setPlaying(false); setLeft(0); }, [supported]);
  useEffect(() => () => { if (supported) window.speechSynthesis.cancel(); }, [supported]);

  /** Speak one step; resolves when done (or when stopped). */
  const speak = useCallback((s: Step, token: number) => new Promise<void>((done) => {
    if (s.who === "think") {
      let n = s.secs ?? 5;
      setLeft(n);
      const ctx = typeof AudioContext !== "undefined" ? new AudioContext() : null;
      const tick = () => {
        if (!ctx) return;
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 660; g.gain.setValueAtTime(0.04, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
        o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.16);
      };
      tick();
      const t = setInterval(() => {
        if (run.current !== token) { clearInterval(t); void ctx?.close(); return done(); }
        n -= 1; setLeft(n);
        if (n <= 0) { clearInterval(t); void ctx?.close(); setLeft(0); done(); } else tick();
      }, 1000);
      return;
    }
    // Short chunks: some browsers cut long utterances off.
    const chunks = plain(s.text).split(/(?<=[.?!:])\s+|\n/).reduce<string[]>((a, c) => {
      if (a.length && (a[a.length - 1] + " " + c).length < 180) a[a.length - 1] += " " + c; else if (c.trim()) a.push(c);
      return a;
    }, []);
    const voice = voices.find((v) => v.voiceURI === chosen[s.who as Host]);
    let k = 0;
    const next = () => {
      if (run.current !== token) return done();
      if (k >= chunks.length) return setTimeout(done, s.who === "reader" ? 250 : 350);
      const u = new SpeechSynthesisUtterance(chunks[k++]);
      if (voice) { u.voice = voice; u.lang = voice.lang; }
      u.rate = saved.rate * (s.who === "reader" ? 0.95 : 1);
      u.pitch = s.who === "curious" && voice && voice.voiceURI === chosen.guide ? 0.85 : 1;
      u.onend = next;
      u.onerror = next;
      window.speechSynthesis.speak(u);
    };
    next();
  }), [voices, chosen, saved.rate]);

  const playFrom = useCallback(async (start: number) => {
    if (!supported) return;
    stop();
    const token = ++run.current;
    setPlaying(true);
    for (let k = start; k < steps.length; k++) {
      if (run.current !== token) return;
      setI(k);
      await speak(steps[k], token);
    }
    if (run.current === token) { setPlaying(false); setI(steps.length - 1); }
  }, [steps, speak, stop, supported]);

  const jumpSection = (d: number) => {
    const cur = sections.indexOf(steps[i]?.section);
    const target = sections[Math.max(0, Math.min(sections.length - 1, cur + d))];
    const k = steps.findIndex((s) => s.section === target);
    if (playing) void playFrom(k); else setI(k);
  };

  const s = steps[i];
  const enVoices = voices.filter((v) => /^en/i.test(v.lang));
  const voiceList = enVoices.length ? enVoices : voices;

  if (!supported) return <div className="notice">This browser can&rsquo;t read text aloud. Try Chrome or Safari.</div>;

  return (
    <div className="ls">
      <div className="ls-player">
        <div className="ls-top">
          <div>
            <div className="ls-kicker">Podcast · about {ep.approxMinutes} min · 2 hosts</div>
            <b className="ls-title">{ep.title}</b>
          </div>
          <button type="button" className="ls-play" onClick={() => (playing ? stop() : void playFrom(i >= steps.length - 1 ? 0 : i))} aria-label={playing ? "Pause" : "Play"}>
            {playing
              ? <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
              : <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>}
          </button>
        </div>

        <div className="ls-now" aria-live="polite">
          {s?.who === "think"
            ? <><span className="ls-who" style={{ background: "#b45309" }}>⏱ {s.text}</span><b className="ls-count">{left || s.secs}</b></>
            : s && <><span className="ls-who" style={{ background: COLOR[s.who] }}>{NAMES[s.who]}{s.ref ? ` · ${bookName} ${s.ref}` : ""}</span><span className="ls-line">{s.text}</span></>}
        </div>

        <div className="ls-bar" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={i + 1}><i style={{ width: `${((i + 1) / steps.length) * 100}%` }} /></div>

        <div className="ls-ctrls">
          <button type="button" onClick={() => jumpSection(-1)} aria-label="Previous section">⏮</button>
          <button type="button" onClick={() => (playing ? void playFrom(Math.max(0, i - 1)) : setI(Math.max(0, i - 1)))} aria-label="Previous line">‹ Line</button>
          <button type="button" onClick={() => (playing ? void playFrom(Math.min(steps.length - 1, i + 1)) : setI(Math.min(steps.length - 1, i + 1)))} aria-label="Next line">Line ›</button>
          <button type="button" onClick={() => jumpSection(1)} aria-label="Next section">⏭</button>
          <select value={saved.rate} onChange={(e) => update({ rate: Number(e.target.value) })} aria-label="Speed">
            {[0.85, 1, 1.15, 1.3, 1.5].map((r) => <option key={r} value={r}>{r}×</option>)}
          </select>
          <button type="button" onClick={() => setShowVoices((v) => !v)} aria-expanded={showVoices}>Voices</button>
        </div>

        {showVoices && (
          <div className="ls-voices">
            {(["guide", "curious", "reader"] as Host[]).map((h) => (
              <label key={h}>
                <span><b>{NAMES[h]}</b> ({ROLE[h]})</span>
                <select value={chosen[h]} onChange={(e) => update({ voices: { ...saved.voices, [h]: e.target.value } })}>
                  {voiceList.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}
                </select>
              </label>
            ))}
            <span className="ls-note">These are your device&rsquo;s own voices, so they sound robotic and differ by phone. Pick three that sound different. Natural voices can come later.</span>
          </div>
        )}

        <div className="ls-sections">
          {sections.map((sec) => (
            <button key={sec} type="button" className={s?.section === sec ? "on" : ""} onClick={() => { const k = steps.findIndex((x) => x.section === sec); if (playing) void playFrom(k); else setI(k); }}>{sec}</button>
          ))}
        </div>
      </div>

      <p className="ls-note">Keep this page open: the screen stays on while it plays, because phone voices stop when the screen sleeps. Tap any line below to play from there.</p>

      <ol className="ls-script" ref={listRef}>
        {steps.map((x, k) => {
          const head = k === 0 || steps[k - 1].section !== x.section;
          return (
            <li key={k} data-i={k} className={`${k === i ? "on" : ""}${x.who === "reader" ? " rd" : ""}${x.who === "think" ? " th" : ""}`}>
              {head && <h4>{x.section}</h4>}
              <button type="button" onClick={() => (playing ? void playFrom(k) : setI(k))}>
                {x.who === "think"
                  ? <span className="ls-tag" style={{ color: "#b45309" }}>⏱ {x.text} · {x.secs}s</span>
                  : <span className="ls-tag" style={{ color: COLOR[x.who] }}>{x.who === "reader" ? x.ref : NAMES[x.who]}</span>}
                {x.who !== "think" && <span className="ls-txt">{x.text}</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
