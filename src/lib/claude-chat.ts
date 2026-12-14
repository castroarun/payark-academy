// ─────────────────────────────────────────────────────────────
// Shared server-side helpers for the "Discuss" chats (Research Lab and
// Bloodwork). Each route builds its own system prompt on the server; this
// file does the rest: env and passcode checks, trimming the conversation,
// calling the Anthropic API and turning its event stream into plain text.
//
// Environment variables (Vercel → Settings → Environment Variables), shared
// by every chat in the app:
//   ANTHROPIC_API_KEY        your Anthropic API key
//   RESEARCH_CHAT_PASSCODE   any passphrase; the app asks for it once per
//                            browser, so strangers can't spend your credits
// Optional: RESEARCH_CHAT_MODEL (default claude-sonnet-5-5)
// Server-only: never import this from a "use client" file.
// ─────────────────────────────────────────────────────────────

export interface ChatMsg { role: "user" | "assistant"; content: string }

export interface ChatEnv { key: string; pass: string; model: string }

/** The env vars, or a 503 response when chat isn't set up. */
export function chatEnv(): ChatEnv | Response {
  const key = process.env.ANTHROPIC_API_KEY;
  const pass = process.env.RESEARCH_CHAT_PASSCODE;
  if (!key || !pass) {
    return new Response("Chat isn't set up yet: add ANTHROPIC_API_KEY and RESEARCH_CHAT_PASSCODE in Vercel's environment variables.", { status: 503 });
  }
  return { key, pass, model: process.env.RESEARCH_CHAT_MODEL || "claude-sonnet-5-5" };
}

/** A 401 response when the passcode is wrong, otherwise null. */
export const passcodeError = (env: ChatEnv, passcode: unknown) =>
  passcode !== env.pass ? new Response("Wrong passcode.", { status: 401 }) : null;

/**
 * Keep the conversation small and well-formed: last 20 turns, each capped at
 * 6,000 characters, starting with the user and ending with a user turn.
 * Returns null when there's nothing to answer.
 */
export function trimMessages(raw: unknown): ChatMsg[] | null {
  let messages = (Array.isArray(raw) ? (raw as ChatMsg[]) : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-20)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 6000) }));
  while (messages.length && messages[0].role !== "user") messages = messages.slice(1);
  if (!messages.length || messages[messages.length - 1].role !== "user") return null;
  return messages;
}

/** Call Claude with streaming on and return its reply as a plain-text stream. */
export async function streamClaude(env: ChatEnv, system: string, messages: ChatMsg[], logLabel: string): Promise<Response> {
  const upstream = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": env.key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: env.model, max_tokens: 1500, system, messages, stream: true }),
  });

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    console.error(`${logLabel}: Anthropic API error`, upstream.status, detail.slice(0, 500));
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
