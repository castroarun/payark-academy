import type { PaperStudy, TreeNode } from "../types";
import { PMC8978023 } from "../papertext/PMC8978023";

// Day 6, Nunes et al. 2022 (J Cachexia Sarcopenia Muscle, PMC8978023), paper + study, built 27 Dec 2026.
// Every number below is copied from the paper's text or its Table 2 (read from the PMC XML on 27 Dec 2026).
// Where the paper contradicts itself, the study says so instead of picking one silently.
// Licence CC BY-NC-ND 4.0: the paper's paragraphs are shown word for word; repeats are left out whole, never trimmed.

const S = (smd: string, lo: string, hi: string) => `SMD ${smd} · 95% CI ${lo} to ${hi}`;
/** Short form for small boxes deep in a tree */
const C = (smd: string, lo: string, hi: string) => `${smd} (${lo} to ${hi})`;

const LBM_TREE: TreeNode = {
  title: "All trials", stat: S("0.22", "0.15", "0.29"), sub: "66 trials (93 groups) · P < 0.01 · I² 7% · moderate certainty", tone: "sig",
  split: "split by exercise",
  children: [
    { title: "With resistance exercise", stat: S("0.22", "0.14", "0.30"), sub: "62 trials · P < 0.01 · moderate certainty", tone: "sig" },
    { title: "Protein only, no exercise", stat: S("0.21", "−0.15", "0.58"), sub: "6 trials · P = 0.38 · low certainty", tone: "ns" },
  ],
};

const LBM_SUB_TREE: TreeNode = {
  title: "Trials with resistance exercise", stat: S("0.22", "0.14", "0.30"), sub: "62 trials", tone: "sig",
  split: "split by age (difference between ages: P > 0.05)",
  children: [
    { title: "Under 65", stat: S("0.25", "0.16", "0.35"), sub: "48 trials · P < 0.01", tone: "sig" },
    { title: "65 and over", stat: S("0.13", "−0.00", "0.28"), sub: "14 trials · P = 0.06", tone: "ns" },
  ],
};

const LBM_DOSE_TREE: TreeNode = {
  title: "Exercise trials that report daily protein", stat: S("0.19", "0.11", "0.28"), sub: "51 trials · P < 0.01 · moderate certainty", tone: "sig",
  split: "split by total protein per kg a day",
  children: [
    { title: "Under 1.2 g", stat: S("−0.14", "−0.56", "0.27"), sub: "4 trials · P = 0.35", tone: "ns" },
    {
      title: "1.2–1.59 g", stat: S("0.17", "0.06", "0.28"), sub: "24 trials · P < 0.01", tone: "sig", split: "by age",
      children: [
        { title: "Under 65", stat: C("0.15", "−0.02", "0.31"), sub: "15 trials · P = 0.07", tone: "ns" },
        { title: "65 and over", stat: C("0.20", "0.02", "0.37"), sub: "9 trials · P = 0.03 · not significant without Nakayama", tone: "sig" },
      ],
    },
    {
      title: "1.6 g or more", stat: S("0.30", "0.17", "0.43"), sub: "23 trials · P < 0.01 · moderate certainty", tone: "sig", split: "by age",
      children: [
        { title: "Under 65", stat: C("0.30", "0.17", "0.43"), sub: "all 23 trials", tone: "sig" },
        { title: "65 and over", stat: "no trials", sub: "not yet tested", tone: "base" },
      ],
    },
  ],
};

export const DAY06_STUDY: PaperStudy = {
  text: PMC8978023,
  repeats: [
    { para: "p24", repeats: "Results (p17–p23) and the strengths in p30" },
    { para: "p32", repeats: "Results (p17–p23), p26 and p30" },
  ],
  blocks: [
    {
      paras: ["p0"], tag: "Background", title: "Why ask this question",
      points: `- **Skeletal muscle** is the main part of **lean body mass (LBM)**.
- Less muscle and weaker muscle are linked to **chronic disease**, poorer **quality of life**, **sarcopenia**, disability, **fractures** and **frailty**.
- The two main non-drug levers for muscle: **eating protein** and **resistance exercise (RE)**, i.e. weight training.
- Two open questions the paper takes on:
- 1) the **best daily protein intake** for gaining or keeping muscle;
- 2) does extra protein help people who **don't** do resistance exercise?`,
    },
    {
      paras: ["p1"], tag: "Background", title: "How much protein the guidelines say", marks: ["0.8–0.9 g protein/kg", "1.2–1.6 g/kg"],
      points: `- Official advice is about **0.8–0.9 g of protein per kg of body weight a day**, set to keep **nitrogen balance** (no net protein loss) in about **98%** of people.
- The same number for **every adult**, whatever the age or sex.
- Some experts suggest **1.2–1.6 g/kg/day** for better muscle gain or upkeep.`,
      visual: {
        kind: "scale", unit: "g protein per kg body weight per day", min: 0.6, max: 2.0,
        marks: [{ at: 0.8, label: "US/Canada RDA 0.8" }, { at: 0.83, label: "WHO/FAO and EFSA 0.83", strong: true }],
        bands: [{ from: 1.2, to: 1.6, label: "suggested for better muscle" }],
      },
    },
    {
      paras: ["p2"], tag: "Background", title: "What was wrong with earlier reviews",
      points: `- Earlier meta-analyses **mixed different people**: weight-loss diets, **obese** people, people with illness, **sarcopenia** or **frailty**, and supplements with many ingredients.
- That makes their answers **hard to apply** to a healthy person.
- Protein **without** resistance exercise was rarely studied on its own.`,
    },
    {
      paras: ["p3"], tag: "Aim", title: "The question, in PICO", marks: ["healthy adult subjects", "additional dietary protein", "independent of RE and age", "dose–response effect"],
      visual: {
        kind: "table", head: ["", "This review"],
        rows: [
          ["P · people", "Healthy adults, free of conditions that change how muscle protein is built or broken down"],
          ["I · intervention", "Extra protein, above what they usually eat"],
          ["C · comparison", "Placebo or control group"],
          ["O · outcomes", "Lean body mass, strength, physical/functional tests"],
          ["Also asked", "Does it work without resistance exercise? Does age matter? Is there a dose–response?"],
        ],
      },
      points: `- **Their guess (hypothesis):** extra protein improves all outcomes, at any age, with or without exercise, maybe more with more protein.`,
    },
    {
      paras: ["p4"], tag: "Method", title: "The plan was registered first",
      points: `- Followed the **Cochrane Handbook** and **PRISMA** (the reporting checklist for reviews).
- The plan was written down and **registered on PROSPERO (CRD42020159001)** **before** searching or analysing.
- **Why it matters:** a fixed plan makes it harder to change the method after seeing the results.`,
    },
    {
      paras: ["p5"], tag: "Method", title: "Who was let in", marks: ["weight loss diet protocols", "obese", "diagnosed or self-reported disease", "creatine", "No restrictions were imposed"],
      visual: {
        kind: "table", head: ["In", "Out"],
        rows: [
          ["Healthy men and women, 18+, trained or untrained", "Weight-loss diets"],
          ["Any extra-protein dose, any length", "Obese people (obesity blunts muscle protein building after food and exercise)"],
          ["A trial testing other supplements, but only its protein-vs-control groups", "Any diagnosed or self-reported disease"],
          ["", "Other active ingredients: creatine, phosphatidic acid, omega-3, anabolic steroids, HMB"],
        ],
      },
    },
    {
      paras: ["p6"], tag: "Method", title: "How they searched",
      points: `- Searched **4 databases** (Medline, Embase, CINAHL, Web of Science) up to **September 2020**.
- Two searches: protein **alone**, and protein **with** resistance exercise.
- Limits: adults, humans, **English only**, no diseases.
- **Three reviewers** screened titles and abstracts **independently**, then settled disagreements together.
- Abstracts and conference talks were **not** included.
- **Watch:** "English only" can miss trials published in other languages.`,
    },
    {
      paras: ["p7"], tag: "Method", title: "What they pulled out of each trial",
      points: `- **"Muscle" outcome** = any of: muscle mass, whole-body lean mass, LBM, fat-free mass, bone- and fat-free lean soft tissue.
- **Measured by:** DXA scan, underwater weighing, bioimpedance (BIA), skinfolds or BodPod. These differ a lot in accuracy.
- **Strength:** 1–3 rep max or isometric tests; **bench/chest press** for upper body; **leg press, squat, leg extension, leg curl** for lower body.
- **Function:** timed up-and-go, chair stands, gait speed, balance, stair climb, walking tests.
- **Watch:** data were **not** extracted independently (one person extracted, a second checked); authors were **not contacted** for missing data; some numbers were **read off graphs** (WebPlotDigitizer).`,
    },
    {
      paras: ["p8"], tag: "Jargon", title: "How they judged quality", marks: ["Cochrane Collaboration risk-of-bias tool", "Cochrane's Q", "GRADE", "Funnel plots", "publication bias", "remove 1"],
      visual: {
        kind: "table", head: ["Tool", "What it checks", "Their rule"],
        rows: [
          ["Cochrane risk-of-bias", "Was each trial fair? Randomisation, hiding who got what, drop-outs, selective reporting", "No randomisation or blinding details = high risk"],
          ["Cochran's Q and I²", "Do the trials disagree more than chance would explain?", "I² 30–60% moderate · 60–90% substantial"],
          ["GRADE", "How sure can we be of each answer?", "High · moderate · low · very low"],
          ["Funnel plots", "Are small negative trials missing (publication bias)?", "Checked by eye"],
          ["'Remove 1' sensitivity", "Does one trial drive the result?", "For outliers with 3+ high-risk domains"],
        ],
      },
    },
    {
      paras: ["p9", "p10"], tag: "Jargon", title: "SMD: the effect size used throughout", marks: ["standardized mean difference (SMD)", "Hedge's g", "0.2–0.5, 0.5–0.8, and >0.8"],
      points: `- Trials measured "muscle" and "strength" in **different ways and units**, so results were **standardised** before pooling: the **standardised mean difference (SMD)**, using **Hedges' g**.
- SMD = how far apart the two groups ended, in units of **standard deviation**. No kilograms.
- Their size rule: **0.2–0.5 small**, **0.5–0.8 medium**, **above 0.8 large**.
- Each trial's **change from start to end** was used. Where the spread of change was missing it was **estimated**, using a correlation of **0.8** (the trials they could check ranged **0.7–0.9**).
- For timed tests, **faster = better**, so signs were flipped so a positive SMD always means "better".`,
      visual: {
        kind: "scale", unit: "SMD (effect size)", min: 0, max: 1.0,
        marks: [{ at: 0.22, label: "this paper's main result 0.22", strong: true }],
        bands: [{ from: 0.2, to: 0.5, label: "small" }, { from: 0.5, to: 0.8, label: "medium" }, { from: 0.8, to: 1.0, label: "large" }],
      },
    },
    {
      paras: ["p11"], tag: "Method", title: "Three-level model and meta-regression", marks: ["three-level meta-analytic approach", "dependency between effect sizes", "meta-regression", "<65 vs. ≥65", "continuous as g/kg/day"],
      points: `- Some trials gave **several results** (two protein groups against one control, or several strength tests).
- A **three-level random-effects model** groups those results inside their trial, so one trial **isn't counted as several**.
- **Meta-regression** then asks whether the effect changes with:
- resistance exercise **yes / no**;
- age **under 65 vs 65+**;
- protein intake, as a **number (g/kg/day)** or in **bands: under 1.2, 1.2–1.59, 1.6+**.`,
    },
    {
      paras: ["p12"], tag: "Method", title: "From 23,757 records to 74 trials", marks: ["23 757 records", "164 studies", "74 RCT"],
      visual: {
        kind: "funnel",
        steps: [
          { n: "23,757", label: "records found in 4 databases" },
          { n: "164", label: "read in full after removing duplicates and misfits" },
          { n: "74", label: "randomised controlled trials included" },
          { n: "66", label: "of those measured lean body mass (from p14)" },
        ],
      },
    },
    {
      paras: ["p13"], tag: "Context", title: "What the trials looked like", marks: ["baseline protein ingestion was at least 1.2", "19 to 85 years", "6 to 108 weeks", "5 to 100 g/day", "blend of proteins", "plant-based"],
      points: `- **Protein eaten** in the protein groups: **1 to 4.4 g/kg/day** (33% of trials at 1.2–1.59, 54% at 1.6+). Control groups: **0.8 to 2.3**.
- **Key point:** in about **80%** of trials people **already ate at least 1.2 g/kg/day** before the study. That's well above the 0.8 guideline.
- **Ages** 19 to 85. **Length** 6 to 108 weeks, mostly (**76%**) **8–12 weeks**.
- **Extra protein given:** 5 to 100 g a day (56% gave 10–30 g; 28% gave 31–50 g).
- Sources: **6** trials used **blends**, **9** used **plant protein** (mostly soy); the rest animal protein.`,
      visual: {
        kind: "scale", unit: "g protein per kg per day", min: 0.6, max: 2.0,
        marks: [{ at: 0.83, label: "guideline ≈ 0.8" }, { at: 1.2, label: "80% of trials already here at baseline", strong: true }],
        bands: [{ from: 1.2, to: 1.59, label: "33% of trials" }, { from: 1.6, to: 2.0, label: "54% of trials (1.6+)" }],
      },
    },
    {
      paras: ["p14"], tag: "Context", title: "How many trials for each outcome",
      visual: {
        kind: "table", head: ["Outcome", "Trials", "People", "Without exercise"],
        rows: [
          ["Lean body mass", "66", "2,665", "6"],
          ["Lower-body strength", "50", "2,283", "3 (p21 says 4)"],
          ["Bench press", "34", "1,049", "1"],
          ["Handgrip", "10", "612", "see p28"],
          ["Physical / functional tests", "15", "1,173", "4 (11 of 15 used exercise)"],
        ],
      },
      points: `- Typical length about **12 weeks**; one trial ran **108 weeks**.
- **Watch:** the counts don't always agree inside the paper. Lower-body trials without exercise are "three" here but "four" in p21. For handgrip, this paragraph says **four** trials used exercise, while p28 says **five** did **not**.`,
    },
    {
      paras: ["p15"], tag: "Caveat", title: "Where the trials were weak", marks: ["six studies", "Seventeen studies", "performance bias", "Fourteen studies", "detection bias", "attrition bias", "reporting bias"],
      visual: {
        kind: "table", head: ["Kind of bias", "High risk", "Unclear"],
        rows: [
          ["Selection (randomisation / allocation)", "6 high or unclear", ""],
          ["Performance (people or staff knew who got protein)", "17", "9 (single-blind)"],
          ["Detection (testers knew)", "14", "11"],
          ["Attrition (drop-outs)", "", "21"],
          ["Reporting", "", "11"],
        ],
      },
      points: `- **The weak spot is blinding.** The authors note that blinding is hard in diet trials.`,
    },
    {
      paras: ["p16"], tag: "Jargon", title: "Do the trials agree? (heterogeneity)",
      points: `- **I²** = how much of the spread between trials is real disagreement, not chance.
- **Lean body mass:** low (I² **≤ 25%**): the trials mostly agree.
- **Bench press:** moderate (**43%**); in under-65s higher (**55%**).
- **Lower-body strength:** moderate (**52.8%**).
- **Handgrip:** **0%**. **Physical tests:** **46.4–58%**.`,
      visual: {
        kind: "scale", unit: "I² (%)", min: 0, max: 100,
        marks: [{ at: 7, label: "LBM 7" }, { at: 43, label: "bench 43" }, { at: 52.8, label: "lower body 52.8", strong: true }],
        bands: [{ from: 30, to: 60, label: "moderate" }, { from: 60, to: 90, label: "substantial" }],
      },
    },
    {
      paras: ["p17"], tag: "Main result", title: "Main result: lean body mass", marks: ["SMD = 0.22", "n = 6 studies"],
      visual: { kind: "tree", root: LBM_TREE, legend: true },
      points: `- In real terms: protein groups gained about **1.3–1.4 kg** of lean mass, control groups about **0.8 kg**: a difference of about **0.5–0.7 kg**.
- **"Probably"** in the first sentence is GRADE language for **moderate certainty**.
- Only **6** trials tested protein **without** exercise, so the rest of the analysis uses **exercise trials only**.
- **Watch:** the overall interval is **0.15 to 0.30** in the text but **0.15 to 0.29** in Table 2.`,
    },
    {
      paras: ["p18"], tag: "Subgroup", title: "Age and protein dose", marks: ["Nakayama et al.", "1.2–1.59 g/kg/day", "1.6 g/kg/day or higher", "no studies"],
      visual: { kind: "tree", root: LBM_SUB_TREE },
      visual2: { kind: "tree", root: LBM_DOSE_TREE, legend: true },
      points: `- **Younger** people show a clear effect; in **65+** it's small and **not significant**. But the **difference between ages wasn't significant** either, so don't over-read it.
- **Older adults at 1.2–1.59 g:** the effect rests on **one trial (Nakayama)**. Remove it and the effect is no longer significant (**0.12, −0.08 to 0.32**).
- **Younger adults at 1.6 g+:** the clearest effect, **0.30**.
- **No trial** has tested **older adults at 1.6 g+** with exercise: a gap, not a "no".
- **Certainty:** low for the age split; moderate for 1.6 g+ in younger adults.`,
    },
    {
      paras: ["p19"], tag: "Subgroup", title: "Protein as a sliding scale", marks: ["continuous variable", "SMD = 0.14", "51 studies and 72 intervention groups", "no significant results"],
      visual: {
        kind: "table", head: ["Meta-regression (protein in g/kg/day)", "SMD (95% CI)", "Trials / groups", "P"],
        rows: [
          ["Exercise trials", "0.14 (0.00 to 0.27)", "51 / 72", "0.04"],
          ["All trials reporting protein", "0.13 (−0.00 to 0.26)", "55 / 77", "0.06"],
        ],
      },
      points: `- **Read it as:** more daily protein went with **slightly** more lean mass in exercise trials, **only just** significant (the interval touches 0.00).
- Across all trials it **isn't** significant.
- **Note:** the paper's first sentence here is cut short in the original text ("in studies using significant…"); Table 2 fills in the numbers.`,
    },
    {
      paras: ["p20"], tag: "Main result", title: "Bench press strength",
      visual: {
        kind: "tree", legend: true,
        root: {
          title: "All bench press trials", stat: S("0.20", "0.06", "0.34"), sub: "34 trials · low certainty · 33 of 34 used exercise", tone: "sig", split: "subgroups",
          children: [
            { title: "Under 65", stat: S("0.18", "0.03", "0.33"), sub: "32 trials · low certainty", tone: "sig" },
            { title: "Reporting daily protein", stat: S("0.15", "0.02", "0.28"), sub: "31 trials · low certainty", tone: "sig" },
            { title: "By protein band", stat: "none significant", sub: "1.6 g+ turns significant without Vangsoe", tone: "ns" },
          ],
        },
      },
      points: `- **Only one** bench press trial was in **older** people.
- Protein as a sliding scale: **not significant**.
- **Certainty is low** throughout, so "may" is the right word.`,
    },
    {
      paras: ["p21"], tag: "Main result", title: "Lower-body strength",
      visual: {
        kind: "tree", legend: true,
        root: {
          title: "All lower-body trials", stat: S("0.20", "0.08", "0.33"), sub: "50 trials · low certainty", tone: "sig", split: "split by exercise and dose",
          children: [
            { title: "No exercise", stat: "not significant", sub: "4 trials", tone: "ns" },
            { title: "With exercise", stat: S("0.21", "0.08", "0.34"), sub: "47 trials · low certainty", tone: "sig" },
            { title: "1.6 g+ a day", stat: S("0.40", "0.23", "0.57"), sub: "20 trials · mainly younger · low certainty", tone: "sig" },
          ],
        },
      },
      visual2: {
        kind: "table", head: ["Meta-regression (protein in g/kg/day)", "SMD (95% CI)", "Trials / groups"],
        rows: [["All trials", "0.25 (0.05 to 0.45)", "45 / 60"], ["Exercise trials", "0.26 (0.05 to 0.47)", "41 / 56"]],
      },
      points: `- **Age:** the effect looked similar at any age, but in **older** adults it disappears when **Burke 2001** is removed (**0.16, −0.00 to 0.32**).
- **Biggest number in the paper:** **0.40** for lower-body strength at **1.6 g+**. Still **low certainty**.
- Here, more protein per kg went with **more** strength gain (the sliding-scale result is significant).`,
    },
    {
      paras: ["p22", "p23"], tag: "Main result", title: "Handgrip and everyday function",
      visual: {
        kind: "tree", legend: true,
        root: {
          title: "Other outcomes", tone: "base", split: "very low certainty for both",
          children: [
            { title: "Handgrip", stat: S("0.15", "−0.03", "0.32"), sub: "10 trials · not significant", tone: "ns" },
            { title: "Physical / functional tests", stat: S("0.15", "0.00", "0.29"), sub: "15 trials · 5 without exercise · 'very uncertain'", tone: "ns" },
          ],
        },
      },
      points: `- Function tests: the interval **touches zero**, and the authors call the evidence **very uncertain**.
- Sliding-scale analysis: **not significant** for either.`,
    },
    {
      paras: ["p25"], tag: "Context", title: "How this fits with earlier reviews", marks: ["Cermak et al.", "Tagawa et al.", "Wirth et al.", "Haaf et al.", "divergent inclusion criteria", "only six studies"],
      visual: {
        kind: "table", head: ["Earlier review", "Who", "Found"],
        rows: [
          ["Cermak", "young and old, with resistance-type training", "significant gain in muscle mass"],
          ["Tagawa", "19–81 years, with or without exercise", "significant gain in LBM"],
          ["Wirth", "18–55 and 55+", "significant gain in LBM"],
          ["Haaf", "non-frail adults over 50", "no effect, even with exercise"],
          ["Morton (this group, earlier)", "under 45 and 45+, healthy, with exercise", "significant gain in lean mass"],
        ],
      },
      points: `- **Why reviews disagree:** different rules on **who is let in** (multi-ingredient supplements, weight-loss diets, different age cut-offs).
- They hoped to add **protein-only** trials, but found **only 6**.`,
    },
    {
      paras: ["p26"], tag: "Caveat", title: "What the lean-mass result really means",
      points: `- **Older adults:** muscle answers food less well with age (**anabolic resistance**), so bigger protein doses per meal may be needed.
- The older-adult effect comes mainly from **Nakayama** (**n = 122**, large for this group). Without it, **exercise itself** may explain the gains.
- **Younger adults** gained only at **1.6 g/kg/day or more**.
- **Why the effect is small:** about **80%** of trials started with people **already eating 1.2 g/kg/day**, about **50% above** the guideline.
- **Big open question:** is the extra "lean mass" actually **muscle**? Strength rarely rises much, so it may not be all muscle.
- **Watch:** here the guidelines are given as **0.67–0.8** g/kg/day; in p1 they were **0.8–0.9 / 0.83**.`,
    },
    {
      paras: ["p27"], tag: "Context", title: "Strength: what other reviews say",
      points: `- Earlier reviews disagree on strength: **small effect** (this group's earlier review, Cermak) vs **no effect** (Wirth, Haaf).
- This review: a **small** effect on **lower-body** strength.
- It may need **1.6 g/kg/day or more**, which is **twice** the US RDA.`,
    },
    {
      paras: ["p28", "p29"], tag: "Context", title: "Handgrip and function: why they matter",
      points: `- **Handgrip** is linked to quality of life, total strength, bone density, fractures, falls, memory problems, mood and diet quality, especially in older people.
- But few trials measured it, so the effect of protein is **unclear**.
- **Function tests:** a small, marginal effect. That matches **Haaf** (no effect on walking speed or chair rise).
- **Liao** did find an effect, but in **older overweight or obese** people, with **many-ingredient** supplements, against **no intervention** at all. So **exercise** probably did the work there.`,
    },
    {
      paras: ["p30"], tag: "Strength", title: "What this review did well",
      points: `- **Healthy, non-obese adults only**, so illness or obesity doesn't muddy muscle turnover.
- **Protein only:** no multi-ingredient supplements.
- **Resistance exercise only**, when exercise was part of a trial.
- **GRADE** used, so "significant" results were still **downgraded** when the trials were weak.
- **Why they downgraded:** risk of bias (mostly **blinding**), **heterogeneity**, and **small groups** in some subgroups.
- Their message to future trials: plan better, and **blind** properly, even though that's hard with food.`,
    },
    {
      paras: ["p31"], tag: "Limitation", title: "Limits the authors admit",
      points: `- Trial protocols **varied a lot**, which explains some of the disagreement.
- **65 of 74** trials used **animal protein**, so the findings are mainly about **animal protein**.
- About **a quarter** of trials had a raised risk of bias from **poor blinding**, and that matters more in the small subgroups.
- **So:** some conclusions **could change** as better-blinded trials come in.`,
    },
    {
      paras: ["p33", "p34"], tag: "Money", title: "Who paid, and who has ties",
      points: `- **Funding:** a grant from **ILSI Europe** (International Life Sciences Institute) to Stuart Phillips.
- **Ties:** Phillips has received honoraria or travel money from the **US National Dairy Council**, the **National Cattlemen's Beef Association** and the **US Dairy Export Council**, holds a patent, and advises a sports-drink brand.
- Three authors are **employees** of **Abbott Nutrition**, **International Flavors & Fragrances** and **Givaudan**; others received money from Abbott, Nutricia, Fresenius-Kabi and Ajinomoto.
- **Read it as:** industry links don't make the numbers wrong, but they're a reason to check that the **conclusions stay as modest as the data**. Here they mostly do: "small", "probably", "low certainty".`,
    },
  ],
};
