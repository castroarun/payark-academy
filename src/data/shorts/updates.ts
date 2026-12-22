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
  // ── Run of 22 Dec 2026 ─────────────────────────────────────
  {
    id: "u-20261222-protein-dieting", kind: "made", topic: "research", group: "u-20261222-protein-dieting",
    fresh: { kind: "New paper", published: "12 Nov 2026 (online); Dec 2026 issue", added: "2026-12-22" },
    title: "Dieting? What extra protein really saves",
    from: "New paper · Am J Clin Nutr",
    source: { label: "Belfield 2026, Am J Clin Nutr · PMID 43119536", url: "https://pubmed.ncbi.nlm.nih.gov/43119536/" },
    note: "Education only. Talk to your doctor or a dietitian before changing your diet.",
    scenes: [
      { say: "Published online on 12 November: a review of 33 trials. 2,135 people with overweight or obesity, all eating less to lose weight.", show: { k: "big", value: 33, label: "trials · 2,135 people losing weight", icon: "egg" } },
      { say: "Some ate normal protein, about 0.8 grams per kilo of body weight a day. Others ate more, about 1.25 grams.", show: { k: "versus", left: { label: "Normal protein", value: "~0.8 g/kg", sub: "a day (average)" }, right: { label: "Higher protein", value: "~1.25 g/kg", sub: "a day (average)" } } },
      { say: "Higher protein kept about a quarter of a kilo more fat-free mass. And about 0.7 of a kilo more fat came off.", show: { k: "formula", lines: ["Fat-free mass kept: +0.26 kg", "Fat lost: 0.69 kg more"], result: "Real, but small" } },
      { say: "Protein plus exercise looked better: about half a kilo of fat-free mass kept. But that was an extra analysis, and only clear in adults under 60.", show: { k: "big", value: 0.49, decimals: 2, prefix: "+", suffix: " kg", label: "fat-free mass kept with protein + exercise (exploratory)", icon: "dumbbell" } },
      { say: "The catch: the benefit was smaller than earlier reviews reported. The trials varied a lot. And the senior author has funding from dairy and whey companies.", show: { k: "catch", text: "Smaller than earlier reviews said. Trials varied. Senior author has dairy and whey industry funding." } },
    ],
    check: {
      q: "In this review of people dieting, what did eating more protein do?",
      options: [
        { text: "Kept a bit more lean mass, and more fat came off", why: "Right: about 0.26 kg more fat-free mass kept and 0.69 kg more fat lost. Small effects." },
        { text: "Kept all lean mass once protein went above 1.2 g/kg", why: "Some lean mass is still lost when dieting; the extra protein only saved about a quarter kilo." },
        { text: "Sped up fat loss but made no difference to lean mass", why: "It did both: a little more fat lost and a little more fat-free mass kept." },
      ],
      answer: 0,
    },
  },
  {
    id: "u-20261222-sets-per-session", kind: "made", topic: "research", group: "u-20261222-sets-per-session",
    fresh: { kind: "New paper", published: "8 Dec 2026", added: "2026-12-22" },
    title: "How many sets in one workout is enough?",
    from: "New paper · Sports Medicine",
    source: { label: "Remmert 2026, Sports Med · PMID 43155272", url: "https://pubmed.ncbi.nlm.nih.gov/43155272/" },
    scenes: [
      { say: "Published on 8 December: a review of lifting studies. Not sets per week, but sets in one session. How many are worth doing?", show: { k: "title", text: "Sets per session", sub: "how many are worth it?", icon: "dumbbell" } },
      { say: "More sets in a session gave more muscle and more strength. But each extra set added less than the one before.", show: { k: "words", text: "More sets, more gains. Each extra set adds less.", icon: "chart" } },
      { say: "For strength, extra gains stopped being clear at about 2 sets that hit the lift directly. For muscle size, at about 11 sets, with indirect sets counted as half.", show: { k: "versus", left: { label: "Strength", value: "~2 sets", sub: "direct sets, per session" }, right: { label: "Muscle size", value: "~11 sets", sub: "indirect sets count as ½" } } },
      { say: "Past those points, the data couldn't show a clear extra gain. Whether even more sets help or hurt is still unknown.", show: { k: "words", text: "Not a proven ceiling. Just where the extra gain stops being clear.", icon: "check" } },
      { say: "The catch: very few studies used very high set counts. Counting an indirect set as half is a choice, not measured. And the authors are fitness coaches and writers, which they declared.", show: { k: "catch", text: "Little data at very high volumes. The half-set rule is an assumption. Treat the numbers as rough." } },
    ],
  },
  {
    id: "u-20261222-nexaf-af", kind: "made", topic: "research", group: "u-20261222-nexaf-af",
    fresh: { kind: "New paper", published: "2 Dec 2026", added: "2026-12-22" },
    title: "Can exercise calm an irregular heartbeat?",
    from: "New paper · BMJ (randomised trial)",
    source: { label: "Nes 2026, BMJ (NEXAF trial) · PMID 43126528", url: "https://pubmed.ncbi.nlm.nih.gov/43126528/" },
    note: "Education only. If you have an irregular heartbeat, plan exercise with your doctor.",
    scenes: [
      { say: "Published on 2 December in the BMJ: a trial in Norway with 295 people who had atrial fibrillation, an irregular heartbeat that comes and goes.", show: { k: "big", value: 295, label: "people with atrial fibrillation, randomised", icon: "heart" } },
      { say: "Half did a year of exercise, some supervised, some guided online, on top of usual care. Half had usual care only. A small monitor under the skin tracked their heart rhythm.", show: { k: "versus", left: { label: "Exercise", value: "12 months", sub: "plus usual care" }, right: { label: "Usual care", value: "only", sub: "no exercise programme" } } },
      { say: "Time spent in atrial fibrillation: 3.9 percent with exercise, 7.1 percent with usual care, on average.", show: { k: "bars", items: [{ label: "Exercise", value: 3.9, hl: true }, { label: "Usual care", value: 7.1 }], unit: "% of time in AF (mean)" } },
      { say: "Fitness went up too. Peak oxygen uptake rose by 2.1 more than in the usual care group.", show: { k: "big", value: 2.1, decimals: 1, prefix: "+", label: "mL/kg/min more peak oxygen uptake than usual care", icon: "gauge" } },
      { say: "The catch: people didn't feel better than the usual care group on the quality of life score. And the typical person spent very little time in atrial fibrillation, in either group.", show: { k: "catch", text: "No difference in quality of life. Typical time in AF was under 1% in both groups (median 0.22% vs 0.52%)." } },
    ],
  },
  {
    id: "u-20261222-whish-walking", kind: "made", topic: "research", group: "u-20261222-whish-walking",
    fresh: { kind: "New paper", published: "16 Dec 2026", added: "2026-12-22" },
    title: "49,331 women, a walking nudge, no fewer heart attacks",
    from: "New paper · JAMA Cardiology (randomised trial)",
    source: { label: "Stefanick 2026, JAMA Cardiol (WHISH trial) · PMID 43197428", url: "https://pubmed.ncbi.nlm.nih.gov/43197428/" },
    scenes: [
      { say: "Published on 16 December: a trial of 49,331 women in the US, aged 66 to 99. Could simple nudges to walk more and sit less prevent heart attacks and strokes?", show: { k: "big", value: 49331, label: "older women, randomised (WHISH)", icon: "steps" } },
      { say: "Half got activity advice by newsletter, email and automated phone calls. No coach, no gym. They were followed for about 8 to 9 years.", show: { k: "list", items: ["Quarterly newsletters", "Monthly emails", "Automated phone messages", "No coach, no gym"], icon: "scroll" } },
      { say: "It moved behaviour only a little: 3.2 percent more walking and 1.5 percent less sitting, by their own report.", show: { k: "formula", lines: ["Walking: +3.2%", "Sitting: −1.5%"], result: "Small change" } },
      { say: "Heart attacks, strokes and heart deaths: 2.88 percent a year with the nudges, 2.92 percent without. No difference.", show: { k: "versus", left: { label: "Nudges", value: "2.88%", sub: "major heart events a year" }, right: { label: "No nudges", value: "2.92%", sub: "major heart events a year" } } },
      { say: "The catch: this tested light nudges, not exercise itself. Activity barely changed and was self-reported. So it can't tell us that walking doesn't help.", show: { k: "catch", text: "It tested the nudge, not walking. Activity barely changed, and was self-reported." } },
    ],
    check: {
      q: "WHISH found no fewer heart events. What's the fairest reading?",
      options: [
        { text: "The nudges barely changed activity, so walking was never really tested", why: "Right: walking rose by only about 3%, so the trial tested the nudge, not walking itself." },
        { text: "Walking more does not lower heart attack or stroke risk in women over 66", why: "The trial didn't test walking itself; activity hardly changed between the groups." },
        { text: "Women in their late 70s are too set in their habits for advice to help them", why: "Light-touch messages did shift habits a little. Nothing here says advice is wasted at that age." },
      ],
      answer: 0,
    },
  },
];
