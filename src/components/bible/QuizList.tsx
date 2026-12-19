"use client";

import type { QuizQuestion } from "@/data/bible/types";

/** Same shuffle every time for a question, so the right answer doesn't sit in one position. */
function shuffled(q: QuizQuestion): number[] {
  const idx = q.options.map((_, i) => i);
  let h = 0;
  for (const c of q.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  for (let i = idx.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

/** Multiple-choice questions; the first answer counts, then every option's explanation opens. */
export default function QuizList({ questions, answers, onAnswer, scored = false }: {
  questions: QuizQuestion[];
  answers: Record<string, number>;
  onAnswer: (id: string, option: number) => void;
  scored?: boolean;
}) {
  const answered = questions.filter((q) => answers[q.id] !== undefined).length;
  const right = questions.filter((q) => answers[q.id] === q.answer).length;
  return (
    <div className="stack" style={{ gap: 18 }}>
      {scored && <p className="muted" style={{ fontSize: 14 }}>{answered < questions.length ? `${answered} of ${questions.length} answered. Your first answer counts.` : `Done: ${right} of ${questions.length} right.`}</p>}
      {questions.map((q, qi) => {
        const chosen = answers[q.id];
        const done = chosen !== undefined;
        return (
          <div key={q.id} className="card pad stack" style={{ gap: 10 }}>
            <span className="label">Question {qi + 1}</span>
            <p style={{ fontWeight: 600, fontSize: 16 }}>{q.q}</p>
            <div className="stack" style={{ gap: 8 }}>
              {shuffled(q).map((oi, k) => {
                const o = q.options[oi];
                const cls = !done ? "" : oi === q.answer ? " right" : oi === chosen ? " wrong" : "";
                return (
                  <div key={oi} className="stack" style={{ gap: 4 }}>
                    <button type="button" className={`prac-opt${cls}`} disabled={done} onClick={() => onAnswer(q.id, oi)}>
                      <span className="prac-key">{"ABCD"[k]}</span>
                      <span>{o.text}</span>
                    </button>
                    {done && (oi === chosen || oi === q.answer) && <p className="faint" style={{ fontSize: 13, paddingLeft: 12 }}>{o.why}</p>}
                  </div>
                );
              })}
            </div>
            {done && (
              <details className="prac-others">
                <summary>Why the other options are wrong</summary>
                {shuffled(q).filter((oi) => oi !== q.answer && oi !== chosen).map((oi) => <p key={oi} className="muted" style={{ fontSize: 13 }}><b>{q.options[oi].text}</b> {q.options[oi].why}</p>)}
              </details>
            )}
          </div>
        );
      })}
    </div>
  );
}
