import { storeEnv } from "@/lib/store";
import { claudeJson } from "@/lib/claude-json";
import { POSTER_TOPICS } from "@/data/posters";

// POST /api/posters/read {image: base64 JPEG (shrunk in the browser), title?} → {title, words, topic, tags}
// Claude reads the words on an uploaded poster so search can find it by any word on it.
export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: Request) {
  const env = storeEnv(req);
  if (env instanceof Response) return env;
  const { image } = (await req.json().catch(() => ({}))) as { image?: string };
  if (typeof image !== "string" || image.length < 100 || image.length > 3_000_000) return new Response("No image.", { status: 400 });
  const topics = POSTER_TOPICS.map((t) => t.id).join(" | ");
  const system = `You read study posters for Arun's private learning app. Look at the image and answer with ONE JSON object only:
{"title": "...", "words": "...", "topic": "...", "tags": ["..."]}
- title: the poster's own title as printed; if none, a short plain description (max 70 characters).
- words: the readable text on the poster, in reading order, joined with " · " between blocks, copied as printed (fix nothing, add nothing). Max 1500 characters.
- topic: exactly one of: ${topics}
- tags: 3 to 6 short lowercase keywords that appear on the poster.
Never add facts that are not printed on the poster.`;
  const out = await claudeJson<{ title?: string; words?: string; topic?: string; tags?: string[] }>(system, [
    { role: "user", content: [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: image } }, { type: "text", text: "Read this poster." }] },
  ]);
  if (out instanceof Response) return out;
  const topic = POSTER_TOPICS.some((t) => t.id === out.topic) ? out.topic : "Other";
  return Response.json({
    title: String(out.title ?? "").slice(0, 120),
    words: String(out.words ?? "").slice(0, 2000),
    topic,
    tags: (Array.isArray(out.tags) ? out.tags : []).map((t) => String(t).toLowerCase().slice(0, 30)).slice(0, 8),
  });
}
