import type { DayMaterial } from "../types";

// Day 11: Naci & Ioannidis 2013, comparative effectiveness of exercise and drug interventions on
// mortality outcomes: metaepidemiological study (BMJ 347:f5577). PMID 24473061.
// Written from the full text (PMC3788175), read 2026-12-18.

export const DAY11: DayMaterial = {
  day: 11,
  pmid: "24473061",
  brief: [
    {
      heading: "Why this paper",
      body: "\"Exercise is as good as medicine\" is a line you'll hear and may want to use. This famous BMJ paper is where much of it comes from. It compares exercise with drugs for living longer in four conditions, using the **network meta-analysis** you met on Day 4. It's also a warning: the comparisons are **indirect**, and for some conditions the exercise evidence is tiny.",
    },
    {
      heading: "The methods idea: indirect comparisons, and absence of evidence",
      body: "No trial put exercise head to head against a drug. So the authors linked **exercise vs control** trials with **drug vs control** trials, through the shared \"control\" arm, as on Day 4.\n\nThis only works if the trials are **alike apart from the treatment**: similar patients, timing and background care. If the exercise trials enrolled different people than the drug trials, the comparison can mislead.\n\nResults are **odds ratios (OR)** with credible intervals: below 1 favours the first-named treatment, 1 is no difference.\n\nAnd the classic rule: **absence of evidence isn't evidence of absence**. \"No difference found\" from a few small trials may just mean \"we don't know\".",
    },
    {
      heading: "What to look for",
      body: "- How many exercise trials there were compared with drug trials.\n- For each condition: exercise vs control, drug vs control, and exercise vs drug.\n- The stroke result (OR 0.09): does a 91% lower odds of death from exercise sound plausible, and how many trials is it based on?\n- Differences between the exercise and drug trials' patients.\n- What the authors themselves say about the amount of evidence.",
    },
  ],
  passes: {
    pass1: [
      "Abstract and the \"What this study adds\" box.",
      "Find the four conditions and the main table or figure of odds ratios.",
      "Write PICO for one condition (say, heart disease).",
    ],
    pass2: [
      "Methods: how meta-analyses were found and linked; what a metaepidemiological study is.",
      "Results: each condition's exercise vs control, drugs vs control, and exercise vs drugs.",
      "Count: exercise trials and participants vs drug trials and participants.",
    ],
    pass3: [
      "Limitations: timing after stroke, background drugs in exercise trials, outdated drug reviews.",
      "Funding and conflicts.",
      "Ask: does \"no detectable difference\" mean exercise and drugs are equally good?",
    ],
  },
  keyNumbers: [
    { label: "Evidence base", value: "16 meta-analyses, 305 RCTs, 339,274 people; exercise only 57 trials, 14,716 people" },
    { label: "Heart disease (secondary prevention)", value: "Exercise vs control OR 0.89 (95% CrI 0.76 to 1.04); statins 0.82 (0.75 to 0.90); exercise vs statins 1.08 (0.90 to 1.30)" },
    { label: "Stroke rehabilitation", value: "Exercise vs anticoagulants OR 0.09 (0.01 to 0.70): from only 3 exercise trials" },
    { label: "Heart failure", value: "Diuretics beat exercise: OR 0.24 (0.04 to 0.85), diuretics vs exercise" },
    { label: "Prediabetes", value: "Neither exercise nor drugs clearly reduced deaths; only 2 exercise trials (1,081 people)" },
  ],
  appraisal: [
    {
      heading: "PICO (heart disease example)",
      body: "- **P:** people with coronary heart disease (secondary prevention); also stroke, heart failure and prediabetes in other networks.\n- **I:** exercise programmes.\n- **C:** drugs (statins, beta blockers, antiplatelets and others), linked through control arms; no head-to-head trials.\n- **O:** death from any cause.",
    },
    {
      heading: "What they found",
      body: "For **heart disease** and **prediabetes**, exercise and drugs showed **no detectable difference** in deaths. For **stroke** rehabilitation, exercise looked far better than anticoagulants and antiplatelets (OR about 0.1), but from only **three** exercise trials. For **heart failure**, **diuretics** beat exercise.\n\nThe bigger finding is the imbalance: exercise had **57 of 305 trials** and under 5% of participants (14,716 of 339,274). For heart disease, 34 exercise trials faced 43 statin and 80 beta-blocker trials. The authors call the comparative evidence a \"near absence\", and suggest exercise be considered as an alternative to, or alongside, drugs.",
    },
    {
      heading: "Strengths",
      body: "- A bold, useful question: how does exercise compare with drugs on the outcome that matters most, death?\n- Built from existing meta-analyses of randomised trials, then linked in a Bayesian network.\n- Very open about limits; no funding and no conflicts declared.\n- It exposed a real gap: how little exercise research exists compared with drug research.",
    },
    {
      heading: "Weaknesses and things to watch",
      body: "- **Indirect only:** no trial compared exercise and a drug directly.\n- **The trials weren't alike.** Stroke exercise trials enrolled people up to 150 days after a stroke; drug trials, within two weeks. Comparing them through a shared control arm assumes they're similar, and they weren't.\n- **Implausibly large stroke effect** (OR 0.09) from three small trials, with a very wide interval (0.01 to 0.70).\n- **\"No detectable difference\" ≠ \"equally good\".** With few exercise trials, the intervals are wide: exercise could be better or worse.\n- **Background drugs:** many exercise-trial patients were also on medication.\n- **Dated:** 2013, and some drug reviews were already old.",
    },
    {
      heading: "What it means for you or your clients",
      body: "Exercise belongs in the conversation alongside medicine for heart disease and related conditions. But this paper doesn't show exercise can **replace** a prescribed drug, and for heart failure the drug did better. Never suggest a client stops or swaps a medication: that's for their doctor. Use this paper to support exercise *as well as* treatment.",
    },
    {
      heading: "Trust rating",
      body: "**3/5** that exercise and several drugs give broadly similar survival benefits in heart disease (wide intervals, indirect). **1/5** for the stroke result. **5/5** that exercise has been studied far less than drugs.",
    },
  ],
  quiz: [
    {
      id: "d11q1",
      q: "For heart disease, exercise vs statins was OR 1.08 (95% CrI 0.90 to 1.30). What's the fairest reading?",
      options: [
        { text: "Exercise is about as good as statins for heart disease.", why: "No clear difference isn't the same as equal: the interval runs from 10% better to 30% worse." },
        { text: "Statins probably work a little better, since the OR is above 1.", why: "The interval includes both directions, so the data can't say which is better." },
        { text: "No clear difference, but too wide to call them equal.", why: "The interval runs from 10% lower to 30% higher odds. That's \"not shown to differ\", from indirect comparisons, not proof that they're the same." },
        { text: "Exercise is probably as good, since the interval includes 1.", why: "Including 1 means no clear difference, not equality: the range is too wide." },
      ],
      answer: 2,
    },
    {
      id: "d11q2",
      q: "Exercise vs anticoagulants after stroke was OR 0.09 (0.01 to 0.70), from three exercise trials. How much weight does it deserve?",
      options: [
        { text: "Little: three trials, a huge interval, mismatched patients.", why: "The interval spans from 99% to 30% lower odds, and stroke exercise trials enrolled people much later than drug trials. A striking number on thin, mismatched evidence." },
        { text: "Some: the interval excludes 1, so the effect is statistically clear.", why: "Statistically clear, but from three trials with a huge interval and patients who differed from the drug trials." },
        { text: "Moderate: a big effect is worth taking seriously even from few trials.", why: "Big effects from tiny, mismatched evidence often shrink. Little weight." },
        { text: "Little, because death is a rare outcome in stroke rehab trials.", why: "Rarity adds imprecision, but the main problems are three trials and mismatched patients." },
      ],
      answer: 0,
    },
    {
      id: "d11q3",
      q: "Why is the gap in timing (exercise trials up to 150 days after stroke, drug trials within 2 weeks) a problem?",
      options: [
        { text: "Exercise may work better when started early, so timing biases the result.", why: "Possible, but the core problem is that indirect comparisons assume similar patients; these weren't." },
        { text: "Indirect comparisons assume similar patients; these differed.", why: "People enrolled months after a stroke have already survived the riskiest early period. Linking them to drug trials of very recent strokes makes exercise look better than it may be." },
        { text: "The drug trials had more severe patients, which makes drugs look worse.", why: "Severity may differ too; the general point is that the groups weren't alike, so the comparison is shaky." },
        { text: "It's less of a problem, since both sets of trials had control groups.", why: "Controls protect each trial; they don't make two different patient groups comparable." },
      ],
      answer: 1,
    },
    {
      id: "d11q4",
      q: "Exercise had 57 of 305 trials and under 5% of participants. What's the main lesson?",
      options: [
        { text: "Exercise is probably less effective, or it would have been tested more.", why: "The number of trials reflects funding and interest, not effectiveness." },
        { text: "The drug results are more reliable, so they should guide decisions.", why: "They're more precise, but that doesn't make exercise less useful; it means we know less about it." },
        { text: "Exercise results are more likely to be biased, since trials were smaller.", why: "Smaller trials are less precise and sometimes more biased, but the main lesson is how little we know." },
        { text: "We know much less about exercise; wide intervals reflect that gap.", why: "Thin evidence gives wide intervals, so \"no difference\" often means \"don't know\". The authors call for more head-to-head trials." },
      ],
      answer: 3,
    },
    {
      id: "d11q5",
      q: "A client with heart disease asks if exercise can replace their medicines. What's the right answer?",
      options: [
        { text: "Possibly, since exercise matched several drugs in this paper.", why: "No clear difference isn't equality, and the evidence was thin. Changes to medicines are for their doctor." },
        { text: "Not yet: exercise helps, but the evidence is weaker than for drugs.", why: "Close, but the right answer adds the key point: it helps alongside medicine, and any change is their doctor's call." },
        { text: "It helps alongside medicine; changes are for their doctor.", why: "The paper supports exercise as part of care. Stopping or swapping a drug is a medical decision, not a trainer's." },
        { text: "Yes, if their doctor agrees and they exercise regularly.", why: "Still not supported: the paper doesn't show exercise can replace their drugs." },
      ],
      answer: 2,
    },
  ],
  links: [
    { title: "Day 4 for comparison: Currier 2023", url: "/research/day/4", note: "A network meta-analysis with mostly direct links." },
  ],
};
