import type { DayMaterial } from "../types";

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
        { text: "Lifting weights cuts your risk of dying early by 15%, so everyone should do it.", why: "That claims cause. These are cohort studies: people chose whether to lift, so other differences between them could explain part of the gap." },
        { text: "Lifters had about 15% lower risk; that doesn't prove lifting caused it.", why: "RR 0.85 means 15% lower risk in those who reported strength training. In observational studies that's an association. Confounding (healthier habits) may explain some of it." },
        { text: "The result isn't significant, because the confidence interval includes 1.", why: "It doesn't: 0.79 to 0.93 sits entirely below 1." },
        { text: "Out of 100 people who lift, 15 fewer will die than among those who don't.", why: "That mixes relative and absolute risk. A 15% relative drop says nothing about how many people that is without the starting risk." },
      ],
      answer: 1,
    },
    {
      id: "d7q2",
      q: "The death curve was J-shaped: lowest at about 40 min/week, with risk creeping back up at higher amounts. What's the best reading of the upturn?",
      options: [
        { text: "More than about two hours of lifting a week is bad for your health.", why: "The paper can't show that. The authors call the effect of higher volumes unclear." },
        { text: "The upturn proves that the people who lift a lot are using steroids.", why: "Nothing in the paper supports that. It's a guess, not a finding." },
        { text: "Few people train that much: the high end is unsure, not proven harm.", why: "Few people report lots of strength training, so estimates at the high end are thin and wide. Confounding could also play a part. Treat the upturn as a question, not an answer." },
        { text: "The best amount is exactly 40 minutes, so clients should stop there.", why: "The lowest point of a curve from self-reported data isn't a precise target; risk stayed lower than none up to about 130–140 minutes." },
      ],
      answer: 2,
    },
    {
      id: "d7q3",
      q: "Hundreds of thousands of people were studied, yet GRADE certainty was \"very low\" for most outcomes. Why?",
      options: [
        { text: "Size can't fix the design: self-reported cohorts, mostly from the US.", why: "Big numbers reduce random error, not bias. Observational evidence starts low in GRADE and was rated down further, mainly for indirectness (mostly US studies), with high disagreement between studies." },
        { text: "Because the authors made a mistake when applying GRADE to the studies.", why: "Nothing suggests a mistake. Very low is a normal rating for this kind of evidence." },
        { text: "Because GRADE only gives high ratings to studies done in Europe.", why: "GRADE has no such rule. Indirectness here means the people studied may differ from others you'd apply it to." },
        { text: "Because the studies were all too small to show any real effect.", why: "The opposite: the studies were large. The issue is the design, not the size." },
      ],
      answer: 0,
    },
    {
      id: "d7q4",
      q: "The authors didn't explicitly discuss reverse causation. What would it look like here?",
      options: [
        { text: "Lifting weights causes people to report their exercise less accurately.", why: "That's a measurement problem, not reverse causation." },
        { text: "People who die early were never asked about strength training.", why: "Everyone was asked at the start; that's how cohort studies work." },
        { text: "Strength training makes heart disease and cancer more likely over time.", why: "That's the opposite of what was found, and it isn't what reverse causation means." },
        { text: "Getting ill may make people stop training, so non-lifters look riskier.", why: "Reverse causation means the outcome (or its early stages) drives the exposure. Illness lowers activity, so non-lifters include more already-sick people, inflating the apparent benefit of lifting." },
      ],
      answer: 3,
    },
    {
      id: "d7q5",
      q: "People doing both strength and aerobic exercise had RR 0.60 for death, from 3 studies. How much weight should that carry?",
      options: [
        { text: "It proves combining both types prevents 40% of early deaths.", why: "Cohort data, 3 studies: it can't prove cause, and \"40% of deaths\" mixes up relative risk." },
        { text: "It's an encouraging pattern, but from only 3 observational studies.", why: "A striking number from few cohort studies, with I² near 60%. It fits general advice to do both, but treat the size of the effect cautiously." },
        { text: "None, because aerobic exercise wasn't part of the review's question.", why: "It was analysed as a secondary question. It counts, with caution." },
        { text: "It shows aerobic exercise matters more than strength training does.", why: "This comparison is both vs neither; it doesn't separate the two." },
      ],
      answer: 1,
    },
  ],
  links: [
    { title: "Day 8 next: Paluch 2022, daily steps", url: "/research/day/8", note: "Another dose-response, from pooled raw cohort data." },
  ],
};
