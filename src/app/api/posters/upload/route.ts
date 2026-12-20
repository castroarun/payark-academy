import { relay, store, storeEnv } from "@/lib/store";

// POST /api/posters/upload (raw image body; the browser shrinks it first, Vercel allows ~4.5 MB) → {id, size, type}
export const runtime = "nodejs";

const TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

export async function POST(req: Request) {
  const env = storeEnv(req);
  if (env instanceof Response) return env;
  const type = (req.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  if (!TYPES.has(type)) return new Response("Only PNG, JPG, WebP or GIF images.", { status: 415 });
  const body = await req.arrayBuffer();
  if (!body.byteLength || body.byteLength > 4_400_000) return new Response("Image empty or too large.", { status: 413 });
  return relay(await store(env, "/files", { method: "POST", body, headers: { "content-type": type } }));
}
