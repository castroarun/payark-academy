import type { Short } from "./types";

// ─────────────────────────────────────────────────────────────
// NEW in Nuggets: written by the scheduled update agent ("Nuggets: new research & updates",
// a claude.ai scheduled task, Tue and Fri nights IST). Each run adds a few items at the END of
// this list. Never edit or remove earlier items' ids (Arun's saves and reviews are keyed by id).
//
// Rules for every item (same as the rest of the app):
// - A real, checked source: PubMed ID (and the paper's own publication date), or the guideline
//   body's own page, or the video's own YouTube page. Nothing retracted. Never invent a number.
// - Only things NOT already in the courses (check src/data/research/papers.ts, the Bloodwork units,
//   PODCAST_CHAPTERS and made.ts / clips.ts).
// - `fresh` is required: { kind, published, added }. Health and lab items carry `note`.
// - Write `say` for the ear: short sentences, everyday words. Quick checks: no easy options.
// ─────────────────────────────────────────────────────────────

export const UPDATES: Short[] = [
  // ── Run of 19 Dec 2026 ─────────────────────────────────────
  {
    id: "u-20261219-vitd-kids", kind: "made", topic: "research", group: "u-20261219-vitd-kids",
    fresh: { kind: "New paper", published: "1 Dec 2026", added: "2026-12-19" },
    title: "More vitamin D for babies: better bones?",
    from: "New paper · JAMA Network Open",
    source: { label: "Hauta-Alus 2026, JAMA Netw Open · PMID 43153224", url: "https://pubmed.ncbi.nlm.nih.gov/43153224/" },
    note: "Education only. Talk to your child's doctor before changing any vitamin D dose.",
    scenes: [
      { say: "Published on 1 December: a trial in Finland gave 975 babies vitamin D every day, from two weeks old to age two.", show: { k: "big", value: 975, label: "babies, randomised (Helsinki)", icon: "lab" } },
      { say: "Half got 400 units a day. Half got three times as much: 1,200 units. Then the children were checked again at age 6 to 8.", show: { k: "versus", left: { label: "Usual dose", value: "400 IU", sub: "a day, to age 2" }, right: { label: "Higher dose", value: "1,200 IU", sub: "a day, to age 2" } } },
      { say: "The higher dose did not give stronger bones. Bone scans showed no difference between the groups.", show: { k: "words", text: "Triple the dose. No bone difference.", icon: "check" } },
      { say: "Height at 6 to 8 was about the same. But growth over the years ran a little slower in the high-dose group. And children whose vitamin D level was above 125 at age two were about 1.3 centimetres shorter.", show: { k: "big", value: 1.29, decimals: 2, suffix: " cm", label: "shorter at 6–8 if level was above 125 nmol/L at age 2", icon: "chart" } },
      { say: "The catch: fewer than half the invited children came back for the check. Almost all already had enough vitamin D. The growth signal is a hint, not proof.", show: { k: "catch", text: "Under half followed up. Kids already had enough vitamin D. A hint, not proof." } },
    ],
    check: {
      q: "In this Finnish trial, what did 1,200 IU a day do to bone at age 6 to 8, compared with 400 IU?",
      options: [
        { text: "No clear difference in bone between the two doses", why: "Right: the bone scans showed no difference between groups." },
        { text: "Stronger bones at age 6 to 8 in the 1200 IU group", why: "That's the hope behind higher doses, but it wasn't found here." },
        { text: "Bones grew faster but height gain slowed at 1200 IU", why: "Bone didn't differ; only growth in height and weight ran a little slower." },
      ],
      answer: 0,
    },
  },
  {
    id: "u-20261219-ada-2027", kind: "made", topic: "bloodwork", group: "u-20261219-ada-2027",
    fresh: { kind: "New guideline", published: "14 Dec 2026", added: "2026-12-19" },
    title: "Diabetes care 2027: what changed",
    from: "New guideline · American Diabetes Association",
    source: { label: "ADA Standards of Care in Diabetes—2027, Diabetes Care Jan 2027 supplement (ADA press release, 14 Dec 2026)", url: "https://diabetes.org/sites/default/files/2026-12/26.12.04%20SOC%202027_FINAL.pdf" },
    note: "Education only. Talk to your doctor about your own results and treatment.",
    scenes: [
      { say: "Released on 14 December: the American Diabetes Association's Standards of Care for 2027. Here's what changed.", show: { k: "title", text: "Diabetes Standards of Care 2027", sub: "released 14 Dec 2026", icon: "scroll" } },
      { say: "Heart and lipids: the new version brings in the PREVENT risk equations, lipoprotein little a, and ApoB.", show: { k: "list", items: ["PREVENT risk equations", "Lipoprotein(a)", "ApoB", "Lipid-lowering fitted to the person"], icon: "heart" } },
      { say: "No reliable A1C? A number from a glucose sensor, called GMI, can stand in for it.", show: { k: "versus", left: { label: "A1C", value: "lab test", sub: "unavailable or unreliable?" }, right: { label: "GMI", value: "from CGM", sub: "can stand in" } } },
      { say: "For weight: a first goal of losing 5 to 7 percent of body weight. And diabetes linked to malnutrition is now named as its own type.", show: { k: "list", items: ["First weight-loss goal: 5–7%", "Fewer processed foods and added sugars", "Updated protein-intake advice", "Malnutrition-related diabetes: its own type"], icon: "check" } },
      { say: "The catch: this is from the association's own summary. The exact targets sit in the full guideline. Ask your doctor what applies to you.", show: { k: "catch", text: "Summary of the release. Exact targets are in the full guideline." } },
    ],
  },
];
