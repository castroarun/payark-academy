"use client";

import FlowSummary from "@/components/bloodwork/FlowSummary";
import { FLOWS } from "@/data/bloodwork/flows";
import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BLOODWORK, LESSONS, PLANNED_LESSONS, lessonHref, lessonKey, neighbours, unitById } from "@/data/bloodwork";
import type { Lesson, Widget } from "@/data/bloodwork/types";
import { isLessonComplete, isLessonOpen, lessonRecord, useBloodworkProgress, type ChatMessage, type LessonRecord } from "@/lib/bloodwork-progress";
import { Icon, ICONS, SiteTopBar } from "@/components/site/SiteParts";
import Md from "@/components/research/Md";
import QuickCheck from "./QuickCheck";
import ChatPanel from "./ChatPanel";
import Cutoffs from "./Cutoffs";
import ReportAnatomy from "./ReportAnatomy";
import LipoproteinJourney from "./LipoproteinJourney";
import LdlFormulas from "./LdlFormulas";
import UnitConverter from "./UnitConverter";
import NotesPanel from "@/components/notes/NotesPanel";

// ─────────────────────────────────────────────────────────────
// One Bloodwork lesson: Learn → Quick check → Discuss.
// Everything is saved in this browser as you go. A lesson is complete once
// its quick check is checked; the next lesson then opens.
// ─────────────────────────────────────────────────────────────

type Tab = "learn" | "check" | "discuss";
const noopSubscribe = () => () => {};

function WidgetView({ w }: { w: Widget }) {
  if (w.kind === "report-anatomy") return <ReportAnatomy />;
  if (w.kind === "lipoprotein-journey") return <LipoproteinJourney focus={w.focus} />;
  if (w.kind === "ldl-formulas") return <LdlFormulas />;
  return <UnitConverter />;
}

/** Plain text for the Listen button: markdown symbols stripped. */
function speechText(l: Lesson) {
  const clean = (s: string) => s.replace(/\*\*|\*|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/^\s*[-•]\s+/gm, "").replace(/÷/g, " divided by ").replace(/−/g, " minus ");
  return [l.title, l.oneLine, ...l.sections.map((s) => `${s.heading}. ${clean(s.body)}`)].join("\n\n");
}

function ListenButton({ l }: { l: Lesson }) {
  const supported = useSyncExternalStore(noopSubscribe, () => typeof window !== "undefined" && "speechSynthesis" in window, () => false);
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => () => { try { window.speechSynthesis?.cancel(); } catch { /* */ } }, []);
  if (!supported) return null;
  const toggle = () => {
    const synth = window.speechSynthesis;
    if (speaking) { synth.cancel(); setSpeaking(false); return; }
    const u = new SpeechSynthesisUtterance(speechText(l));
    const voice = synth.getVoices().find((v) => v.lang === "en-IN") ?? synth.getVoices().find((v) => v.lang.startsWith("en"));
    if (voice) u.voice = voice;
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    synth.cancel();
    synth.speak(u);
    setSpeaking(true);
  };
  return <button type="button" className="btn small" onClick={toggle} aria-pressed={speaking}>{speaking ? "■ Stop" : "▶ Listen"}</button>;
}

function LearnTab({ l, goCheck }: { l: Lesson; goCheck: () => void }) {
  const [first, ...rest] = l.sections;
  const flow = FLOWS[l.id];
  return (
    <div className="stack" style={{ gap: 18 }}>
      {flow && <FlowSummary flow={flow} />}
      {first && (
        <section className="stack" style={{ gap: 6 }}>
          <h2 className="bw-h2">{first.heading}</h2>
          <Md text={first.body} />
        </section>
      )}
      {l.widget && <WidgetView w={l.widget} />}
      {rest.map((s) => (
        <section key={s.heading} className="stack" style={{ gap: 6 }}>
          <h2 className="bw-h2">{s.heading}</h2>
          <Md text={s.body} />
        </section>
      ))}
      {l.cutoffs?.length ? (
        <section className="stack" style={{ gap: 8 }}>
          <h2 className="bw-h2">The numbers, and where they come from</h2>
          <Cutoffs rows={l.cutoffs} note={l.cutoffNote} />
        </section>
      ) : null}
      {(l.related?.length || l.reading) && (
        <section className="card pad stack" style={{ gap: 8 }}>
          {l.related?.length ? (
            <div className="row wrap" style={{ gap: 8 }}>
              <span className="label">Read alongside</span>
              {l.related.map((id) => {
                const r = LESSONS.find((x) => x.id === id);
                return r ? <Link key={id} className="btn small" href={lessonHref(r)}>{r.title}</Link> : null;
              })}
            </div>
          ) : null}
          {l.reading && (
            <p style={{ fontSize: 14 }}>
              <span className="label">Further reading</span>{" "}
              <a href={l.reading.url} target="_blank" rel="noreferrer">{l.reading.title}</a>
              {l.reading.note && <span className="faint"> · {l.reading.note}</span>}
            </p>
          )}
        </section>
      )}
      <div><button type="button" className="btn primary" onClick={goCheck}>Next: quick check <Icon d={ICONS.arrow} /></button></div>
    </div>
  );
}

export default function LessonView({ lesson: l }: { lesson: Lesson }) {
  const { progress, updateLesson } = useBloodworkProgress();
  const [tab, setTab] = useState<Tab>("learn");
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const rec = lessonRecord(progress, l);
  const update = (fn: (r: LessonRecord) => LessonRecord) => updateLesson(l, fn);
  const unit = unitById(l.unit)!;
  const { prev, next } = neighbours(l);
  const complete = isLessonComplete(progress, l);
  const idx = LESSONS.findIndex((x) => lessonKey(x) === lessonKey(l));

  if (hydrated && !isLessonOpen(progress, l) && prev) {
    return (
      <>
        <SiteTopBar />
        <main className="dash">
          <nav className="crumb" aria-label="Breadcrumb"><Link href={BLOODWORK.basePath}>← Bloodwork</Link></nav>
          <div className="notice">&ldquo;{l.title}&rdquo; opens when you finish &ldquo;{prev.title}&rdquo; (check its quick check).</div>
          <Link className="btn" href={lessonHref(prev)}>Go to {prev.title}</Link>
        </main>
      </>
    );
  }

  const tabs: { id: Tab; label: string; done: boolean }[] = [
    { id: "learn", label: "Learn", done: false },
    { id: "check", label: "Quick check", done: Boolean(rec.checkedAt) },
    { id: "discuss", label: "Discuss", done: rec.chat.some((c) => c.role === "assistant") },
  ];

  const starters = rec.checkedAt
    ? ["Explain the options I got wrong.", "How would this show up on a real Indian report?", `What's most often misread about ${l.title}?`]
    : [`Explain ${l.title} in simple words.`, "Which number on this page matters most, and why?", "Give me a quick example from a real-looking report."];

  return (
    <>
      <SiteTopBar />
      <main className="dash bw-lesson">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/health">Health &amp; Nutrition</Link>
          <span>/</span>
          <Link href={BLOODWORK.basePath}>Bloodwork</Link>
          <span>/</span>
          <span>Unit {unit.n} · {unit.title}</span>
        </nav>
        <div className="row wrap" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
          <div className="stack" style={{ gap: 6, maxWidth: 780 }}>
            <span className="label">Lesson {idx + 1} of ~{PLANNED_LESSONS}{complete ? " · Complete" : ""}</span>
            <h1>{l.title}</h1>
            <p className="muted" style={{ fontSize: 16 }}>{l.oneLine}</p>
            {(l.aka?.length || l.loinc?.length) ? (
              <div className="row wrap" style={{ gap: 6 }}>
                {l.aka?.map((a) => <span key={a} className="pill">{a}</span>)}
                {l.loinc?.map((c) => <span key={c.code} className="pill bw-loinc" title={`LOINC ${c.code}: ${c.name}`}>LOINC {c.code}</span>)}
              </div>
            ) : null}
          </div>
          <div className="row wrap" style={{ gap: 8 }}>
            <ListenButton l={l} />
            <Link className="btn small" href={`${BLOODWORK.basePath}/glossary`}>Glossary</Link>
            {prev && <Link className="btn small" href={lessonHref(prev)}>← Previous</Link>}
            {next && complete && <Link className="btn small primary" href={lessonHref(next)}>Next lesson →</Link>}
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Lesson steps">
          {tabs.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label}{t.done ? " ✓" : ""}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="rl-panel">
          {tab === "learn" && <LearnTab l={l} goCheck={() => setTab("check")} />}
          {tab === "check" && (
            <div className="stack" style={{ gap: 16 }}>
              <QuickCheck
                quiz={l.quiz}
                rec={rec}
                onPick={(qid, picks) => update((r) => (r.checkedAt ? r : { ...r, picks: { ...r.picks, [qid]: picks } }))}
                onCheck={() => update((r) => ({ ...r, checkedAt: Date.now(), completedAt: r.completedAt ?? Date.now() }))}
                onRetry={() => update((r) => ({ ...r, picks: {}, checkedAt: undefined }))}
              />
              {rec.checkedAt && (
                <div className="row wrap" style={{ gap: 8 }}>
                  <button type="button" className="btn" onClick={() => setTab("discuss")}>Ask Claude about it</button>
                  {next ? <Link className="btn primary" href={lessonHref(next)}>Next lesson: {next.title} <Icon d={ICONS.arrow} /></Link> : <Link className="btn primary" href={BLOODWORK.basePath}>Back to the course <Icon d={ICONS.arrow} /></Link>}
                </div>
              )}
            </div>
          )}
          {tab === "discuss" && (
            <ChatPanel
              endpoint="/api/bloodwork/chat"
              payload={{ kind: "lesson", unit: l.unit, id: l.id, picks: rec.picks, checked: Boolean(rec.checkedAt) }}
              chat={rec.chat}
              onChat={(fn: (c: ChatMessage[]) => ChatMessage[]) => update((r) => ({ ...r, chat: fn(r.chat) }))}
              starters={starters}
              intro={`Claude sees this lesson, its sources and your quick-check picks${rec.checkedAt ? " and answers" : ". It won't give away the quick-check answers until you check them"}. Every question and reply is saved with this lesson, with the time, and goes into your backup file.`}
            />
          )}
        </div>

        <NotesPanel
          noteKey={`bloodwork:${lessonKey(l)}`}
          meta={{ course: BLOODWORK.title, title: `Unit ${unit.n} · ${l.title}`, href: lessonHref(l) }}
          hint="Your notes on this marker: what it means for you, how to remember it, questions for your doctor."
        />
      </main>
    </>
  );
}
