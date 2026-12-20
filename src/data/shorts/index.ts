import { MADE } from "./made";
import { CLIPS } from "./clips";
import { UPDATES } from "./updates";
import type { Short, ShortTopic } from "./types";

// Renamed Nuggets → Bytes on 20 Dec 2026 (display only). Route is /bytes; /nuggets redirects. Storage key and ids unchanged.
export const NUGGETS = { name: "Bytes", path: "/bytes", storageKey: "payark-nuggets-v1", setSize: 12, moreSize: 6 };

export const ALL_SHORTS: Short[] = [...MADE, ...CLIPS, ...UPDATES];

/** Items for the New list: added by the update agent in the last NEW_DAYS days. */
export const NEW_DAYS = 30;
export const isNewItem = (s: Short, now: number) => Boolean(s.fresh && now - Date.parse(`${s.fresh.added}T00:00:00+05:30`) < NEW_DAYS * 86_400_000);

export const TOPICS: { id: ShortTopic; label: string; color: string }[] = [
  { id: "research", label: "Research", color: "#0d9488" },
  { id: "bloodwork", label: "Bloodwork", color: "#dc2626" },
  { id: "podcasts", label: "Podcasts", color: "#2563eb" },
  { id: "mindset", label: "Mindset", color: "#6366f1" },
  { id: "bible", label: "Bible", color: "#b45309" },
  { id: "dojo", label: "From DojoTV", color: "#0f0f0f" },
];
export const topicOf = (t: ShortTopic) => TOPICS.find((x) => x.id === t)!;
