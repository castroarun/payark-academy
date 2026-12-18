import type { DayMaterial } from "../types";

// Day 5: Fransen et al. 2015, Exercise for osteoarthritis of the knee (Cochrane Database Syst Rev,
// CD004376.pub3). PMID in papers.ts. Written from the full text (PMC10094004), read 2026-12-18.
// Notes: the text prints the pain CI in reverse order (-0.39 to -0.59), and the abstract and results
// disagree on the sign of the 2–6 month function SMD; we give both. "19 of 54 studies (20%)" low risk is
// printed in the text, but 19/54 is 35%, so only "19 of 54" is quoted. Declarations of interest were not in
// the readable portion: the reader is sent to check them.

export const DAY05: DayMaterial = {
  day: 5,
  pmid: "25569281",
  brief: [
    {
      heading: "Why this paper",
      body: "Knee osteoarthritis (worn, painful knee joints) is one of the most common problems a trainer meets, especially in clients over 50. This Cochrane review asks a simple question: does exercise on land actually reduce knee pain and help people move better? It's also your first **Cochrane review**, the gold-standard kind of systematic review, with a strict, fixed layout.",
    },
    {
      heading: "The methods idea: pain scores and standardised mean differences",
      body: "Every trial measured pain and function with a different questionnaire. To pool them, the review turns each result into an **SMD (standardised mean difference)**: the gap between groups in 'typical spreads'. Here a **negative SMD means less pain** (good).\n\nCochrane then turns the SMD back into something you can feel: **points on a 0–100 scale**. That's the number to tell a client.\n\nYou'll also meet:\n- **I²:** how much the trials disagree (0% none; above about 75% a lot).\n- **GRADE:** the final rating of how sure we can be: high, moderate, low or very low.\n- **Summary of findings table:** Cochrane's one-table answer, near the top. Learn to find it first.",
    },
    {
      heading: "What to look for",
      body: "- How big the pain and function benefits are, in points out of 100, right after treatment and months later.\n- What happens to the benefit after the programme stops.\n- Whether the kind of exercise (strength, aerobic, Tai Chi) or the way it's delivered (one-to-one, class, home) mattered.\n- Why pain is rated high certainty but function only moderate.\n- How many trials could blind people, and why that matters for self-reported pain.",
    },
  ],
  passes: {
    pass1: [
      "Plain language summary and abstract.",
      "Table 1, \"Summary of findings for the main comparison\": find pain, function and quality of life, with their GRADE ratings.",
      "Write PICO.",
    ],
    pass2: [
      "Methods: types of participants, interventions and outcomes; how SMDs were turned back into 0–100 points.",
      "Effects of interventions: Figure 2 (pain) and Figure 3 (function). Note the SMD, the 95% CI and I² for each.",
      "Subgroups: type of exercise, delivery (individual, class, home), number of supervised sessions.",
    ],
    pass3: [
      "Risk of bias (Figure 1): how many trials blinded participants or outcome assessors?",
      "Authors' conclusions, then \"Declarations of interest\" and \"Sources of support\".",
      "Ask: this review searched up to May 2013. Has it been updated since? (Day 2's lesson: check a paper's standing.)",
    ],
  },
  keyNumbers: [
    { label: "Studies / people", value: "54 trials; pain analysis 44 trials, 3,537 people; function 44 trials, 3,913 people" },
    { label: "Pain, right after treatment", value: "SMD −0.49 (95% CI −0.39 to −0.59), I² 47%: about 12 points less on 0–100 (10 to 15). GRADE high" },
    { label: "Function, right after treatment", value: "SMD −0.52 (−0.39 to −0.64), I² 68%: about 10 points better (8 to 13). GRADE moderate" },
    { label: "Quality of life", value: "SMD 0.28 (0.15 to 0.40), 13 studies, I² 0%: about 4 points (2 to 5). GRADE high" },
    { label: "2–6 months after", value: "Pain SMD −0.24 (−0.35 to −0.14), about 6 points; function about 3 points" },
    { label: "Dropouts", value: "14% exercise vs 15% control, OR 0.93 (0.75 to 1.15)" },
  ],
  appraisal: [
    {
      heading: "PICO",
      body: "- **P:** adults with knee osteoarthritis, mostly mild to moderate symptoms.\n- **I:** land-based therapeutic exercise: mostly strengthening, functional or aerobic programmes; five Tai Chi studies.\n- **C:** no exercise, waiting list, or a non-exercise control.\n- **O:** knee pain, physical function, quality of life (all self-reported); dropouts and side effects.",
    },
    {
      heading: "What they found",
      body: "Right after treatment, exercise reduced pain by about **12 points out of 100** (SMD −0.49; high-certainty evidence) and improved function by about **10 points** (SMD −0.52; moderate certainty). Quality of life improved by about 4 points.\n\nThe benefit **fades** after the programme ends: 2–6 months later pain was about 6 points better and function about 3. Beyond six months the pain benefit was no longer clear (SMD 0.08, −0.15 to 0.30). People dropped out at the same rate as controls (14% vs 15%). Eight studies reported some increased knee or back pain from exercise; no serious side effects were reported.\n\nThe type of exercise made no clear difference. One-to-one sessions looked better than classes or home programmes at first (P = 0.03), but not after two outlier trials were removed (P = 0.14).",
    },
    {
      heading: "Strengths",
      body: "- A Cochrane review: protocol set in advance, five databases searched, risk of bias and GRADE for every main outcome.\n- Large: 54 trials, over 3,500 people in the main analyses.\n- Results translated into 0–100 points, so the size of the benefit is easy to judge.\n- Pain and quality of life rated high certainty; dropouts and harms reported, not just benefits.",
    },
    {
      heading: "Weaknesses and things to watch",
      body: "- **Blinding is nearly impossible:** only four trials blinded participants, and outcomes were self-reported. People who know they exercised may report less pain. The authors chose not to downgrade for this, arguing more research wouldn't change the answer; you can disagree.\n- **Only 19 of 54 trials** were rated low risk of bias overall.\n- **Function is less certain** (moderate): trials disagreed a lot (I² 68%).\n- **The effect is short-lived** unless exercise continues.\n- **Reporting slips:** the abstract and results give the 2–6 month function SMD with opposite signs (−0.15 vs 0.15), and the pain CI is printed in reverse. The meaning is the same (a small benefit), but it shows even Cochrane reviews need careful reading.\n- **Age:** the search ended in May 2013. Check whether there's a newer update before quoting it as the latest word.",
    },
    {
      heading: "What it means for you or your clients",
      body: "For a client with knee osteoarthritis, regular land-based exercise is a well-supported way to reduce pain by a noticeable amount and to move better: about 12 points out of 100 for pain. The type matters less than doing it. The benefit fades when they stop, so the goal is a habit, not a 12-week course. Watch for flare-ups of knee or back pain, and work alongside their doctor or physiotherapist.",
    },
    {
      heading: "Trust rating",
      body: "**4–5/5** that exercise reduces knee pain in the short term (high-certainty evidence, many trials). **3/5** for the size of the function benefit and for any long-term effect after people stop.",
    },
  ],
  quiz: [
    {
      id: "d5q1",
      q: "Exercise reduced pain by SMD −0.49. Why does the review also give \"about 12 points on a 0–100 scale\"?",
      options: [
        { text: "Because SMDs can only be reported for trials that used the same questionnaire.", why: "The opposite: an SMD is what lets trials with different questionnaires be pooled at all." },
        { text: "Because 12 points is the exact result of the largest trial in the review.", why: "It isn't one trial's result. It's the pooled SMD turned back into a familiar scale." },
        { text: "Because an SMD is hard to feel, so they turn it back into a familiar scale.", why: "An SMD is in 'typical spreads', which nobody can feel. Converting it to points out of 100 tells you how much less pain a person actually reports. That's the number to use with a client." },
        { text: "Because a negative SMD would otherwise mean the exercise made pain worse.", why: "Here a negative SMD means less pain. The sign depends on the scale's direction, and the conversion doesn't change it." },
      ],
      answer: 2,
    },
    {
      id: "d5q2",
      q: "Pain was rated high-certainty evidence, but physical function only moderate. Why the difference?",
      options: [
        { text: "Trials disagreed much more about function (I² 68%), so it was rated down.", why: "GRADE lowers certainty for inconsistency. Function's I² was 68% against 47% for pain, so the size of the function benefit is less sure, even though the direction is clear." },
        { text: "Fewer people were studied for function, so the result was less precise.", why: "Slightly more people were in the function analysis (3,913 vs 3,537). Size wasn't the reason." },
        { text: "Function was measured by assessors, while pain was always self-reported.", why: "Both were self-reported, which is why blinding was a concern for both." },
        { text: "Function only improved in the Tai Chi trials, not in strength trials.", why: "No: the type of exercise made no clear difference for either outcome." },
      ],
      answer: 0,
    },
    {
      id: "d5q3",
      q: "2–6 months after the programme ended, pain was about 6 points better, and after 6 months the pain benefit was no longer clear. What's the best reading?",
      options: [
        { text: "Exercise only works as a placebo, so the benefit wears off quickly.", why: "The data don't show that. They show the benefit shrinks after stopping, which fits exercise working while it's done." },
        { text: "The trials after six months were too poorly run to trust at all.", why: "The review doesn't say that. The point is about what happens when people stop exercising." },
        { text: "Twelve weeks of exercise gives a lasting cure for knee pain.", why: "The opposite: the benefit faded to about half by 2–6 months and wasn't clear after six." },
        { text: "The benefit fades when people stop, so exercise needs to be kept up.", why: "Like most effects of training, the gain shrinks once the programme ends. For clients, the goal is a lasting habit, not a short course." },
      ],
      answer: 3,
    },
    {
      id: "d5q4",
      q: "Only four trials blinded participants, and pain was self-reported. Why does that matter?",
      options: [
        { text: "It means the trials weren't really randomised, so the results are invalid.", why: "Blinding and randomisation are separate. These trials could be properly randomised and still unblinded." },
        { text: "People who know they exercised may report less pain, inflating it.", why: "With self-reported outcomes, expectations can colour answers. That's a risk of bias the review notes. The authors still rated pain high certainty, and you can weigh whether you agree." },
        { text: "It doesn't matter, because exercise trials can never be biased by expectations.", why: "They can. That's exactly why blinding is asked about in every risk-of-bias check." },
        { text: "It means the review should have left out every trial without blinding.", why: "Then almost nothing would be left. The usual approach is to rate the risk and weigh it, as GRADE does." },
      ],
      answer: 1,
    },
    {
      id: "d5q5",
      q: "One-to-one sessions looked better than classes or home exercise (P = 0.03), but not after two outlier trials were removed (P = 0.14). What should you conclude?",
      options: [
        { text: "One-to-one coaching is proven to work best for knee osteoarthritis.", why: "The difference disappeared once two unusual trials were removed, so it isn't robust." },
        { text: "Classes and home programmes don't help with knee pain at all.", why: "All delivery modes reduced pain. The question was only whether one did better." },
        { text: "It rests on two odd trials, so treat it as a hint, not a fact.", why: "When a subgroup difference depends on a couple of outliers, it's fragile. It may be worth testing directly, but it doesn't justify telling clients one-to-one is needed." },
        { text: "Subgroup analyses are always meaningless and should never be reported.", why: "Too far. Subgroups can raise useful questions; they just need cautious reading, as here." },
      ],
      answer: 2,
    },
  ],
  links: [
    { title: "Day 4 for comparison: Currier 2023", url: "/research/day/4", note: "SMDs again, there across 12 training plans." },
  ],
};
