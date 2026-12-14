// ─────────────────────────────────────────────────────────────
// Bloodwork: types for the "Know your markers" lessons (and, later, the
// Case Trainer). Text fields use the light markdown that Md renders:
// paragraphs, "- " bullets, **bold**, *italic* and [links](https://…).
// ─────────────────────────────────────────────────────────────

/** How firm a number is. Shown as a tag next to every cut-off. */
export type Tier = "guideline" | "consensus" | "research" | "lab";

export interface Source {
  id: string;
  /** Shown on the tag, e.g. "ACC/AHA 2026" */
  short: string;
  /** Full citation */
  full: string;
  url?: string;
  tier: Tier;
}

/** One line of a cut-off table, e.g. "Optimal · under 100 mg/dL · ACC/AHA 2026". */
export interface Cutoff {
  label: string;
  value: string;
  /** Source id (see sources.ts) */
  source: string;
  note?: string;
}

/** A LOINC code, checked against the NLM LOINC search (clinicaltables.nlm.nih.gov). */
export interface Loinc { code: string; name: string }

export interface QuizOption { text: string; correct: boolean; why: string }

export interface QuizQuestion {
  id: string;
  q: string;
  /** true = select all that apply; false = one answer */
  multi: boolean;
  options: QuizOption[];
}

export interface Section { heading: string; body: string }

/** Interactive pieces a lesson can show (components in src/components/bloodwork/). */
export type Widget =
  | { kind: "report-anatomy" }
  | { kind: "lipoprotein-journey"; focus?: "vldl" | "ldl" | "hdl" | "lpa" | "apob" | "all" }
  | { kind: "ldl-formulas" }
  | { kind: "unit-converter" };

export interface Lesson {
  /** Stable id, used in URLs and saved progress, e.g. "ldl" */
  id: string;
  unit: string;
  title: string;
  /** "skill" = a how-to lesson (Unit 0); "marker" = one blood test */
  kind: "skill" | "marker";
  /** One line: what it is */
  oneLine: string;
  /** Other names you'll see on Indian reports */
  aka?: string[];
  loinc?: Loinc[];
  /** Main teaching text, in order. Marker lessons use the fixed headings
   *  (What it does, Where it comes from, Too high, Too low, What changes it,
   *  Test traps); skill lessons use their own. */
  sections: Section[];
  cutoffs?: Cutoff[];
  /** Short note under the cut-off table */
  cutoffNote?: string;
  widget?: Widget;
  /** Ids of lessons to read alongside */
  related?: string[];
  /** One vetted outside reading */
  reading?: { title: string; url: string; note?: string };
  quiz: QuizQuestion[];
}

export interface Unit {
  id: string;
  n: number;
  title: string;
  blurb: string;
  lessons: Lesson[];
}
