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
        { text: "Exercise is just as good as statins, so clients can skip statins.", why: "No difference detected isn't the same as equal. The interval allows exercise to be somewhat better or worse, and a doctor decides about medicine." },
        { text: "Statins are 8% better than exercise, so exercise doesn't help.", why: "The interval includes 1, so neither is shown better. And exercise vs control was 0.89 on its own." },
        { text: "No clear difference, but too wide to call them equal.", why: "The interval runs from 10% lower to 30% higher odds. That's \"not shown to differ\", from indirect comparisons, not proof that they're the same." },
        { text: "Exercise is clearly the better option, since 1.08 is close to 1.", why: "Close to 1 means little difference, and the interval includes 1 anyway." },
      ],
      answer: 2,
    },
    {
      id: "d11q2",
      q: "Exercise vs anticoagulants after stroke was OR 0.09 (0.01 to 0.70), from three exercise trials. How much weight does it deserve?",
      options: [
        { text: "Little: three trials, a huge interval, mismatched patients.", why: "The interval spans from 99% to 30% lower odds, and stroke exercise trials enrolled people much later than drug trials. A striking number on thin, mismatched evidence." },
        { text: "A lot: it's statistically clear, since the interval excludes 1.", why: "Excluding 1 isn't enough when the evidence is tiny and the groups weren't alike." },
        { text: "Enough to replace blood thinners with exercise after a stroke.", why: "That would be dangerous, and nothing in the paper supports it." },
        { text: "None, because odds ratios can't be used for death outcomes.", why: "They can. The problem here is the amount and match of the evidence, not the measure." },
      ],
      answer: 0,
    },
    {
      id: "d11q3",
      q: "Why is the gap in timing (exercise trials up to 150 days after stroke, drug trials within 2 weeks) a problem?",
      options: [
        { text: "Exercise only works if it's started within the first two weeks.", why: "The paper doesn't test that. The problem is comparability, not the best timing." },
        { text: "Indirect comparisons assume similar patients; these differed.", why: "People enrolled months after a stroke have already survived the riskiest early period. Linking them to drug trials of very recent strokes makes exercise look better than it may be." },
        { text: "Drug trials in stroke are always better designed than exercise trials.", why: "That's not what the timing shows; it's about who was enrolled, not design quality." },
        { text: "It isn't a problem, since every trial used a control group.", why: "A control arm makes each trial fair inside itself; it doesn't make different trials comparable to each other." },
      ],
      answer: 1,
    },
    {
      id: "d11q4",
      q: "Exercise had 57 of 305 trials and under 5% of participants. What's the main lesson?",
      options: [
        { text: "Exercise must be less effective, or more trials would exist.", why: "Fewer trials likely reflects who funds research (drug trials attract industry money), not how well exercise works." },
        { text: "Drug trials should be ignored, because there are too many of them.", why: "Lots of trials is a strength. The imbalance is about missing exercise evidence." },
        { text: "Exercise works better than drugs, since fewer trials were needed.", why: "There's no such logic. Fewer trials simply means less certainty." },
        { text: "We know much less about exercise; wide intervals reflect that gap.", why: "Thin evidence gives wide intervals, so \"no difference\" often means \"don't know\". The authors call for more head-to-head trials." },
      ],
      answer: 3,
    },
    {
      id: "d11q5",
      q: "A client with heart disease asks if exercise can replace their medicines. What's the right answer?",
      options: [
        { text: "Yes, this paper shows exercise works as well as their drugs.", why: "Indirect comparisons with wide intervals can't support swapping medicines; for heart failure, diuretics did better." },
        { text: "No, exercise doesn't help people with heart disease at all.", why: "Exercise vs control trended to fewer deaths (0.89), and exercise is widely recommended in heart care." },
        { text: "It helps alongside medicine; changes are for their doctor.", why: "The paper supports exercise as part of care. Stopping or swapping a drug is a medical decision, not a trainer's." },
        { text: "Only if they also take statins, as this paper found for them.", why: "The paper didn't test exercise plus statins against either alone." },
      ],
      answer: 2,
    },
  ],
  links: [
    { title: "Day 4 for comparison: Currier 2023", url: "/research/day/4", note: "A network meta-analysis with mostly direct links." },
  ],
};
