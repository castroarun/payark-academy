import { MADE } from "./made";
import { CLIPS } from "./clips";
import type { Short, ShortTopic } from "./types";

export const NUGGETS = { name: "Nuggets", path: "/nuggets", storageKey: "payark-nuggets-v1", setSize: 12, moreSize: 6 };

export const ALL_SHORTS: Short[] = [...MADE, ...CLIPS];

export const TOPICS: { id: ShortTopic; label: string; color: string }[] = [
  { id: "research", label: "Research", color: "#0d9488" },
  { id: "bloodwork", label: "Bloodwork", color: "#dc2626" },
  { id: "podcasts", label: "Podcasts", color: "#2563eb" },
  { id: "mindset", label: "Mindset", color: "#6366f1" },
  { id: "bible", label: "Bible", color: "#b45309" },
];
export const topicOf = (t: ShortTopic) => TOPICS.find((x) => x.id === t)!;
