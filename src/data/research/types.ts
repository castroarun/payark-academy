// ─────────────────────────────────────────────────────────────
// Research Lab: "a paper a day". Shapes of the paper list and of each
// day's study material.
// ─────────────────────────────────────────────────────────────

export interface Paper {
  /** 2–85 scheduled; null = spare / capstone pool */
  day: number | null;
  phase: string;
  topic: string;
  design: string;
  /** The methods idea this paper teaches */
  concept: string;
  /** Why it is on the list */
  why: string;
  firstAuthor: string;
  year: number;
  title: string;
  journal: string;
  pmid: string;
  doi: string;
  /** PubMed Central id, when the free text is there */
  pmcid: string;
  /** Legal free full text */
  freeUrl: string;
  freeSource: string;
  /** Times cited, from NIH iCite on the day the list was built */
  citations: number | null;
  /** A paper with a known weakness, there on purpose */
  teachingCase: boolean;
  /** Corrections, republication, etc. */
  notes: string;
}

export interface QuizOption {
  text: string;
  /** Why this option is right or wrong */
  why: string;
}

export interface QuizQuestion {
  id: string;
  q: string;
  options: QuizOption[];
  /** Index into options */
  answer: number;
}

/** One field of the day's journal form. */
export interface JournalField {
  id: string;
  label: string;
  hint?: string;
  /** "short" = one line, "long" = a paragraph, "trust" = 1–5 rating */
  kind: "short" | "long" | "trust";
}

/** A section of a lesson or of the worked appraisal: a heading and paragraphs / bullets (light markdown: **bold**, [link](url), "- " bullets). */
export interface Section {
  heading: string;
  body: string;
}

export interface DayMaterial {
  day: number;
  /** For lesson days with no paper (Day 1) */
  title?: string;
  /** PMID of the day's paper, when there is one */
  pmid?: string;
  /** Why today, what to look for, the methods idea: read before the paper */
  brief: Section[];
  /** Things to find in each pass (paper days) */
  passes?: { pass1: string[]; pass2: string[]; pass3: string[] };
  /** Journal fields; paper days use the standard template when left out */
  journal?: JournalField[];
  /** Claude's worked appraisal, shown after the journal is submitted */
  appraisal: Section[];
  /** The headline numbers to check your journal against */
  keyNumbers?: { label: string; value: string }[];
  quiz: QuizQuestion[];
  /** Further reading */
  links?: { title: string; url: string; note?: string }[];
}
