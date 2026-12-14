import { dayTitle, journalFields, materialForDay, paperForDay } from "@/data/research";
import type { Section } from "@/data/research/types";

// ─────────────────────────────────────────────────────────────
// Research Lab chat: "Discuss" tab. Sends the conversation to Claude with
// the day's paper (full text from PubMed Central where free), the brief,
// your journal and, once you've submitted it, the worked appraisal.
// Streams the reply back as plain text.
//
// Needs two environment variables (Vercel → Settings → Environment Variables):
//   ANTHROPIC_API_KEY        your Anthropic API key
//   RESEARCH_CHAT_PASSCODE   any passphrase; the app asks for it once per browser,
//                            so strangers who find the site can't spend your credits
// Optional: RESEARCH_CHAT_MODEL (default claude-sonnet-5-5)
// ─────────────────────────────────────────────────────────────

export const runtime = "nodejs";
export const maxDuration = 60;

interface Msg { role: "user" | "assistant"; content: string }
interface Body { day: number; messages: Msg[]; journal?: Record<string, string>; submitted?: boolean; passcode?: string }

const MAX_TEXT = 60_000; // characters of paper text sent as context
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
- Ground every claim about the paper in its text. Quote numbers exactly (effect, 95% CI, n, p). If something isn't in the text you have, say so rather than guess.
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
${b.submitted && m ? `\n<worked_appraisal>\n${sectionsText(m.appraisal)}\n</worked_appraisal>` : ""}`;
}

export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  const pass = process.env.RESEARCH_CHAT_PASSCODE;
  if (!key || !pass) {
    return new Response("Chat isn't set up yet: add ANTHROPIC_API_KEY and RESEARCH_CHAT_PASSCODE in Vercel's environment variables.", { status: 503 });
  }

  let b: Body;
  try {
    b = await req.json();
  } catch {
    return new Response("Bad request.", { status: 400 });
  }
  if (b.passcode !== pass) return new Response("Wrong passcode.", { status: 401 });
  if (!Number.isInteger(b.day) || b.day < 1 || b.day > 90) return new Response("Unknown day.", { status: 400 });

  // Keep the conversation small and well-formed: last 20 turns, each capped, starting with the user.
  let messages = (b.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-20)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 6000) }));
  while (messages.length && messages[0].role !== "user") messages = messages.slice(1);
  if (!messages.length || messages[messages.length - 1].role !== "user") return new Response("Nothing to answer.", { status: 400 });

  const upstream = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: process.env.RESEARCH_CHAT_MODEL || "claude-sonnet-5-5",
      max_tokens: 1500,
      system: await systemPrompt(b),
      messages,
      stream: true,
    }),
  });

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    console.error("Research chat: Anthropic API error", upstream.status, detail.slice(0, 500));
    const why = upstream.status === 401 ? "The API key was rejected: check ANTHROPIC_API_KEY in Vercel." : upstream.status === 404 ? "Unknown model: check RESEARCH_CHAT_MODEL." : "Try again in a minute.";
    return new Response(`Claude couldn't answer (error ${upstream.status}). ${why}`, { status: 502 });
  }

  // Turn the API's server-sent events into a plain stream of text.
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.body!.getReader();
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            try {
              const ev = JSON.parse(line.slice(6));
              if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") controller.enqueue(encoder.encode(ev.delta.text));
              if (ev.type === "error") controller.enqueue(encoder.encode("\n\n(The reply was cut off by an error. Try again.)"));
            } catch {
              // Partial or non-JSON line: skip.
            }
          }
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}
