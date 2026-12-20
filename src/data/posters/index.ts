// ─────────────────────────────────────────────────────────────
// Posters library (built 20 Dec 2026 from the mockups at
// https://claude.ai/artifact/5QpD8ZyZjAxkbqV37NfpHj). Records and images live in
// the PayArk store on Arun's Contabo server (see src/lib/store.ts); this file is
// the shared shape, topics and revision rule. Client-safe.
// ─────────────────────────────────────────────────────────────

export const POSTER_TOPICS = [
  { id: "Bloodwork › Lipids", color: "#cc0000" },
  { id: "Bloodwork › Thyroid", color: "#b45309" },
  { id: "Bloodwork", color: "#9f1239" },
  { id: "Nutrition", color: "#1f5b45" },
  { id: "Training", color: "#3b3170" },
  { id: "Research", color: "#0e7490" },
  { id: "Mindset", color: "#7a4318" },
  { id: "Bible", color: "#334155" },
  { id: "Other", color: "#606060" },
] as const;

export type PosterTopic = (typeof POSTER_TOPICS)[number]["id"];

export const topicColor = (t: string) => POSTER_TOPICS.find((x) => x.id === t)?.color ?? "#606060";

/** A poster Claude draws: plain data, rendered by PosterArt, so it can be revised later. */
export interface PosterSpec {
  title: string;
  subtitle?: string;
  steps: { h: string; t: string }[];
  flow?: string;
  keyNumber?: { value: string; label: string; source: string };
  sources: string[];
  style: PosterStyle;
}

export type PosterStyle = "Navy flow" | "Clean white" | "Dark";
export const POSTER_STYLES: PosterStyle[] = ["Navy flow", "Clean white", "Dark"];

export interface PosterVersion { image: string; at: number; spec?: PosterSpec; note?: string }

export interface Poster {
  id: string;
  title: string;
  topic: string;
  tags: string[];
  collection?: string;
  /** Words read from the image, so search finds the poster by any word on it */
  words: string;
  madeBy: "claude" | "you";
  /** Where it came from or belongs (a lesson, a DojoTV video) */
  linked?: { label: string; href: string };
  versions: PosterVersion[];
  created: number;
  /** Revision: due time, step in the ladder, times reviewed (null = not in revision) */
  rev: { due: number; step: number; count: number } | null;
}

/** "Again" brings a poster back tomorrow; each "Got it" waits longer: 1, 3, 7, then 21 days. */
export const LADDER_DAYS = [1, 3, 7, 21];
const DAY = 86_400_000;

export function review(p: Poster, gotIt: boolean, now = Date.now()): Poster["rev"] {
  const r = p.rev ?? { due: now, step: 0, count: 0 };
  if (!gotIt) return { due: now + DAY, step: 0, count: r.count + 1 };
  const step = Math.min(r.step + 1, LADDER_DAYS.length);
  return { due: now + LADDER_DAYS[step - 1] * DAY, step, count: r.count + 1 };
}

/** A new poster in revision is due from the start of today, so it shows as "due today" at once. */
export const startRev = (now = Date.now()) => ({ due: new Date(now).setHours(0, 0, 0, 0), step: 0, count: 0 });

export const isDue = (p: Poster, now = Date.now()) => !!p.rev && p.rev.due <= now;
export const current = (p: Poster) => p.versions[p.versions.length - 1];
export const allImages = (p: Poster) => p.versions.map((v) => v.image);
