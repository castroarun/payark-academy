import type { ClipShort } from "./types";

// A minute from videos already in the courses, starting at a YouTube chapter break (chapter list in
// src/data/podcasts/schedule.ts, PODCAST_CHAPTERS). Chosen from chapter titles; no transcripts were available
// here, so each clip opens a topic rather than a hand-picked best line. Refine with transcripts later.

const m = (t: string) => t.split(":").reduce((a, b) => a * 60 + Number(b), 0);
const clip = (id: string, topic: ClipShort["topic"], youtubeId: string, show: string, at: string, title: string, why: string, from: string, href: string, len = 60): ClipShort =>
  ({ id, kind: "clip", topic, group: `yt-${youtubeId}`, youtubeId, show, start: m(at), end: m(at) + len, title, why, from, href });

const PROTEIN = ["ylMI6rleLCE", "ZOE · Prof. Stuart Phillips"] as const;
const LABS = ["8vdSNsKNjtU", "Barbell Medicine · Out of Range"] as const;
const CLEAR = ["zChiVdbSp5M", "The Knowledge Project · James Clear"] as const;
const HOLIDAY = ["IAMdQLyoK70", "Modern Wisdom · Ryan Holiday"] as const;
const IRON = ["gGJ8WbpCAnY", "Iron Culture · Ep. 72"] as const;

export const CLIPS: ClipShort[] = [
  // Mindset: James Clear (Mindset Sessions 1–4, watched)
  clip("c-clear-consistency", "mindset", ...CLEAR, "0:00", "Why intensity fails and consistency wins", "The episode's opening idea in a minute.", "Mindset · James Clear", "/mindset"),
  clip("c-clear-phase", "mindset", ...CLEAR, "3:38", "The phase transition: why people quit right before progress shows", "Progress stays hidden, then shows up all at once.", "Mindset · James Clear", "/mindset"),
  clip("c-clear-room", "mindset", ...CLEAR, "13:46", "Design your room so the good habit is the easy one", "Environment beats willpower.", "Mindset · James Clear", "/mindset"),
  clip("c-clear-phone", "mindset", ...CLEAR, "1:22:19", "Why James deleted social media and email from his phone", "Adding friction to the habits you want less of.", "Mindset · James Clear", "/mindset"),
  clip("c-clear-2min", "mindset", ...CLEAR, "1:37:31", "The 2-minute rule", "Start so small you can't say no.", "Mindset · James Clear", "/mindset"),
  clip("c-clear-identity", "mindset", ...CLEAR, "1:42:59", "The dark side of identity", "When the label you're proud of starts to trap you.", "Mindset · James Clear", "/mindset"),
  clip("c-clear-funnel", "mindset", ...CLEAR, "2:01:11", "Broad funnel, tight filter: how James reads", "Read widely, keep only what earns its place.", "Mindset · James Clear", "/mindset"),
  // Mindset: Ryan Holiday
  clip("c-holiday-marcus", "mindset", ...HOLIDAY, "27:15", "Lessons from Marcus Aurelius", "Discipline from an emperor who could have had anything.", "Mindset · Ryan Holiday", "/mindset"),
  clip("c-holiday-eisenhower", "mindset", ...HOLIDAY, "1:27:08", "Dwight Eisenhower's smoking habit", "How a habit a president wanted gone was finally broken.", "Mindset · Ryan Holiday", "/mindset"),
  // Podcast Lab: protein
  clip("c-protein-age", "podcasts", ...PROTEIN, "9:05", "The age when you start losing muscle", "Why muscle matters more each decade.", "Podcast Lab · Protein", "/podcasts"),
  clip("c-protein-window", "podcasts", ...PROTEIN, "45:00", "The 'anabolic window' myth", "Do you really need a shake within 30 minutes?", "Podcast Lab · Protein", "/podcasts"),
  clip("c-protein-meal", "podcasts", ...PROTEIN, "53:50", "Is there an upper limit for protein in one meal?", "The \"only 30 g at a time\" claim, tested.", "Podcast Lab · Protein", "/podcasts"),
  clip("c-protein-target", "podcasts", ...PROTEIN, "1:08:50", "The daily protein target for most healthy adults", "A number you can use.", "Podcast Lab · Protein", "/podcasts"),
  // Podcast Lab: labs
  clip("c-labs-range", "podcasts", ...LABS, "0:00", "Why a normal lab range flags healthy people", "What \"out of range\" really means.", "Podcast Lab · Labs", "/podcasts"),
  clip("c-labs-creatine", "podcasts", ...LABS, "6:27", "High creatinine in a lifter taking creatine", "When a kidney marker isn't about the kidneys.", "Podcast Lab · Labs", "/podcasts"),
  clip("c-labs-astalt", "podcasts", ...LABS, "19:52", "AST and ALT after training: liver or muscle?", "Pairs with the Bloodwork lesson on liver enzymes.", "Podcast Lab · Labs", "/podcasts"),
  clip("c-labs-ferritin", "podcasts", ...LABS, "47:31", "What counts as low ferritin?", "Where iron deficiency starts.", "Podcast Lab · Labs", "/podcasts"),
  // Podcast Lab: training
  clip("c-iron-minimum", "podcasts", ...IRON, "47:35", "The minimum workload that still builds muscle", "How little training still works.", "Podcast Lab · Training", "/podcasts"),
];
