"use client";

import Link from "next/link";
import { BytesMark, DojoMark } from "@/components/dojo/bits";
import { useCallback, useEffect, useRef, useState } from "react";
import SceneVisual, { NgIcon } from "@/components/nuggets/Visuals";
import { ALL_SHORTS, NUGGETS, TOPICS, isNewItem, topicOf } from "@/data/shorts";
import { dojoShorts } from "@/data/shorts/dojo";
import ClipPlayer from "./ClipPlayer";
import type { ClipShort, MadeShort, Short, ShortTopic } from "@/data/shorts/types";
import { AGAIN_DAYS, readNuggets, recOf, useNuggets, type NuggetsState } from "@/lib/nuggets-progress";
import { appendToNote } from "@/lib/notes";

// ─────────────────────────────────────────────────────────────
// Nuggets: a vertical swipe feed (phone first, desktop too).
// - Mixed by topic; never two from the same paper or video back to back.
// - Order: due "see again" items, then unseen, then the least recently seen.
// - A set ends after NUGGETS.setSize with a stop card (no endless scroll).
// - Made nuggets: animated scenes + the phone's own voice (speechSynthesis).
// - Clips: one minute of a course video via the YouTube player (start/end).
// ─────────────────────────────────────────────────────────────

type Filter = "all" | "new" | "saved" | ShortTopic;
const DAY = 86_400_000;

function seeded(seed: number) {
  let h = seed >>> 0;
  return () => { h = (h * 1103515245 + 12345) >>> 0; return h / 2 ** 32; };
}

export function buildQueue(all: Short[], s: NuggetsState, filter: Filter, now: number): { short: Short; review: boolean }[] {
  const pool = all.filter((x) => (filter === "all" ? true : filter === "new" ? isNewItem(x, now) : filter === "saved" ? recOf(s, x.id).fav : x.topic === filter));
  const rand = seeded(Math.floor(now / DAY) + 7);
  const due = pool.filter((x) => { const a = recOf(s, x.id).again; return a && a.due <= now; });
  const dueIds = new Set(due.map((x) => x.id));
  const unseen = pool.filter((x) => !dueIds.has(x.id) && !recOf(s, x.id).seen).map((x) => ({ x, r: rand() })).sort((a, b) => a.r - b.r).map((o) => o.x);
  const seen = pool.filter((x) => !dueIds.has(x.id) && recOf(s, x.id).seen).sort((a, b) => (recOf(s, a.id).lastSeen ?? 0) - (recOf(s, b.id).lastSeen ?? 0));
  // New updates the agent added, not yet seen, come first (after reviews that are due).
  const freshFirst = unseen.filter((x) => isNewItem(x, now));
  const order = [...due, ...freshFirst, ...unseen.filter((x) => !freshFirst.includes(x)), ...seen];
  const out: Short[] = [];
  while (order.length) {
    const prev = out[out.length - 1];
    let i = prev ? order.findIndex((x) => x.group !== prev.group && x.topic !== prev.topic) : 0;
    if (i < 0) i = order.findIndex((x) => x.group !== prev!.group);
    if (i < 0) i = 0;
    out.push(order.splice(i, 1)[0]);
  }
  return out.map((short) => ({ short, review: dueIds.has(short.id) }));
}

// ── Speech ─────────────────────────────────────────────────
/** When sound was last switched on by a tap: that same tap must not also pause the nugget underneath. */
let unlockAt = 0;
const isAndroid = () => typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);
function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  // On Android, forcing a voice (often a network voice) can play nothing: let the phone use its default.
  if (isAndroid()) return null;
  const vs = window.speechSynthesis.getVoices().filter((v) => v.localService !== false);
  return vs.find((v) => v.lang === "en-IN") ?? vs.find((v) => v.lang === "en-GB") ?? vs.find((v) => v.lang.startsWith("en")) ?? null;
}
const estMs = (text: string) => Math.max(2200, text.split(/\s+/).length * 360 + 700);

function MadeCard({ s, active, started, sound, onDone, onSoundFail }: { s: MadeShort; active: boolean; started: boolean; sound: boolean; onDone: () => void; onSoundFail: () => void }) {
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ended, setEnded] = useState(false);
  const [word, setWord] = useState(-1);
  const [run, setRun] = useState(0); // bump to replay
  const { state, answer } = useNuggets();
  const chosen = recOf(state, s.id).check;

  useEffect(() => {
    if (!active || !started || paused || ended) return;
    const cur = s.scenes[scene];
    const words = cur.say.split(/\s+/).length;
    const est = estMs(cur.say);
    let done = false;
    let wi = -1;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const t0 = Date.now();
    const minMs = Math.max(1800, est * 0.75); // a voice that ends instantly (not ready, failed) mustn't skip the scene
    const advance = () => {
      if (done) return;
      done = true;
      const wait = Math.max(450, minMs - (Date.now() - t0));
      timers.push(setTimeout(() => {
        if (scene + 1 < s.scenes.length) { setScene(scene + 1); setWord(-1); } else { setEnded(true); onDone(); }
      }, wait));
    };
    const tick = setInterval(() => { wi = Math.min(words - 1, wi + 1); setWord(wi); }, (est - 700) / words);
    const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
    if (sound && synth) {
      if (synth.speaking || synth.pending) synth.cancel();
      const u = new SpeechSynthesisUtterance(cur.say);
      const v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = "en-IN"; }
      u.rate = 1.02;
      let startedAt = 0;
      u.onstart = () => { startedAt = Date.now(); };
      u.onend = () => {
        // Ended almost at once without really speaking: the phone blocked or dropped the voice.
        if (!startedAt && Date.now() - t0 < 600 && words > 3) onSoundFail();
        advance();
      };
      u.onerror = (e) => {
        if (e.error !== "interrupted" && e.error !== "canceled") onSoundFail();
        advance();
      };
      timers.push(setTimeout(() => { if (!done) { synth.resume(); synth.speak(u); } }, 80)); // Chrome can drop a speak() right after cancel()
      // Nothing started within 2.5 s: treat it as blocked, so the "Tap for sound" button comes back.
      timers.push(setTimeout(() => { if (!done && !startedAt && !synth.speaking) onSoundFail(); }, 2500));
      timers.push(setTimeout(advance, est * 2 + 1500)); // some phones never fire onend
    } else {
      timers.push(setTimeout(advance, est));
    }
    return () => { done = true; clearInterval(tick); timers.forEach(clearTimeout); synth?.cancel(); };
  }, [active, started, paused, ended, scene, sound, s, onDone, onSoundFail, run]);


  const cur = s.scenes[scene];
  const replay = () => { setScene(0); setEnded(false); setPaused(false); setWord(-1); setRun((r) => r + 1); };

  return (
    <div className="ng-made" onClick={(e) => { if ((e.target as HTMLElement).closest("button,a")) return; if (Date.now() - unlockAt < 800) return; if (!ended) setPaused((p) => !p); }}>
      <div className="ng-segs" aria-hidden="true">
        {s.scenes.map((sc, i) => (
          <span key={i} className="ng-seg">
            <i className={i < scene || ended ? "full" : i === scene && active && started ? (paused ? "go paused" : "go") : ""} style={i === scene ? { animationDuration: `${estMs(sc.say)}ms` } : undefined} key={`${run}-${i}-${scene}`} />
          </span>
        ))}
      </div>
      {!ended ? (
        <>
          <div className="ng-stage" key={`${run}-${scene}`}><SceneVisual show={cur.show} /></div>
          <p className="ng-caption" aria-live="polite">
            {cur.say.split(/\s+/).map((w, i) => <span key={i} className={i <= word ? "on" : ""}>{w} </span>)}
          </p>
          {paused && <div className="ng-paused"><span>❚❚</span> Paused · tap to go on</div>}
        </>
      ) : (
        <div className="ng-end">
          {s.check ? (
            <div className="ng-check">
              <span className="ng-check-tag">Quick check</span>
              <p className="ng-check-q">{s.check.q}</p>
              {s.check.options.map((o, i) => {
                const done = chosen !== undefined;
                const cls = !done ? "" : i === s.check!.answer ? " right" : i === chosen ? " wrong" : " dim";
                return (
                  <button key={i} type="button" className={`ng-opt${cls}`} disabled={done} onClick={() => answer(s.id, i)}>
                    <span>{o.text}</span>
                    {done && (i === chosen || i === s.check!.answer) && <small>{o.why}</small>}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="ng-done"><NgIcon name="check" size={40} /><p>{s.title}</p></div>
          )}
          <button type="button" className="ng-replay" onClick={replay}>↺ Play again</button>
        </div>
      )}
      <div className="ng-foot">
        <span className="ng-src">{s.source.url ? <a href={s.source.url} target="_blank" rel="noreferrer">{s.source.label}</a> : s.source.label}</span>
        {s.note && <span className="ng-note">{s.note}</span>}
      </div>
    </div>
  );
}

const fmtT = (sec: number) => `${Math.floor(sec / 3600) ? `${Math.floor(sec / 3600)}:${String(Math.floor((sec % 3600) / 60)).padStart(2, "0")}` : Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

function ClipCard({ s, active, started, sound }: { s: ClipShort; active: boolean; started: boolean; sound: boolean }) {
  const [tapped, setTapped] = useState(false);
  const play = active && (started || tapped);
  return (
    <div className="ng-clip">
      <div className="ng-clip-bg" style={{ backgroundImage: `url(https://i.ytimg.com/vi/${s.youtubeId}/hqdefault.jpg)` }} aria-hidden="true" />
      <div className="ng-clip-top">
        <span className="ng-clip-tag">▶ 1-minute clip · from {fmtT(s.start)}</span>
        <h2>{s.title}</h2>
      </div>
      {play ? (
        <ClipPlayer youtubeId={s.youtubeId} start={s.start} end={s.end} title={s.title} sound={sound} />
      ) : (
        <div className="ng-clip-video">
          <button type="button" className="ng-clip-play" onClick={() => setTapped(true)} style={{ backgroundImage: `url(https://i.ytimg.com/vi/${s.youtubeId}/hqdefault.jpg)` }} aria-label={`Play: ${s.title}`}>
            <span>▶</span>
          </button>
        </div>
      )}
      <p className="ng-clip-why">{s.why}</p>
      <div className="ng-foot"><span className="ng-src">{s.show}</span></div>
    </div>
  );
}

// ── Feed ───────────────────────────────────────────────────
export default function NuggetsFeed() {
  const { state, markSeen, toggleFav, seeAgain, gotIt, setSound } = useNuggets();
  const [filter, setFilter] = useState<Filter>("all");
  const [queue, setQueue] = useState<{ short: Short; review: boolean }[]>([]);
  const [limit, setLimit] = useState(NUGGETS.setSize);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  // Browsers only allow sound after the person has touched the page. Coming in from inside the app
  // (bell, menu, banner) already counts; opening the link directly plays muted until the first tap.
  const [unlocked, setUnlocked] = useState(false);
  const [toast, setToast] = useState("");
  const feed = useRef<HTMLDivElement>(null);
  const sound = state.sound && unlocked;

  // Build the order when the feed starts or the filter changes, from the state at that moment
  // (so it doesn't reshuffle while swiping).
  const load = (f: Filter) => {
    setFilter(f);
    setQueue(buildQueue([...ALL_SHORTS, ...dojoShorts()], readNuggets(), f, Date.now()));
    setLimit(NUGGETS.setSize);
    setActive(0);
    feed.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const root = feed.current;
    if (!root) return;
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
    }, { root, threshold: 0.6 });
    root.querySelectorAll<HTMLElement>("[data-i]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [queue, limit, started]);

  const shown = queue.slice(0, limit);
  const cur = shown[active]?.short;
  useEffect(() => {
    if (!cur || !started) return;
    const t = setTimeout(() => markSeen(cur.id), 3000);
    return () => clearTimeout(t);
  }, [cur, started, markSeen]);

  const go = useCallback((d: number) => {
    const el = feed.current;
    if (!el) return;
    el.scrollTo({ top: (active + d) * el.clientHeight, behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea,[contenteditable]")) return;
      if (e.key === "ArrowDown" || e.key === "j" || e.key === "PageDown") { e.preventDefault(); go(1); }
      if (e.key === "ArrowUp" || e.key === "k" || e.key === "PageUp") { e.preventDefault(); go(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(""), 1800); };
  // Start playing as soon as the page opens, like Shorts: no start screen.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const f = new URLSearchParams(window.location.search).get("f");
      load(f === "new" || f === "saved" ? f : "all");
      setStarted(true);
      const nav = navigator as Navigator & { userActivation?: { hasBeenActive: boolean } };
      if (nav.userActivation?.hasBeenActive) setUnlocked(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Keep the screen awake while Nuggets is open (Arun: "the display should not go off" while watching).
  // The power button still turns it off. Browsers drop the lock when the tab is hidden, so take it again on return.
  useEffect(() => {
    if (!started) return;
    type Lock = { release: () => Promise<void> };
    const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<Lock> } };
    if (!nav.wakeLock) return;
    let lock: Lock | null = null;
    let gone = false;
    const take = () => { if (document.visibilityState === "visible") nav.wakeLock!.request("screen").then((l) => { if (gone) l.release(); else lock = l; }).catch(() => {}); };
    take();
    document.addEventListener("visibilitychange", take);
    return () => { gone = true; document.removeEventListener("visibilitychange", take); lock?.release().catch(() => {}); };
  }, [started]);

  // First tap, swipe or key anywhere turns the voice on.
  useEffect(() => {
    if (unlocked) return;
    const on = () => {
      // Speak something real inside the tap itself: Android only lets speech start from a user gesture.
      if ("speechSynthesis" in window) { const sy = window.speechSynthesis; sy.cancel(); sy.resume(); const u = new SpeechSynthesisUtterance("."); u.lang = "en-IN"; sy.speak(u); }
      unlockAt = Date.now();
      setUnlocked(true);
    };
    const opts = { once: true, capture: true } as const;
    window.addEventListener("pointerdown", on, opts);
    window.addEventListener("touchstart", on, opts);
    window.addEventListener("keydown", on, opts);
    return () => { window.removeEventListener("pointerdown", on, opts); window.removeEventListener("touchstart", on, opts); window.removeEventListener("keydown", on, opts); };
  }, [unlocked]);
  const onMadeDone = useCallback(() => { /* stays on the end card; the user swipes on */ }, []);
  const onSoundFail = useCallback(() => setUnlocked(false), []);

  const toNotes = (s: Short) => {
    const body = s.kind === "made"
      ? `<ul>${s.scenes.map((sc) => `<li>${sc.say}</li>`).join("")}</ul><p><em>Source: ${s.source.label}</em></p>`
      : `<p>${s.why} <a href="https://www.youtube.com/watch?v=${s.youtubeId}&t=${s.start}s">Watch from ${fmtT(s.start)}</a> (${s.show})</p>`;
    appendToNote("nuggets:saved", `<h3>${s.title}</h3>${body}`, { course: "Bytes", title: "Saved from Bytes", href: NUGGETS.path });
    flash("Added to My notes");
  };

  const [now] = useState(() => Date.now());
  const newCount = ALL_SHORTS.filter((x) => isNewItem(x, now) && !recOf(state, x.id).seen).length;
  const chips: { id: Filter; label: string }[] = [{ id: "all", label: "For you" }, { id: "new", label: newCount ? `New · ${newCount}` : "New" }, { id: "saved", label: "★ Saved" }, ...TOPICS.map((t) => ({ id: t.id as Filter, label: t.label }))];

  return (
    <div className="ng-root">
      <header className="ng-top">
        <Link href="/bytes" className="ng-logo" aria-label="Bytes"><BytesMark size={28} />bytes</Link>
        <nav className="ng-chips" aria-label="Filter">
          {chips.map((c) => <button key={c.id} type="button" className={filter === c.id ? "on" : ""} onClick={() => load(c.id)}>{c.label}</button>)}
        </nav>
        <button type="button" className="ng-bell in-feed" onClick={() => load("new")} aria-label={newCount ? `${newCount} new` : "New"} title="New">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0" /></svg>
          {newCount > 0 && <span className="ng-bell-n">{newCount > 9 ? "9+" : newCount}</span>}
        </button>
        <button type="button" className="ng-sound" onClick={() => setSound(!state.sound)} aria-label={state.sound ? "Turn sound off" : "Turn sound on"} title={state.sound ? "Sound on" : "Sound off"}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" />{state.sound ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="m16 9.5 5 5m0-5-5 5" />}</svg>
        </button>
        <Link href="/dojo" className="ng-dojo" aria-label="Back to DojoTV" title="Back to DojoTV"><DojoMark size={24} /><span>Dojo<i>TV</i></span></Link>
      </header>

      <div className="ng-feed" ref={feed}>
        {!started && <section className="ng-slide"><div className="ng-card ng-start" /></section>}
        {started && shown.length === 0 && (
          <section className="ng-slide"><div className="ng-card ng-start"><h1>Nothing here yet</h1><p>{filter === "saved" ? "Tap ★ on a byte to save it here." : filter === "new" ? "Nothing new right now. The update agent looks for new papers and updates on Tuesday and Friday nights." : "No bytes for this topic yet."}</p><button type="button" className="ng-go" onClick={() => load("all")}>Back to For you</button></div></section>
        )}
        {started && shown.map(({ short: s, review }, i) => {
          const rec = recOf(state, s.id);
          const near = Math.abs(i - active) <= 1;
          const t = topicOf(s.topic);
          return (
            <section key={s.id} className="ng-slide" data-i={i}>
              <article className="ng-card" style={{ ["--ng-c" as string]: t.color }}>
                <div className="ng-meta">
                  <span className="ng-topic">{t.label}</span>
                  {review && <span className="ng-review">↻ Back for review</span>}
                  <span className="ng-from">{s.href ? <Link href={s.href}>{s.from}</Link> : s.from}</span>
                </div>
                {s.fresh && <div className="ng-fresh"><b>NEW</b> {s.fresh.kind} · published {s.fresh.published}</div>}
                {s.kind === "made" && <h3 className="ng-title">{s.title}</h3>}
                {near ? (s.kind === "made"
                  ? <MadeCard key={`${s.id}:${i === active}:${i === active && sound}`} s={s} active={i === active} started={started} sound={sound} onDone={onMadeDone} onSoundFail={onSoundFail} />
                  : <ClipCard key={`${s.id}:${i === active}`} s={s} active={i === active} started={started} sound={sound} />) : <div className="ng-made" />}
                {review && (
                  <div className="ng-review-bar">
                    <button type="button" onClick={() => { gotIt(s.id); flash("Got it: won't come back"); }}>✓ Got it</button>
                    <button type="button" onClick={() => { seeAgain(s.id); flash("Will come back later"); }}>↻ Still learning</button>
                  </div>
                )}
              </article>
              <div className="ng-actions">
                <button type="button" className={rec.fav ? "on" : ""} onClick={() => { toggleFav(s.id); flash(rec.fav ? "Removed from Saved" : "Saved"); }} aria-pressed={!!rec.fav}><span>{rec.fav ? "★" : "☆"}</span><small>Save</small></button>
                <button type="button" className={rec.again ? "on" : ""} onClick={() => { seeAgain(s.id); flash(`Back in ${AGAIN_DAYS[rec.again ? Math.min(rec.again.step + 1, AGAIN_DAYS.length - 1) : 0]} day(s)`); }}><span>↻</span><small>Again</small></button>
                <button type="button" onClick={() => toNotes(s)}><span>✎</span><small>Notes</small></button>
                {s.kind === "clip"
                  ? <a href={`https://www.youtube.com/watch?v=${s.youtubeId}&t=${s.start}s`} target="_blank" rel="noreferrer"><span>↗</span><small>Full</small></a>
                  : s.href && <Link href={s.href}><span>↗</span><small>Lesson</small></Link>}
              </div>
            </section>
          );
        })}
        {started && queue.length > limit && (
          <section className="ng-slide" data-i={shown.length}>
            <div className="ng-card ng-start">
              <span className="ng-start-mark">✓</span>
              <h1>That&apos;s today&apos;s set</h1>
              <p>{shown.length} bytes. Good place to stop, or take a few more.</p>
              <div className="ng-stop-btns">
                <button type="button" className="ng-go" onClick={() => setLimit((l) => l + NUGGETS.moreSize)}>{Math.min(NUGGETS.moreSize, queue.length - limit)} more</button>
                <Link href="/dojo" className="ng-go ghost">Back to DojoTV</Link>
              </div>
            </div>
          </section>
        )}
        {started && shown.length > 0 && queue.length <= limit && (
          <section className="ng-slide" data-i={shown.length}>
            <div className="ng-card ng-start"><span className="ng-start-mark">✓</span><h1>You&apos;re all caught up</h1><p>New bytes arrive as your courses move on.</p><Link href="/dojo" className="ng-go">Back to DojoTV</Link></div>
          </section>
        )}
      </div>

      {started && (
        <div className="ng-nav" aria-label="Next and previous">
          <button type="button" onClick={() => go(-1)} disabled={active === 0} aria-label="Previous">▲</button>
          <button type="button" onClick={() => go(1)} aria-label="Next">▼</button>
        </div>
      )}
      {started && state.sound && !unlocked && <button type="button" className="ng-tapsound">🔊 Tap for sound</button>}
      {toast && <div className="ng-toast" role="status">{toast}</div>}
    </div>
  );
}

