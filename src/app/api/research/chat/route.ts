import { dayTitle, journalFields, materialForDay, paperForDay } from "@/data/research";
import type { Section } from "@/data/research/types";
import { chatEnv, passcodeError, streamClaude, trimMessages, type ChatMsg } from "@/lib/claude-chat";

// ─────────────────────────────────────────────────────────────
// Research Lab chat: "Discuss" tab. Sends the conversation to Claude with
// the day's paper (full text from PubMed Central where free), the brief,
// your journal and, once you've submitted it, the worked appraisal.
// Streams the reply back as plain text.
//
// Env vars, passcode check, trimming and the Anthropic call are shared with
// the Bloodwork chat: see src/lib/claude-chat.ts.
// ─────────────────────────────────────────────────────────────

export const runtime = "nodejs";
export const maxDuration = 60;

interface Body { day: number; messages: ChatMsg[]; journal?: Record<string, string>; submitted?: boolean; passcode?: string; block?: { title: string; paper: string; study: string } }

const MAX_TEXT = 80_000; // characters of paper text sent as context
const textCache = new Map<string, string>();

const sectionsText = (s: Section[] = []) => s.map((x) => `## ${x.heading}\n${x.body}`).join("\n\n");

/** Body text of a PMC article, as plain text, cut to MAX_TEXT. */
async function pmcText(pmcid: string): Promise<string> {
  const hit = textCache.get(pmcid);
  if (hit) return hit;
  const res = await fetch(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pmc&id=${encodeURIComponent(pmcid)}&retmode=xml`, { cache: "force-cache" });
  if (!res.ok) return "";
  const xml = await res.text();
  const part = (tag: string) => xml.match(new RegExp(`<${tag}[\\s>][\\s\\S]*?</${tag}>`))?.[0] ?? "";
  const strip = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const text = `ABSTRACT: ${strip(part("abstract"))}\n\nFULL TEXT: ${strip(part("body"))}\n\nDECLARATIONS AND NOTES: ${strip(part("back")).slice(0, 4000)}`.slice(0, MAX_TEXT);
  textCache.set(pmcid, text);
  return text;
}

/** Abstract from PubMed, for papers not in PMC. */
async function pubmedAbstract(pmid: string): Promise<string> {
  const key = `pm${pmid}`;
  const hit = textCache.get(key);
  if (hit) return hit;
  const res = await fetch(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${encodeURIComponent(pmid)}&rettype=abstract&retmode=text`, { cache: "force-cache" });
  const text = res.ok ? (await res.text()).slice(0, 12_000) : "";
  textCache.set(key, text);
  return text;
}

async function systemPrompt(b: Body): Promise<string> {
  const day = b.day;
  const m = materialForDay(day);
  const p = paperForDay(day);
  const fields = journalFields(day);
  const journal = fields.map((f) => `- ${f.label}: ${b.journal?.[f.id]?.trim() || "(blank)"}`).join("\n");

  let paperBlock = "No paper today (lesson or capstone day).";
  if (p) {
    const text = p.pmcid ? await pmcText(p.pmcid) : await pubmedAbstract(p.pmid);
    paperBlock = [
      `Title: ${p.title}`,
      `${p.firstAuthor} et al., ${p.journal} ${p.year}. PMID ${p.pmid}${p.doi ? `, DOI ${p.doi}` : ""}.`,
      `Design: ${p.design}. Topic: ${p.topic}. Methods idea for today: ${p.concept}.`,
      p.notes ? `Notes: ${p.notes}.` : "",
      p.teachingCase ? "This is a teaching case: it has known weaknesses the learner should find." : "",
      text ? `\n<paper_text source="${p.pmcid ? "PubMed Central full text" : "PubMed abstract only; full text is at " + p.freeUrl}">\n${text}\n</paper_text>` : "(Paper text could not be fetched; work from the metadata and say so if asked about details.)",
    ].filter(Boolean).join("\n");
  }

  return `You are the tutor in "Research Lab", a 90-day course in PayArk Academy where Arun reads one research paper a day to learn critical appraisal. He is a personal trainer and health-and-fitness learner, comfortable with English, not a statistician.

Today is Day ${day}: ${dayTitle(day)}.

How to help:
- Teach appraisal, don't just hand over verdicts. When he asks "is this good?", ask what he noticed first or point him to the section and number to check, unless he clearly wants the answer.
- Ground every claim about the paper in its text. Quote numbers exactly (effect, 95% CI, n, p).
- The paper is the main reference, not the limit. When he asks about a term, a method, a related question or what other research shows, answer fully from well-established knowledge too, marked "Beyond this paper:" with its source named (guideline and year, well-known study or review, textbook consensus). Never invent studies or numbers; say when you're unsure.
- Plain language. Explain any statistic you use in one sentence.
- Practical: when relevant, say what the finding does and doesn't mean for training or coaching clients. This is education, not medical advice; for anything about a person's own medication, condition or lab results, say to check with their doctor.
- Short answers (under about 250 words) unless he asks for depth. Use a few bullets when it helps.
${b.submitted ? "- He has submitted his journal, so you can discuss the worked appraisal freely and compare it with his." : "- He has NOT submitted his journal yet. Help him understand the paper, but don't hand him a full appraisal or the trust rating; nudge him to write his own first."}

<paper>
${paperBlock}
</paper>

<todays_brief>
${sectionsText(m?.brief)}
</todays_brief>

<his_journal>
${journal}
</his_journal>
${b.submitted && m ? `\n<worked_appraisal>\n${sectionsText(m.appraisal)}\n</worked_appraisal>` : ""}${b.block ? `

He is asking from the Read tab, about one block of the paper and the study notes beside it. Answer about this block first, in plain words; use the rest of the paper only when it helps. Explain any number or term he asks about, and point out if the block's numbers disagree with elsewhere in the paper.
<focus_block title="${b.block.title.slice(0, 200)}">
<paper_paragraphs>
${b.block.paper.slice(0, 8000)}
</paper_paragraphs>
<study_notes>
${b.block.study.slice(0, 4000)}
</study_notes>
</focus_block>` : ""}`;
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
  if (!Number.isInteger(b.day) || b.day < 1 || b.day > 90) return new Response("Unknown day.", { status: 400 });

  const messages = trimMessages(b.messages);
  if (!messages) return new Response("Nothing to answer.", { status: 400 });

  return streamClaude(env, await systemPrompt(b), messages, "Research chat");
}
