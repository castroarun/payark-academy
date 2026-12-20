import type { DojoTopic } from "./channels";

// ─────────────────────────────────────────────────────────────
// Dojo "Recommended" shelf: videos from channels Arun doesn't follow yet.
// WRITTEN BY THE SCHEDULED AGENT "Dojo: video recommendations" (claude.ai scheduled task).
//
// Rules for the agent (Arun, 20 Dec 2026: "really informational videos, even outside our channels"):
// - Topics: nutrition, training, mindset; also sleep, blood work, heart health, longevity, injuries.
// - Quality bar: experts with real credentials (researchers, doctors, dietitians, coaches with a track record)
//   or channels that cite studies. No supplement sellers, product pitches, clickbait, "one weird trick",
//   miracle cures or diet tribes. Prefer long-form explainers, lectures and podcasts with named guests.
// - Never a channel already in DEFAULT_CHANNELS (channels.ts). Never repeat an id already in this list.
// - Check every video exists before adding it: https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<id>&format=json
//   must answer 200, and use its exact title and author_name.
// - `why`: one plain line on why it is worth his time (who the guest is, what it covers). No invented numbers.
// - At most 5 new items per run. Newest first. Keep the list to the last 60 items (drop the oldest).
// - `added` = today's date in IST (YYYY-MM-DD).
// ─────────────────────────────────────────────────────────────

export interface Recommendation {
  id: string;
  title: string;
  channel: string;
  /** Channel handle from oEmbed author_url, e.g. "@hubermanlab" (lets him follow it) */
  handle?: string;
  topic: DojoTopic;
  why: string;
  added: string;
}

export const RECOMMENDED: Recommendation[] = [
];
