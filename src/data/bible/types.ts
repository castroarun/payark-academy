import type { QuizQuestion } from "@/data/research/types";

// ─────────────────────────────────────────────────────────────
// Bible Study (Theology section, from 19 Dec 2026). Arun: "every day two
// chapters, explained in depth. It's a study, not a read: cross references,
// what the author is trying to say, the setting, anything interesting. Make it
// fun. Quizzes with no easy options."
// Text: World English Bible (public domain). Facts about authorship, dating
// and history name their source in `sources`; where scholars disagree, the
// study says so and gives the main views.
// ─────────────────────────────────────────────────────────────

export type { QuizQuestion };

/** A note that sits beside one verse in the Read tab. `ref` is "chapter:verse". */
export interface VerseNote { ref: string; text: string }

export interface StudySection { heading: string; body: string }

/** `at` = the verse ("chapter:verse") in today's chapters where the word appears; shown as a marker in Read. */
export interface WordStudy { word: string; hebrew: string; translit: string; at?: string; body: string }

/** A cross reference. Its WEB text comes from xrefs.ts by `ref`. */
export interface CrossRef { ref: string; at?: string; note: string }

export interface StudyVideo { youtubeId: string; title: string; channel: string; length: string; note: string }

export interface BibleStudy {
  id: string;
  bookId: string;
  book: string;
  day: number;
  chapters: number[];
  title: string;
  /** One or two sentences that open the day */
  hook: string;
  /** Answer before reading: not scored, just to switch the brain on */
  warmup: QuizQuestion[];
  /** Things to look for while reading */
  lookFor: string[];
  notes: VerseNote[];
  study: StudySection[];
  words: WordStudy[];
  crossRefs: CrossRef[];
  didYouKnow: string[];
  videos: StudyVideo[];
  quiz: QuizQuestion[];
  reflect: string[];
  sources: { title: string; url: string }[];
}

export interface BibleBook {
  id: string;
  name: string;
  chapters: number;
  /** One-line description on the course page */
  blurb: string;
  intro: string;
}
