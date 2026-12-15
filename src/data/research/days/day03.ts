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
        { text: "Above 1.62 g/kg/day, extra protein adds no more muscle.", why: "That treats a rough guess as a sharp line. The true break point could be as high as 2.2, and the model wasn't statistically significant." },
        { text: "Gains seem to level off near 1.6, but anywhere from 1 to 2.2 fits.", why: "The 'break point' is where extra protein stops adding muscle. The best guess is 1.62 g per kg of body weight per day. But the 95% range is 1.03 to 2.20, so the true point could be anywhere in there. And p = 0.079 means the evidence for a break point is weak. Fair summary: gains seem to flatten somewhere around 1.6, but it could be as low as 1 or as high as 2.2." },
        { text: "With p = 0.079, the break point is false and should be ignored.", why: "p = 0.079 isn't 'false', just weaker evidence than p < 0.05. 0.05 is a convention, not a cliff edge. Look at the range rather than a yes/no cut-off." },
        { text: "Everyone should aim for 2.2 g/kg/day, the top of the range.", why: "2.2 is the top of the range: a safe target for someone chasing every bit of gain, not a rule for everyone." },
      ],
      answer: 1,
    },
    {
      id: "d3q2",
      q: "Protein added 2.49 kg to 1RM; training alone added about 27 kg on average. What does this tell you?",
      options: [
        { text: "Protein is the main reason people get stronger when they train.", why: "The numbers show the opposite: training added about ten times more than protein did." },
        { text: "Protein adds a real but small extra, about 9% on top of training.", why: "Put the two numbers side by side. Training added about 27 kg to the 1RM (one-rep max). Protein added 2.49 kg on top. 2.49 ÷ 27 ≈ 0.09, so about 9% extra. Real, but small: training does most of the work and protein adds a little. The authors say the same." },
        { text: "The protein effect is so small it's probably just noise.", why: "Small isn't the same as noise. The review found the gain statistically clear; it's real, just modest." },
        { text: "Strength responds to extra protein, but muscle mass doesn't.", why: "Both strength and muscle mass showed small benefits." },
      ],
      answer: 1,
    },
    {
      id: "d3q3",
      q: "The review finds protein works less well with older age, from a meta-regression on study-average age. Why be cautious?",
      options: [
        { text: "It compares whole studies, which differed in more than just age.", why: "Meta-regression doesn't compare old and young people within the same study. It compares whole studies: studies of older people against studies of younger people. Those studies differed in other ways too, such as giving less protein. So the 'age' effect could really be a dose effect. Other differences can explain it, the same problem observational data has." },
        { text: "Older adults can't build muscle, so the result was expected anyway.", why: "They can. Strength training works at any age (see Day 13)." },
        { text: "Age wasn't recorded in the trials, so the authors had to estimate it.", why: "It was recorded. That's how they could run the regression." },
        { text: "Meta-regression is meant for drug trials, not for diet trials.", why: "There's no such rule. The problem is what it compares, not the topic." },
      ],
      answer: 0,
    },
    {
      id: "d3q4",
      q: "In the fat-free mass forest plot, the untrained subgroup's diamond is 0.15 kg (−0.02 to 0.31). How do you read it?",
      options: [
        { text: "Protein clearly helps untrained people gain fat-free mass.", why: "The range includes zero, so the data also fit no effect at all." },
        { text: "Protein may slightly reduce fat-free mass in untrained people.", why: "The range dips only just below zero (−0.02). Nothing here points to harm." },
        { text: "The effect could be small or zero; this subgroup doesn't settle it.", why: "The diamond is the combined result for untrained people: best guess +0.15 kg of fat-free mass. Its range is −0.02 to +0.31 kg, which just crosses zero, so 'no effect' still fits the data. The effect may be small or nothing; this subgroup alone can't settle it." },
        { text: "It proves protein has no effect at all in untrained people.", why: "Crossing zero means 'no effect' fits, not that it's proven. Small benefits up to 0.31 kg fit too." },
      ],
      answer: 2,
    },
    {
      id: "d3q5",
      q: "The senior author declared funding from a dairy council that also funded some included trials. What should you do with that?",
      options: [
        { text: "Discard the paper: industry money means the results can't be trusted.", why: "A conflict of interest means look harder, not throw the paper out. It doesn't make the results wrong by itself." },
        { text: "Note it, and check the steps where bias could slip in.", why: "A conflict of interest doesn't make a result wrong. It means check harder where bias could slip in: which studies were included, which were left out, and how results are described. Here the methods were set in advance and the authors played down the size of the effect, which is reassuring." },
        { text: "Ignore it: peer review already deals with conflicts of interest.", why: "Peer review doesn't remove the need to know who paid for the work." },
        { text: "Lower your trust rating by one point, as a fixed rule for funding.", why: "A fixed penalty skips the actual check. Look at where bias could have entered and whether it did." },
      ],
      answer: 1,
    },
  ],
};
