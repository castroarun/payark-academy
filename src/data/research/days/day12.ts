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
        { text: "It lowers blood pressure in 98.3% of the people who do it.", why: "SUCRA is about ranking, not the share of people who respond." },
        { text: "It is 98.3% more effective than aerobic exercise for blood pressure.", why: "SUCRA isn't a size of effect. The difference in mmHg is a separate number." },
        { text: "There's a 98.3% chance that the result is free of bias.", why: "Ranking scores say nothing about bias; that needs a quality assessment." },
      ],
      answer: 0,
    },
    {
      id: "d12q2",
      q: "The wall squat ranked top for systolic pressure, from 4 effect sizes; aerobic exercise had 182. What's the fairest reading?",
      options: [
        { text: "Wall squats are proven to be the best blood-pressure exercise.", why: "A top rank from 4 effect sizes is fragile; one more trial could move it." },
        { text: "Aerobic exercise must be worse, since it ranked lower.", why: "Aerobic clearly works (about 4.5 mmHg systolic) with far more evidence behind it." },
        { text: "Promising but thin: four results can't settle a ranking.", why: "Rankings don't show how much evidence sits behind each treatment. Look at the counts before trusting the order." },
        { text: "The number of trials doesn't matter once a ranking is made.", why: "It matters a lot: few trials mean wide uncertainty, and SUCRA hides that." },
      ],
      answer: 2,
    },
    {
      id: "d12q3",
      q: "Risk of bias was assessed on a random 10% of trials per mode, and no GRADE rating was given. Why does that matter?",
      options: [
        { text: "It means the trials were never randomised in the first place.", why: "They were RCTs. The issue is how carefully their quality was checked." },
        { text: "We can't judge how sure to be: quality was barely checked.", why: "Without assessing most trials, or grading certainty, you can't tell how much bias might sit behind each result. It's a real gap for a paper meant to guide practice." },
        { text: "It makes no difference, since 270 trials outweigh any bias.", why: "Many trials shrink random error, not bias. If trials share a flaw, pooling keeps it." },
        { text: "It proves the authors were hiding poor-quality trials.", why: "No such evidence. It's a limitation, not proof of hiding anything." },
      ],
      answer: 1,
    },
    {
      id: "d12q4",
      q: "Heterogeneity was significant in most analyses, so a random-effects model was used. What does that mean?",
      options: [
        { text: "The trials agreed closely, so one fixed answer fits them all.", why: "That describes low heterogeneity. Here the trials disagreed more than chance." },
        { text: "The results must be wrong, because trials should always agree.", why: "Trials differ in people, programmes and lengths; some disagreement is normal. It's handled, not fatal." },
        { text: "Random-effects means participants were chosen at random.", why: "No: it's about how the pooling treats differences between trials, not how people were picked." },
        { text: "Trials disagreed, so the model lets the true effect vary.", why: "Random-effects assumes each trial's true effect differs and averages across them, giving a wider, more honest interval." },
      ],
      answer: 3,
    },
    {
      id: "d12q5",
      q: "A client has high blood pressure and asks if wall sits can replace their tablets. What's the right answer?",
      options: [
        { text: "No: it helps alongside treatment; tablets are the doctor's call.", why: "Exercise lowers pressure by a few mmHg, more in people with high pressure, but changing medication is a medical decision." },
        { text: "Yes: 8 mmHg is as much as tablets do, so they can stop.", why: "The paper didn't compare exercise with drugs, and stopping medicine without a doctor is unsafe." },
        { text: "No: exercise doesn't lower blood pressure in people with hypertension.", why: "The opposite: drops were larger in people with high blood pressure." },
        { text: "Yes, but only if they do the wall sits every single day of the week.", why: "The paper doesn't support replacing medicine with any exercise routine." },
      ],
      answer: 0,
    },
  ],
  links: [
    { title: "Day 4 for comparison: Currier 2023", url: "/research/day/4", note: "Rankings vs head-to-head certainty." },
    { title: "Day 11 for comparison: Naci 2013", url: "/research/day/11", note: "Another network built on few trials." },
  ],
};
