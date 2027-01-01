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
        { text: "Walking more didn't lower heart events in older women, at least in the short term", why: "That reads the trial as a test of walking. The nudges barely changed how much people walked, so walking itself wasn't really tested." },
        { text: "Walking helps the heart, but the effect takes longer than the trial ran", why: "Possible in general, but the trial's own problem comes first: the nudges barely changed activity, so walking was never really tested." },
      ],
      answer: 0,
    },
  },
  // ── Run of 25 Dec 2026 ─────────────────────────────────────
  {
    id: "u-20261225-plant-upf", kind: "made", topic: "research", group: "u-20261225-plant-upf",
    fresh: { kind: "New paper", published: "13 Dec 2026", added: "2026-12-25" },
    title: "Ultra-processed, or just an unhealthy diet?",
    from: "New paper · European Heart Journal",
    source: { label: "Wang 2026, Eur Heart J · PMID 43181251", url: "https://pubmed.ncbi.nlm.nih.gov/43181251/" },
    note: "Education only. Talk to your doctor or a dietitian before changing your diet.",
    scenes: [
      { say: "Published on 13 December: researchers at Harvard followed 203,275 adults from three large US studies. Is it the processing that harms, or the overall diet?", show: { k: "big", value: 203275, label: "adults, free of heart disease, diabetes and cancer at the start", icon: "heart" } },
      { say: "They scored each diet two ways. How healthy its plant foods were. And how much of it was ultra-processed.", show: { k: "versus", left: { label: "Diet quality", value: "healthy vs unhealthy", sub: "plant-based diet score" }, right: { label: "Processing", value: "high vs low", sub: "ultra-processed share" } } },
      { say: "A healthy plant-based diet went with about 9 percent lower heart disease risk for every 10 points. That held whether it was high or low in ultra-processed food. An unhealthy one went with about 10 to 11 percent higher risk, either way.", show: { k: "bars", items: [{ label: "Healthy, high processed", value: 0.91, hl: true }, { label: "Healthy, low processed", value: 0.91, hl: true }, { label: "Unhealthy, high processed", value: 1.11 }, { label: "Unhealthy, low processed", value: 1.10 }], unit: "heart disease risk per 10 points (1 = no change)", max: 1.2 } },
      { say: "Type 2 diabetes and deaths showed the same pattern. The quality of the diet mattered more than how processed it was.", show: { k: "words", text: "Diet quality mattered. Processing level didn't change the picture.", icon: "check" } },
      { say: "The catch: this is an observational study, not a trial. Food was self-reported on questionnaires not built to measure processing. And most people were American nurses and health professionals.", show: { k: "catch", text: "Observational. Food questionnaires not designed to measure processing. Mostly US health workers." } },
    ],
    check: {
      q: "In this study of plant-based diets, what did the share of ultra-processed food change?",
      options: [
        { text: "Little: diet quality tracked risk at either processing level", why: "Right: healthy diets went with lower risk and unhealthy ones with higher risk, high or low in processing." },
        { text: "A lot: heavy processing cancelled out the healthy plant foods", why: "Healthy plant-based diets went with lower risk even when high in ultra-processed food." },
        { text: "A lot: low processing made unhealthy plant diets about harmless", why: "Unhealthy plant-based diets went with higher risk even when low in ultra-processed food." },
      ],
      answer: 0,
    },
  },
  {
    id: "u-20261225-tre-teens", kind: "made", topic: "research", group: "u-20261225-tre-teens",
    fresh: { kind: "New paper", published: "1 Dec 2026", added: "2026-12-25" },
    title: "Teens and eating windows: early or late?",
    from: "New paper · JAMA Network Open (randomised trial)",
    source: { label: "Bakhsh 2026, JAMA Netw Open · PMID 43131048", url: "https://pubmed.ncbi.nlm.nih.gov/43131048/" },
    note: "Education only. Talk to your child's doctor before changing how they eat.",
    scenes: [
      { say: "Published on 1 December: a trial with 94 young people aged 12 to 20, all living with obesity. Does the time of day they eat matter?", show: { k: "big", value: 94, label: "young people aged 12–20, randomised", icon: "chart" } },
      { say: "No calorie counting. Just an 8-hour eating window. One group ate from 7 in the morning to 3 in the afternoon. The other from noon to 8 at night.", show: { k: "versus", left: { label: "Early window", value: "7 am – 3 pm", sub: "8 hours" }, right: { label: "Late window", value: "12 – 8 pm", sub: "8 hours" } } },
      { say: "After 24 weeks, their BMI measure for age fell 4.7 percent with the early window, and 2.8 percent with the late one. The gap between them was not statistically clear.", show: { k: "formula", lines: ["Early window: −4.7%", "Late window: −2.8%", "Gap: 1.8%, not significant"], result: "Both fell" } },
      { say: "Most kept to their window 5 or 6 days a week. No serious side effects. And no difference between the groups in sleep, blood markers or calories eaten.", show: { k: "words", text: "Kept to 5–6 days a week. No serious side effects.", icon: "check" } },
      { say: "The catch: there was no group without an eating window. So we can't say the window caused the drop. It was one hospital, and about one in five didn't finish.", show: { k: "catch", text: "No usual-care group. One hospital. 74 of 94 finished. Exploratory." } },
    ],
  },
  {
    id: "u-20261225-mms-pregnancy", kind: "made", topic: "research", group: "u-20261225-mms-pregnancy",
    fresh: { kind: "New paper", published: "18 Dec 2026", added: "2026-12-25" },
    title: "Pregnancy: a multi-nutrient tablet instead of iron alone?",
    from: "New paper · Cochrane review (update)",
    source: { label: "Dominguez 2026, Cochrane Database Syst Rev · PMID 43205459", url: "https://pubmed.ncbi.nlm.nih.gov/43205459/" },
    note: "Education only. In pregnancy, take the supplements your doctor or midwife advises.",
    scenes: [
      { say: "Published on 18 December: an updated Cochrane review. 26 trials, 186,305 pregnant women, all in low- and middle-income countries, like India.", show: { k: "big", value: 186305, label: "pregnant women · 26 trials (low- and middle-income countries)", icon: "scroll" } },
      { say: "It compared a multiple micronutrient tablet, with iron and folic acid in it, against the usual iron, with or without folic acid.", show: { k: "versus", left: { label: "Multi-nutrient", value: "MMS", sub: "with iron + folic acid" }, right: { label: "Usual", value: "Iron", sub: "± folic acid" } } },
      { say: "The multi-nutrient tablet probably meant 12 percent fewer low birthweight babies, and 8 percent fewer babies born small for their age. It may cut preterm births a little.", show: { k: "list", items: ["Low birthweight: 12% fewer (probably)", "Small for age: 8% fewer (probably)", "Preterm birth: maybe 5% fewer (low certainty)"], icon: "check" } },
      { say: "Little or no difference in stillbirth, newborn deaths, or anaemia in the mothers. Caesarean births probably rose, by about 14 percent.", show: { k: "words", text: "No clear change in stillbirth, newborn deaths or anaemia. Caesareans probably up ~14%.", icon: "warn" } },
      { say: "The catch: it only applies to low- and middle-income countries. The effect on deaths in the first year is uncertain either way. Funding came from the Gates Foundation.", show: { k: "catch", text: "Low- and middle-income countries only. Infant deaths: uncertain. Gates Foundation funded." } },
    ],
  },
  {
    id: "u-20261225-rehydration", kind: "made", topic: "research", group: "u-20261225-rehydration",
    fresh: { kind: "New paper", published: "12 Dec 2026", added: "2026-12-25" },
    title: "After a sweaty workout: which drink stays in?",
    from: "New paper · Sports Medicine",
    source: { label: "Rezaei 2026, Sports Med · PMID 43179389", url: "https://pubmed.ncbi.nlm.nih.gov/43179389/" },
    note: "Education only. If you have high blood pressure or kidney disease, ask your doctor about salty drinks.",
    scenes: [
      { say: "Published on 12 December: a review of 32 trials. After a sweaty workout, which drink keeps the most water in your body?", show: { k: "big", value: 32, label: "trials · 358 people, dehydrated by exercise", icon: "drop" } },
      { say: "Plain water: about 68 percent was still in the body after one hour. After three hours, just 48 percent.", show: { k: "bars", items: [{ label: "1 hour", value: 68, hl: true }, { label: "2 hours", value: 56 }, { label: "3 hours", value: 48 }], unit: "% of plain water kept", max: 100 } },
      { say: "Sodium mattered most. Every 10 millimoles of sodium per litre kept about 2.5 percent more. High-sodium drinks kept 17.5 to 31.4 percent more than water.", show: { k: "formula", lines: ["Sodium: +2.5% kept per 10 mmol/L", "High-sodium drinks: 17.5–31.4% more than water", "Some carbs: 9.2–14.6% more (first 2 hours)"], result: "Salt first, carbs second" } },
      { say: "Carbs helped a little, and protein in the drink helped too. But drinking a bigger volume meant a smaller share was kept.", show: { k: "list", items: ["Carbs: a smaller boost", "Protein: helped", "Bigger volume: smaller share kept"], icon: "drop" } },
      { say: "The catch: the trials were small, 358 people, mostly men. Keeping fluid isn't the same as performing better. And the senior author has grants and consulting from drinks companies.", show: { k: "catch", text: "Small trials, 305 of 358 men. Fluid kept, not performance. Senior author funded by drinks firms." } },
    ],
    check: {
      q: "After a hard, sweaty session, what most helped a drink stay in the body?",
      options: [
        { text: "Its sodium: saltier drinks were held on to longer", why: "Right: sodium was the most consistent factor, about 2.5% more kept per 10 mmol/L." },
        { text: "Its sugar: the sweeter the drink, the more it kept", why: "Carbs helped, but less than sodium, and low and moderate carbs did about the same." },
        { text: "Its volume: drinking more at once kept more fluid", why: "The opposite: a bigger volume meant a smaller share was kept." },
      ],
      answer: 0,
    },
  },
  // ── Run of 29 Dec 2026 ─────────────────────────────────────
  {
    id: "u-20261229-peanut-gi", kind: "made", topic: "research", group: "u-20261229-peanut-gi",
    fresh: { kind: "New paper", published: "22 Dec 2026 (online)", added: "2026-12-29" },
    title: "Peanut powder in your idli: a smaller sugar spike?",
    from: "New paper · Am J Clin Nutr (Chennai trial)",
    source: { label: "Bhupathiraju 2026, Am J Clin Nutr · PMID 43228351", url: "https://pubmed.ncbi.nlm.nih.gov/43228351/" },
    note: "Education only. If you have diabetes or prediabetes, talk to your doctor or dietitian about your meals.",
    scenes: [
      { say: "Published on 22 December, from the Madras Diabetes Research Foundation in Chennai, with Harvard. Can a little peanut soften the blood sugar spike from Indian starchy foods?", show: { k: "big", value: 49, label: "adults aged 18–45, overweight, normal blood sugar (crossover trial)", icon: "lab" } },
      { say: "They tested 19 everyday dishes. Each one plain, and each one with 30 grams of roasted peanut powder added. Nine of the plain dishes were high glycaemic index.", show: { k: "versus", left: { label: "Plain dish", value: "19 foods", sub: "9 were high GI" }, right: { label: "Same dish", value: "+30 g", sub: "roasted peanut powder" } } },
      { say: "The biggest drop was idli, with peanut powder in the batter. Its glycaemic index fell by about 30 points. Vegetable noodles fell by about 22.", show: { k: "bars", items: [{ label: "Idli (peanut in batter)", value: 30.1, hl: true }, { label: "Vegetable noodles", value: 21.8 }], unit: "points lower glycaemic index with peanut", max: 35 } },
      { say: "But it was mixed. The index fell clearly in 9 of 21 comparisons. In 11 there was no clear change. And for spiced lentil powder with rice, it went up by about 11 points.", show: { k: "list", items: ["Fell clearly: 9 of 21", "No clear change: 11 of 21", "Went up: lentil powder with rice (+11.5)"], icon: "chart" } },
      { say: "The catch: these were single test meals, in young adults with normal blood sugar. Glycaemic index is a lab measure, not long-term health. And after correcting for running many tests, only 5 of the drops stayed clear.", show: { k: "catch", text: "Single test meals, adults with normal blood sugar. GI isn't a health outcome. Only 5 drops held after correcting for many tests." } },
    ],
  },
  {
    id: "u-20261229-heavy-practice", kind: "made", topic: "research", group: "u-20261229-heavy-practice",
    fresh: { kind: "New paper", published: "18 Dec 2026", added: "2026-12-29" },
    title: "Want a bigger one-rep max? Practise heavy",
    from: "New paper · Med Sci Sports Exerc (randomised trial)",
    source: { label: "Hammert 2026, Med Sci Sports Exerc · PMID 43217809", url: "https://pubmed.ncbi.nlm.nih.gov/43217809/" },
    scenes: [
      { say: "Published on 18 December: a trial with 201 young adults who didn't lift weights. Does light or heavy training build a bigger one-rep max?", show: { k: "big", value: 201, label: "untrained adults, about 21 years old, randomised", icon: "dumbbell" } },
      { say: "Four groups, six weeks of one-arm biceps curls. Heavy sets of 8 to 12. Light sets of 20 to 30. A group that only did one extra max test halfway. And a group that just did the tests.", show: { k: "list", items: ["Heavy: 8–12 reps to failure, 3× a week", "Light: 20–30 reps to failure, 3× a week", "No training, one extra max test at week 3", "Control: tests only"], icon: "dumbbell" } },
      { say: "Only heavy training beat the control group, by about 0.6 of a kilo. Light training ended about half a kilo below control. One extra max test made no difference.", show: { k: "formula", lines: ["Heavy: +0.63 kg vs control", "Extra max test: −0.16 kg (no difference)", "Light: −0.49 kg vs control"], result: "Only heavy beat control" } },
      { say: "Grip strength and a static strength test didn't differ between any of the groups. Strength was specific to the lift, and to the load.", show: { k: "words", text: "Strength is specific: to the lift, and to the load you practise.", icon: "check" } },
      { say: "The catch: six weeks, one arm, one exercise, in beginners. The gaps were all under 1.2 kilos. And a hint that tendons, not muscle, carried the gain was sensitive to hidden factors.", show: { k: "catch", text: "6 weeks, one arm, one lift, beginners. Gaps under 1.2 kg. Tendon finding sensitive to confounding." } },
    ],
    check: {
      q: "In this six-week trial, which group's one-rep max beat the tests-only control?",
      options: [
        { text: "Heavy sets of 8 to 12 reps, repeated three times a week", why: "Right: only high-load training beat control, by about 0.63 kg." },
        { text: "Light sets of 20 to 30 reps, each set taken to failure", why: "Tempting, since failure makes light sets hard. But this group ended 0.49 kg below control." },
        { text: "No training, but one extra one-rep max test at week 3", why: "Practising the test once sounds like skill work, but it was no different from control." },
      ],
      answer: 0,
    },
  },
  {
    id: "u-20261229-sweet-taste", kind: "made", topic: "research", group: "u-20261229-sweet-taste",
    fresh: { kind: "New paper", published: "14 Dec 2026", added: "2026-12-29" },
    title: "Does eating sweet food make you crave more?",
    from: "New paper · Am J Clin Nutr (review)",
    source: { label: "Appleton 2026, Am J Clin Nutr · PMID 43223738", url: "https://pubmed.ncbi.nlm.nih.gov/43223738/" },
    scenes: [
      { say: "Published on 14 December: a review of 20 controlled trials, with 2,221 children, teens and adults. Does eating sweet food train you to want more sweet food?", show: { k: "big", value: 20, label: "controlled trials · 2,221 people", icon: "brain" } },
      { say: "The trials raised or lowered how much sweet taste people got, from drinks, foods or whole diets. Then they checked liking, cravings and how much sweet food people ate.", show: { k: "list", items: ["More or less sweet taste", "Then: liking, cravings", "Then: sweet food and sugar eaten"], icon: "egg" } },
      { say: "Across every outcome, no clear effect. The changes were about one percent in liking or intake.", show: { k: "big", value: 1, prefix: "~", suffix: "%", label: "change in liking or intake: no clear effect", icon: "chart" } },
      { say: "The authors rated the evidence moderate certainty, and most trials at low risk of bias. Their view: advice to cut sweet taste, to change these habits, isn't supported.", show: { k: "words", text: "Sweet taste didn't train a sweet tooth. Moderate certainty.", icon: "check" } },
      { say: "The catch: this is about taste preference only, not sugar's effect on weight, teeth or blood sugar. And the lead author has funding from Coca-Cola and sweetener groups. A co-author consults for sugar firms.", show: { k: "catch", text: "Taste habits only, not sugar's health effects. Authors funded by drinks and sweetener companies." } },
    ],
    check: {
      q: "What does this review mean for advice on sugar?",
      options: [
        { text: "Sweet taste didn't train a sweet tooth; sugar's health effects weren't tested", why: "Right: it measured liking and intake of sweet foods only, not weight, teeth or blood sugar." },
        { text: "Sweet taste didn't train a sweet tooth, so the advice to cut sugar can go", why: "Tempting leap. Limits on sugar rest on health effects, which this review didn't study." },
        { text: "Cutting sweet taste lowered cravings, but only in children over a few weeks", why: "The trials included children, but none of the outcomes showed a clear effect, in either direction." },
      ],
      answer: 0,
    },
  },
  {
    id: "u-20261229-cancer-activity", kind: "made", topic: "research", group: "u-20261229-cancer-activity",
    fresh: { kind: "New paper", published: "22 Dec 2026", added: "2026-12-29" },
    title: "After cancer: does staying active go with longer life?",
    from: "New paper · Med Sci Sports Exerc (six cohorts)",
    source: { label: "Bates-Fraser 2026, Med Sci Sports Exerc · PMID 43243550", url: "https://pubmed.ncbi.nlm.nih.gov/43243550/" },
    note: "Education only. If you've had cancer, plan exercise with your care team.",
    scenes: [
      { say: "Published on 22 December: six US studies pooled. 53,084 people who had survived breast, colon or prostate cancer, followed for about 11 years.", show: { k: "big", value: 53084, label: "survivors of breast, colon or prostate cancer", icon: "heart" } },
      { say: "Those who met the activity guidelines after diagnosis were compared with those who did no moderate or vigorous activity.", show: { k: "versus", left: { label: "Met guidelines", value: "≥7.5", sub: "MET-hours a week" }, right: { label: "No activity", value: "0", sub: "moderate or vigorous" } } },
      { say: "Their risk of dying from their own cancer was lower. About 37 percent lower for breast, 47 for colon, and 44 for prostate.", show: { k: "bars", items: [{ label: "Breast", value: 0.63, hl: true }, { label: "Colon", value: 0.53, hl: true }, { label: "Prostate", value: 0.56, hl: true }], unit: "risk of dying of that cancer (1 = no activity)", max: 1 } },
      { say: "Starting after diagnosis seemed to count too. People active only after diagnosis also had lower risk.", show: { k: "words", text: "Never too late? Active only after diagnosis also went with lower risk.", icon: "steps" } },
      { say: "The catch: this is observational. Heart deaths and other deaths were also 35 to 44 percent lower, much like cancer deaths. That hints that healthier, less sick people are the ones who stay active.", show: { k: "catch", text: "Observational. Similar drops for cancer, heart and other deaths: sicker people may simply move less." } },
    ],
  },
  // ── Run of 1 Jan 2027 ──────────────────────────────────────
  {
    id: "u-20270101-glp1-steps", kind: "made", topic: "research", group: "u-20270101-glp1-steps",
    fresh: { kind: "New paper", published: "1 Dec 2026", added: "2027-01-01" },
    title: "On weight-loss jabs: do people walk more?",
    from: "New paper · JAMA Network Open",
    source: { label: "Bhandari 2026, JAMA Netw Open · PMID 43253167", url: "https://pubmed.ncbi.nlm.nih.gov/43253167/" },
    note: "Education only. Talk to your doctor about weight-loss medicines and your own exercise plan.",
    scenes: [
      { say: "Published on 1 December: 1,489 American adults with obesity, all wearing fitness trackers. 539 started semaglutide or tirzepatide. 950 similar people didn't.", show: { k: "big", value: 1489, label: "adults with obesity, tracked by wearable devices", icon: "steps" } },
      { say: "The question: as the weight comes off, do people start moving more? Earlier drug trials only asked people. This study read the devices.", show: { k: "versus", left: { label: "Earlier trials", value: "Asked", sub: "activity by questionnaire" }, right: { label: "This study", value: "Measured", sub: "steps from the wearable" } } },
      { say: "Weight fell. The drug group lost about 5.2 kilos more than the others over the year.", show: { k: "big", value: 5.19, decimals: 2, prefix: "−", suffix: " kg", label: "more weight lost with the drug, over 1 year", icon: "chart" } },
      { say: "Steps didn't rise. In months 7 to 12, compared with similar people, the change was about 48 fewer steps a day, well within chance. Moderate to vigorous activity didn't change either. Steps fell in both groups.", show: { k: "formula", lines: ["Steps: −48 a day (−209 to +113)", "Brisk activity: −1.5 min a day (not clear)", "Steps fell in both groups"], result: "Lighter, but not more active" } },
      { say: "The catch: this is observational, not a trial. Only people who wore a tracker were included, and three in four were women. The authors' advice: pair the drug with an exercise plan. Don't expect activity to follow the weight loss.", show: { k: "catch", text: "Observational. Tracker wearers only, about 74% women. Pair the drug with planned activity." } },
    ],
    check: {
      q: "In this study, what happened to daily steps after starting semaglutide or tirzepatide?",
      options: [
        { text: "No clear change, even though about 5 kg came off", why: "Right: the gap was about 48 steps a day, within chance, while weight fell by about 5.2 kg more." },
        { text: "Rose a little, as lighter people found walking easier", why: "That's the usual assumption. The device data didn't show it: steps didn't rise compared with similar people." },
        { text: "Fell clearly, as the drug left people low on energy", why: "Steps fell in both groups alike. The drug group's gap, about 48 a day, was within chance." },
      ],
      answer: 0,
    },
  },
  {
    id: "u-20270101-folate-mthfr", kind: "made", topic: "research", group: "u-20270101-folate-mthfr",
    fresh: { kind: "New paper", published: "29 Dec 2026 (online)", added: "2027-01-01" },
    title: "MTHFR gene: does folic acid still work?",
    from: "New paper · Am J Clin Nutr",
    source: { label: "Palaniyandi 2026, Am J Clin Nutr · PMID 43254335", url: "https://pubmed.ncbi.nlm.nih.gov/43254335/" },
    note: "Education only. In pregnancy, or when planning one, take the folic acid dose your doctor advises.",
    scenes: [
      { say: "Published on 29 December, from Health Canada: blood tests from 1,693 pregnant women in their first trimester. Does a common gene variant, called MTHFR, stop folic acid from working?", show: { k: "big", value: 1693, label: "pregnant women, first trimester (MIREC cohort, Canada)", icon: "lab" } },
      { say: "You may have heard this: people with the MTHFR variant can't use folic acid, so they need methylfolate instead. This study checked it in the blood.", show: { k: "words", text: "The claim: MTHFR variant? Folic acid won't work.", icon: "warn" } },
      { say: "Below the recommended dose, under 400 micrograms a day, women with the variant had less active folate: about 57, against about 76 in women without it.", show: { k: "versus", left: { label: "No variant (CC)", value: "76.1", sub: "nmol/L active folate, <400 µg/day" }, right: { label: "Variant (CT or TT)", value: "57.2", sub: "nmol/L active folate, <400 µg/day" } } },
      { say: "At the recommended 400 to 1,000 micrograms a day, the gap was gone. And in women with the variant, more folic acid meant more active folate. Their bodies were converting it.", show: { k: "list", items: ["Under 400 µg: lower with the variant", "400–1,000 µg: no difference", "More folic acid, more active folate"], icon: "check" } },
      { say: "The catch: this was one blood test at one point in time. It measured folate levels, not birth defects. And it's one Canadian group of women.", show: { k: "catch", text: "One blood test, one time point. Folate levels, not birth defects. One Canadian cohort." } },
    ],
    check: {
      q: "For women with the MTHFR variant, what did this study find at recommended folic acid doses?",
      options: [
        { text: "Folate levels matched those of women without the variant", why: "Right: at 400 to 1,000 µg a day, no folate form differed between gene types." },
        { text: "Folate stayed lower, so methylfolate would be the better pick", why: "That's the popular claim. At recommended doses, there was no difference by gene type." },
        { text: "Folate caught up, but only once the dose went above 1,000 µg", why: "The gap showed only below 400 µg a day. The usual 400 to 1,000 µg was already enough." },
      ],
      answer: 0,
    },
  },
  {
    id: "u-20270101-gbd-diet", kind: "made", topic: "research", group: "u-20270101-gbd-diet",
    fresh: { kind: "New paper", published: "15 Dec 2026 (online)", added: "2027-01-01" },
    title: "The world's biggest diet risk isn't sugar",
    from: "New paper · Lancet Public Health (GBD 2023)",
    source: { label: "GBD 2023 Diet Collaborators 2026, Lancet Public Health · PMID 43192594", url: "https://pubmed.ncbi.nlm.nih.gov/43192594/" },
    note: "Education only. Talk to your doctor or a dietitian before changing your diet.",
    scenes: [
      { say: "Published on 15 December in the Lancet Public Health: the Global Burden of Disease estimate for diet. Adults aged 25 and over, in 204 countries.", show: { k: "title", text: "Diet and disease, worldwide", sub: "GBD 2023 · 204 countries", icon: "scroll" } },
      { say: "In 2023, about 7.3 million deaths were linked to a poor diet. That's 13.8 percent of all deaths in adults.", show: { k: "big", value: 7.34, decimals: 2, suffix: " million", label: "deaths linked to poor diet in 2023 (13.8% of adult deaths)", icon: "heart" } },
      { say: "In 1990, it was about 5 million.", show: { k: "versus", left: { label: "1990", value: "5.04 M", sub: "deaths linked to diet" }, right: { label: "2023", value: "7.34 M", sub: "deaths linked to diet" } } },
      { say: "The top three, by healthy years of life lost: too little fruit, too much salt, and too few whole grains.", show: { k: "bars", items: [{ label: "Too little fruit", value: 47.9, hl: true }, { label: "Too much sodium", value: 38.3 }, { label: "Too few whole grains", value: 31.7 }], unit: "million healthy years lost (DALYs), 2023", max: 50 } },
      { say: "The catch: these are models, not counts. The range is wide, from 3.1 to 10.7 million deaths. The salt estimate is the least certain of the three. Funded by the Gates Foundation.", show: { k: "catch", text: "Modelled estimates. Deaths range 3.1–10.7 million. Sodium: 6.8–91.7 million DALYs. Gates funded." } },
    ],
    check: {
      q: "By healthy years of life lost, what was the top diet risk worldwide in 2023?",
      options: [
        { text: "Eating too little fruit", why: "Right: about 47.9 million healthy years lost, the largest of the 15 diet factors." },
        { text: "Eating too much salt", why: "A close second at about 38.3 million, and the least certain estimate (6.8 to 91.7 million)." },
        { text: "Eating too few whole grains", why: "Third, at about 31.7 million healthy years lost." },
      ],
      answer: 0,
    },
  },
  {
    id: "u-20270101-animal-swaps", kind: "made", topic: "research", group: "u-20270101-animal-swaps",
    fresh: { kind: "New paper", published: "21 Dec 2026 (online)", added: "2027-01-01" },
    title: "Swap one animal food for another: what changes?",
    from: "New paper · Advances in Nutrition (review)",
    source: { label: "Zink 2026, Adv Nutr · PMID 43223256", url: "https://pubmed.ncbi.nlm.nih.gov/43223256/" },
    note: "Education only. Talk to your doctor or a dietitian before changing your diet.",
    scenes: [
      { say: "Published on 21 December: a review of 42 cohort studies, with about 2.9 million people, followed for a median of 17.6 years. If you swap one animal food for another, what changes?", show: { k: "big", value: 2909967, label: "people in 42 cohort studies (median 17.6 years)", icon: "egg" } },
      { say: "Some swaps looked good. Red meat to poultry. Processed meat to poultry, fish or yogurt. These went with 7 to 34 fewer deaths per 1,000 people over 10 years.", show: { k: "list", items: ["Unprocessed red meat → poultry", "Processed meat → poultry, fish or yogurt", "Eggs → dairy", "7 to 34 fewer deaths per 1,000, over 10 years"], icon: "check" } },
      { say: "Eggs were the surprise. Replacing red meat, poultry or fish with eggs went with 8 to 19 more deaths per 1,000.", show: { k: "versus", left: { label: "Meat → poultry, fish, yogurt", value: "−7 to −34", sub: "deaths per 1,000, 10 years" }, right: { label: "Meat, poultry, fish → eggs", value: "+8 to +19", sub: "deaths per 1,000, 10 years" } } },
      { say: "For type 2 diabetes, swaps toward dairy, like red or processed meat for dairy, went with 6 to 18 fewer cases per 1,000.", show: { k: "words", text: "Toward dairy: 6 to 18 fewer type 2 diabetes cases per 1,000.", icon: "drop" } },
      { say: "The catch: these are modelled swaps in cohort studies, not trials. The best evidence was rated moderate certainty. And new cases of heart disease and cancer barely differed.", show: { k: "catch", text: "Modelled swaps, cohort data. Moderate certainty at best. Little difference in new heart disease or cancer." } },
    ],
  },
];
