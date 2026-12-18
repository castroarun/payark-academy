import type { DayMaterial } from "../types";

// Day 4: Currier et al. 2023, resistance training prescription for strength and hypertrophy
// (Br J Sports Med 57(18):1211–1220). Systematic review + Bayesian network meta-analysis. PMID 37414459.
// Written from the full text (PMC10579494), read 2026-12-18. The visible text did not include the
// between-study heterogeneity (tau) values, so none are quoted here.

export const DAY04: DayMaterial = {
  day: 4,
  pmid: "37414459",
  brief: [
    {
      heading: "Why this paper",
      body: "It's the biggest attempt so far to answer the gym's oldest arguments at once: heavy or light, one set or several, two days a week or three. It pulls together **192 randomised trials** and ranks 12 training plans. It's also the best way to learn a newer kind of review you'll meet more and more: the **network meta-analysis**.",
    },
    {
      heading: "The methods idea: a network meta-analysis",
      body: "A normal meta-analysis pools trials that compared the **same two things**. A **network meta-analysis** links many trials through the comparisons they share. Think of cricket: if India has played Australia, and Australia has played England, you can estimate India vs England through Australia. That's how it can rank 12 plans, even pairs that never met in one trial.\n\nThree words you'll need today:\n- **SMD (standardised mean difference):** the gap between groups measured in 'typical spreads' (standard deviations), so different strength tests can be pooled. A common rule of thumb (Cohen's, not this paper's): 0.2 small, 0.5 medium, 0.8 large.\n- **95% credible interval (CrI):** the Bayesian version of a confidence interval: the range the true effect probably sits in. If it crosses zero, \"no effect\" is still possible.\n- **Ranking (top-three probability):** how often a plan came out in the top three. A plan can rank first and still not be *clearly* better than the plans just behind it.",
    },
    {
      heading: "The plan codes",
      body: "Every plan has a three-part code:\n- **H** = heavy, 80% of your one-rep max (1RM) or more · **L** = lighter, under 80%\n- **M** = multiple sets per exercise · **S** = a single set\n- **1 / 2 / 3** = days a week (3 means three or more)\n\nSo **HM3** = heavy, multiple sets, 3+ days a week. **LS1** = lighter, one set, once a week. **CTRL** = no exercise.",
    },
    {
      heading: "What to look for",
      body: "- Did every plan beat doing nothing? By how much, for strength and for muscle size?\n- Which plans' intervals cross zero, and what that does and doesn't mean.\n- How many plan-versus-plan comparisons were *clearly* different. This is the key number today.\n- What the rankings say for strength vs size: is it load, sets or days that matters?\n- Risk of bias, who was left out, and the competing-interests statement.",
    },
    {
      heading: "Listen first if you like",
      body: "There's a two-host podcast script for this paper (plain-language walk-through of every number). Use it with NotebookLM's Audio Overview before or after reading: [Podcast script: Day 4](https://claude.ai/artifact/4HcdnufDVYmFHysoyNq7pT).",
    },
  ],
  passes: {
    pass1: [
      "Abstract and the box \"What this study adds\".",
      "Figure 2 (the network: which plans were compared with which) and Figure 4 (chance of ranking top three).",
      "Write PICO from the abstract.",
    ],
    pass2: [
      "Methods: \"Condition coding framework\" and Box 1 (what H/L, M/S and 1/2/3 mean), \"Risk of bias\".",
      "Results: \"RTxs versus CTRL\" with Figure 3 (forest plots for strength and size). Note which intervals cross zero.",
      "Results: \"Comparing RTxs\" and Table 2 (the league table): how many plan-vs-plan comparisons are clearly different?",
    ],
    pass3: [
      "Results: \"Threshold analysis\", \"Network inconsistency\" and \"Physical function\".",
      "Discussion: \"Limitations\". Then the competing-interests statement at the end.",
      "Ask: does \"HM3 ranked first\" mean HM3 is clearly the best plan?",
    ],
  },
  keyNumbers: [
    { label: "Studies / people", value: "192 RCTs. Strength: 178 studies, 5,097 people (45% women). Size: 119 studies, 3,364 people (47% women)" },
    { label: "Strength vs no exercise", value: "SMD 0.75 to 1.60 across plans; top HM3 1.60 (95% CrI 1.38 to 1.82)" },
    { label: "Size vs no exercise", value: "SMD 0.10 to 0.66; top HM2 0.66 (0.47 to 0.85)" },
    { label: "Plan vs plan clearly different", value: "Strength 9 of 66 (13.6%); size 1 of 45 (2.2%)" },
    { label: "Top-three chance", value: "Strength HM3 85.5%, HM2 83.5%, HM1 60.5% · Size HM2 86.9%, LM1 48.7%, LM2 48.3%" },
    { label: "Risk of bias", value: "Strength 22% high, 67% some concerns, 1% low · Size 18% high, 82% some concerns, 0% low" },
  ],
  appraisal: [
    {
      heading: "PICO",
      body: "- **P:** healthy adults 18 and over; athletes and people with illness left out.\n- **I:** 12 supervised resistance-training plans, coded by load (heavy ≥80% 1RM or lighter), sets (single or multiple) and days a week (1, 2, 3+), for at least 6 weeks.\n- **C:** no exercise, and each other through the network.\n- **O:** strength and muscle size (as SMDs); physical function (mobility, walking speed, balance/flexibility) in older adults.",
    },
    {
      heading: "What they found",
      body: "**Every plan beat doing nothing** for strength (SMD 0.75 to 1.60) and muscle size (0.10 to 0.66). For strength, heavy multiple-set plans ranked top (HM3 1.60, 95% CrI 1.38 to 1.82). For size, HM2 ranked top (0.66, 0.47 to 0.85), but two **lighter** multiple-set plans (LM1, LM2) came next: for size, doing several sets seems to matter more than load.\n\nSome intervals cross zero: for strength LS1 0.75 (−0.16 to 1.68) and HS1 0.79 (−0.88 to 2.45); for size HS2, HS3 and HM1. That means \"not sure\", usually from few studies, not \"doesn't work\".\n\nThe crucial number: when plans were compared **with each other**, only **9 of 66** strength pairs and **1 of 45** size pairs were clearly different. In a threshold analysis the top strength spot moved from HM3 to HM2 in 60 of 65 tests (92%): two or three days a week makes little difference.",
    },
    {
      heading: "Strengths",
      body: "- Large: 192 randomised trials, close to half of participants women.\n- Only supervised training of at least 6 weeks, compared with true no-exercise controls.\n- Six databases searched, Cochrane RoB 2 used for bias.\n- Robustness checked several ways: sensitivity analysis, threshold analysis, and checks that direct and indirect evidence agree.\n- Honest reporting of uncertainty: rankings come with the head-to-head comparisons that temper them.",
    },
    {
      heading: "Weaknesses and things to watch",
      body: "- **Rankings over-sell small gaps.** A ranking always has a number one. With 57 of 66 strength pairs and 44 of 45 size pairs not clearly different, \"HM3 is best\" is much weaker than it sounds.\n- **Bias: few trials were low risk** (1% for strength, 0% for size), mostly \"some concerns\". Partly unavoidable, since people know they're lifting.\n- **Broad categories.** \"Heavy\" covers everything from 80% up; rest times, tempo and training to failure were mostly not accounted for.\n- **Indirect links can disagree.** Direct and indirect evidence clashed in two places (LM1 vs HM1 for strength, LS2 vs no exercise for size).\n- **Who's left out:** athletes and people with health conditions, so it doesn't speak directly to them.\n- **Competing interests:** no funding for the review, but the senior author (Phillips) reports grants and fees from dairy and nutrition bodies, Nestlé Health Science and others, and patents licensed to Exerkine (no financial gain stated). Low relevance to a training question, but note it.",
    },
    {
      heading: "What it means for you or your clients",
      body: "Any supervised resistance training beats none, so getting a client started matters more than the perfect plan. For strength, heavier loads (80% of 1RM or more) with several sets are the best bet. For muscle size, several sets matter more than load, so lighter weights are a fair option. Two vs three days a week: pick what the client will stick to. For athletes, or anyone with a health condition or joint pain, this review doesn't apply directly: check with their doctor or physio.",
    },
    {
      heading: "Trust rating",
      body: "**4/5** for \"any resistance training beats none\" and \"heavy, multiple sets is best for strength\". **2–3/5** for the exact ranking order of plans, which the head-to-head comparisons mostly can't separate.",
    },
  ],
  quiz: [
    {
      id: "d4q1",
      q: "What makes a network meta-analysis different from an ordinary meta-analysis?",
      options: [
        { text: "It only pools trials that compared the same two plans head to head.", why: "That's an ordinary meta-analysis. A network meta-analysis goes further, by linking trials through the comparisons they share." },
        { text: "It ranks each plan by how many separate trials happened to test it.", why: "The number of trials affects how sure we are, not the rank itself. Plans are ranked by their estimated effects." },
        { text: "It compares plans indirectly, through the comparisons trials share.", why: "Like comparing India and England through their matches against Australia. Trials of A vs C and B vs C let you estimate A vs B, so 12 plans can be ranked at once. The catch: indirect links are only as good as the trials in between, which is why the authors checked that direct and indirect evidence agree." },
        { text: "It combines randomised trials and cohort studies into one ranking.", why: "No. This one used randomised trials only. What's special is the linking of many comparisons, not mixing study types." },
      ],
      answer: 2,
    },
    {
      id: "d4q2",
      q: "Heavy single sets once a week (HS1) scored 0.79 (95% CrI −0.88 to 2.45) for strength. What's the fairest reading?",
      options: [
        { text: "Anything from slight harm to a big effect fits; too little data.", why: "The range runs from below zero to 2.45, almost four points wide, so \"no effect\" is still possible but so is a big effect. A range that wide usually means few studies tested that plan. It's \"not sure\", not \"doesn't work\"." },
        { text: "Heavy single sets once a week don't make people any stronger at all.", why: "Crossing zero means \"no effect\" can't be ruled out, not that it's proven. The best guess (0.79) is actually sizeable." },
        { text: "It works about as well as the top plan, HM3, so either plan is fine.", why: "We can't say that either. HS1's range is so wide it fits both a tiny effect and a huge one; HM3's (1.38 to 1.82) is narrow and certain." },
        { text: "The effect is clearly large, since 0.79 is almost Cohen's 'large' of 0.8.", why: "The best guess is close to 0.8, but the range crosses zero. You can't call an effect clear when \"nothing\" is still inside its interval." },
      ],
      answer: 0,
    },
    {
      id: "d4q3",
      q: "HM3 ranked first for strength, yet only 9 of 66 plan-versus-plan comparisons were clearly different. What does that tell you?",
      options: [
        { text: "HM3 is clearly stronger than every other plan for strength.", why: "If it were, many more of the 66 head-to-head comparisons would be clearly different. Most of HM3's comparisons can't be separated from the plans just behind it." },
        { text: "Most plans failed to improve strength compared with no exercise.", why: "The opposite: every plan beat doing nothing (SMD 0.75 to 1.60). The 9 of 66 is about plans compared with each other." },
        { text: "The rankings are wrong and should be ignored completely.", why: "Too far. The rankings show a real pattern (heavy, multiple sets on top). They just overstate how big the gaps between neighbours are." },
        { text: "Most plans can't be told apart, despite the ranking.", why: "A ranking always produces a number one, even when the gaps are tiny. Like a race where the top five finish within a hundredth of a second: different medals, almost the same runners. Read the rank together with the head-to-head comparisons." },
      ],
      answer: 3,
    },
    {
      id: "d4q4",
      q: "For muscle size, the top three plans were HM2, LM1 and LM2. What does that suggest?",
      options: [
        { text: "Only heavy loads, 80% of 1RM or more, build muscle well.", why: "Two of the top three size plans used lighter loads (L), so heavy isn't required for size here." },
        { text: "Multiple sets seem to matter more for size than heavy load.", why: "What the top three share is M, multiple sets, while the load varies (H and L). For size, enough sets looks more important than heavy weight. Remember the head-to-head caveat too: only 1 of 45 size comparisons was clearly different." },
        { text: "Training once a week builds the most muscle of all the options.", why: "The top three include 1 and 2 days a week, and the paper's top plan is twice a week. It doesn't single out once a week." },
        { text: "Single sets build as much muscle as multiple sets in every case.", why: "None of the top three size plans used single sets (S), and two single-set plans (HS2, HS3) had intervals crossing zero." },
      ],
      answer: 1,
    },
    {
      id: "d4q5",
      q: "Most trials were rated \"some concerns\" for risk of bias, and almost none were low risk. What's the fairest reading?",
      options: [
        { text: "The results are unreliable, so the whole review should simply be ignored.", why: "Too strong. \"Some concerns\" isn't \"high risk\", and the main findings held up in the sensitivity and threshold checks." },
        { text: "Bias doesn't matter here, because the review pooled so many trials.", why: "Pooling many trials shrinks random error, not bias. If most trials lean the same way, pooling keeps the lean." },
        { text: "Partly unavoidable, as people know they're lifting; trust it with care.", why: "You can't hide from someone that they're training, so most exercise trials lose points for that alone; analysis and reporting gaps added more. Read the results as good but not perfect evidence, a reason the exact rankings deserve less trust than the big picture." },
        { text: "The authors must have chosen weak trials on purpose to get a result.", why: "Nothing suggests that. Trials were chosen by fixed criteria before results were seen; the bias ratings were reported openly." },
      ],
      answer: 2,
    },
  ],
  links: [
    { title: "Podcast script for this paper (two hosts, plain language)", url: "https://claude.ai/artifact/4HcdnufDVYmFHysoyNq7pT", note: "Paste into NotebookLM's Audio Overview (Deep dive)." },
    { title: "Day 3 for comparison: Morton et al. 2018", url: "/research/day/3", note: "An ordinary meta-analysis, one comparison only." },
  ],
};
