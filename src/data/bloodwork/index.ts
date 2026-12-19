import type { Lesson, Unit } from "./types";
import { UNIT0 } from "./unit0";
import { UNIT1 } from "./unit1";

// ─────────────────────────────────────────────────────────────
// Bloodwork: learn to read an Indian lab report.
//   Part 1 · Know your markers: units of short lessons, one per marker,
//            each with a quick check and a chat with Claude.
//   Part 2 · Case trainer (next build): 40 invented patients, unlocking
//            as the matching unit is finished.
// Units are added here as they're written (see TODO.md for the plan).
// ─────────────────────────────────────────────────────────────

export const BLOODWORK = {
  id: "bloodwork",
  title: "Bloodwork: read your lab report",
  tagline: "Learn what every marker on an Indian lab report means, where its cut-offs come from, and how to read them together. Then practise on case studies.",
  basePath: "/bloodwork",
  color: "#b42318",
};

export const UNITS: Unit[] = [UNIT0, UNIT1];

/** Units still to be written, shown greyed out on the overview. `lessons` = planned lesson count (one per marker group listed; an estimate until written). */
export const PLANNED_UNITS = [
  { n: 2, title: "Blood sugar", blurb: "Fasting glucose, PPBS, HbA1c, fasting insulin, HOMA-IR, fructosamine", lessons: 6 },
  { n: 3, title: "Inflammation", blurb: "hsCRP, ESR", lessons: 2 },
  { n: 4, title: "Blood count (CBC)", blurb: "Hb, RBC, PCV, MCV, MCH, MCHC, RDW, WBC and differential, platelets", lessons: 9 },
  { n: 5, title: "Iron and vitamins", blurb: "Iron, TIBC, transferrin saturation, ferritin, B12, folate, homocysteine, vitamin D", lessons: 8 },
  { n: 6, title: "Thyroid", blurb: "TSH, free T4, free T3, anti-TPO", lessons: 4 },
  { n: 7, title: "Liver", blurb: "SGPT/ALT, SGOT/AST, GGT, ALP, bilirubin, albumin/globulin", lessons: 6 },
  { n: 8, title: "Kidney", blurb: "Urea, creatinine, eGFR, cystatin C, uric acid, urine routine, urine ACR", lessons: 7 },
  { n: 9, title: "Electrolytes and bone", blurb: "Sodium, potassium, chloride, calcium, phosphorus", lessons: 5 },
  { n: 10, title: "Hormones (optional)", blurb: "Testosterone, SHBG, cortisol", lessons: 3 },
];

/** Part 2: case studies planned (40 invented patients). */
export const CASES_PLANNED = 40;

/** Every lesson in course order. */
export const LESSONS: Lesson[] = UNITS.flatMap((u) => u.lessons);

/** Whole course, for progress bars: Part 1 lessons (written + planned) and Part 2 cases. Arun, 19 Dec 2026:
 *  "the bar should be according to the completion of this entire set". */
export const PLANNED_LESSONS = LESSONS.length + PLANNED_UNITS.reduce((n, u) => n + u.lessons, 0);
export const COURSE_STEPS = PLANNED_LESSONS + CASES_PLANNED;

export const lessonHref = (l: Pick<Lesson, "unit" | "id">) => `${BLOODWORK.basePath}/learn/${l.unit}/${l.id}`;
export const unitById = (id: string) => UNITS.find((u) => u.id === id);
export const lessonById = (unit: string, id: string) => unitById(unit)?.lessons.find((l) => l.id === id);
export const lessonKey = (l: Pick<Lesson, "unit" | "id">) => `${l.unit}/${l.id}`;

export function neighbours(l: Lesson): { prev?: Lesson; next?: Lesson } {
  const i = LESSONS.findIndex((x) => lessonKey(x) === lessonKey(l));
  return { prev: LESSONS[i - 1], next: LESSONS[i + 1] };
}
