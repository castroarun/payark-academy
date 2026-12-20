// ─────────────────────────────────────────────────────────────
// Nuggets (route /nuggets): a swipe feed of 30–60 second pieces from Arun's own courses (from 19 Dec 2026).
// Two kinds:
// - "made": animated scenes read aloud by the phone's own voice (speechSynthesis). Each scene
//   is one sentence or two (`say`) plus one visual (`show`). Numbers come only from checked
//   course material and carry a source.
// - "clip": a minute of a video already in a course, played by the YouTube player from
//   `start` to `end`. Nothing is downloaded or re-hosted.
// Progress (favourite, see again, seen): localStorage "payark-nuggets-v1". Never rename ids.
// ─────────────────────────────────────────────────────────────

export type ShortTopic = "research" | "bloodwork" | "podcasts" | "mindset" | "bible" | "dojo";

export type IconName = "heart" | "drop" | "dumbbell" | "tube" | "book" | "brain" | "steps" | "egg" | "chart" | "warn" | "check" | "scroll" | "knee" | "back" | "gauge" | "lab" | "flame";

export type Visual =
  | { k: "title"; text: string; sub?: string; icon?: IconName }
  | { k: "big"; value: number; decimals?: number; prefix?: string; suffix?: string; label: string; icon?: IconName }
  | { k: "bars"; items: { label: string; value: number; hl?: boolean; note?: string }[]; unit?: string; max?: number }
  | { k: "list"; items: string[]; icon?: IconName }
  | { k: "formula"; lines: string[]; result?: string }
  | { k: "versus"; left: { label: string; value: string; sub?: string }; right: { label: string; value: string; sub?: string } }
  | { k: "catch"; text: string }
  | { k: "words"; text: string; icon?: IconName };

export interface Scene { say: string; show: Visual }

export interface ShortCheck {
  q: string;
  options: { text: string; why: string }[];
  answer: number;
}

/** Set on items the update agent adds (new papers, new guidelines, new episodes). Drives the New list and badge. */
export interface Fresh {
  /** What kind of news: "New paper", "New guideline", "New episode", "Update" */
  kind: string;
  /** When it was published by its source, as the source gives it (e.g. "12 Dec 2026") */
  published: string;
  /** Day it was added to the app, YYYY-MM-DD (IST) */
  added: string;
}

interface ShortBase {
  id: string;
  fresh?: Fresh;
  topic: ShortTopic;
  /** Items with the same group are never shown back to back (same paper, same video). */
  group: string;
  title: string;
  /** Where it comes from, shown on the card */
  from: string;
  href?: string;
}

export interface MadeShort extends ShortBase {
  kind: "made";
  scenes: Scene[];
  source: { label: string; url?: string };
  /** Short health note shown at the bottom (labs, supplements) */
  note?: string;
  check?: ShortCheck;
}

export interface ClipShort extends ShortBase {
  kind: "clip";
  youtubeId: string;
  start: number;
  end: number;
  show: string;
  /** One line on why this minute is worth watching */
  why: string;
}

export type Short = MadeShort | ClipShort;
