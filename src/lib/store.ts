// ─────────────────────────────────────────────────────────────
// Server-side client for the PayArk store on Arun's Contabo server
// (server/payark-store, https://store.13-140-56-99.sslip.io).
// Env (Vercel → Settings → Environment Variables):
//   PAYARK_STORE_URL    https://store.13-140-56-99.sslip.io
//   PAYARK_STORE_TOKEN  the store's secret (copy on Arun's laptop: Claude-Tools\contabo-key\payark-store-token.txt)
// Every /api/posters route also checks the chat passcode (RESEARCH_CHAT_PASSCODE),
// so strangers who find the app can't read or change his posters.
// Server-only: never import this from a "use client" file.
// ─────────────────────────────────────────────────────────────

export interface StoreEnv { url: string; token: string; pass: string }

export function storeEnv(req: Request): StoreEnv | Response {
  const url = (process.env.PAYARK_STORE_URL || "").replace(/\/$/, "");
  const token = process.env.PAYARK_STORE_TOKEN || "";
  const pass = process.env.RESEARCH_CHAT_PASSCODE || "";
  if (!url || !token || !pass) {
    return new Response("Posters isn't connected yet: add PAYARK_STORE_URL and PAYARK_STORE_TOKEN in Vercel's environment variables.", { status: 503 });
  }
  if (req.headers.get("x-passcode") !== pass) return new Response("Wrong passcode.", { status: 401 });
  return { url, token, pass };
}

export async function store(env: StoreEnv, path: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("authorization", `Bearer ${env.token}`);
  try {
    return await fetch(env.url + path, { ...init, headers, cache: "no-store" });
  } catch (e) {
    console.error("store: fetch failed", path, e);
    return new Response("The poster store on your server didn't answer. Try again in a minute.", { status: 502 });
  }
}

/** Pass the store's answer back to the browser (status, JSON or text). */
export async function relay(r: Response): Promise<Response> {
  const body = await r.text();
  return new Response(body, { status: r.status, headers: { "content-type": r.headers.get("content-type") || "text/plain" } });
}
