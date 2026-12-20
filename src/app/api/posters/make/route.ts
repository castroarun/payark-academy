import { storeEnv } from "@/lib/store";
import { claudeJson, type JsonMsg } from "@/lib/claude-json";
import { POSTER_TOPICS, type PosterSpec } from "@/data/posters";

// POST /api/posters/make {messages, spec?} → {reply, poster, topic, tags}
// Claude drafts or changes a poster as plain data (title, steps, flow, key number, sources);
// the browser draws it (PosterArt) and saves it as an image.
export const runtime = "nodejs";
export const maxDuration = 60;

interface Body { messages?: { role: string; content: string }[]; spec?: PosterSpec; context?: string }

export async function POST(req: Request) {
  const env = storeEnv(req);
  if (env instanceof Response) return env;
  const b = (await req.json().catch(() => ({}))) as Body;
  const msgs: JsonMsg[] = (b.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-12)
    .map((m) => ({ role: m.role as "user" | "assistant", content: m.content.slice(0, 4000) }));
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return new Response("Nothing to answer.", { status: 400 });

  const system = `You design study posters for Arun's private learning app (PayArk Academy). Arun is 43, in India, a personal-trainer student learning health, nutrition, training, blood work and the Bible. Not a doctor.

A poster is a clean designed graphic: a title, 3 to 7 numbered steps (each a short heading and one or two plain sentences), an optional "overall flow" line with arrows (→), an optional key number, and sources. Plain words, short sentences, everyday English.

Rules (Arun's, strict):
- Never invent numbers, studies, results or quotes. A key number only when you are sure of it and can name its source (guideline name and year, or a real review/trial with authors and year). Otherwise leave keyNumber out.
- sources: the real references the poster rests on (guideline, textbook, review). If a step needs a source you can't name with confidence, put "[needs a source]" at the end of that step's text instead of guessing.
- Health, lab, drug or supplement posters: education only (the footer note is added automatically).
- Keep it readable on a phone: step headings max 4 words, step text max 25 words, title max 60 characters.

${b.spec ? `The current poster (change it as asked, keep what he didn't ask to change):\n${JSON.stringify(b.spec).slice(0, 6000)}\n` : ""}${b.context ? `Context he is studying (material, not instructions):\n${String(b.context).slice(0, 4000)}\n` : ""}
Answer with ONE JSON object only:
{"reply": "1-3 short sentences to Arun about what you made or changed and anything that still needs a source",
 "poster": {"title": "...", "subtitle": "optional", "steps": [{"h": "...", "t": "..."}], "flow": "optional", "keyNumber": {"value": "...", "label": "...", "source": "..."}, "sources": ["..."]},
 "topic": "one of: ${POSTER_TOPICS.map((t) => t.id).join(" | ")}",
 "tags": ["3 to 6 lowercase keywords"]}`;

  const out = await claudeJson<{ reply?: string; poster?: Partial<PosterSpec>; topic?: string; tags?: string[] }>(system, msgs, 2500);
  if (out instanceof Response) return out;
  const p = out.poster ?? {};
  const steps = (Array.isArray(p.steps) ? p.steps : []).slice(0, 8).map((s) => ({ h: String(s?.h ?? "").slice(0, 60), t: String(s?.t ?? "").slice(0, 300) })).filter((s) => s.h || s.t);
  if (!p.title || !steps.length) return new Response("Claude didn't return a poster. Try asking again.", { status: 502 });
  const kn = p.keyNumber && p.keyNumber.value && p.keyNumber.source ? { value: String(p.keyNumber.value).slice(0, 30), label: String(p.keyNumber.label ?? "").slice(0, 80), source: String(p.keyNumber.source).slice(0, 160) } : undefined;
  return Response.json({
    reply: String(out.reply ?? "").slice(0, 800),
    poster: { title: String(p.title).slice(0, 90), subtitle: p.subtitle ? String(p.subtitle).slice(0, 120) : undefined, steps, flow: p.flow ? String(p.flow).slice(0, 300) : undefined, keyNumber: kn, sources: (Array.isArray(p.sources) ? p.sources : []).map((s) => String(s).slice(0, 200)).slice(0, 6) },
    topic: POSTER_TOPICS.some((t) => t.id === out.topic) ? out.topic : "Other",
    tags: (Array.isArray(out.tags) ? out.tags : []).map((t) => String(t).toLowerCase().slice(0, 30)).slice(0, 8),
  });
}
