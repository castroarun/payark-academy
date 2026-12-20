// ─────────────────────────────────────────────────────────────
// Dojo (from 20 Dec 2026): Arun's own YouTube without the feed. Only channels he
// follows and videos he adds. These are the channels from his Podcast Lab and
// Mindset playlists, the starting set. Channel IDs were checked on 20 Dec 2026:
// each one's RSS feed (youtube.com/feeds/videos.xml?channel_id=…) answered with
// the right channel name.
// ─────────────────────────────────────────────────────────────

export type DojoTopic = "nutrition" | "training" | "mindset" | "other";

export const DOJO_TOPICS: { id: DojoTopic; label: string; color: string }[] = [
  { id: "nutrition", label: "Nutrition", color: "#1f5b45" },
  { id: "training", label: "Training", color: "#3b3170" },
  { id: "mindset", label: "Mindset", color: "#7a4318" },
  { id: "other", label: "Other", color: "#334155" },
];
export const topicInfo = (t: DojoTopic) => DOJO_TOPICS.find((x) => x.id === t) ?? DOJO_TOPICS[3];

export interface ChannelSeed { id: string; name: string; handle: string; topics: DojoTopic[] }

export const DEFAULT_CHANNELS: ChannelSeed[] = [
  { id: "UC15FdoCPbrQvzuIaCEOS5hg", name: "Sigma Nutrition", handle: "@sigmanutrition", topics: ["nutrition"] },
  { id: "UCa09am-cOsC-FSgr_nLkFFA", name: "ZOE", handle: "@joinZOE", topics: ["nutrition"] },
  { id: "UCMcGFPjX2aQy31KYdEvT2-Q", name: "Barbell Medicine", handle: "@BarbellMedicine", topics: ["nutrition", "training"] },
  { id: "UCEGGAs257niPVJ5BvXymVLQ", name: "Iron Culture Podcast", handle: "@IronCulturePodcast", topics: ["training"] },
  { id: "UC_9SjsqyO87d4aZkEqNuHBA", name: "Stronger By Science", handle: "@strongerbyscience", topics: ["training"] },
  { id: "UCLtTf_uKt0Itd0NG7txrwXA", name: "The Knowledge Project Podcast", handle: "@tkppodcast", topics: ["mindset"] },
  { id: "UCIaH-gZIVC432YRjNVvnyCA", name: "Chris Williamson (Modern Wisdom)", handle: "@ChrisWillx", topics: ["mindset"] },
];

/** A video from a channel feed (also what /api/dojo/feed returns). */
export interface FeedVideo {
  id: string;
  title: string;
  channelId: string;
  channel: string;
  published: string;
  /** Start of the description; chapters are read from it when it lists timestamps */
  desc: string;
}

/** "0:00 Intro" style lines in a description → chapters (needs at least 3, starting at 0:00). */
export function chaptersFrom(desc: string): { at: number; title: string }[] {
  const out: { at: number; title: string }[] = [];
  for (const line of desc.split("\n")) {
    const m = line.match(/^\s*[([]?((?:\d{1,2}:)?\d{1,2}:\d{2})[)\]]?\s*[-–—:|]?\s*(.{2,90})$/);
    if (!m) continue;
    const parts = m[1].split(":").map(Number);
    const at = parts.reduce((a, b) => a * 60 + b, 0);
    out.push({ at, title: m[2].trim() });
  }
  if (out.length < 3 || out[0].at !== 0) return [];
  return out.filter((c, i) => i === 0 || c.at > out[i - 1].at);
}

export const fmtTime = (s: number) => {
  s = Math.max(0, Math.floor(s));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
};

export const thumbOf = (id: string, size: "mq" | "hq" = "mq") => `https://i.ytimg.com/vi/${id}/${size}default.jpg`;
