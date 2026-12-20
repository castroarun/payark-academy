import { relay, store, storeEnv } from "@/lib/store";

// PUT /api/posters/item?id=… (JSON poster record) saves it; DELETE removes the record and its images.
export const runtime = "nodejs";

const ID = /^[A-Za-z0-9_-]{4,80}$/;
const FILE = /^[a-f0-9]{64}\.(png|jpg|webp|gif)$/;

export async function PUT(req: Request) {
  const env = storeEnv(req);
  if (env instanceof Response) return env;
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!ID.test(id)) return new Response("Bad poster id.", { status: 400 });
  const body = await req.text();
  if (body.length > 1_500_000) return new Response("Poster record too large.", { status: 413 });
  return relay(await store(env, `/docs/posters/${id}`, { method: "PUT", body, headers: { "content-type": "application/json" } }));
}

export async function DELETE(req: Request) {
  const env = storeEnv(req);
  if (env instanceof Response) return env;
  const q = new URL(req.url).searchParams;
  const id = q.get("id") || "";
  if (!ID.test(id)) return new Response("Bad poster id.", { status: 400 });
  for (const f of (q.get("files") || "").split(",").filter((f) => FILE.test(f))) {
    await store(env, `/files/${f}`, { method: "DELETE" });
  }
  return relay(await store(env, `/docs/posters/${id}`, { method: "DELETE" }));
}
