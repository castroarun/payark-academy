import type { BibleStudy } from "../types";
import type { Podcast } from "../podcast";
import { YEAR_1 } from "./day001";
import { YEAR_1_PODCAST } from "./day001-podcast";
import { YEAR_2 } from "./day002";
import { YEAR_2_PODCAST } from "./day002-podcast";
import { YEAR_3 } from "./day003";
import { YEAR_3_PODCAST } from "./day003-podcast";
import { YEAR_4 } from "./day004";
// Day 4 episode script is ready (day004-podcast.ts); add `podcast: YEAR_4_PODCAST` once public/audio/bible/year-004.mp3 is made.

// ─────────────────────────────────────────────────────────────
// Bible in a Year (from 27 Dec 2026, Arun's choice): the whole Bible in 365 days, following the reading order of
// The Bible Recap (Tara-Leigh Cobble, chronological plan). Only the order of readings comes from the Recap; the study
// and the Mira-and-Joel episode for each day are our own. Days are added as they're written; each day's readings
// are checked against the Recap's plan before writing. Progress key in payark-bible-v1: "year/<day>".
// ─────────────────────────────────────────────────────────────

export interface YearReading { bookId: string; bookName: string; chapters: number[] }
export interface YearDay { day: number; readings: YearReading[]; study?: BibleStudy; podcast?: Podcast }

export const YEAR = {
  title: "Bible in a Year",
  basePath: "/bible/year",
  plan: "The Bible Recap reading plan (chronological)",
  planUrl: "https://www.bible.com/reading-plans/42399-the-bible-recap-with-tara-leigh-cobble",
  days: 365,
};

export const YEAR_DAYS: YearDay[] = [
  { day: 1, readings: [{ bookId: "genesis", bookName: "Genesis", chapters: [1, 2, 3] }], study: YEAR_1, podcast: YEAR_1_PODCAST },
  { day: 2, readings: [{ bookId: "genesis", bookName: "Genesis", chapters: [4, 5, 6, 7] }], study: YEAR_2, podcast: YEAR_2_PODCAST },
  { day: 3, readings: [{ bookId: "genesis", bookName: "Genesis", chapters: [8, 9, 10, 11] }], study: YEAR_3, podcast: YEAR_3_PODCAST },
  { day: 4, readings: [{ bookId: "job", bookName: "Job", chapters: [1, 2, 3, 4, 5] }], study: YEAR_4 },
];

export const yearDay = (d: number) => YEAR_DAYS.find((x) => x.day === d);
export const yearHref = (d: number) => `${YEAR.basePath}/${d}`;
export const readingLabel = (r: YearReading) => `${r.bookName} ${r.chapters.length > 1 ? `${r.chapters[0]}–${r.chapters[r.chapters.length - 1]}` : r.chapters[0]}`;
export const yearLabel = (d: YearDay) => d.readings.map(readingLabel).join("; ");
