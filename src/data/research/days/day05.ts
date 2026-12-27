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
        { text: "Because SMDs can't be compared across reviews that used different tools.", why: "They can be compared roughly. The reason to convert is that an SMD is hard to picture; points on a familiar scale aren't." },
        { text: "Because 12 points is what the largest, most precise trial found.", why: "The 12 points comes from converting the pooled SMD back to a common scale, not from one trial." },
        { text: "Because an SMD is hard to feel, so they turn it back into a familiar scale.", why: "An SMD is in 'typical spreads', which nobody can feel. Converting it to points out of 100 tells you how much less pain a person actually reports. That's the number to use with a client." },
        { text: "Because readers might take a negative SMD to mean pain got worse.", why: "The sign does confuse people, but the main reason is that an SMD is hard to feel; a 0–100 scale isn't." },
      ],
      answer: 2,
    },
    {
      id: "d5q2",
      q: "Pain was rated high-certainty evidence, but physical function only moderate. Why the difference?",
      options: [
        { text: "Trials disagreed much more about function (I² 68%), so it was rated down.", why: "GRADE lowers certainty for inconsistency. Function's I² was 68% against 47% for pain, so the size of the function benefit is less sure, even though the direction is clear." },
        { text: "Fewer people were studied for function, so the result was less precise.", why: "Precision wasn't the reason here; the trials disagreed much more about function (I² 68%)." },
        { text: "Function questionnaires are less reliable than pain scales.", why: "Plausible, but the review rated function down for inconsistency between trials (I² 68%)." },
        { text: "Function was harder to blind than pain, so risk of bias was higher.", why: "Both were self-reported and similarly unblinded; inconsistency (I² 68%) made the difference." },
      ],
      answer: 0,
    },
    {
      id: "d5q3",
      q: "2–6 months after the programme ended, pain was about 6 points better, and after 6 months the pain benefit was no longer clear. What's the best reading?",
      options: [
        { text: "Part of the benefit was probably expectation, which fades over time.", why: "Possible, but the pattern matches what happens when people stop exercising: the benefit fades, so it needs to be kept up." },
        { text: "The long-term trials were fewer, so the later result is less certain.", why: "True as far as it goes, but the main reading is that benefits fade once people stop." },
        { text: "The benefit lasts a few months, so a 12-week block is enough to start with.", why: "A good start, but the fading shows exercise has to continue to keep the benefit." },
        { text: "The benefit fades when people stop, so exercise needs to be kept up.", why: "Like most effects of training, the gain shrinks once the programme ends. For clients, the goal is a lasting habit, not a short course." },
      ],
      answer: 3,
    },
    {
      id: "d5q4",
      q: "Only four trials blinded participants, and pain was self-reported. Why does that matter?",
      options: [
        { text: "Without blinding, the assessors may have scored the exercise group higher.", why: "Pain was self-reported, so the main risk is participants' own expectations, not assessors." },
        { text: "People who know they exercised may report less pain, inflating it.", why: "With self-reported outcomes, expectations can colour answers. That's a risk of bias the review notes. The authors still rated pain high certainty, and you can weigh whether you agree." },
        { text: "It matters less, because pain is a subjective outcome anyway.", why: "The reverse: subjective, self-reported outcomes are the ones most open to expectation bias." },
        { text: "The review should have analysed the four blinded trials on their own.", why: "A sensible sensitivity check, but the question is why it matters: unblinded people may report less pain." },
      ],
      answer: 1,
    },
    {
      id: "d5q5",
      q: "One-to-one sessions looked better than classes or home exercise (P = 0.03), but not after two outlier trials were removed (P = 0.14). What should you conclude?",
      options: [
        { text: "One-to-one sessions probably work best, but the evidence is weaker than it looks.", why: "Close, but \"probably\" goes too far: once two outliers go, there's no clear difference." },
        { text: "Classes and home programmes work about as well as one-to-one.", why: "Possibly, but the data can't confirm equality either; the subgroup result is just fragile." },
        { text: "It rests on two odd trials, so treat it as a hint, not a fact.", why: "When a subgroup difference depends on a couple of outliers, it's fragile. It may be worth testing directly, but it doesn't justify telling clients one-to-one is needed." },
        { text: "Subgroup results like this should be checked in a separate trial.", why: "True, but it describes the next step. What you can conclude now is that it rests on two odd trials: a hint, not a fact." },
      ],
      answer: 2,
    },
  ],
  links: [
    { title: "Day 4 for comparison: Currier 2023", url: "/research/day/4", note: "SMDs again, there across 12 training plans." },
  ],
};
