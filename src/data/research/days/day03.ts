import type { DayMaterial } from "../types";

// Day 3: Morton et al. 2018, protein supplementation and resistance training (BJSM). PMID 28698222.
// Written from the full text (PMC5867436), read 2026-12-04.

export const DAY03: DayMaterial = {
  day: 3,
  pmid: "28698222",
  brief: [
    {
      heading: "Why this paper",
      body: "It's the source of the \"1.6 g of protein per kg per day\" figure you'll hear from every coach, and one of the most-cited papers in sports nutrition. It's also a clean first meta-analysis: one question, randomised trials only, clear forest plots.",
    },
    {
      heading: "The methods idea: reading a forest plot, and meta-regression",
      body: "A **forest plot** shows each trial's result (square), its uncertainty (line) and its weight (square size), with the pooled result as a diamond. **Meta-regression** asks whether the effect changes with a study-level feature such as average age. Remember: that compares *studies*, not people, so it's closer to observational evidence than to a trial.",
    },
    {
      heading: "What to look for",
      body: "- How big the extra gain from protein is, compared with the gain from training itself.\n- How sure the 1.6 g/kg figure is: find its confidence interval and its p-value.\n- Who was in the trials, and how many were older or trained.\n- What was removed from the analysis, and what happened when it was put back.\n- Competing interests.",
    },
  ],
  passes: {
    pass1: ["Abstract, Figures 2 and 3 (forest plots), Figure 5 (the break point).", "Write PICO from the abstract."],
    pass2: ["Methods: inclusion criteria, how risk of bias was handled, which covariates were chosen in advance.", "Results: the pooled differences for strength and fat-free mass; the trained vs untrained subgroups; the break point and its p-value."],
    pass3: ["Discussion: how big is +2.49 kg on 1RM next to the average gain from training?", "Limitations, and the competing-interests statement at the end."],
  },
  keyNumbers: [
    { label: "Studies / people", value: "49 RCTs, 1,863 participants (mean age 35), 6–52 weeks" },
    { label: "Fat-free mass", value: "+0.30 kg (95% CI 0.09 to 0.52) with protein" },
    { label: "1RM strength", value: "+2.49 kg (0.64 to 4.33), against an average +27 kg from training" },
    { label: "Trained vs untrained (FFM)", value: "+1.05 kg (trained, few studies) vs +0.15 kg (untrained, CI crosses 0)" },
    { label: "Break point", value: "1.62 g/kg/day (95% CI 1.03 to 2.20), p = 0.079" },
  ],
  appraisal: [
    {
      heading: "PICO",
      body: "- **P:** healthy adults, not dieting, doing resistance training at least twice a week (mostly young and untrained; 13 studies in people over 45).\n- **I:** a protein supplement (whey, milk, soy, blends, some whole food) with training for 6 weeks or more.\n- **C:** the same training with placebo or no supplement.\n- **O:** strength (1RM, maximal voluntary contraction), fat-free mass, fat mass, muscle size.",
    },
    {
      heading: "What they found",
      body: "Protein added **0.30 kg** of fat-free mass (95% CI 0.09 to 0.52) and **2.49 kg** to 1RM (0.64 to 4.33). No effect on maximal voluntary contraction. The effect on fat-free mass was larger in trained people and smaller with older age. Above about **1.62 g/kg/day** of total protein, extra protein added no further fat-free mass in their model.",
    },
    {
      heading: "Strengths",
      body: "- Only randomised trials, with the same training in both arms, so the comparison isolates protein.\n- Large: 49 trials, more than double earlier reviews.\n- Searched four databases, used a PRISMA flow chart, three reviewers extracted data independently.\n- Covariates for meta-regression chosen **in advance** (baseline protein, dose, age, training status), and a permutation test for multiple testing.\n- Sensitivity analyses: putting the excluded high-risk studies back didn't change the main results.",
    },
    {
      heading: "Weaknesses and things to watch",
      body: "- **The effect is small.** +2.49 kg on a lift that rose about 27 kg from training is roughly 9% of the gain. The authors say so themselves: training is the far bigger lever.\n- **The famous 1.6 g/kg is not a sharp line.** The break point's 95% CI runs from 1.03 to 2.20 g/kg/day and it *wasn't statistically significant* (p = 0.079). That's why the authors suggest up to about 2.2 g/kg for people chasing every gram. Quoting \"1.6\" as an exact threshold overstates the evidence.\n- **Subgroups are thin.** The large trained-lifter effect (+1.05 kg) comes from few trials. In untrained people, the effect on fat-free mass wasn't statistically clear (0.15 kg, CI crossing 0).\n- **Meta-regression is between studies, not people.** \"Protein works less with age\" compares studies of older vs younger people, which also differ in dose (older groups got only about 20 g/day on average), programme and measurement. Treat it as a hypothesis.\n- **Mixed measurements.** Fat-free mass by DXA, underwater weighing or BodPod; some data were read off published graphs with digitising software.\n- **English-only**, and studies were dropped for risk of bias or publication bias before the main analysis (the authors checked this didn't change the main results, but the fibre-size result disappeared when one study was put back).\n- **Competing interests:** the senior author (Phillips) declared grants, travel and honoraria from the US National Dairy Council, which also funded some of the trials reviewed. That doesn't make the result wrong, but it's worth knowing for a protein-supplement question.\n- A correction to the paper has been published; check it when you read.",
    },
    {
      heading: "What it means for you or your clients",
      body: "For healthy people training hard, getting total protein to roughly 1.6 g/kg/day (anywhere from about 1.2 to 2.2 is defensible) gives a small extra gain on top of training. Supplements are one way to get there, not a requirement. For older clients, this paper is weak evidence either way; Day 6 (Nunes 2022) looks at intake and age more directly.",
    },
    {
      heading: "Trust rating",
      body: "**4/5** for \"protein adds a small extra gain to training\". **2–3/5** for any exact figure like \"1.6 g/kg is the cap\", and for the age and training-status findings.",
    },
  ],
  quiz: [
    {
      id: "d3q1",
      q: "The break point for protein intake was 1.62 g/kg/day (95% CI 1.03 to 2.20), p = 0.079. What's the fairest summary?",
      options: [
        { text: "Gains stop at about 1.6 g/kg/day for most people who train.", why: "The point estimate suggests a plateau near 1.6, but the interval (1.03 to 2.20) is too wide to say where it is for most people." },
        { text: "Gains seem to level off near 1.6, but anywhere from 1 to 2.2 fits.", why: "The 'break point' is where extra protein stops adding muscle. The best guess is 1.62 g per kg of body weight per day. But the 95% range is 1.03 to 2.20, so the true point could be anywhere in there. And p = 0.079 means the evidence for a break point is weak. Fair summary: gains seem to flatten somewhere around 1.6, but it could be as low as 1 or as high as 2.2." },
        { text: "With p = 0.079 the break point isn't significant, so it can't be used.", why: "It's weak evidence, not no evidence. The fair use is a rough guide: levelling off near 1.6, with a wide range." },
        { text: "Aim for 2.2 g/kg/day to be sure of being past the break point.", why: "A popular reading, but the upper limit of an interval isn't a target. The data fit anywhere from about 1 to 2.2." },
      ],
      answer: 1,
    },
    {
      id: "d3q2",
      q: "Protein added 2.49 kg to 1RM; training alone added about 27 kg on average. What does this tell you?",
      options: [
        { text: "Protein explains a meaningful share, roughly a quarter, of strength gains.", why: "The numbers give about 9%: 2.49 kg on top of about 27 kg from training." },
        { text: "Protein adds a real but small extra, about 9% on top of training.", why: "Put the two numbers side by side. Training added about 27 kg to the 1RM (one-rep max). Protein added 2.49 kg on top. 2.49 ÷ 27 ≈ 0.09, so about 9% extra. Real, but small: training does most of the work and protein adds a little. The authors say the same." },
        { text: "The protein effect is real, but too small to be worth recommending.", why: "Small isn't the same as not worth it: about 9% extra is useful to many lifters, especially at low cost." },
        { text: "Protein adds more to muscle mass than it does to strength.", why: "Possibly, but this question is about strength: protein added about 9% on top of training." },
      ],
      answer: 1,
    },
    {
      id: "d3q3",
      q: "The review finds protein works less well with older age, from a meta-regression on study-average age. Why be cautious?",
      options: [
        { text: "It compares whole studies, which differed in more than just age.", why: "Meta-regression doesn't compare old and young people within the same study. It compares whole studies: studies of older people against studies of younger people. Those studies differed in other ways too, such as giving less protein. So the 'age' effect could really be a dose effect. Other differences can explain it, the same problem observational data has." },
        { text: "Older people's lower protein intake could explain the pattern.", why: "A good thought, and one of the reasons to be careful, but the core problem is the method: it compares whole studies, which differ in many ways." },
        { text: "The older-adult trials were smaller, so their results were less precise.", why: "Size affects precision, not the direction of a trend. The caution is that study-level comparisons mix age with every other difference." },
        { text: "Older adults often train less hard, so training explains the difference.", why: "One possible confounder among many. The method itself, comparing studies not people, is the reason for caution." },
      ],
      answer: 0,
    },
    {
      id: "d3q4",
      q: "In the fat-free mass forest plot, the untrained subgroup's diamond is 0.15 kg (−0.02 to 0.31). How do you read it?",
      options: [
        { text: "Protein probably helps untrained people a little, since the estimate is positive.", why: "The estimate is positive, but the interval includes zero, so this subgroup can't tell a small effect from none." },
        { text: "Untrained people gain less from protein than trained people do.", why: "That would need a test of the difference between subgroups; this one interval only says the effect could be small or zero." },
        { text: "The effect could be small or zero; this subgroup doesn't settle it.", why: "The diamond is the combined result for untrained people: best guess +0.15 kg of fat-free mass. Its range is −0.02 to +0.31 kg, which just crosses zero, so 'no effect' still fits the data. The effect may be small or nothing; this subgroup alone can't settle it." },
        { text: "Protein has no effect in untrained people, since the result isn't significant.", why: "Not significant doesn't mean no effect: values up to 0.31 kg still fit." },
      ],
      answer: 2,
    },
    {
      id: "d3q5",
      q: "The senior author declared funding from a dairy council that also funded some included trials. What should you do with that?",
      options: [
        { text: "Lower trust in the findings, since the funder also paid for included trials.", why: "It's a reason to look harder, not a verdict. Check where bias could slip in: study selection, analysis choices and wording." },
        { text: "Note it, and check the steps where bias could slip in.", why: "A conflict of interest doesn't make a result wrong. It means check harder where bias could slip in: which studies were included, which were left out, and how results are described. Here the methods were set in advance and the authors played down the size of the effect, which is reassuring." },
        { text: "Note it, but peer review and pre-registration already cover most of the risk.", why: "They reduce it but don't remove it. Check the steps where bias could enter." },
        { text: "Lower your trust rating by one point for industry funding.", why: "A fixed penalty is tidy but blunt. The right move is to check where bias could enter and rate what you find." },
      ],
      answer: 1,
    },
  ],
};
