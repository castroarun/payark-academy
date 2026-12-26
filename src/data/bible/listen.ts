// ─────────────────────────────────────────────────────────────
// "Listen": a Bible Study day as a two-host podcast (asked by Arun, 26 Dec 2026).
// Same flow as the page: warm-up quiz → story → the verses read aloud with the hosts stepping in →
// did-you-know → quiz → reflect. Facts come only from that day's checked study file; verse text
// comes from the WEB text in the repo (never typed by hand). Played by components/bible/Listen.tsx.
// ─────────────────────────────────────────────────────────────

/** guide = knows the passage; curious = asks the listener's questions; reader = reads Scripture. */
export type Host = "guide" | "curious" | "reader";

export type ListenItem =
  | { t: "section"; title: string }
  | { t: "say"; who: Exclude<Host, "reader">; text: string }
  /** Read verses aloud from the WEB text, e.g. from "3:1" to "3:10" (inclusive, same chapter). */
  | { t: "read"; from: string; to: string }
  /** A quiz question from the day's study (warm-up or quiz id): question, options, think gap, answer and why. */
  | { t: "quiz"; id: string; think?: number }
  | { t: "think"; secs: number; label?: string };

export interface ListenEpisode {
  dayId: string;
  title: string;
  /** Rough length when played at normal speed, shown before playing. */
  approxMinutes: number;
  items: ListenItem[];
}
