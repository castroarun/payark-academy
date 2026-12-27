import type { DayMaterial } from "../types";

// Day 10: Hayden et al. 2021, Exercise therapy for chronic low back pain (Cochrane Database Syst Rev,
// CD009790.pub2). PMID 34580864. Written from the full text (PMC8477273), read 2026-12-18.
// Results by exercise type are in a separate network meta-analysis (Hayden 2021b), not quoted here.
// Declarations of interest were not in the readable portion: the reader is sent to check them.

export const DAY10: DayMaterial = {
  day: 10,
  pmid: "34580864",
  brief: [
    {
      heading: "Why this paper",
      body: "Back pain is among the most common reasons people see a trainer or physio. This Cochrane review is huge, **249 trials and over 24,000 people**, and it teaches a lesson every coach needs: a result can be real (statistically clear) and still be **too small to notice**. It also shows a review removing **30 trials over research-integrity concerns**, something you'll want to look for from now on.",
    },
    {
      heading: "The methods idea: is the difference big enough to matter?",
      body: "Here results are **mean differences on a 0–100 scale**, easier to feel than Day 5's SMDs. The new idea is the **minimal clinically important difference (MCID)**: the smallest change a patient would actually notice. The authors set it at **15 points for pain** and **10 points for function**.\n\nSo every result gets two questions:\n1. Is it real (does the 95% CI exclude zero)?\n2. Is it big enough to matter (does it reach the MCID)?\n\nA result can pass the first and fail the second.",
    },
    {
      heading: "What to look for",
      body: "- Pain and function vs no treatment, usual care or placebo: the mean differences, and whether they reach 15 and 10 points.\n- The same vs other treatments (education, manual therapy, electrotherapy and so on).\n- Harms: how often, and how serious.\n- Why the evidence was rated moderate or low, and why 30 trials were excluded.",
    },
  ],
  passes: {
    pass1: [
      "Plain language summary and abstract.",
      "Summary of Findings 1 (exercise vs no treatment/usual care/placebo) and 2 (vs other treatments).",
      "Write PICO.",
    ],
    pass2: [
      "Methods: the 15-point and 10-point thresholds, and why they were chosen.",
      "Results: pain and function in both comparisons; the subgroups by type of comparison.",
      "Adverse effects: how often harms were reported, and how many were serious.",
    ],
    pass3: [
      "Risk of bias, and the reasons each result was downgraded.",
      "Find the 30 trials excluded for research-integrity concerns: what does that mean?",
      "Declarations of interest and sources of support, at the end.",
    ],
  },
  keyNumbers: [
    { label: "Studies / people", value: "249 RCTs, 24,486 adults with back pain over 12 weeks; searched to Dec 2020, data to Apr 2018" },
    { label: "Pain vs no treatment/usual care/placebo", value: "−15.2 points (95% CI −18.3 to −12.2) on 0–100; 35 studies; moderate certainty. Meets the 15-point mark" },
    { label: "Function vs no treatment/usual care/placebo", value: "−6.8 points (−8.3 to −5.3); 38 studies; moderate. Below the 10-point mark" },
    { label: "Pain vs other treatments", value: "−9.1 points (−12.6 to −5.6); 64 studies; low certainty. Below the mark" },
    { label: "Function vs other treatments", value: "−4.1 points (−6.0 to −2.2); 52 studies; moderate. Below the mark" },
    { label: "Harms", value: "Reported in 33% of exercise groups vs 29% of comparison groups; mostly minor" },
  ],
  appraisal: [
    {
      heading: "PICO",
      body: "- **P:** adults with chronic non-specific low back pain (more than 12 weeks), in trials on every continent.\n- **I:** exercise therapy: core and general strengthening, mixed exercise, stretching, aerobic, Pilates and more.\n- **C:** no treatment, usual care or placebo; or other conservative treatments (education, manual therapy, electrotherapy, psychological therapy).\n- **O:** pain and functional limitation on 0–100 scales; harms.",
    },
    {
      heading: "What they found",
      body: "Against no treatment, usual care or placebo, exercise reduced pain by about **15 points out of 100**, right at the mark a patient would notice (moderate certainty). Function improved by about **7 points**, real but below the 10-point mark.\n\nAgainst other treatments, the gains were smaller (pain 9 points, function 4) and below both marks. Exercise beat education alone and non-exercise physiotherapy for pain, but **wasn't different from manual therapy**.\n\nHarms were a little more common with exercise (33% vs 29% of groups reporting any), mostly more back pain or soreness; four exercise groups reported major harms, including a disc herniation.",
    },
    {
      heading: "Strengths",
      body: "- Very large: 249 trials, worldwide.\n- Results on a 0–100 scale **and** judged against a pre-set clinically important difference.\n- Harms reported, including how often they were measured properly.\n- **Research integrity checked:** 30 trials were excluded over integrity concerns, which few reviews do.\n- GRADE for every main outcome, with the reasons for each downgrade.",
    },
    {
      heading: "Weaknesses and things to watch",
      body: "- **Blinding is hard again:** performance bias in about 78% of trials and detection bias in about 73%.\n- **Inconsistency and publication bias** lowered certainty; pain vs other treatments is only low certainty.\n- **Data stop in April 2018**, even though the search ran to 2020.\n- **\"Exercise\" lumps together very different programmes.** Which type works best is in a separate network meta-analysis (Hayden 2021b), not this review.\n- **Harms were often not measured systematically** (only 12 studies did), so they may be under-reported.",
    },
    {
      heading: "What it means for you or your clients",
      body: "For a client with long-standing back pain, exercise is a sound first-line option that probably reduces pain by a noticeable amount, compared with doing nothing special. Don't oversell it: the gain in day-to-day function is modest, and other active treatments such as manual therapy do about as well. Choose the exercise the client will actually do, expect some soreness, and refer anyone with red-flag symptoms (numbness, weakness, bladder or bowel changes) to a doctor.",
    },
    {
      heading: "Trust rating",
      body: "**4/5** that exercise reduces chronic back pain compared with no treatment or usual care. **3/5** that the benefit is big enough to notice in daily function, and that exercise beats other active treatments.",
    },
  ],
  quiz: [
    {
      id: "d10q1",
      q: "Exercise improved function by 6.8 points (95% CI −8.3 to −5.3) against a 10-point threshold. What's the best reading?",
      options: [
        { text: "A real improvement, but smaller than most people would notice.", why: "The CI excludes zero, so it's real; but even its best end (8.3) stays under the 10-point mark patients would notice. Real and small." },
        { text: "A clear improvement that most people would notice in daily life.", why: "The interval stays below the 10-point mark people notice, so most wouldn't feel it." },
        { text: "A moderate improvement, close to what people would notice.", why: "Close is the trap: the whole interval (5.3 to 8.3) sits below the 10-point threshold." },
        { text: "A real but uncertain improvement, since the interval is wide.", why: "The interval is fairly narrow; it's certain, just smaller than the 10-point mark." },
      ],
      answer: 0,
    },
    {
      id: "d10q2",
      q: "What is a minimal clinically important difference (MCID)?",
      options: [
        { text: "The smallest change that reaches statistical significance.", why: "Significance depends on sample size; the MCID is about what patients feel." },
        { text: "The average change seen in trials of effective treatments.", why: "That's an effect size. The MCID is the smallest change a patient would notice as better." },
        { text: "The smallest change a patient would actually notice as better.", why: "It's a judgement of what matters to people, set here at 15 points for pain and 10 for function on 0–100 scales." },
        { text: "The change at which a doctor would change the treatment plan.", why: "Close in spirit, but the MCID is defined from the patient's side: the smallest change they notice." },
      ],
      answer: 2,
    },
    {
      id: "d10q3",
      q: "Compared with manual therapy, exercise showed no clear difference in pain. What should you tell a client?",
      options: [
        { text: "Exercise is the better choice, since it's cheaper and self-managed.", why: "Practical points, but the evidence shows no clear difference in pain." },
        { text: "Combining both is likely to work better than either alone.", why: "Possibly, but this comparison didn't test the combination." },
        { text: "Either is fine, but manual therapy gives faster short-term relief.", why: "This review found no clear difference; it didn't show manual therapy is faster." },
        { text: "Both seem to help about equally; pick what they'll stick with.", why: "With no clear difference, preference, cost and adherence can guide the choice. Exercise has the bonus of building a habit." },
      ],
      answer: 3,
    },
    {
      id: "d10q4",
      q: "The review excluded 30 trials over research-integrity concerns. Why is that worth noticing?",
      options: [
        { text: "It suggests the authors were strict, which may have shrunk the effect.", why: "Removing unreliable trials changes the estimate, but in the direction of accuracy, not bias." },
        { text: "Unreliable trials can distort the pooled result; removing them helps.", why: "Some published trials have serious problems, even fabricated data. A review that checks for this is more trustworthy." },
        { text: "It means much of the exercise research on back pain is unreliable.", why: "30 trials is a warning sign about part of the field, but the rest were judged reliable enough to pool." },
        { text: "It makes little difference, since bad trials tend to cancel out.", why: "Bad trials don't cancel out; they often push in the same direction. Removing them helps." },
      ],
      answer: 1,
    },
    {
      id: "d10q5",
      q: "Harms were reported in 33% of exercise groups vs 29% of comparison groups, mostly soreness. How should a trainer use that?",
      options: [
        { text: "Expect some soreness or flare-ups, and adjust the load to suit.", why: "Mostly minor harms, a little more often than controls. Setting expectations and progressing gradually fits the evidence." },
        { text: "Start very gently, since harms were reported in about a third.", why: "Harms were similar in comparison groups (29%) and mostly soreness, so normal progression with monitoring fits." },
        { text: "Treat soreness as normal, since harms were about the same in both groups.", why: "Mostly right, but still expect flare-ups and adjust the load; don't dismiss them." },
        { text: "Expect about 4 extra people in 100 to have problems from exercise.", why: "The groups differed slightly, but the intervals and types matter more: mostly soreness, so adjust the load." },
      ],
      answer: 0,
    },
  ],
  links: [
    { title: "Day 5 for comparison: exercise for knee osteoarthritis", url: "/research/day/5", note: "SMDs there; 0–100 mean differences here." },
  ],
};
