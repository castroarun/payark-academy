// ─────────────────────────────────────────────────────────────
// Dojo "Add a video / Add a channel": reads a pasted YouTube link, @handle or channel link.
// GET /api/dojo/lookup?q=<text>
// - Video links: title and channel from YouTube's public oEmbed, plus the start time in the link.
// - Channels: a /channel/UC… link is used as is; for an @handle the channel page is read to find its ID
//   (YouTube sometimes blocks that from servers: then he is asked for a /channel/UC… link).
// Every channel ID is checked against its RSS feed before it is returned.
// ─────────────────────────────────────────────────────────────

export const runtime = "nodejs";

const UA = { "User-Agent": "Mozilla/5.0 (compatible; PayArkAcademy/1.0)", "Accept-Language": "en" };

function videoIdOf(q: string): string | null {
  const m = q.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  return /^[A-Za-z0-9_-]{11}$/.test(q.trim()) ? q.trim() : null;
}
function startOf(q: string): number {
  const t = q.match(/[?&#](?:t|start)=([0-9hms]+)/)?.[1];
  if (!t) return 0;
  if (/^\d+$/.test(t)) return Number(t);
  const h = Number(t.match(/(\d+)h/)?.[1] ?? 0), m = Number(t.match(/(\d+)m/)?.[1] ?? 0), s = Number(t.match(/(\d+)s/)?.[1] ?? 0);
  return h * 3600 + m * 60 + s;
}

async function feedName(id: string): Promise<string | null> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const xml = await res.text();
    return xml.split("<entry>")[0].match(/<name>([^<]*)<\/name>/)?.[1]?.replace(/&amp;/g, "&") ?? null;
  } catch { return null; }
}

async function channelIdFromHandle(handle: string): Promise<string | null> {
  try {
    const res = await fetch(`https://www.youtube.com/${handle}`, { headers: UA, redirect: "follow", next: { revalidate: 86400 } });
    if (!res.ok) return null;
    const html = await res.text();
    return html.match(/"externalId":"(UC[A-Za-z0-9_-]{22})"/)?.[1]
      ?? html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[A-Za-z0-9_-]{22})"/)?.[1]
      ?? html.match(/"channelId":"(UC[A-Za-z0-9_-]{22})"/)?.[1]
      ?? null;
  } catch { return null; }
}

const handleOf = (s: string) => s.match(/youtube\.com\/(@[A-Za-z0-9._-]+)/)?.[1] ?? (/^@[A-Za-z0-9._-]+$/.test(s.trim()) ? s.trim() : null);

async function resolveChannel(q: string) {
  const direct = q.match(/(UC[A-Za-z0-9_-]{22})/)?.[1];
  const handle = handleOf(q) ?? (/^[A-Za-z0-9._-]{3,40}$/.test(q.trim()) ? `@${q.trim()}` : null);
  const id = direct ?? (handle ? await channelIdFromHandle(handle) : null);
  if (!id) return null;
  const name = await feedName(id);
  return name ? { id, name, handle: handle ?? undefined } : null;
}

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const q = (sp.get("q") ?? "").trim().slice(0, 500);
  const want = sp.get("kind");
  if (!q) return Response.json({ error: "Paste a YouTube link." }, { status: 400 });

  const vid = want === "channel" ? null : videoIdOf(q);
  if (vid) {
    try {
      const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${vid}`)}&format=json`, { next: { revalidate: 86400 } });
      if (!res.ok) return Response.json({ error: "YouTube doesn't know that video (it may be private or removed)." }, { status: 404 });
      const o = (await res.json()) as { title: string; author_name: string; author_url: string };
      const handle = handleOf(o.author_url ?? "") ?? undefined;
      const ch = handle ? await resolveChannel(handle) : null;
      return Response.json({ kind: "video", id: vid, title: o.title, channel: o.author_name, handle, channelId: ch?.id, start: startOf(q) });
    } catch {
      return Response.json({ error: "Couldn't reach YouTube. Try again in a minute." }, { status: 502 });
    }
  }

  const ch = await resolveChannel(q);
  if (!ch) return Response.json({ error: "Couldn't find that channel. Paste its link (youtube.com/@name), or a link with /channel/UC… in it." }, { status: 404 });
  return Response.json({ kind: "channel", ...ch });
}
