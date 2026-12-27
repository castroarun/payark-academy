import type { MadeShort } from "./types";

// Made shorts. Every number here is copied from checked course material:
// Research Lab day files (src/data/research/days/dayNN.ts, keyNumbers, from the papers' PubMed records)
// and Bloodwork units (src/data/bloodwork/unit0.ts, unit1.ts). Bible facts from src/data/bible/ecclesiastes/day01.ts.
// Write `say` for the ear: short sentences, numbers as they are spoken.

const pm = (id: string) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const LABS = "Education only. Talk to your doctor about your own results.";

export const MADE: MadeShort[] = [
  // ── Research Lab ─────────────────────────────────────────
  {
    id: "r01-pvalue", kind: "made", topic: "research", group: "rl-1", title: "What a p-value really says",
    from: "Research Lab · Day 1", href: "/research/day/1",
    source: { label: "Research Lab Day 1: foundations lesson" },
    scenes: [
      { say: "A paper says: p equals 0.03. Most people read that as: 97 percent sure it works. It isn't.", show: { k: "big", value: 0.03, decimals: 2, prefix: "p = ", label: "What does it really mean?", icon: "chart" } },
      { say: "Imagine the treatment does nothing at all. A p-value asks: how often would chance alone give a result this big?", show: { k: "words", text: "If it did nothing… how often would chance look this good?", icon: "brain" } },
      { say: "p of 0.03 means: about 3 times in 100. Rare enough to notice. Not proof.", show: { k: "bars", items: [{ label: "Chance alone", value: 3, hl: true }, { label: "Out of", value: 100 }], unit: "" } },
      { say: "And it says nothing about size. A tiny, useless effect can still have a small p-value in a big study.", show: { k: "catch", text: "Small p ≠ big effect. Always ask: how much?" } },
    ],
    check: {
      q: "A trial reports p = 0.03. Which reading is right?",
      options: [
        { text: "Chance alone would rarely give a result this big", why: "Right: it's about how surprising the result is if there's no real effect." },
        { text: "The treatment probably works, since p is below 0.05", why: "Below 0.05 is the usual cut-off, but a p value doesn't give the chance the treatment works; it says how surprising the result would be if there were no effect." },
        { text: "The result would come up again 97 times in 100 repeats", why: "A common misreading. p doesn't predict replication; it's how often chance alone would give a result this big." },
      ],
      answer: 0,
    },
  },
  {
    id: "r02-pyramid", kind: "made", topic: "research", group: "rl-2", title: "The top of the pyramid can still be weak",
    from: "Research Lab · Day 2", href: "/research/day/2",
    source: { label: "Murad 2016, New evidence pyramid · PMID 27339128", url: pm("27339128") },
    scenes: [
      { say: "Meta-analyses sit at the top of the evidence pyramid. So they're always strong. Right?", show: { k: "title", text: "Top of the pyramid = strong?", icon: "chart" } },
      { say: "Murad and colleagues show a meta-analysis of five trials on glucose control in hospital.", show: { k: "big", value: 5, label: "trials pooled", icon: "lab" } },
      { say: "The pooled risk ratio was 0.95, but the range ran from 0.72 to 1.25. That's anything from a real benefit to real harm.", show: { k: "formula", lines: ["Risk ratio 0.95", "Range 0.72 → 1.25"], result: "Could help. Could harm." } },
      { say: "And the trials had poor concealment and blinding. So the evidence was rated down, top of the pyramid or not.", show: { k: "catch", text: "Pooling weak trials gives a weak answer, just a more precise-looking one." } },
    ],
  },
  {
    id: "r03-protein", kind: "made", topic: "research", group: "rl-3", title: "How much does protein add to lifting?",
    from: "Research Lab · Day 3", href: "/research/day/3",
    source: { label: "Morton 2018, Br J Sports Med · PMID 28698222", url: pm("28698222") },
    scenes: [
      { say: "49 trials. 1,863 people lifting weights. Some got extra protein, some didn't.", show: { k: "big", value: 49, label: "trials · 1,863 people", icon: "egg" } },
      { say: "Extra protein added about 0.3 kilos of fat-free mass. Real, but small.", show: { k: "big", value: 0.3, decimals: 1, prefix: "+", suffix: " kg", label: "fat-free mass from extra protein", icon: "dumbbell" } },
      { say: "For strength, protein added about two and a half kilos to the one-rep max. Training itself added about 27.", show: { k: "bars", items: [{ label: "Training", value: 27, hl: true }, { label: "Extra protein", value: 2.49 }], unit: "kg on 1RM" } },
      { say: "The benefit levelled off around 1.6 grams per kilo of body weight a day. But the range around that number was wide.", show: { k: "big", value: 1.62, decimals: 2, suffix: " g/kg/day", label: "where gains levelled off (wide range: 1.03–2.20)" } },
      { say: "Protein helps. Training does the heavy lifting.", show: { k: "words", text: "Protein helps. Training does the heavy lifting.", icon: "check" } },
    ],
    check: {
      q: "In Morton 2018, what added more to strength?",
      options: [
        { text: "The training itself, by a wide margin", why: "About +27 kg on 1RM from training vs about +2.5 kg from extra protein." },
        { text: "Extra protein, once intake passed 1.6 g/kg", why: "1.6 g/kg is where the protein benefit levelled off, not where it overtook training." },
        { text: "Both added about the same amount", why: "Not close: training added roughly ten times more." },
      ],
      answer: 0,
    },
  },
  {
    id: "r04-plans", kind: "made", topic: "research", group: "rl-4", title: "Does the perfect gym plan exist?",
    from: "Research Lab · Day 4", href: "/research/day/4",
    source: { label: "Currier 2023, Br J Sports Med · PMID 37414459", url: pm("37414459") },
    scenes: [
      { say: "Sets, reps, how heavy, how often. People argue about the perfect plan forever.", show: { k: "title", text: "The perfect plan?", sub: "192 trials compared them", icon: "dumbbell" } },
      { say: "This network meta-analysis pooled 192 trials. Every plan beat doing nothing, for strength and for size.", show: { k: "words", text: "Every plan beat doing nothing.", icon: "check" } },
      { say: "But plan against plan? For strength, only 9 of 66 comparisons were clearly different. For muscle size, just 1 of 45.", show: { k: "bars", items: [{ label: "Strength: clearly different", value: 9, hl: true, note: "of 66" }, { label: "Size: clearly different", value: 1, hl: true, note: "of 45" }], max: 66 } },
      { say: "Heavier, multi-set plans ranked a little higher for strength. And most trials had some risk of bias.", show: { k: "catch", text: "Pick a plan you'll stick to. The differences are small." } },
    ],
  },
  {
    id: "r05-knee", kind: "made", topic: "research", group: "rl-5", title: "Exercise for knee arthritis",
    from: "Research Lab · Day 5", href: "/research/day/5",
    source: { label: "Fransen 2015, Cochrane Review · PMID 25569281", url: pm("25569281") },
    scenes: [
      { say: "Knee arthritis hurts. Does exercise actually help, or does it make it worse?", show: { k: "title", text: "Bad knees: rest or move?", icon: "knee" } },
      { say: "A Cochrane review of 54 trials. Right after a programme, pain was about 12 points lower on a 0 to 100 scale.", show: { k: "big", value: 12, prefix: "−", suffix: " pts", label: "pain on a 0–100 scale (high-quality evidence)", icon: "knee" } },
      { say: "Function improved about 10 points. Two to six months later, the pain benefit was smaller: about 6 points.", show: { k: "bars", items: [{ label: "Right after", value: 12, hl: true }, { label: "2–6 months on", value: 6 }], unit: "pts less pain" } },
      { say: "And people didn't quit more: 14 percent dropped out with exercise, 15 percent without.", show: { k: "versus", left: { label: "Exercise", value: "14%", sub: "dropped out" }, right: { label: "Control", value: "15%", sub: "dropped out" } } },
      { say: "The benefit fades if you stop. Keep moving.", show: { k: "catch", text: "It works while you keep doing it." } },
    ],
  },
  {
    id: "r06-protein-age", kind: "made", topic: "research", group: "rl-6", title: "Protein only builds muscle if you lift",
    from: "Research Lab · Day 6", href: "/research/day/6",
    source: { label: "Nunes 2022, J Cachexia Sarcopenia Muscle · PMID 35187864", url: pm("35187864") },
    scenes: [
      { say: "74 trials on eating more protein. Did it build muscle?", show: { k: "big", value: 74, label: "randomised trials", icon: "egg" } },
      { say: "With resistance training, yes: a small, consistent gain in lean mass.", show: { k: "words", text: "With lifting: a small, steady gain.", icon: "dumbbell" } },
      { say: "Without training? Only six studies, and no clear effect.", show: { k: "words", text: "Without lifting: no clear effect.", icon: "warn" } },
      { say: "With training, intakes of 1.6 grams per kilo or more showed the clearest gain. Below 1.2, no clear gain.", show: { k: "bars", items: [{ label: "Under 1.2 g/kg", value: 0, note: "not clear" }, { label: "1.2–1.59 g/kg", value: 0.17 }, { label: "1.6+ g/kg", value: 0.3, hl: true }], unit: "effect size", max: 0.35 } },
      { say: "Protein is the brick. Lifting is the builder.", show: { k: "catch", text: "Protein without training does little for muscle." } },
    ],
    check: {
      q: "In Nunes 2022, what happened with extra protein without resistance training?",
      options: [
        { text: "No clear effect on lean mass, in only 6 studies", why: "Right: the estimate crossed zero, and there were few studies." },
        { text: "A small gain, about the same size as with lifting", why: "The estimate (0.21) was similar, but from 6 studies with an interval crossing zero: not a clear effect." },
        { text: "A clear gain, but smaller than with lifting", why: "The gain wasn't clear: the interval crossed zero, from only 6 studies." },
      ],
      answer: 0,
    },
  },
  {
    id: "r07-strength-mins", kind: "made", topic: "research", group: "rl-7", title: "40 minutes a week of strength",
    from: "Research Lab · Day 7", href: "/research/day/7",
    source: { label: "Momma 2022, Br J Sports Med · PMID 35228201", url: pm("35228201") },
    scenes: [
      { say: "How much strength training is linked with a longer life? 16 cohort studies looked.", show: { k: "title", text: "How much is enough?", sub: "16 cohort studies", icon: "dumbbell" } },
      { say: "Any strength training versus none: about 15 percent lower risk of death.", show: { k: "big", value: 15, suffix: "%", label: "lower risk of death (any vs none)", icon: "heart" } },
      { say: "The lowest risk sat around 40 minutes a week. Not hours.", show: { k: "big", value: 40, suffix: " min/week", label: "lowest risk of death" } },
      { say: "Strength plus aerobic exercise together: about 40 percent lower risk than doing neither.", show: { k: "bars", items: [{ label: "Strength only", value: 15 }, { label: "Strength + aerobic", value: 40, hl: true }], unit: "% lower risk" } },
      { say: "But these are observational studies. People who lift differ in many ways. Certainty was rated very low.", show: { k: "catch", text: "Linked with, not proven to cause. Certainty: very low." } },
    ],
  },
  {
    id: "r08-steps", kind: "made", topic: "research", group: "rl-8", title: "Do you really need 10,000 steps?",
    from: "Research Lab · Day 8", href: "/research/day/8",
    source: { label: "Paluch 2022, Lancet Public Health · PMID 35247352", url: pm("35247352") },
    scenes: [
      { say: "Ten thousand steps. Where does the benefit actually stop? 15 cohorts, 47,471 adults, followed for about seven years.", show: { k: "big", value: 47471, label: "adults · 15 cohorts", icon: "steps" } },
      { say: "Compared with the lowest group, the highest step group had about half the risk of death.", show: { k: "bars", items: [{ label: "3,553 steps", value: 100, note: "reference" }, { label: "5,801", value: 60 }, { label: "7,842", value: 55 }, { label: "10,901", value: 47, hl: true }], unit: "relative risk", max: 100 } },
      { say: "For people over 60, the benefit levelled off around 6,000 to 8,000 steps. Under 60, around 8,000 to 10,000.", show: { k: "versus", left: { label: "Age 60+", value: "6–8k", sub: "steps/day" }, right: { label: "Under 60", value: "8–10k", sub: "steps/day" } } },
      { say: "Remember: this is observational. Sicker people walk less, which can make walking look better than it is.", show: { k: "catch", text: "Observational: illness can lower steps and raise risk at once." } },
    ],
    check: {
      q: "Paluch 2022: for adults under 60, where did the benefit level off?",
      options: [
        { text: "Around 8,000 to 10,000 steps a day", why: "Right. For age 60+, it was around 6,000 to 8,000." },
        { text: "Around 6,000 to 8,000 steps a day", why: "That was the range for adults aged 60 and over." },
        { text: "It kept falling past 12,000 steps a day", why: "The curve flattened; it didn't keep dropping." },
      ],
      answer: 0,
    },
  },
  {
    id: "r09-prisma", kind: "made", topic: "research", group: "rl-9", title: "The 27-point checklist behind every good review",
    from: "Research Lab · Day 9", href: "/research/day/9",
    source: { label: "Page 2021, PRISMA 2020, BMJ · PMID 33782057", url: pm("33782057") },
    scenes: [
      { say: "How do you know a systematic review told you everything? There's a checklist: PRISMA.", show: { k: "title", text: "PRISMA 2020", sub: "the reporting checklist", icon: "check" } },
      { say: "27 items, in 7 sections. From how they searched, to how sure they are.", show: { k: "big", value: 27, label: "items · 7 sections", icon: "scroll" } },
      { say: "The 2020 update added: how certain the evidence is, competing interests, and whether data and code are shared.", show: { k: "list", items: ["Certainty of evidence", "Competing interests", "Data & code available", "Full search for every source"] } },
      { say: "Next time you read a review, look for the PRISMA flow diagram. If it's missing, ask why.", show: { k: "catch", text: "No flow diagram? Be careful." } },
    ],
  },
  {
    id: "r10-backpain", kind: "made", topic: "research", group: "rl-10", title: "Exercise for long-term back pain",
    from: "Research Lab · Day 10", href: "/research/day/10",
    source: { label: "Hayden 2021, Cochrane Review · PMID 34580864", url: pm("34580864") },
    scenes: [
      { say: "Back pain for more than 12 weeks. 249 trials, over 24,000 adults. Does exercise help?", show: { k: "big", value: 249, label: "trials · 24,486 adults", icon: "back" } },
      { say: "Against no treatment or usual care, pain dropped about 15 points on a 0 to 100 scale. Just enough to matter.", show: { k: "big", value: 15.2, decimals: 1, prefix: "−", suffix: " pts", label: "pain, 0–100 (meets the 15-point mark)" } },
      { say: "Function improved less: about 7 points, below the 10 points that patients usually notice.", show: { k: "bars", items: [{ label: "Pain", value: 15.2, hl: true, note: "mark: 15" }, { label: "Function", value: 6.8, note: "mark: 10" }], unit: "points better" } },
      { say: "Against other treatments, exercise was only a little better. Worth doing, but no miracle.", show: { k: "catch", text: "Helps pain. Less for function. Not magic." } },
    ],
  },
  {
    id: "r11-statins", kind: "made", topic: "research", group: "rl-11", title: "Is exercise as good as a statin?",
    from: "Research Lab · Day 11", href: "/research/day/11",
    source: { label: "Naci 2013, BMJ · PMID 24473061", url: pm("24473061") },
    scenes: [
      { say: "For people with heart disease, is exercise as good as a statin? A famous 2013 study compared them.", show: { k: "title", text: "Exercise vs statins", sub: "after heart disease", icon: "heart" } },
      { say: "Exercise versus statins: odds ratio 1.08. No clear difference in deaths.", show: { k: "big", value: 1.08, decimals: 2, prefix: "OR ", label: "exercise vs statins (0.90 to 1.30)" } },
      { say: "But look at what's behind it. Drugs: hundreds of trials. Exercise: just 57 trials in the whole analysis.", show: { k: "versus", left: { label: "All trials", value: "305" }, right: { label: "Exercise trials", value: "57" } } },
      { say: "No clear difference isn't the same as equal. It can mean: not enough evidence to tell.", show: { k: "catch", text: "\"No difference found\" can just mean \"too little data\"." } },
    ],
    check: {
      q: "Naci 2013 found no clear difference between exercise and statins. Why be careful?",
      options: [
        { text: "Few exercise trials, so a difference could be missed", why: "Right: only 57 exercise trials, so the comparison is thin." },
        { text: "Statins did a bit better, though not significantly", why: "The estimates went both ways by condition; the real issue is that so few exercise trials existed that a difference could be missed." },
        { text: "Exercise matched statins, so either can be chosen", why: "No clear difference isn't equality. With few exercise trials, the intervals were too wide to call them equal." },
      ],
      answer: 0,
    },
  },
  {
    id: "r12-bp", kind: "made", topic: "research", group: "rl-12", title: "The exercise that lowers blood pressure most",
    from: "Research Lab · Day 12", href: "/research/day/12",
    source: { label: "Edwards 2023, Br J Sports Med · PMID 37491419", url: pm("37491419") },
    scenes: [
      { say: "270 trials. Which kind of exercise lowers resting blood pressure the most?", show: { k: "big", value: 270, label: "trials · 15,827 people", icon: "gauge" } },
      { say: "Surprise winner: isometric exercise. Holding still under load, like a wall squat or a handgrip.", show: { k: "words", text: "Isometric: hold still under load.", icon: "dumbbell" } },
      { say: "Top pressure dropped about 8 points with isometrics, versus 4 to 6 for the others.", show: { k: "bars", items: [{ label: "Isometric", value: 8.24, hl: true }, { label: "Combined", value: 6.04 }, { label: "Resistance", value: 4.55 }, { label: "Aerobic", value: 4.49 }, { label: "HIIT", value: 4.08 }], unit: "mmHg systolic" } },
      { say: "But isometrics had only 24 results behind them. Aerobic had 182. The winner has the thinnest evidence.", show: { k: "catch", text: "Top ranked, least studied. Handle with care." } },
    ],
    note: "Education only. Talk to your doctor before changing blood-pressure treatment.",
  },

  // ── Bloodwork ─────────────────────────────────────────────
  {
    id: "b01-vldl", kind: "made", topic: "bloodwork", group: "bw-lipids", title: "Your VLDL number isn't measured",
    from: "Bloodwork · Unit 1", href: "/bloodwork",
    source: { label: "Bloodwork Unit 1 (Friedewald formula)" }, note: LABS,
    scenes: [
      { say: "Look at your lipid report. There's a line called VLDL. Here's a secret: the lab didn't measure it.", show: { k: "title", text: "VLDL cholesterol", sub: "measured… or not?", icon: "tube" } },
      { say: "On almost every Indian report, VLDL is just your triglycerides divided by five.", show: { k: "formula", lines: ["VLDL = TG ÷ 5"] } },
      { say: "Triglycerides 150? VLDL comes out at 30. Every time.", show: { k: "formula", lines: ["TG 150", "150 ÷ 5"], result: "VLDL = 30" } },
      { say: "So VLDL adds nothing new. Read your triglycerides instead.", show: { k: "catch", text: "VLDL = a guess from TG. No new information." } },
    ],
  },
  {
    id: "b02-ldl", kind: "made", topic: "bloodwork", group: "bw-lipids", title: "How labs work out your LDL",
    from: "Bloodwork · Unit 1", href: "/bloodwork",
    source: { label: "Bloodwork Unit 1 (Friedewald; 2026 ACC/AHA guideline)" }, note: LABS,
    scenes: [
      { say: "Most labs in India don't measure LDL either. They calculate it, with a formula from 1972.", show: { k: "title", text: "LDL: calculated", sub: "the Friedewald formula", icon: "lab" } },
      { say: "LDL equals total cholesterol, minus HDL, minus triglycerides divided by five.", show: { k: "formula", lines: ["LDL = Total − HDL − TG ÷ 5"] } },
      { say: "Total 200, HDL 50, triglycerides 150. 200 minus 50 minus 30. LDL is 120.", show: { k: "formula", lines: ["200 − 50 − (150 ÷ 5)", "200 − 50 − 30"], result: "LDL = 120" } },
      { say: "The formula breaks when triglycerides are 400 or more. Then read non-HDL or ApoB instead.", show: { k: "catch", text: "TG 400+? The calculated LDL can't be trusted." } },
    ],
    check: {
      q: "Total 220, HDL 40, TG 200. What's the Friedewald LDL?",
      options: [
        { text: "140", why: "Right: 220 − 40 − (200 ÷ 5) = 220 − 40 − 40 = 140." },
        { text: "180", why: "That's total minus HDL: the non-HDL number, not LDL." },
        { text: "100", why: "That takes off TG ÷ 5 twice; the formula takes it off once." },
      ],
      answer: 0,
    },
  },
  {
    id: "b03-ratio", kind: "made", topic: "bloodwork", group: "bw-ratio", title: "The cholesterol ratio that fooled you",
    from: "Bloodwork · Unit 1", href: "/bloodwork",
    source: { label: "Bloodwork Unit 1 (2026 ACC/AHA non-HDL goal)" }, note: LABS,
    scenes: [
      { say: "Total cholesterol 300. HDL 75. The ratio is 4. Looks fine. It isn't.", show: { k: "formula", lines: ["Total 300 ÷ HDL 75"], result: "Ratio = 4 (looks OK)" } },
      { say: "Work out non-HDL: total minus HDL. 300 minus 75 is 225.", show: { k: "big", value: 225, label: "non-HDL cholesterol, mg/dL", icon: "tube" } },
      { say: "The 2026 American guideline goal for most adults is under 130. 225 is far above it.", show: { k: "bars", items: [{ label: "Your non-HDL", value: 225, hl: true }, { label: "Goal", value: 130 }], unit: "mg/dL" } },
      { say: "A ratio hides the actual levels. Read the numbers, not the ratio.", show: { k: "catch", text: "Ratios hide levels. Check non-HDL." } },
    ],
  },
  {
    id: "b04-sgpt", kind: "made", topic: "bloodwork", group: "bw-liver", title: "SGPT, SGOT… and your workout",
    from: "Bloodwork · Unit 0", href: "/bloodwork",
    source: { label: "Bloodwork Unit 0 (liver enzyme names)" }, note: LABS,
    scenes: [
      { say: "Your report says SGPT and SGOT. These are old names.", show: { k: "versus", left: { label: "SGPT", value: "ALT" }, right: { label: "SGOT", value: "AST" } } },
      { say: "ALT is found mainly inside liver cells. AST is in the liver too, but also in muscle.", show: { k: "list", items: ["ALT: mainly liver", "AST: liver and muscle", "GGT: liver, often raised by alcohol"], icon: "drop" } },
      { say: "So a hard training session can push AST up, without anything being wrong with your liver.", show: { k: "words", text: "Hard training can raise AST.", icon: "dumbbell" } },
      { say: "Tell the doctor about recent heavy training before reading a high AST.", show: { k: "catch", text: "Mention your last hard workout when you test." } },
    ],
  },
  {
    id: "b05-glucose-tube", kind: "made", topic: "bloodwork", group: "bw-tube", title: "Why glucose goes in the grey tube",
    from: "Bloodwork · Unit 0", href: "/bloodwork",
    source: { label: "Bloodwork Unit 0 (sample tubes)" }, note: LABS,
    scenes: [
      { say: "Your blood sugar can drop after it leaves your body. Sitting in a tube.", show: { k: "title", text: "Glucose that falls in the tube", icon: "tube" } },
      { say: "Blood cells keep eating glucose for hours. A delayed sample reads lower than you really are.", show: { k: "words", text: "Cells keep using glucose in the tube.", icon: "drop" } },
      { say: "That's why glucose goes in a grey-top tube, with fluoride, which stops the cells using it.", show: { k: "list", items: ["Grey top", "Fluoride", "Glucose stays put"], icon: "check" } },
      { say: "If a sugar result looks oddly low, ask how the sample was collected.", show: { k: "catch", text: "Oddly low sugar? Check the tube and the delay." } },
    ],
  },
  {
    id: "b06-ferritin", kind: "made", topic: "bloodwork", group: "bw-ferritin", title: "Ferritin rises when you're unwell",
    from: "Bloodwork · Unit 0", href: "/bloodwork",
    source: { label: "Bloodwork Unit 0 (timing of tests)" }, note: LABS,
    scenes: [
      { say: "Ferritin tells you about your iron stores. Mostly.", show: { k: "title", text: "Ferritin", sub: "iron stores… usually", icon: "drop" } },
      { say: "But it also rises with inflammation. A cold, an injury, an infection, and ferritin goes up even if your iron hasn't.", show: { k: "words", text: "Inflammation pushes ferritin up.", icon: "flame" } },
      { say: "Infections also raise hs-CRP and ESR, and can lower cholesterol for a while.", show: { k: "list", items: ["Ferritin ↑", "hsCRP ↑", "ESR ↑", "Cholesterol ↓ (for a while)"] } },
      { say: "So test when you've been well for about two weeks.", show: { k: "big", value: 2, suffix: " weeks", label: "well before routine tests" } },
    ],
  },
  {
    id: "b07-nabl", kind: "made", topic: "bloodwork", group: "bw-nabl", title: "The star on your lab report",
    from: "Bloodwork · Unit 0", href: "/bloodwork",
    source: { label: "Bloodwork Unit 0 (NABL, ISO 15189)" }, note: LABS,
    scenes: [
      { say: "Some tests on your report have a small star. Read the footnote.", show: { k: "title", text: "Tests marked *", icon: "scroll" } },
      { say: "NABL accredits labs to ISO 15189. But test by test, not the whole lab.", show: { k: "words", text: "NABL checks labs test by test.", icon: "check" } },
      { say: "A starred test is outside the lab's accredited scope. It may be fine. It just hasn't been checked to that standard there.", show: { k: "catch", text: "* = not in the NABL scope at this lab." } },
    ],
  },

  // ── Bible ─────────────────────────────────────────────────
  {
    id: "e01-hevel", kind: "made", topic: "bible", group: "bb-eccl", title: "The word behind \"vanity\"",
    from: "Bible Study · Ecclesiastes 1–2", href: "/bible/ecclesiastes/1",
    source: { label: "BibleProject guide to Ecclesiastes", url: "https://bibleproject.com/guides/book-of-ecclesiastes/" },
    scenes: [
      { say: "Vanity of vanities, all is vanity. But the Hebrew word isn't about pride.", show: { k: "title", text: "\"Vanity of vanities\"", sub: "Ecclesiastes 1:2", icon: "book" } },
      { say: "The word is hevel. Breath. Vapour. Like your breath on a cold morning: real, but you can't hold it.", show: { k: "words", text: "הֶבֶל · hevel · breath, vapour" } },
      { say: "Ecclesiastes uses it 38 times.", show: { k: "big", value: 38, label: "times in Ecclesiastes", icon: "scroll" } },
      { say: "And in Genesis, Abel's name in Hebrew is Hevel. The first life in the Bible that ended like a breath.", show: { k: "catch", text: "Abel = Hevel. A life like a breath." } },
    ],
  },
  {
    id: "e02-hemingway", kind: "made", topic: "bible", group: "bb-eccl", title: "Hemingway borrowed this verse",
    from: "Bible Study · Ecclesiastes 1–2", href: "/bible/ecclesiastes/1",
    source: { label: "Bible Study Day 1, Ecclesiastes 1:4–7" },
    scenes: [
      { say: "The sun also rises, and the sun goes down, and hurries to its place where it rises.", show: { k: "title", text: "Ecclesiastes 1:5", icon: "book" } },
      { say: "Hemingway took the title of his first novel, The Sun Also Rises, from this verse.", show: { k: "words", text: "The Sun Also Rises · 1926" } },
      { say: "He printed verses 4 to 7 at the front: generations come and go, the earth stays, the rivers run to a sea that's never full.", show: { k: "list", items: ["Generations go", "The sun circles", "The wind returns", "The sea is never full"] } },
      { say: "Qohelet's point: everything moves, nothing arrives. Read chapter 1 again with that in mind.", show: { k: "catch", text: "Everything moves. Nothing arrives." } },
    ],
  },
];
