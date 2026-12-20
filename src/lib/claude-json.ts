// Server-only: one non-streaming Claude call that must answer with a JSON object.
// Same env vars as the chats (ANTHROPIC_API_KEY, RESEARCH_CHAT_MODEL); see src/lib/claude-chat.ts.

type Block = { type: "text"; text: string } | { type: "image"; source: { type: "base64"; media_type: string; data: string } };
export interface JsonMsg { role: "user" | "assistant"; content: string | Block[] }

export async function claudeJson<T>(system: string, messages: JsonMsg[], maxTokens = 2000): Promise<T | Response> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return new Response("Claude isn't set up yet: add ANTHROPIC_API_KEY in Vercel.", { status: 503 });
  const model = process.env.RESEARCH_CHAT_MODEL || "claude-sonnet-5-5";
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model, max_tokens: maxTokens, system, messages }),
  });
  if (!r.ok) {
    console.error("claude-json: API error", r.status, (await r.text().catch(() => "")).slice(0, 500));
    return new Response(`Claude couldn't answer (error ${r.status}). Try again in a minute.`, { status: 502 });
  }
  const j = (await r.json()) as { content?: { type: string; text?: string }[] };
  const text = (j.content ?? []).filter((b) => b.type === "text").map((b) => b.text).join("");
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  try {
    return JSON.parse(text.slice(a, b + 1)) as T;
  } catch {
    console.error("claude-json: not JSON", text.slice(0, 300));
    return new Response("Claude's answer couldn't be read. Try again.", { status: 502 });
  }
}
