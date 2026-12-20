import { store, storeEnv } from "@/lib/store";

// POST /api/posters/sign {ids} → {urls: {id: absolute link}, exp}. Links last 7 days, so images load
// straight from his server and the browser can cache them, without ever seeing the store's token.
export const runtime = "nodejs";

export async function POST(req: Request) {
  const env = storeEnv(req);
  if (env instanceof Response) return env;
  const { ids } = (await req.json().catch(() => ({}))) as { ids?: unknown };
  const list = Array.isArray(ids) ? ids.filter((i): i is string => typeof i === "string").slice(0, 500) : [];
  const r = await store(env, "/sign", { method: "POST", body: JSON.stringify({ ids: list, ttl: 7 * 86400 }), headers: { "content-type": "application/json" } });
  if (!r.ok) return new Response(await r.text(), { status: r.status });
  const j = (await r.json()) as { urls: Record<string, string>; exp: number };
  const urls = Object.fromEntries(Object.entries(j.urls).map(([k, v]) => [k, env.url + v]));
  return Response.json({ urls, exp: j.exp });
}
