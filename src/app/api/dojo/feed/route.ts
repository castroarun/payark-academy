import type { FeedVideo } from "@/data/dojo/channels";

// ─────────────────────────────────────────────────────────────
// Dojo inbox: the latest uploads of the channels Arun follows, read from each
// channel's public RSS feed (no API key). GET /api/dojo/feed?ids=UC…,UC…
// Each feed is cached for 30 minutes. YouTube Shorts are left out (Dojo is for long videos; Bytes are the short ones).
// ─────────────────────────────────────────────────────────────

export const runtime = "nodejs";

const ID = /^UC[A-Za-z0-9_-]{22}$/;

const decode = (s: string) => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'").replace(/&amp;/g, "&");
const tag = (xml: string, name: string) => decode(xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? "").trim();

async function channelFeed(id: string): Promise<FeedVideo[]> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, { next: { revalidate: 1800 } });
    if (!res.ok) return [];
    const xml = await res.text();
    const channel = tag(xml.split("<entry>")[0], "name") || tag(xml, "title");
    return xml.split("<entry>").slice(1).map((e) => ({
      id: tag(e, "yt:videoId"),
      title: tag(e, "title"),
      channelId: id,
      channel,
      published: tag(e, "published"),
      desc: tag(e, "media:description").slice(0, 4000),
      // YouTube marks Shorts with a /shorts/ link in the feed.
      short: /href="https:\/\/www\.youtube\.com\/shorts\//.test(e) || /#shorts?\b/i.test(tag(e, "title")),
    })).filter((v) => v.id && !v.short).map((v) => ({ id: v.id, title: v.title, channelId: v.channelId, channel: v.channel, published: v.published, desc: v.desc }));
  } catch {
    return [];
  }
}

export async function GET(req: Request) {
  const ids = (new URL(req.url).searchParams.get("ids") ?? "").split(",").filter((x) => ID.test(x)).slice(0, 40);
  const lists = await Promise.all(ids.map(channelFeed));
  const videos = lists.flat().sort((a, b) => b.published.localeCompare(a.published));
  const failed = ids.filter((_, i) => lists[i].length === 0);
  return Response.json({ videos, failed }, { headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800" } });
}
