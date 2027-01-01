import type { BibleBook, BibleStudy } from "./types";
import { ECCLESIASTES_WEB, type ScriptureBlock } from "./text/ecclesiastes";
import { ECCL_1 } from "./ecclesiastes/day01";
import { ECCL_2 } from "./ecclesiastes/day02";
import { ECCL_3 } from "./ecclesiastes/day03";
import { ECCL_4 } from "./ecclesiastes/day04";
import { ECCL_5 } from "./ecclesiastes/day05";
import { ECCL_6 } from "./ecclesiastes/day06";
import { ACTS_WEB } from "./text/acts";
import { GENESIS_WEB } from "./text/genesis";
import { JOB_WEB } from "./text/job";
import { ACTS_1 } from "./acts/day01";
import { ACTS_2 } from "./acts/day02";
import { ACTS_2_PODCAST } from "./acts/day02-podcast";
import type { Podcast } from "./podcast";

// ─────────────────────────────────────────────────────────────
// Bible Study: two chapters a day, studied in depth. All days are open
// (Arun reads alongside his own Bible reading and jumps to where he is).
// Progress: localStorage "payark-bible-v1" (src/lib/bible-progress.ts).
// Notes: My notes key "bible:<book>/<day>".
// ─────────────────────────────────────────────────────────────

export const BIBLE = {
  title: "Bible Study",
  basePath: "/bible",
  storageKey: "payark-bible-v1",
  translation: "World English Bible (WEB), public domain",
};

export const BOOKS: BibleBook[] = [
  {
    id: "acts",
    name: "Acts",
    chapters: 28,
    blurb: "Volume two of Luke's story: the Spirit comes, and the good news runs from Jerusalem to Rome.",
    intro: "Twenty-eight chapters, fourteen days. Jesus ascends, the Spirit comes at Pentecost, and a small group of Jewish followers becomes a movement of every nation, following the map of 1:8: Jerusalem, Judea and Samaria, the ends of the earth. Started 22 Dec 2026; days are written a few at a time.",
  },
  {
    id: "ecclesiastes",
    name: "Ecclesiastes",
    chapters: 12,
    blurb: "The Preacher's search for what lasts \"under the sun\": smoke, gift and the fear of God.",
    intro: "Twelve chapters, six days. A king tests pleasure, work, wisdom and wealth, calls it all hevel (breath, vapour), and still finds joy as a gift from God. The book ends: fear God and keep His commandments.",
  },
];

// Text of books used by Bible in a Year (src/data/bibleyear) is here too, even when the book has no Bible Study days.
const TEXT: Record<string, Record<number, ScriptureBlock[]>> = { ecclesiastes: ECCLESIASTES_WEB, acts: ACTS_WEB, genesis: GENESIS_WEB, job: JOB_WEB };

const STUDIES: Record<string, Record<number, BibleStudy>> = {
  acts: { 1: ACTS_1, 2: ACTS_2 },
  ecclesiastes: { 1: ECCL_1, 2: ECCL_2, 3: ECCL_3, 4: ECCL_4, 5: ECCL_5, 6: ECCL_6 },
};

export const bookById = (id: string) => BOOKS.find((b) => b.id === id);
export const daysInBook = (b: BibleBook) => Math.ceil(b.chapters / 2);
export const chaptersForDay = (b: BibleBook, day: number) => [2 * day - 1, 2 * day].filter((c) => c <= b.chapters);
export const studyFor = (bookId: string, day: number): BibleStudy | undefined => STUDIES[bookId]?.[day];
export const chapterText = (bookId: string, ch: number): ScriptureBlock[] => TEXT[bookId]?.[ch] ?? [];
export const dayHref = (bookId: string, day: number) => `${BIBLE.basePath}/${bookId}/${day}`;
export const dayKey = (bookId: string, day: number) => `${bookId}/${day}`;
export const dayLabel = (b: BibleBook, day: number) => {
  const ch = chaptersForDay(b, day);
  return `${b.name} ${ch.length > 1 ? `${ch[0]}–${ch[ch.length - 1]}` : ch[0]}`;
};
export const allDays = () => BOOKS.flatMap((b) => Array.from({ length: daysInBook(b) }, (_, i) => ({ book: b, day: i + 1 })));

/** Podcast episodes of study days (Listen tab). */
const PODCASTS: Record<string, Record<number, Podcast>> = { acts: { 2: ACTS_2_PODCAST } };
export const podcastFor = (bookId: string, day: number): Podcast | undefined => PODCASTS[bookId]?.[day];
