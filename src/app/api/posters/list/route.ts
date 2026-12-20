import { relay, store, storeEnv } from "@/lib/store";

// GET /api/posters/list?since=ms → every poster record changed since then (deleted ones flagged).
export const runtime = "nodejs";

export async function GET(req: Request) {
  const env = storeEnv(req);
  if (env instanceof Response) return env;
  const since = Number(new URL(req.url).searchParams.get("since")) || 0;
  return relay(await store(env, `/docs/posters?since=${since}&limit=2000`));
}
