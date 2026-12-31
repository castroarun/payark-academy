import type { DayMaterial } from "../types";
import { DAY07_STUDY } from "../study/day07";

// Day 7: Momma et al. 2022, muscle-strengthening activities and risk of death and non-communicable
// diseases (Br J Sports Med 56(13):755–763). PMID 35228201. Meta-analysis of cohort studies.
// Written from the full text (PMC9209691), read 2026-12-18. The text gives no RR at 130–140 min/week,
// so none is quoted; reverse causation isn't discussed explicitly by the authors.

export const DAY07: DayMaterial = {
  day: 7,
  pmid: "35228201",
  brief: [
    {
      heading: "Why this paper",
      body: "You'll hear \"just 30–60 minutes of strength training a week lowers your risk of dying early\". This is the paper behind that line. It pools **16 cohort studies**, which watch what people already do rather than assigning them to train. So it's your first meta-analysis of **observational** studies, and a chance to practise the Day 1 rule: *associated with* is not *causes*.",
    },
    {
      heading: "The methods idea: a J-shaped dose-response",
      body: "Results are **risk ratios (RR)**: 1 = no difference, 0.85 = 15% lower risk in people who did muscle-strengthening, compared with people who did none.\n\nA **dose-response curve** plots risk against minutes per week. Here several curves are **J-shaped**: risk drops to a low point, then climbs back up at higher amounts. Before you conclude \"too much is harmful\", ask: how many people trained that much, how wide is the uncertainty at that end, and could something else explain it?\n\nYou'll also meet **GRADE** again: here most outcomes are rated **very low** certainty. That's typical for cohort studies, and today you'll see why.",
    },
    {
      heading: "What to look for",
      body: "- The risk ratios for death, heart disease, cancer and diabetes, and their I² values.\n- Where each curve is lowest, in minutes per week, and how sure we are about the high end.\n- How muscle-strengthening was measured (asked or measured?).\n- The combined result for people who did both strength and aerobic exercise.\n- Why the certainty is very low, despite hundreds of thousands of people.",
    },
  ],
  passes: {
    pass1: [
      "Abstract and Table 1 (outcomes with GRADE ratings).",
      "Figure 4: the curves of risk against minutes per week.",
      "Write PECO (for observational studies, I = Exposure: what people did, not what they were given).",
    ],
    pass2: [
      "Methods: which databases, how activity was measured, the quality scale (modified Newcastle–Ottawa) and GRADE.",
      "Results: Figure 2 (forest plots for any vs none), Figure 4 (dose-response), Figure 5 (strength plus aerobic).",
      "Note I² for each main outcome.",
    ],
    pass3: [
      "Limitations: self-report, few studies, mostly from the USA, possible publication bias, leftover confounding.",
      "Ask yourself what the authors don't mention: could illness make people stop training (reverse causation)?",
      "Funding and competing interests.",
    ],
  },
  keyNumbers: [
    { label: "Studies / people", value: "16 cohort studies in the meta-analysis; study sizes 3,809 to 479,856; adults 18+; mostly USA" },
    { label: "Any vs none: death from any cause", value: "RR 0.85 (95% CI 0.79 to 0.93), I² 83%" },
    { label: "Heart disease / cancer / diabetes", value: "CVD 0.83 (0.73 to 0.93) · total cancer 0.88 (0.80 to 0.97) · diabetes 0.83 (0.77 to 0.89)" },
    { label: "Lowest risk point", value: "Death: RR 0.83 at 40 min/week · CVD 0.82 at 60 min/week · cancer 0.91 at 30 min/week" },
    { label: "Strength + aerobic vs neither", value: "Death RR 0.60 (0.54 to 0.67), 3 studies, 581,194 people" },
    { label: "Certainty (GRADE)", value: "Very low for most outcomes; low for diabetes" },
  ],
  appraisal: [
    {
      heading: "PECO",
      body: "- **P:** adults 18+ (up to 97.8 years) in cohort studies, mostly in the USA, some from England/Scotland, Australia and Japan.\n- **E:** muscle-strengthening activity, reported in questionnaires or interviews.\n- **C:** people reporting none.\n- **O:** death from any cause, heart disease, cancer (total and by site), diabetes.",
    },
    {
      heading: "What they found",
      body: "People who reported any muscle-strengthening had about **15% lower risk of death** (RR 0.85, 0.79 to 0.93), and lower risks of heart disease (0.83), total cancer (0.88), diabetes (0.83) and lung cancer (0.90). No clear link for colon, kidney, bladder or pancreatic cancer.\n\nThe curves were mostly **J-shaped**: lowest risk at about **30–60 minutes a week** (death: 0.83 at 40 min/week), staying below 1 up to about 130–140 min/week. Above that the authors say the effect is **unclear**. Diabetes was L-shaped: risk fell up to about 60 min/week and then levelled.\n\nPeople doing **both** strength and aerobic exercise had the lowest risk of death (RR 0.60, from 3 studies).",
    },
    {
      heading: "Strengths",
      body: "- Very large numbers of people and long follow-up, which trials can't match for outcomes like death.\n- Dose-response modelled, not just \"any vs none\".\n- Each study's quality scored and each outcome graded, openly reported as low or very low.\n- Funded by a government ministry; no competing interests declared.",
    },
    {
      heading: "Weaknesses and things to watch",
      body: "- **Association, not cause.** People who lift may also eat better, smoke less, be wealthier and be healthier to begin with (healthy-user bias, Day 1). Leftover confounding is likely.\n- **Self-reported activity:** people often over- or under-report exercise.\n- **High disagreement between studies:** I² 83% for death, 73–76% for heart disease and cancer.\n- **Reverse causation** isn't discussed: people who are already ill may stop training, making \"no training\" look deadlier.\n- **The J's upturn is uncertain:** few people report lots of strength training, so the high end is thin. It isn't evidence that more lifting harms you.\n- **Few studies, two databases, publication bias untestable** (fewer than 10 studies per outcome), mostly US data. GRADE: very low.",
    },
    {
      heading: "What it means for you or your clients",
      body: "This supports, but doesn't prove, that adding some strength training (even 30–60 minutes a week) is linked with living longer and with less heart disease, cancer and diabetes, especially with aerobic exercise too. It's a fine reason to encourage clients to start. Don't tell anyone that more than about two hours a week is harmful: this paper can't show that.",
    },
    {
      heading: "Trust rating",
      body: "**3/5** that people who do some strength training tend to live longer. **1–2/5** that the training itself causes all of that difference, and for any exact \"best\" number of minutes or harm at the high end.",
    },
  ],
  quiz: [
    {
      id: "d7q1",
      q: "People who did any muscle-strengthening had RR 0.85 (0.79 to 0.93) for death. What's the most accurate way to say this?",
      options: [
        { text: "Lifting weights lowers the risk of dying early by about 15%.", why: "That states cause. In cohorts it's an association: lifters had about 15% lower risk." },
        { text: "Lifters had about 15% lower risk; that doesn't prove lifting caused it.", why: "RR 0.85 means 15% lower risk in those who reported strength training. In observational studies that's an association. Confounding (healthier habits) may explain some of it." },
        { text: "Lifters had about 15% lower risk, but the result isn't statistically clear.", why: "The interval (0.79 to 0.93) doesn't include 1, so it is statistically clear; the open question is cause." },
        { text: "About 15 of every 100 lifters avoided an early death they would have had.", why: "A relative risk can't be turned into \"per 100\" without the baseline risk; it also assumes cause." },
      ],
      answer: 1,
    },
    {
      id: "d7q2",
      q: "The death curve was J-shaped: lowest at about 40 min/week, with risk creeping back up at higher amounts. What's the best reading of the upturn?",
      options: [
        { text: "More than about an hour a week may start to cancel out the benefit.", why: "The upturn is where few people train, so the data are thin; it's uncertain, not shown to be harmful." },
        { text: "Heavy lifters may differ in other ways, such as supplement or drug use.", why: "Confounding is possible, but the main issue is simpler: very few people train that much, so the estimate is weak." },
        { text: "Few people train that much: the high end is unsure, not proven harm.", why: "Few people report lots of strength training, so estimates at the high end are thin and wide. Confounding could also play a part. Treat the upturn as a question, not an answer." },
        { text: "About 40 minutes a week is the best target for most clients.", why: "The low point of a curve built on thin data isn't a precise target, especially when the upper end is uncertain." },
      ],
      answer: 2,
    },
    {
      id: "d7q3",
      q: "Hundreds of thousands of people were studied, yet GRADE certainty was \"very low\" for most outcomes. Why?",
      options: [
        { text: "Size can't fix the design: self-reported cohorts, mostly from the US.", why: "Big numbers reduce random error, not bias. Observational evidence starts low in GRADE and was rated down further, mainly for indirectness (mostly US studies), with high disagreement between studies." },
        { text: "Because GRADE starts all observational studies low and rarely rates them up.", why: "It does start them low, but size can't fix design: self-reported exercise and mostly US cohorts kept certainty very low." },
        { text: "Because the cohorts disagreed with each other too much.", why: "Inconsistency can lower GRADE, but the main problems were design: self-reports and mostly US cohorts." },
        { text: "Because exercise was measured once, at the start, and may have changed.", why: "Part of the self-report problem, but the core is that size can't fix the design." },
      ],
      answer: 0,
    },
    {
      id: "d7q4",
      q: "The authors didn't explicitly discuss reverse causation. What would it look like here?",
      options: [
        { text: "People who lift may also eat better and smoke less.", why: "That's confounding. Reverse causation means the outcome causes the exposure: illness stops people training." },
        { text: "People with early illness may have been left out of the cohorts.", why: "That's selection. Reverse causation means people who get ill stop training, so non-lifters look riskier." },
        { text: "Strength training makes people more aware of their health, so they see doctors more.", why: "Interesting, but not reverse causation: that would be illness causing people to stop training." },
        { text: "Getting ill may make people stop training, so non-lifters look riskier.", why: "Reverse causation means the outcome (or its early stages) drives the exposure. Illness lowers activity, so non-lifters include more already-sick people, inflating the apparent benefit of lifting." },
      ],
      answer: 3,
    },
    {
      id: "d7q5",
      q: "People doing both strength and aerobic exercise had RR 0.60 for death, from 3 studies. How much weight should that carry?",
      options: [
        { text: "It suggests combining both types lowers the risk of death by about 40%.", why: "It's an association from only 3 observational studies; encouraging, not an effect size to quote." },
        { text: "It's an encouraging pattern, but from only 3 observational studies.", why: "A striking number from few cohort studies, with I² near 60%. It fits general advice to do both, but treat the size of the effect cautiously." },
        { text: "Little, because aerobic exercise was outside the review's main question.", why: "It was a planned sub-analysis; the real limit is that it rests on only 3 observational studies." },
        { text: "It shows aerobic exercise adds most of the benefit when combined.", why: "The data can't split the benefit between the two; it's one pattern from 3 studies." },
      ],
      answer: 1,
    },
  ],
  links: [
    { title: "Day 8 next: Paluch 2022, daily steps", url: "/research/day/8", note: "Another dose-response, from pooled raw cohort data." },
  ],
  paperStudy: DAY07_STUDY,
};
