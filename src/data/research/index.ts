import type { DayMaterial, JournalField, Paper } from "./types";
import { PAPERS } from "./papers";
import { DAY01 } from "./days/day01";
import { DAY02 } from "./days/day02";
import { DAY03 } from "./days/day03";
import { DAY04 } from "./days/day04";
import { DAY05 } from "./days/day05";
import { DAY06 } from "./days/day06";
import { DAY07 } from "./days/day07";
import { DAY08 } from "./days/day08";
import { DAY09 } from "./days/day09";
import { DAY10 } from "./days/day10";
import { DAY11 } from "./days/day11";
import { DAY12 } from "./days/day12";

// ─────────────────────────────────────────────────────────────
// Research Lab: "a paper a day" for 90 days.
// Day 1 is a lesson; Days 2–85 each have a paper from the locked list
// (papers.ts); Days 86–90 are the capstone, where you pick and appraise
// papers yourself. Study material is written a batch at a time (days/).
// ─────────────────────────────────────────────────────────────

export const RESEARCH = {
  id: "research",
  title: "Research Lab: a paper a day",
  tagline: "Learn to read, judge and use research: one paper a day for 90 days, with a journal, a worked appraisal to compare against, a quiz and a chat about each paper.",
  basePath: "/research",
  totalDays: 90,
  color: "#0f766e",
};

export const PHASES = [
  { id: "start", days: [1, 1] as const, title: "Start", blurb: "Foundations: how to read and judge a research paper." },
  { id: "reviews", days: [2, 30] as const, title: "Phase 1 · Reviews", blurb: "Meta-analyses and systematic reviews: the map of each field." },
  { id: "trials", days: [31, 60] as const, title: "Phase 2 · Trials", blurb: "Randomised trials, many of them the ones the reviews pooled." },
  { id: "real", days: [61, 85] as const, title: "Phase 3 · Real world", blurb: "Cohorts, Mendelian randomisation and the traps of observational data." },
  { id: "capstone", days: [86, 90] as const, title: "Capstone", blurb: "You pick five papers and appraise them on your own." },
];

const MATERIAL: Record<number, DayMaterial> = { 1: DAY01, 2: DAY02, 3: DAY03, 4: DAY04, 5: DAY05, 6: DAY06, 7: DAY07, 8: DAY08, 9: DAY09, 10: DAY10, 11: DAY11, 12: DAY12 };

/** The standard journal template for a paper day. */
export const PAPER_JOURNAL: JournalField[] = [
  { id: "pico", label: "PICO", hint: "Population · Intervention or exposure · Comparison · Outcome", kind: "long" },
  { id: "result", label: "Main result, with numbers", hint: "Effect size and 95% CI (or HR/RR), sample size, duration.", kind: "long" },
  { id: "flags", label: "Red flags and limitations", hint: "Including the ones the authors didn't mention.", kind: "long" },
  { id: "trust", label: "Trust rating (1–5)", kind: "trust" },
  { id: "change", label: "What this changes for me or my clients", kind: "long" },
  { id: "lesson", label: "One methods lesson", hint: "The thing about research you'll remember from today.", kind: "short" },
];

export const paperForDay = (day: number): Paper | undefined => PAPERS.find((p) => p.day === day);
export const paperByPmid = (pmid: string): Paper | undefined => PAPERS.find((p) => p.pmid === pmid);
export const materialForDay = (day: number): DayMaterial | undefined => MATERIAL[day];
export const journalFields = (day: number): JournalField[] =>
  MATERIAL[day]?.journal ??
  (day >= 86
    ? [{ id: "paper", label: "Your paper", hint: "PubMed link, DOI or PMID. Pick from the spare pool or anything you want to check.", kind: "short" }, { id: "why", label: "Why you chose it", kind: "short" }, ...PAPER_JOURNAL]
    : PAPER_JOURNAL);
export const phaseOfDay = (day: number) => PHASES.find((p) => day >= p.days[0] && day <= p.days[1])!;
export const dayHref = (day: number) => `${RESEARCH.basePath}/day/${day}`;
export const SPARES: Paper[] = PAPERS.filter((p) => p.day === null);
export { PAPERS };

/** Short title for a day: the lesson title, or "Author Year: short paper title". */
export function dayTitle(day: number): string {
  const m = MATERIAL[day];
  if (m?.title) return m.title;
  const p = paperForDay(day);
  if (p) return p.title;
  if (day >= 86) return `Capstone ${day - 85}: your pick`;
  return `Day ${day}`;
}
