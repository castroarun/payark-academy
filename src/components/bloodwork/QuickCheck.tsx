"use client";

import type { QuizQuestion } from "@/data/bloodwork/types";
import { questionRight, type LessonRecord } from "@/lib/bloodwork-progress";
import Md from "@/components/research/Md";

// ─────────────────────────────────────────────────────────────
// Quick check: mostly "select all that apply", so you can't tell how many
// answers are right. Options are shuffled the same way every time (seeded
// by question id). After "Check my answers", every option is marked
// picked-correct, picked-wrong or missed, each with its reason.
// ─────────────────────────────────────────────────────────────

/** Same shuffle every time for a question, so answers don't sit in one position. */
export function shuffled(q: QuizQuestion): number[] {
  const idx = q.options.map((_, i) => i);
  let h = 7;
  for (const c of q.id) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0;
  for (let i = idx.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    const j = h % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

export const correctSet = (q: QuizQuestion) => q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);

export default function QuickCheck({ quiz, rec, onPick, onCheck, onRetry }: {
  quiz: QuizQuestion[];
  rec: LessonRecord;
  onPick: (qid: string, picks: number[]) => void;
  onCheck: () => void;
  onRetry: () => void;
}) {
  const done = Boolean(rec.checkedAt);
  const answered = quiz.filter((q) => (rec.picks[q.id] ?? []).length > 0).length;
  const right = quiz.filter((q) => questionRight(correctSet(q), rec.picks[q.id])).length;
  let judged = 0, total = 0;
  if (done) quiz.forEach((q) => q.options.forEach((o, i) => { total++; if (o.correct === (rec.picks[q.id] ?? []).includes(i)) judged++; }));

  const toggle = (q: QuizQuestion, i: number) => {
    const cur = rec.picks[q.id] ?? [];
    if (!q.multi) return onPick(q.id, [i]);
    onPick(q.id, cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]);
  };

  return (
    <div className="stack" style={{ gap: 18 }}>
      <p className="muted" style={{ fontSize: 14 }}>
        {done
          ? `${right} of ${quiz.length} questions fully right · ${judged} of ${total} options judged correctly.`
          : "Most questions are \"select all that apply\": any number of options can be right, including all of them. Your picks lock when you check."}
      </p>
      {quiz.map((q, qi) => {
        const picks = rec.picks[q.id] ?? [];
        const full = done && questionRight(correctSet(q), picks);
        return (
          <fieldset key={q.id} className="card pad stack bw-q" style={{ gap: 10 }}>
            <legend className="sr-only">Question {qi + 1}</legend>
            <div className="row wrap" style={{ gap: 8 }}>
              <span className="label">Question {qi + 1}</span>
              <span className="pill">{q.multi ? "Select all that apply" : "One answer"}</span>
              {done && <span className={`pill ${full ? "ok" : "warn"}`}>{full ? "Fully right" : "Not fully right"}</span>}
            </div>
            <p style={{ fontWeight: 600, fontSize: 16 }}>{q.q}</p>
            <div className="stack" style={{ gap: 8 }}>
              {shuffled(q).map((oi) => {
                const o = q.options[oi];
                const picked = picks.includes(oi);
                let cls = picked ? " sel" : "";
                let mark = "";
                if (done) {
                  if (picked && o.correct) { cls = " right"; mark = "Picked · correct"; }
                  else if (picked) { cls = " wrong"; mark = "Picked · wrong"; }
                  else if (o.correct) { cls = " missed"; mark = q.multi ? "Missed · correct" : "Correct answer"; }
                  else cls = "";
                }
                return (
                  <div key={oi} className="stack" style={{ gap: 4 }}>
                    <button
                      type="button"
                      className={`prac-opt bw-opt${cls}`}
                      disabled={done}
                      role={q.multi ? "checkbox" : "radio"}
                      aria-checked={picked}
                      onClick={() => toggle(q, oi)}
                    >
                      <span className={`bw-box${q.multi ? "" : " round"}`} aria-hidden="true">{picked ? "✓" : ""}</span>
                      <span className="stack" style={{ gap: 2 }}>
                        {mark && <span className="bw-mark">{mark}</span>}
                        <span>{o.text}</span>
                      </span>
                    </button>
                    {done && (
                      <div className="bw-why">
                        <b>{o.correct ? "Why it's correct:" : "Why it's wrong:"}</b> <Md text={o.why} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>
        );
      })}
      <div className="row wrap">
        {done ? (
          <button type="button" className="btn" onClick={onRetry}>Try again</button>
        ) : (
          <>
            <button type="button" className="btn primary" disabled={answered < quiz.length} onClick={onCheck}>Check my answers</button>
            <span className="faint" style={{ fontSize: 13 }}>{answered} of {quiz.length} answered</span>
          </>
        )}
      </div>
    </div>
  );
}
