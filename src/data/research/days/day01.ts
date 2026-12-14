import type { DayMaterial } from "../types";

// Day 1: foundations. No paper; everything the next 89 days build on.
// The field guide (/research/guide) holds the same material as a reference.

export const DAY01: DayMaterial = {
  day: 1,
  title: "Foundations: how to read and judge a research paper",
  brief: [
    {
      heading: "What you're training",
      body: "The skill is called **critical appraisal**: reading a study and deciding how far to trust what it claims, and for whom. You won't get it just by reading more papers. You get it by reading each one with the same questions, writing your answers down, then checking them against someone else's. That's what every day here does.\n\nToday is longer than other days (about 60–75 minutes). Read it once properly; after that, the [field guide](/research/guide) holds all of it as a reference you can open any day.",
    },
    {
      heading: "1. The parts of a paper",
      body: "Most papers follow the same order:\n- **Abstract:** the claim in one breath. Good for deciding whether to read on, never enough to judge the paper.\n- **Introduction:** why they did it. The last paragraph states the question: write it down.\n- **Methods:** who, how they were chosen and grouped, what was done, compared with what, measured how, which outcome was primary. **Most of the judging happens here.**\n- **Results:** start with how many people started and finished, then the main outcome with its effect size and confidence interval.\n- **Discussion:** the authors' case for their findings, plus limitations. Read it last and critically.\n- **Declarations:** funding, conflicts of interest, trial registration number. Short and often revealing.",
    },
    {
      heading: "2. Read in three passes, not front to back",
      body: "- **Pass 1, about 5 min: is it worth it?** Title, abstract, the question at the end of the introduction, the first lines of the conclusion, and every figure and table.\n- **Pass 2, about 20 min: understand it.** Methods carefully, then results beside the figures. Skim the discussion.\n- **Pass 3, about 15 min: be the sceptic.** Limitations, then the ones they didn't mention. Funding. Does the conclusion follow from the numbers?",
    },
    {
      heading: "3. Pull out PICO every time",
      body: "- **P**opulation: who? Age, sex, health, training status. (Young untrained men aren't your 55-year-old client, or a pregnant woman.)\n- **I**ntervention or exposure: what exactly? Dose, frequency, duration.\n- **C**omparison: against what? Nothing, a placebo, usual care, another programme?\n- **O**utcome: measured how? Muscle on MRI or a bathroom scale? Heart attacks, or a blood marker?\n\nIf you can't write PICO, you don't understand the study yet.",
    },
    {
      heading: "4. Study designs, from strongest to weakest (roughly)",
      body: "- **Systematic review:** a planned search for *every* study on one question, with rules for which count and a check of each one's quality.\n- **Meta-analysis:** the maths inside many systematic reviews: pooling the studies' results into one estimate, shown as a **forest plot**. Each line is a study (square = its result, size = its weight, line = its confidence interval); the diamond at the bottom is the pooled result; the vertical line is \"no effect\". A meta-analysis is only as good as what it pools.\n- **Network meta-analysis:** compares many options at once (A vs B vs C), partly through indirect comparisons. Treat \"X ranked best\" with care.\n- **Umbrella review:** a review of reviews.\n- **Cochrane review:** a systematic review done to Cochrane's strict standards, usually ending with a GRADE certainty rating.\n- **Randomised controlled trial (RCT):** people are randomly assigned to groups. Randomisation balances differences you know about *and* ones you don't, so it's the only design that shows cause on its own. Variants: crossover (everyone gets both), cluster (whole schools or clinics randomised), factorial (two or more treatments tested at once).\n- **Cohort study:** follows people over time, comparing exposures (steps, diet, cholesterol) with later outcomes. Shows association, not cause, because people who differ in one way differ in many.\n- **Case-control:** starts from people with a disease and looks back at their exposures. Prone to memory errors.\n- **Cross-sectional:** a single snapshot; can't tell which came first.\n- **Mendelian randomisation:** uses genes as a natural experiment for lifelong exposures.\n- **Case reports, animal, cell and mechanistic studies, expert opinion:** ideas worth testing, not answers about people.\n- **Guidelines and position stands:** expert recommendations. Trust them as far as they're built on systematic reviews and graded evidence.\n\nTomorrow's paper explains why this ladder is only a starting point: a badly run trial can be worse than a careful cohort.",
    },
    {
      heading: "5. Strong or weak? Ten questions for any paper",
      body: "1. Is the design right for the question? (A trial for \"does X cause Y\".)\n2. Who was studied, and are they like the people you care about?\n3. How many, for how long? (Sample size calculated in advance? Long enough for the outcome?)\n4. Were the groups comparable at the start? (Randomised with hidden allocation, or carefully adjusted?)\n5. Were outcomes measured well, and by people who didn't know the groups?\n6. Was it registered before it started, and is the headline outcome the one they registered?\n7. Who dropped out, and were they still analysed (intention-to-treat)?\n8. How big is the effect and how precise? (Effect size, confidence interval, absolute numbers.)\n9. Does it fit with other evidence?\n10. Who paid, and is the conclusion in proportion to the results?\n\nMostly strong answers: trust 4–5. Weak answers on the important ones (4, 5, 6) are enough to drop it to 2–3. The [field guide](/research/guide#designs) lists the strong and weak signs for each design.",
    },
    {
      heading: "6. Bias in five minutes",
      body: "- **Confounding:** a third factor drives both things. Coffee drinkers smoked more, so coffee looked harmful until smoking was accounted for.\n- **Reverse causation:** the outcome causes the exposure. People getting ill move less, so inactivity looks deadlier than it is.\n- **Healthy-user bias:** people who take supplements or follow advice are healthier in many other ways. The main reason supplement benefits seen in cohorts vanish in trials.\n- **Selection bias:** the people studied aren't like the people you'll apply it to.\n- **Measurement bias:** food questionnaires, a single blood test, unblinded assessors.\n- **Attrition bias:** more dropouts in one group.\n- **Publication bias:** positive studies get published; null ones sit in drawers.\n- **Outcome switching and p-hacking:** changing the headline outcome, or running analyses until something is \"significant\".\n- **Spin:** \"trend towards benefit\", \"promising\", a secondary result in the title.\n- **Conflict of interest:** doesn't make a result wrong, but raises the bar for checking.",
    },
    {
      heading: "7. The numbers that matter",
      body: "- **p-value:** how surprising the data would be if there were no real effect. It is *not* the chance the finding is true. p = 0.04 and p = 0.06 are nearly the same evidence.\n- **95% confidence interval:** the range of effects the data fit with. Wide = uncertain. Crossing 0 (or 1 for ratios) = possibly no effect.\n- **Mean difference:** the gap in real units (kg, mmHg). Ask: is it worth having?\n- **Standardised mean difference (Cohen's d):** a gap measured in standard deviations: about 0.2 small, 0.5 medium, 0.8 large.\n- **Risk, odds and hazard ratios:** 1 = no difference; 0.80 = 20% lower; 1.25 = 25% higher.\n- **Absolute risk and NNT:** \"halves the risk\" can mean 2% → 1%. Number needed to treat = 1 ÷ absolute difference (here, 100).\n- **Power:** small studies often can't detect real effects, so \"no effect\" can mean \"couldn't tell\".\n- **Intention-to-treat:** analyses everyone as randomised; keeps the fairness of randomisation.\n- **Primary vs secondary outcome:** the primary is what the study was built to test; positive secondaries with a null primary are only hypotheses.\n- **Surrogate vs hard outcome:** a marker (LDL, blood pressure) vs what people care about (heart attacks, deaths, function).\n- **Heterogeneity (I²):** how much studies in a meta-analysis disagree; over about 75% is high.\n- **GRADE:** the final certainty rating (high, moderate, low, very low) in good reviews and guidelines.",
    },
    {
      heading: "8. Check a paper's standing before you trust it",
      body: "- On its **PubMed** page, look for \"Retraction\", \"Erratum\" or \"Expression of concern\". Also search the [Retraction Watch Database](https://retractiondatabase.org/).\n- For trials, find the **registration** (an NCT number on [ClinicalTrials.gov](https://clinicaltrials.gov/), or CTRI, ChiCTR or ISRCTN via the [WHO registry search](https://trialsearch.who.int/)). Was it registered before it started? Is the primary outcome the same?\n- Is the **journal** indexed in MEDLINE (PubMed shows this)? Be wary of journals you can't find there, and of fast \"pay to publish\" outlets.\n- Check [PubPeer](https://pubpeer.com/) for comments from other scientists.\n- Then: who else has cited or criticised it? A published letter or a later bigger study can change the picture (Day 28 is an example).",
    },
    {
      heading: "9. Who the evidence is about",
      body: "Most exercise and nutrition research is on young, healthy, untrained men. Before you apply a result, ask whether it was tested in the people in front of you: women, pregnant or postpartum women, people around menopause, children and teens, older adults, or people with conditions like knee osteoarthritis, back pain, heart disease, diabetes or cancer. Results often hold up across groups, but sometimes they don't, and that's exactly what Days 5, 10, 20–23, 27, 29, 36 and 50 test.",
    },
    {
      heading: "10. How each day works",
      body: "1. **Brief:** why this paper and the one methods idea it teaches.\n2. **Read:** the three passes, with a timer.\n3. **Journal:** your appraisal in a fixed template: PICO, main result with numbers, red flags, a 1–5 trust rating, what it changes, one methods lesson. Saves as you type.\n4. **Compare:** once you submit, the worked appraisal opens. See what you caught and what you missed.\n5. **Quiz:** every answer explained.\n6. **Discuss:** ask Claude anything about the paper. The chat sees the paper's text and your journal, and is saved with the day.\n\nThe next day opens when you finish the journal and the quiz.",
    },
  ],
  journal: [
    { id: "why", label: "Why do you want to read research?", hint: "What decisions, for you or for clients, do you want it to change?", kind: "long" },
    { id: "designs", label: "In your own words: what's the difference between a systematic review, a meta-analysis and an RCT?", hint: "One line each.", kind: "long" },
    { id: "trap", label: "Which of the ten strong-or-weak questions do you think you'll miss most often?", hint: "Pick one and say why.", kind: "short" },
    { id: "claim", label: "One health claim you've heard and want to check by Day 90", hint: "For example: \"you need 30 g of protein per meal\", or \"don't lift heavy when pregnant\".", kind: "long" },
  ],
  appraisal: [
    {
      heading: "A model answer: review, meta-analysis, RCT",
      body: "- **Systematic review:** a planned, reproducible search for all the studies on a question, with set rules for inclusion and a quality check of each.\n- **Meta-analysis:** the statistical pooling of those studies' results into one estimate (the diamond on a forest plot). A review can exist without one, if the studies are too different to pool.\n- **RCT:** a single study where people are randomly assigned to groups, which is what lets it show cause.",
    },
    {
      heading: "What good journal entries look like",
      body: "Short and specific beats long and general. \"Small sample\" is weak; \"14 per group, so a 1 kg difference could easily be chance (CI −0.2 to 2.1)\" is strong. Always write the numbers down: effect, confidence interval, sample size, duration.",
    },
    {
      heading: "The traps most beginners fall into",
      body: "- Reading the abstract and stopping. Abstracts are where spin lives.\n- Treating p < 0.05 as \"true\" and p > 0.05 as \"no effect\". Look at the interval instead.\n- Forgetting the comparison group. \"Improved by 20%\" means nothing if the control improved by 18%.\n- Missing who was studied.\n- Trusting a big number of studies. A meta-analysis of 40 weak studies is still weak.\n- Relative risk without absolute risk.",
    },
    {
      heading: "Your claim to check",
      body: "Keep it in mind. Somewhere in the 90 days a paper will touch it. When that happens, use Discuss to ask how far that paper actually supports it.",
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
      q: "A supplement \"cut the risk of heart attack by 50%\". Risk went from 2 in 1,000 to 1 in 1,000. What's the number needed to treat?",
      options: [
        { text: "2", why: "That would need a 50-percentage-point drop. The absolute drop here is only 0.1 points." },
        { text: "50", why: "50% is the relative reduction, not a count of people." },
        { text: "1,000", why: "Right. Absolute reduction = 1 in 1,000, so 1,000 people take it for one to avoid a heart attack." },
        { text: "It can't be worked out.", why: "It can: NNT = 1 ÷ absolute risk reduction." },
      ],
      answer: 2,
    },
    {
      id: "d1q3",
      q: "What's the difference between a systematic review and a meta-analysis?",
      options: [
        { text: "They're the same thing.", why: "Often published together, but they're different steps." },
        { text: "A systematic review finds and appraises all the studies; a meta-analysis statistically pools their results.", why: "Right. A review can stop without pooling if the studies are too different." },
        { text: "A meta-analysis is a review that only includes RCTs.", why: "Meta-analyses can pool cohort studies too (Days 7, 82)." },
        { text: "A systematic review is an expert's opinion.", why: "That's a narrative review. A systematic review follows a planned, reproducible method." },
      ],
      answer: 1,
    },
    {
      id: "d1q4",
      q: "In a forest plot, a study's confidence-interval line crosses the vertical \"no effect\" line. What does that mean for that study?",
      options: [
        { text: "It found the treatment harmful.", why: "Not necessarily. Crossing means its data fit benefit, no effect or harm." },
        { text: "Its result is compatible with no effect.", why: "Right. On its own it can't rule out zero, though it still adds to the pooled estimate." },
        { text: "It should have been excluded.", why: "No. Excluding studies for their results would bias the review." },
        { text: "It was the largest study.", why: "Size is shown by the square, not by where the line falls." },
      ],
      answer: 1,
    },
    {
      id: "d1q5",
      q: "A cohort study finds people who drink 3 cups of coffee a day die less. Which conclusion is justified?",
      options: [
        { text: "Coffee extends life.", why: "A causal claim. A cohort can't rule out that coffee drinkers differ in other ways." },
        { text: "Coffee drinking is associated with lower mortality in this population, after the adjustments they made.", why: "Right: association, with confounding possibly left over. You'll read this exact paper on Day 79." },
        { text: "Nothing: cohort studies are useless.", why: "Too far. Cohorts are often the best evidence for long-term outcomes; they need careful reading." },
        { text: "Coffee is harmful, because the study must be biased.", why: "Bias makes results uncertain, not reversed." },
      ],
      answer: 1,
    },
    {
      id: "d1q6",
      q: "Supplement users in a large cohort live longer, but trials of the same supplement show no benefit. What's the most likely explanation?",
      options: [
        { text: "The trials were too short to show anything.", why: "Possible in some cases, but it doesn't explain the pattern seen across many supplements." },
        { text: "Healthy-user bias: people who take supplements are healthier in many other ways.", why: "Right. The cohort picks up the kind of person, the trial isolates the pill (Days 56–59, 83)." },
        { text: "Supplements only work in real life, not in trials.", why: "No mechanism for that; randomisation is what removes the confounding." },
        { text: "The cohort must have been retracted.", why: "Nothing suggests misconduct; it's a design limitation." },
      ],
      answer: 1,
    },
    {
      id: "d1q7",
      q: "A trial randomised 120 people, 30 dropped out, and only the 90 who finished were analysed. What's the concern?",
      options: [
        { text: "None: dropouts don't matter.", why: "They do if they differ between groups or in why they left." },
        { text: "Without intention-to-treat analysis, the groups may no longer be comparable, so the result can be biased.", why: "Right. Look for an intention-to-treat analysis and the dropout reasons per group (Day 39 is an example)." },
        { text: "90 is too few for any trial.", why: "Size matters, but the specific problem here is who was left out." },
        { text: "The trial must be retracted.", why: "It's a weakness, not misconduct." },
      ],
      answer: 1,
    },
    {
      id: "d1q8",
      q: "A trial was registered with \"blood pressure at 12 months\" as its primary outcome, but the paper headlines a positive change in cholesterol. What should you think?",
      options: [
        { text: "Fine: cholesterol matters too.", why: "It may, but headlining a different outcome than registered is a classic warning sign." },
        { text: "Possible outcome switching: check the registered primary outcome's result and treat the cholesterol finding as secondary.", why: "Right. This is why you check the registration." },
        { text: "Registrations are just paperwork.", why: "They're the only way to know what was planned before the data came in." },
        { text: "The cholesterol result must be false.", why: "It's not false, just weaker evidence: one of many outcomes, not the one the trial was built for." },
      ],
      answer: 1,
    },
    {
      id: "d1q9",
      q: "A meta-analysis reports I² = 85%. What does that tell you?",
      options: [
        { text: "85% of the studies were positive.", why: "I² isn't a count of positive studies." },
        { text: "The studies disagree a lot more than chance would explain, so one pooled number may hide real differences.", why: "Right. Look for subgroup or sensitivity analyses that explain why." },
        { text: "The result is 85% certain.", why: "I² measures inconsistency, not certainty." },
        { text: "The meta-analysis is invalid.", why: "Not automatically, but it needs careful reading." },
      ],
      answer: 1,
    },
    {
      id: "d1q10",
      q: "A study of young men shows a training method builds muscle. A client is 6 months postpartum. What's the right move?",
      options: [
        { text: "Apply it directly: muscle is muscle.", why: "Often similar, but you don't know without evidence in that group." },
        { text: "Check whether there's evidence in postpartum women, and adapt with that in mind (e.g., pelvic floor).", why: "Right. Population is the P in PICO. Day 29 covers pelvic floor training after birth." },
        { text: "Never use research for women.", why: "Research applies widely; you just check whom it was tested on." },
        { text: "Wait until a trial on exactly that client exists.", why: "Too strict: you use the closest good evidence and say where it's thin." },
      ],
      answer: 1,
    },
  ],
  links: [
    { title: "Field guide (this course): designs, strong vs weak, bias and numbers", url: "/research/guide", note: "Keep it open while you read." },
    { title: "CASP checklists (free, one per study type)", url: "https://casp-uk.net/casp-tools-checklists/", note: "Print the systematic review and RCT ones for Phases 1 and 2." },
    { title: "Greenhalgh: How to read a paper. Getting your bearings (BMJ, 1997)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2127173/", note: "The classic series, free. The book of the same name expands it." },
    { title: "Greenhalgh: Statistics for the non-statistician I (BMJ, 1997)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2127256/" },
    { title: "Greenhalgh: Statistics for the non-statistician II: \"significant\" relations (BMJ, 1997)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2127270/" },
    { title: "PubMed user guide: filters (article type, free full text)", url: "https://pubmed.ncbi.nlm.nih.gov/help/" },
    { title: "Stronger By Science: research breakdowns", url: "https://www.strongerbyscience.com/research-spotlight/", note: "Strength-training studies appraised in plain language." },
  ],
};
