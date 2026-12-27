import type { DayMaterial } from "../types";

// Day 12: Edwards et al. 2023, exercise training and resting blood pressure: a large-scale pairwise and
// network meta-analysis of RCTs (Br J Sports Med 57(20):1317–1326). PMID 37491419.
// Written from the published full text (bjsm.bmj.com PDF) and the authors' accepted manuscript, read 2026-12-18.
// I² values are only in the figures, not the text, so none are quoted. Subgroup values by BP status are only
// in Figure 4, so they're described in words.

export const DAY12: DayMaterial = {
  day: 12,
  pmid: "37491419",
  brief: [
    {
      heading: "Why this paper",
      body: "\"Wall sits lower blood pressure more than running\" made headlines in 2023. This is the paper. It pools **270 randomised trials** and ranks five kinds of exercise for lowering resting blood pressure. It's a great test of your Day 4 lesson: a ranking can look decisive while resting on very few trials.",
    },
    {
      heading: "The methods idea: heterogeneity, and rankings from thin evidence",
      body: "**Heterogeneity** means the trials disagree more than chance would explain. Here it was significant in most analyses, so the authors used a **random-effects** model, which assumes the true effect varies from trial to trial and gives a wider, more honest interval.\n\n**SUCRA** (surface under the cumulative ranking curve) turns a network's results into a 0–100% score: 100% would mean certainly the best. A high SUCRA tells you a treatment *tends to rank high*; it doesn't tell you by how much, or how many trials it rests on.\n\nAlso watch: blood pressure is two numbers, **systolic** (the top, when the heart beats) and **diastolic** (the bottom, between beats), in mmHg.",
    },
    {
      heading: "What to look for",
      body: "- The drop in systolic and diastolic pressure for each kind of exercise.\n- The SUCRA rankings, and how many trials support the top-ranked types.\n- How quality was assessed, and whether any certainty rating (like GRADE) is given.\n- Signs of publication bias.\n- Whether people with high blood pressure benefited more.",
    },
  ],
  passes: {
    pass1: [
      "Abstract and the \"What are the new findings?\" box.",
      "The pairwise forest plots for each exercise type, and the SUCRA ranking figure.",
      "Write PICO.",
    ],
    pass2: [
      "Methods: eligibility (at least 2 weeks of training, a non-exercise control), how risk of bias was assessed and on how many trials.",
      "Results: each mode's drop in systolic and diastolic pressure; the secondary rankings (wall squat, running, handgrip).",
      "Heterogeneity, publication bias (Egger's test), and the sensitivity analysis.",
    ],
    pass3: [
      "Results by blood-pressure status (Figure 4).",
      "Limitations, funding and competing interests.",
      "Ask: how many trials is \"isometric wall squat ranked first\" based on?",
    ],
  },
  keyNumbers: [
    { label: "Studies / people", value: "270 RCTs, 15,827 people (7,632 controls); trials published 1990 to Feb 2023" },
    { label: "Drop in systolic / diastolic vs control (mmHg)", value: "Aerobic 4.49 / 2.53 · Resistance 4.55 / 3.04 · Combined 6.04 / 2.54 · HIIT 4.08 / 2.50 · Isometric 8.24 / 4.00" },
    { label: "Isometric (95% CI)", value: "Systolic −8.24 (−6.5 to −10.0), diastolic −4.00 (−2.7 to −5.3)" },
    { label: "SUCRA, systolic", value: "Isometric 98.3%, combined 75.7%, resistance 46.1%, aerobic 40.5%, HIIT 39.4%" },
    { label: "Evidence behind the top modes", value: "Isometric: 24 effect sizes (17 handgrip, 4 wall squat, 3 leg extension) vs aerobic: 182" },
  ],
  appraisal: [
    {
      heading: "PICO",
      body: "- **P:** adults with normal, high-normal or high blood pressure; no health limits set.\n- **I:** exercise for at least 2 weeks: aerobic, dynamic resistance, combined, HIIT or isometric (holding a position: handgrip, wall squat, leg extension).\n- **C:** a non-exercise control group.\n- **O:** resting systolic and diastolic blood pressure.",
    },
    {
      heading: "What they found",
      body: "**Every kind of exercise lowered resting blood pressure.** The drops were about 4–6 mmHg systolic and 2.5–3 mmHg diastolic for aerobic, resistance, combined and HIIT. **Isometric** training gave the biggest drop: **8.24 / 4.00 mmHg**, and ranked first for systolic (SUCRA 98.3%) and diastolic (89.0%).\n\nAmong sub-types, the **isometric wall squat** ranked top for systolic (90.4%) and **running** for diastolic (91.3%). Drops were much larger in people who already had high blood pressure.",
    },
    {
      heading: "Strengths",
      body: "- Very large: 270 trials, nearly 16,000 people.\n- Pairwise and network analyses, with a check for inconsistency (none found) and a leave-one-out sensitivity test.\n- Covers newer modes (HIIT, isometric) missing from older guidelines.\n- No funding for the review; no competing interests declared.",
    },
    {
      heading: "Weaknesses and things to watch",
      body: "- **The top rank rests on few trials.** Isometric had 24 effect sizes (only 19 trials), and the wall squat just 4, against 182 for aerobic. A high SUCRA from thin evidence is fragile (Day 4's lesson).\n- **Quality was only spot-checked:** risk of bias was scored (TESTEX) on a random 10% of trials per mode, and **no certainty rating** like GRADE is given.\n- **Publication bias** was flagged for aerobic and for isometric diastolic results.\n- **Significant heterogeneity** in most analyses.\n- **Trial problems** the authors list: unmonitored control groups, few intention-to-treat analyses, no blinding.\n- **Short trials allowed** (from 2 weeks), so long-term effects are less clear.",
    },
    {
      heading: "What it means for you or your clients",
      body: "Any regular exercise lowers resting blood pressure, more so in people whose pressure is high. Isometric holds (wall sits, handgrip) look especially promising and are easy to add, but the evidence for them is much thinner than for aerobic training, so use them **alongside** walking, running and strength work, not instead. Clients with high blood pressure should be under a doctor's care and shouldn't stop medication; anyone with very high or uncontrolled pressure needs medical clearance first.",
    },
    {
      heading: "Trust rating",
      body: "**4/5** that all the main types of exercise lower resting blood pressure by a few mmHg. **2–3/5** that isometric training is truly the best, and **2/5** for the wall-squat ranking.",
    },
  ],
  quiz: [
    {
      id: "d12q1",
      q: "Isometric training ranked first for systolic pressure (SUCRA 98.3%). What does that number tell you?",
      options: [
        { text: "It came out top in most simulations of the ranking.", why: "SUCRA summarises how often a treatment ranks high across the model's possible orders. 98.3% means isometric almost always came out near the top, given the data." },
        { text: "It lowered blood pressure more than the other modes in 98.3% of trials.", why: "SUCRA comes from the ranking model, not a count of trials." },
        { text: "There's a 98.3% chance it's the most effective mode.", why: "Close, but SUCRA isn't the chance of being best; it's how high it ranked across simulations." },
        { text: "It's 98.3% as effective as the best possible exercise for blood pressure.", why: "SUCRA is a ranking summary, not a percentage of effectiveness." },
      ],
      answer: 0,
    },
    {
      id: "d12q2",
      q: "The wall squat ranked top for systolic pressure, from 4 effect sizes; aerobic exercise had 182. What's the fairest reading?",
      options: [
        { text: "Wall squats probably work best, though the evidence is limited.", why: "\"Probably best\" goes beyond four effect sizes; it's promising, not settled." },
        { text: "Aerobic exercise is the safer bet, since it has far more evidence.", why: "More evidence makes aerobic results more certain, not necessarily better; the wall squat result is just thin." },
        { text: "Promising but thin: four results can't settle a ranking.", why: "Rankings don't show how much evidence sits behind each treatment. Look at the counts before trusting the order." },
        { text: "The ranking holds, since the model accounts for the number of trials.", why: "Models include uncertainty, but four results still can't settle a ranking." },
      ],
      answer: 2,
    },
    {
      id: "d12q3",
      q: "Risk of bias was assessed on a random 10% of trials per mode, and no GRADE rating was given. Why does that matter?",
      options: [
        { text: "It's a concern, but 10% is a fair sample for a review this size.", why: "A sample can't tell you which trials to trust, and without GRADE you can't judge certainty." },
        { text: "We can't judge how sure to be: quality was barely checked.", why: "Without assessing most trials, or grading certainty, you can't tell how much bias might sit behind each result. It's a real gap for a paper meant to guide practice." },
        { text: "It matters less with 270 trials, since bias averages out.", why: "Bias doesn't average out; if many trials share it, the result is biased." },
        { text: "It means the ranking may favour modes with the weakest trials.", why: "Possible, but the main point is that you can't tell: quality was barely checked." },
      ],
      answer: 1,
    },
    {
      id: "d12q4",
      q: "Heterogeneity was significant in most analyses, so a random-effects model was used. What does that mean?",
      options: [
        { text: "The trials mostly agreed, so a fixed answer fits all of them.", why: "Significant heterogeneity means they didn't; that's why random effects were used." },
        { text: "The trials disagreed, so the pooled result is only a rough guide.", why: "Partly fair, but the key point is the model: random effects lets the true effect vary between trials." },
        { text: "Random-effects means the trials were chosen at random from the literature.", why: "It's about letting the true effect vary between trials, not how trials were picked." },
        { text: "Trials disagreed, so the model lets the true effect vary.", why: "Random-effects assumes each trial's true effect differs and averages across them, giving a wider, more honest interval." },
      ],
      answer: 3,
    },
    {
      id: "d12q5",
      q: "A client has high blood pressure and asks if wall sits can replace their tablets. What's the right answer?",
      options: [
        { text: "No: it helps alongside treatment; tablets are the doctor's call.", why: "Exercise lowers pressure by a few mmHg, more in people with high pressure, but changing medication is a medical decision." },
        { text: "Possibly: the drop was similar to tablets, so ask the doctor to reduce them.", why: "The paper doesn't compare exercise with tablets in the same people. It helps alongside; tablets are the doctor's call." },
        { text: "No: the effect was mostly in people with normal blood pressure.", why: "The benefit held in people with high blood pressure too; the point is it adds to treatment, not replaces it." },
        { text: "Yes, if they do them most days and check their blood pressure at home.", why: "Still not a replacement. Exercise helps alongside treatment; medicine changes are for the doctor." },
      ],
      answer: 0,
    },
  ],
  links: [
    { title: "Day 4 for comparison: Currier 2023", url: "/research/day/4", note: "Rankings vs head-to-head certainty." },
    { title: "Day 11 for comparison: Naci 2013", url: "/research/day/11", note: "Another network built on few trials." },
  ],
};
