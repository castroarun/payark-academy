import { lessonById } from "@/data/bloodwork";
import { SOURCES, TIER_LABEL } from "@/data/bloodwork/sources";
import type { Lesson } from "@/data/bloodwork/types";
import { chatEnv, passcodeError, streamClaude, trimMessages, type ChatMsg } from "@/lib/claude-chat";

// ─────────────────────────────────────────────────────────────
// Bloodwork chat: the "Discuss" tab on each lesson. The browser sends only
// which lesson it is, the conversation and the options picked; the lesson
// text, cut-offs and quiz answers come from the server's own copy of the
// course data. Before the quick check is checked, Claude doesn't reveal
// the answers.
// Env vars and passcode are shared with Research Lab: src/lib/claude-chat.ts.
// ─────────────────────────────────────────────────────────────

export const runtime = "nodejs";
export const maxDuration = 60;

interface Body {
  kind: "lesson";
  unit: string;
  id: string;
  passcode?: string;
  /** question id → picked option indexes */
  picks?: Record<string, number[]>;
  checked?: boolean;
  messages: ChatMsg[];
}

function lessonBlock(l: Lesson, picks: Record<string, number[]>, checked: boolean): string {
  const cut = (l.cutoffs ?? []).map((c) => {
    const s = SOURCES[c.source];
    return `- ${c.label}: ${c.value} [source: ${s ? `${s.short}, ${TIER_LABEL[s.tier]}` : c.source}]${c.note ? ` (${c.note})` : ""}`;
  }).join("\n");
  const quiz = l.quiz.map((q, qi) => {
    const mine = picks[q.id] ?? [];
    const opts = q.options.map((o, oi) => {
      const tag = checked ? (o.correct ? " [CORRECT]" : " [wrong]") : "";
      return `   ${oi + 1}. ${o.text}${tag}${mine.includes(oi) ? " ← he picked this" : ""}${checked ? `\n      Why: ${o.why}` : ""}`;
    }).join("\n");
    return `Q${qi + 1} (${q.multi ? "select all that apply" : "one answer"}): ${q.q}\n${opts}`;
  }).join("\n\n");
  return [
    `Lesson: ${l.title} (unit "${l.unit}")`,
    `In one line: ${l.oneLine}`,
    l.aka?.length ? `Names on Indian reports: ${l.aka.join(", ")}` : "",
    l.loinc?.length ? `LOINC codes: ${l.loinc.map((c) => `${c.code} (${c.name})`).join("; ")}` : "",
    "",
    l.sections.map((s) => `## ${s.heading}\n${s.body}`).join("\n\n"),
    cut ? `\n## Cut-offs used in the course (with sources)\n${cut}` : "",
    l.cutoffNote ? `Note: ${l.cutoffNote}` : "",
    `\n## Quick check (${checked ? "he has checked his answers" : "NOT yet checked: do not reveal which options are correct"})\n${quiz}`,
  ].filter(Boolean).join("\n");
}

function systemPrompt(l: Lesson, b: Body): string {
  const checked = Boolean(b.checked);
  return `You are the tutor in "Bloodwork", a course in PayArk Academy where Arun learns to read Indian lab reports marker by marker. Arun is 43, lives in India, trains six days a week (Muay Thai and gym), is a health-and-fitness learner and personal-trainer student, comfortable with English, not a doctor.

How to help:
- Use the real clinical terms, each with a plain-English explanation the first time, so he gets used to the language on reports and in papers.
- When you give a number or cut-off, say where it comes from and how firm it is: a guideline (e.g. "ACC/AHA 2026 guideline"), a consensus statement, research only, or lab practice. If no guideline sets the number, say so plainly. Prefer the cut-offs in the lesson below; if you go beyond them, name the source and say if you're unsure.
- Indian context: lab names (SGPT/SGOT, S. Cholesterol), methods printed on Indian reports (Friedewald, CHOD-PAP), mg/dL units, and Indian guidance (Lipid Association of India) where relevant.
- ${checked ? "He has checked his quick-check answers. Explain any option freely, especially the ones he got wrong." : "He has NOT checked his quick-check answers yet. Don't say which options are correct or wrong. Help him reason: point him to the section, the number or the unit to look at, then let him decide."}
- This is education, not medical advice. If he brings his own results, explain what they mean in general terms and always end with: "Take this to your doctor."
- Short answers (under about 250 words) unless he asks for depth. A few bullets when it helps.

<lesson>
${lessonBlock(l, b.picks ?? {}, checked)}
</lesson>`;
}

export async function POST(req: Request) {
  const env = chatEnv();
  if (env instanceof Response) return env;

  let b: Body;
  try {
    b = await req.json();
  } catch {
    return new Response("Bad request.", { status: 400 });
  }
  const denied = passcodeError(env, b.passcode);
  if (denied) return denied;

  if (b.kind !== "lesson" || typeof b.unit !== "string" || typeof b.id !== "string") return new Response("Unknown lesson.", { status: 400 });
  const lesson = lessonById(b.unit, b.id);
  if (!lesson) return new Response("Unknown lesson.", { status: 400 });

  // Only keep picks that point at real options, so the prompt can't be stuffed from the browser.
  const picks: Record<string, number[]> = {};
  for (const q of lesson.quiz) {
    const p = b.picks?.[q.id];
    if (Array.isArray(p)) picks[q.id] = p.filter((i) => Number.isInteger(i) && i >= 0 && i < q.options.length);
  }

  const messages = trimMessages(b.messages);
  if (!messages) return new Response("Nothing to answer.", { status: 400 });

  return streamClaude(env, systemPrompt(lesson, { ...b, picks }), messages, "Bloodwork chat");
}
