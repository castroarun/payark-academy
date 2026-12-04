import type { DayMaterial } from "../types";

// Day 1: the lesson. No paper; everything the next 89 days build on.

export const DAY01: DayMaterial = {
  day: 1,
  title: "How to read a research paper",
  brief: [
    {
      heading: "What you're training",
      body: "The skill is called **critical appraisal**: reading a study and deciding how much to trust what it claims. You won't get it from reading more papers. You get it from reading each one with the same questions, writing down your answers, then checking them against someone else's. That's what every day here does.",
    },
    {
      heading: "Read in three passes, not front to back",
      body: "- **Pass 1, about 5 min: is it worth it?** Title, abstract, the last paragraph of the introduction (the question), the first lines of the conclusion, and every figure and table. Ask: what was asked, who was studied, what was found, and does it matter to me?\n- **Pass 2, about 20 min: understand it.** Read the methods carefully; most of the judging happens here. Then read the results beside the figures. Skim the discussion, because that's where authors sell.\n- **Pass 3, about 15 min: be the sceptic.** Read the limitations, then add the ones they didn't mention. Does the conclusion follow from the numbers?",
    },
    {
      heading: "Pull out PICO every time",
      body: "- **P**opulation: who? (Untrained men aged 20 aren't your 55-year-old client.)\n- **I**ntervention or exposure: what exactly? (Sets, reps, dose, duration.)\n- **C**omparison: against what? (Nothing? A placebo? Another programme?)\n- **O**utcome: measured how? (Muscle on MRI, or a bioimpedance scale? Deaths, or a blood marker?)",
    },
    {
      heading: "Where the design sits",
      body: "From strongest to weakest, as a rough guide: systematic review and meta-analysis of randomised trials → randomised controlled trial → cohort study → case-control and cross-sectional → case reports, expert opinion, animal and cell studies. Tomorrow's paper explains why this pyramid is only a starting point: a badly run trial can be worse than a careful cohort, and a meta-analysis is only as good as what it pools.\n\nThe rule that saves you most often: **observational studies show association, not cause.** \"People who lift live longer\" isn't \"lifting makes you live longer\".",
    },
    {
      heading: "The red-flag checklist",
      body: "- **Sample size:** exercise studies often have 10–20 per group. Results that small are fragile.\n- **Duration:** a 6-week study making long-term claims.\n- **Randomisation and blinding:** was allocation random and hidden? Did the people measuring outcomes know the groups?\n- **Dropouts:** who left, and were they still analysed (intention-to-treat)?\n- **Statistical vs practical significance:** 0.3 kg of lean mass can have p < 0.05 and not matter.\n- **Primary outcome:** did they headline the outcome they planned, or a secondary one that came out positive?\n- **Registration:** was the trial registered before it started? Do the reported outcomes match the registration?\n- **Funding and conflicts of interest:** who paid?\n- **Spin:** does the abstract claim more than the results show?",
    },
    {
      heading: "Just enough statistics",
      body: "- **p-value:** how surprising the data would be if there were no real effect. It is *not* the chance the finding is true. p = 0.04 and p = 0.06 are nearly the same evidence.\n- **95% confidence interval:** the range of effects the data are compatible with. Wide means uncertain; crossing zero (or 1 for ratios) means \"possibly no effect\".\n- **Effect size:** standardised mean difference (Cohen's d) of about 0.2 is small, 0.5 medium, 0.8 large.\n- **Relative vs absolute risk:** \"50% lower risk\" can mean 2% → 1%. Always look for the absolute numbers, or the number needed to treat.\n- **Hazard ratio / risk ratio:** 1 = no difference; 0.80 = 20% lower rate; 1.25 = 25% higher.\n- **Forest plot:** each line is a study (square = its result, line = its CI, size = its weight); the diamond at the bottom is the pooled result; the vertical line is \"no effect\".",
    },
    {
      heading: "How each day here works",
      body: "1. **Brief:** why this paper and the one methods idea it teaches.\n2. **Read:** the three passes, with a timer.\n3. **Journal:** your appraisal in a fixed template. It saves as you type.\n4. **Compare:** once you submit, Claude's worked appraisal opens. See what you caught and what you missed.\n5. **Quiz:** a few questions, every answer explained. Misses are kept so they come back.\n6. **Discuss:** ask Claude anything about the paper. The chat sees the paper's text and your journal, and is saved with the day.\n\nThe next day opens when you finish the journal and the quiz.",
    },
  ],
  journal: [
    { id: "why", label: "Why do you want to read research?", hint: "What decisions (for you, or for clients) do you want it to change?", kind: "long" },
    { id: "trap", label: "Which red flag do you think you'll miss most often?", hint: "Pick one from the checklist and say why.", kind: "short" },
    { id: "claim", label: "One health claim you've heard and want to check by Day 90", hint: "For example: \"you need 30 g of protein per meal\".", kind: "long" },
  ],
  appraisal: [
    {
      heading: "What good journal entries look like",
      body: "Short and specific beats long and general. \"Small sample\" is weak; \"14 per group, so a 1 kg difference could easily be chance (CI −0.2 to 2.1)\" is strong. Always write the numbers down: effect, confidence interval, sample size, duration.",
    },
    {
      heading: "The traps most beginners fall into",
      body: "- Reading the abstract and stopping. Abstracts are where spin lives.\n- Treating p < 0.05 as \"true\" and p > 0.05 as \"no effect\". Look at the interval instead.\n- Forgetting the comparison group. \"Improved by 20%\" means nothing if the control improved by 18%.\n- Missing who was studied. Most exercise research is on young, untrained men.\n- Trusting a big number of studies. A meta-analysis of 40 weak studies is still weak.",
    },
    {
      heading: "Your claim to check",
      body: "Keep it in mind. Somewhere in the 90 days a paper will touch it. When that happens, use the Discuss tab to ask how far that paper actually supports it.",
    },
  ],
  quiz: [
    {
      id: "d1q1",
      q: "A trial reports p = 0.03 for its main outcome. What does that tell you?",
      options: [
        { text: "There's a 97% chance the treatment works.", why: "The most common misreading. A p-value says nothing directly about the probability that the hypothesis is true." },
        { text: "If there were truly no effect, results at least this extreme would turn up about 3% of the time.", why: "Right. It's a statement about the data assuming no effect, not about the effect itself." },
        { text: "The effect is large enough to matter.", why: "p-values mix effect size with sample size. A tiny, useless effect can have a small p in a big study." },
        { text: "The study has no bias.", why: "Bias is about design and conduct. A biased study can produce a very small p-value." },
      ],
      answer: 1,
    },
    {
      id: "d1q2",
      q: "A supplement \"cut the risk of heart attack by 50%\". Risk went from 2 in 1,000 to 1 in 1,000. What's the absolute risk reduction?",
      options: [
        { text: "50%", why: "That's the relative reduction. It sounds big because the starting risk was small." },
        { text: "0.1 percentage points (1 in 1,000)", why: "Right. 1,000 people take it for one of them to avoid a heart attack: a number needed to treat of 1,000." },
        { text: "5%", why: "Check the arithmetic: 2/1,000 − 1/1,000 = 1/1,000 = 0.1%." },
        { text: "It can't be worked out from this.", why: "It can: absolute reduction is the difference between the two risks." },
      ],
      answer: 1,
    },
    {
      id: "d1q3",
      q: "A cohort study finds people who drink 3 cups of coffee a day die less. Which conclusion is justified?",
      options: [
        { text: "Coffee extends life.", why: "That's a causal claim. A cohort can't rule out that coffee drinkers differ in other ways (health, income, smoking)." },
        { text: "Coffee drinking is associated with lower mortality in this population, after the adjustments they made.", why: "Right. Association, with the caveat that confounding may remain. You'll read this exact paper on Day 79." },
        { text: "Nothing: cohort studies are useless.", why: "Too far. Cohorts are often the best evidence available for long-term outcomes; they just need careful reading." },
        { text: "Coffee is harmful, because the study must be biased.", why: "Bias makes results uncertain, not reversed." },
      ],
      answer: 1,
    },
    {
      id: "d1q4",
      q: "In a forest plot, a study's confidence interval line crosses the vertical \"no effect\" line. What does that mean for that study?",
      options: [
        { text: "It found the treatment harmful.", why: "Not necessarily. Crossing means its data are compatible with benefit, no effect, or harm." },
        { text: "Its result is compatible with no effect.", why: "Right. On its own, that study can't rule out zero, though it still adds to the pooled estimate." },
        { text: "It should have been excluded.", why: "No. Studies aren't excluded for their results; that would bias the review." },
        { text: "It was the largest study.", why: "Size is shown by the square, not by where the line falls." },
      ],
      answer: 1,
    },
    {
      id: "d1q5",
      q: "Which is the best first thing to read in pass 2?",
      options: [
        { text: "The discussion.", why: "The discussion is the authors' interpretation, which you want to judge, not absorb first." },
        { text: "The methods.", why: "Right. Who, what, compared with what, measured how: most of the appraisal depends on the methods." },
        { text: "The references.", why: "Useful later, rarely first." },
        { text: "The press release.", why: "Press releases are written to be exciting. Read the paper." },
      ],
      answer: 1,
    },
  ],
  links: [
    { title: "CASP checklists (free, one per study type)", url: "https://casp-uk.net/casp-tools-checklists/", note: "Print the systematic review and RCT ones for Phases 1 and 2." },
    { title: "Greenhalgh: How to read a paper. Getting your bearings (BMJ, 1997)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2127173/", note: "The classic series, free. The book of the same name expands it." },
    { title: "Greenhalgh: Statistics for the non-statistician I (BMJ, 1997)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2127256/" },
    { title: "Greenhalgh: Statistics for the non-statistician II: \"significant\" relations (BMJ, 1997)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2127270/" },
    { title: "PubMed user guide: filters (article type, free full text)", url: "https://pubmed.ncbi.nlm.nih.gov/help/" },
    { title: "Stronger By Science: research breakdowns", url: "https://www.strongerbyscience.com/research-spotlight/", note: "Strength-training studies appraised in plain language." },
  ],
};
