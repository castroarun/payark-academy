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
        { text: "Above 1.62 g/kg/day, protein is useless.", why: "This treats an uncertain estimate as a hard threshold. The interval runs to 2.2, and the model wasn't statistically significant." },
        { text: "Gains seem to level off somewhere around 1.6 g/kg/day, but the plateau could lie anywhere from about 1 to 2.2.", why: "Right. The point estimate is useful; the interval tells you how much to trust it." },
        { text: "The finding is false because p > 0.05.", why: "p = 0.079 isn't \"false\"; it's weaker evidence. Look at the interval rather than a yes/no cut-off." },
        { text: "Everyone should eat exactly 2.2 g/kg/day.", why: "2.2 is the upper end of the interval, a cautious target for those maximising gains, not a universal rule." },
      ],
      answer: 1,
    },
    {
      id: "d3q2",
      q: "Protein added 2.49 kg to 1RM; training alone added about 27 kg on average. What does this tell you?",
      options: [
        { text: "Protein is the main driver of strength gains.", why: "The numbers show the opposite." },
        { text: "Protein adds a real but small extra, about 9% on top of what training gives.", why: "Right: statistically clear, practically modest. The authors say the same." },
        { text: "The 1RM result must be an error.", why: "Nothing suggests that; it's just small." },
        { text: "Strength and muscle mass don't respond to protein at all.", why: "Both showed small benefits." },
      ],
      answer: 1,
    },
    {
      id: "d3q3",
      q: "The review finds protein works less well with older age, from a meta-regression on study-average age. Why be cautious?",
      options: [
        { text: "Meta-regression compares studies, and studies of older people differed in other ways, such as lower protein doses.", why: "Right. Between-study comparisons are open to confounding, like observational data." },
        { text: "Older people can't build muscle.", why: "They can; strength training works at any age (see Day 13)." },
        { text: "Age wasn't recorded in the trials.", why: "It was; that's how they ran the regression." },
        { text: "Meta-regression is only valid for drug trials.", why: "No such rule." },
      ],
      answer: 0,
    },
    {
      id: "d3q4",
      q: "In the fat-free mass forest plot, the untrained subgroup's diamond is 0.15 kg (−0.02 to 0.31). How do you read it?",
      options: [
        { text: "Protein clearly works in untrained people.", why: "The interval includes zero, so the data are compatible with no effect." },
        { text: "Protein is harmful in untrained people.", why: "Nothing here suggests harm; the lower bound is just below zero." },
        { text: "The effect may be small or zero; this subgroup doesn't settle it.", why: "Right." },
        { text: "Untrained people weren't included.", why: "Most participants were untrained." },
      ],
      answer: 2,
    },
    {
      id: "d3q5",
      q: "The senior author declared funding from a dairy council that also funded some included trials. What should you do with that?",
      options: [
        { text: "Discard the paper.", why: "Conflicts of interest raise the bar for scrutiny; they don't by themselves make results wrong." },
        { text: "Note it, and check the choices where bias could creep in (inclusion, exclusions, framing).", why: "Right. Here the methods were set in advance and the authors played down the size of the effect, which is reassuring." },
        { text: "Ignore it; peer review handles conflicts.", why: "Peer review doesn't remove the need to know who paid." },
        { text: "Assume protein doesn't work.", why: "That's not what a conflict of interest implies." },
      ],
      answer: 1,
    },
  ],
};
