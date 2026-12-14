// ─────────────────────────────────────────────────────────────
// Research Lab field guide: the reference you keep open while reading.
// Day 1 teaches it; every day links back to it. Light markdown in bodies
// (**bold**, *italic*, [link](url), "- " bullets).
// ─────────────────────────────────────────────────────────────

export interface DesignCard {
  id: string;
  name: string;
  what: string;
  canShow: string;
  strong: string[];
  weak: string[];
  example?: string;
}

export interface Term { term: string; plain: string; watch?: string }

export const PAPER_ANATOMY: { part: string; find: string }[] = [
  { part: "Title and abstract", find: "The claim in one breath. Useful for deciding whether to read on; never enough to judge the paper, because abstracts are where spin lives." },
  { part: "Introduction", find: "Why the study was done. The last paragraph states the question or hypothesis: write it down." },
  { part: "Methods", find: "Who was studied, how they were chosen and allocated, what was done, compared with what, how outcomes were measured, which outcome was primary, and how the analysis was planned. Most of the judging happens here." },
  { part: "Results", find: "The numbers. Start with the participant flow (how many started, how many finished), then the primary outcome with its effect size and confidence interval. Read beside the tables and figures." },
  { part: "Discussion", find: "The authors' interpretation and limitations. Read it last, and critically: it's their case, not a neutral summary." },
  { part: "Declarations", find: "Funding, conflicts of interest, trial registration number, data availability. Short, and often revealing." },
  { part: "Supplementary files", find: "Full search strategies, risk-of-bias tables, extra outcomes. Where the details that didn't fit end up, sometimes inconvenient ones." },
];

export const DESIGNS: DesignCard[] = [
  {
    id: "sr",
    name: "Systematic review",
    what: "A pre-planned, reproducible search for every study on one question, with set rules for which to include and a formal check of each one's risk of bias.",
    canShow: "What the whole body of evidence says, and how good it is. Only as strong as the studies it gathers.",
    strong: ["Protocol registered in advance (PROSPERO, Cochrane)", "Several databases searched, plus trial registries", "Two reviewers screened and extracted independently", "Risk of bias assessed for every study (RoB 2, ROBINS-I)", "Certainty rated with GRADE", "PRISMA flow chart and checklist"],
    weak: ["No protocol, or the question changed after the search", "One database, English only", "No risk-of-bias assessment, or one that's ignored in the conclusions", "Includes studies of very different designs without separating them", "Authors are also authors of most included studies, with no independent check"],
  },
  {
    id: "ma",
    name: "Meta-analysis",
    what: "The statistical step inside many systematic reviews: combining the studies' results into one pooled estimate, weighted by each study's precision. Shown as a forest plot.",
    canShow: "A more precise estimate than any single study, and whether results are consistent. Can't fix bias in the studies it pools: pooling ten biased studies gives a precise, biased answer.",
    strong: ["Pools studies that are similar enough (people, intervention, outcome)", "Low or explained heterogeneity (I²)", "Random-effects model when studies differ", "Sensitivity analysis: result holds when high-risk studies are removed", "Checks for publication bias (funnel plot) when there are 10+ studies", "Reports absolute effects, not just relative"],
    weak: ["Very high I² with no explanation", "Result driven by one or two large or odd studies", "Many subgroup analyses, with one 'significant' subgroup headlined", "Double counting: the same people entered twice", "Pools observational studies and presents the result as causal"],
    example: "Day 3 (protein supplements), Day 28 (creatine and memory: a teaching case)",
  },
  {
    id: "nma",
    name: "Network meta-analysis",
    what: "A meta-analysis that compares many options at once (A vs B vs C), combining direct comparisons with indirect ones (A vs C worked out through B).",
    canShow: "Which of several options tends to do best. Rankings are fragile: look at the size and certainty of the differences, not just the order.",
    strong: ["The trials are similar enough for indirect comparison (transitivity)", "Direct and indirect results agree (consistency)", "Certainty rated for each comparison"],
    weak: ["A ranking headline ('X is best') where the differences are small or uncertain", "Many comparisons rest only on indirect evidence"],
    example: "Day 4 (sets, reps and load), Day 12 (exercise and blood pressure)",
  },
  {
    id: "umbrella",
    name: "Umbrella review",
    what: "A review of reviews: gathers many systematic reviews on related questions and grades how credible each finding is.",
    canShow: "The big picture across many outcomes. Inherits every weakness of the reviews underneath, and the same trials can appear in several of them.",
    strong: ["Grades credibility (e.g., class I–IV, or GRADE)", "Deals with overlap between reviews"],
    weak: ["Counts 'significant' findings without asking how good each is"],
    example: "Day 15 (exercise and depression), Day 78 (ultra-processed food)",
  },
  {
    id: "rct",
    name: "Randomised controlled trial (RCT)",
    what: "People are randomly allocated to the treatment or a comparison, then followed to compare outcomes. Randomisation balances known and unknown differences between the groups, which no other design can do.",
    canShow: "Cause and effect, for the people, dose and duration tested. Small or short trials can't show long-term or rare effects.",
    strong: ["Registered before it started, with the primary outcome named", "Allocation concealed (the recruiter couldn't know the next assignment)", "Blinding where possible, at least of the people measuring outcomes", "Sample size calculated in advance, and reached", "Few dropouts, analysed by intention-to-treat", "Primary outcome reported as registered", "Hard outcomes (events, deaths) or well-validated measures"],
    weak: ["Not registered, or registered after it started", "Outcome switching: headline outcome differs from the registered one", "Per-protocol (completers) analysis only", "Tiny groups, many outcomes, one 'significant'", "Stopped early for benefit (overestimates effects)", "Surrogate outcomes only (a blood marker, not disease)", "Control group did nothing at all, when an active control was possible"],
    example: "Days 31–60",
  },
  {
    id: "rct-variants",
    name: "Trial variants: crossover, cluster, factorial",
    what: "- **Crossover:** each person gets both treatments in turn, so they're their own control (needs a washout; only for effects that wear off).\n- **Cluster:** whole groups (schools, clinics) are randomised; analysis must account for it.\n- **Factorial:** tests two or more treatments at once (A, B, both, neither), as in VITAL and DO-HEALTH.",
    canShow: "Same as an RCT, with more efficiency. Each variant has its own traps.",
    strong: ["Crossover: adequate washout, carryover checked", "Cluster: analysis adjusted for clustering", "Factorial: checks whether the treatments interact"],
    weak: ["Crossover analysed as if it were two separate groups", "Cluster trial with few clusters", "Factorial results reported for the 'best' combination only"],
  },
  {
    id: "cohort",
    name: "Cohort study",
    what: "Follows a group over time, measuring an exposure (steps, diet, a blood marker) and later outcomes. Prospective (from now on) or retrospective (from records).",
    canShow: "Associations, long-term and rare outcomes, and how risk changes with dose. Not cause on its own, because exposed and unexposed people differ in other ways (confounding).",
    strong: ["Large, followed for years, few lost", "Exposure measured objectively (device, blood test) and repeatedly", "Adjusts for the main confounders, chosen in advance", "Excludes early events or people sick at baseline (reverse causation)", "Dose-response, consistent across groups, plausible mechanism", "Results replicated in other cohorts and fit with trials"],
    weak: ["Exposure measured once, by questionnaire (e.g., one diet recall)", "Small relative risks (under about 1.5) presented as causal", "Healthy-user bias not addressed", "Hundreds of exposures tested, a few highlighted", "Press release says 'causes' or 'prevents'"],
    example: "Days 61–85",
  },
  {
    id: "casecontrol",
    name: "Case-control study",
    what: "Starts with people who have the disease (cases) and similar people who don't (controls), then looks back at past exposures.",
    canShow: "Associations for rare diseases, quickly. Very prone to recall bias and to choosing the wrong controls.",
    strong: ["Controls from the same population as cases", "Exposure from records, not memory"],
    weak: ["Exposure from people's memory after diagnosis (recall bias)", "Hospital controls who differ from cases in many ways"],
  },
  {
    id: "cross",
    name: "Cross-sectional study and surveys",
    what: "One snapshot: exposure and outcome measured at the same time.",
    canShow: "How common something is, and what goes together. Can't show which came first.",
    strong: ["Representative sample, high response rate", "Validated questionnaires"],
    weak: ["Claims about cause or direction", "Volunteer or online samples generalised to everyone"],
  },
  {
    id: "mr",
    name: "Mendelian randomisation (MR)",
    what: "Uses genes that nudge an exposure (e.g., lifelong lower LDL) as a natural experiment, since genes are randomly handed out at conception.",
    canShow: "Evidence about cause from observational data, for lifelong small differences. Fails if the genes affect the outcome by another route (pleiotropy).",
    strong: ["Several independent genetic variants agree", "Sensitivity methods for pleiotropy (MR-Egger, weighted median)", "Fits trial evidence"],
    weak: ["One variant, or weak instruments", "Results that trials have contradicted, presented without caveat"],
    example: "Day 70 (lifelong LDL)",
  },
  {
    id: "lowest",
    name: "Case reports, mechanistic, animal and cell studies, expert opinion",
    what: "Single patients, lab mechanisms, mice, cells, or an expert's view.",
    canShow: "Ideas worth testing, and how things might work. Not what happens to people.",
    strong: ["Clearly framed as hypothesis-generating"],
    weak: ["Mouse or cell results headlined as human health advice", "'Mechanism' used to dismiss trial results"],
  },
  {
    id: "consensus",
    name: "Narrative reviews, position stands and guidelines",
    what: "Experts summarise the evidence and make recommendations. Guidelines and position stands should be built on systematic reviews; narrative reviews often aren't.",
    canShow: "Practical recommendations and expert judgement. Trust depends on how the evidence behind them was gathered and graded.",
    strong: ["Based on systematic reviews, with certainty ratings for each recommendation", "Panel's conflicts of interest declared and managed", "Says where evidence is weak"],
    weak: ["No method for finding evidence", "Panel funded by the industry whose product it recommends", "Every recommendation stated with the same confidence"],
    example: "Day 27 (cancer survivors), Day 85 (sarcopenia definition)",
  },
];

/** Ten questions that sort strong papers from weak ones, for any design. */
export const SCORECARD: { q: string; strong: string; weak: string }[] = [
  { q: "Is the question clear and the design right for it?", strong: "A trial for 'does X cause Y'; a cohort for long-term risk", weak: "Causal claims from a cross-sectional survey" },
  { q: "Who was studied, and are they like the people you care about?", strong: "Population, age, sex and health status match your use", weak: "Young untrained men generalised to older women" },
  { q: "How many, and for how long?", strong: "Sample size calculated and reached; duration fits the outcome", weak: "10 per group; 6 weeks for a long-term claim" },
  { q: "Were groups comparable from the start?", strong: "Randomised with concealed allocation; or careful adjustment for confounders", weak: "Volunteers chose their group; baseline differences ignored" },
  { q: "Were outcomes measured well and blind?", strong: "Validated, objective measures; assessors blinded", weak: "Self-report, unblinded, or a surrogate marker" },
  { q: "Was it registered, and do reported outcomes match?", strong: "Registered before starting; primary outcome reported as planned", weak: "No registration, or a different outcome headlined" },
  { q: "Who dropped out, and how was it handled?", strong: "Few losses, balanced; intention-to-treat analysis", weak: "Many losses; completers-only analysis" },
  { q: "How big is the effect, and how precise?", strong: "Effect size with a narrow confidence interval; absolute numbers given", weak: "Only p-values; relative risk only; wide interval" },
  { q: "Does it fit with other evidence?", strong: "Consistent with other studies and a plausible mechanism", weak: "A single surprising result, contradicted elsewhere" },
  { q: "Who paid, and is the conclusion proportionate?", strong: "Independent funding or managed conflicts; cautious conclusion", weak: "Sponsor's product tested; abstract claims more than results show" },
];

export const BIAS_TERMS: Term[] = [
  { term: "Confounding", plain: "A third factor linked to both exposure and outcome makes them look connected. Coffee drinkers who smoke more, say.", watch: "The main weakness of observational studies. Adjustment helps but never fully removes it." },
  { term: "Reverse causation", plain: "The outcome causes the exposure, not the other way round. People who are getting ill move less, so 'inactivity' looks deadly.", watch: "Look for exclusion of early deaths or of people ill at the start." },
  { term: "Healthy-user bias", plain: "People who take supplements or follow advice tend to be healthier in many other ways.", watch: "Explains many supplement 'benefits' that trials then fail to find." },
  { term: "Selection bias", plain: "The people studied differ systematically from the people you want to apply it to, or groups were formed unfairly.", watch: "Volunteers, clinic patients, UK Biobank's healthier-than-average members." },
  { term: "Measurement (information) bias", plain: "The exposure or outcome is measured badly, or differently between groups.", watch: "Food questionnaires; one blood test; unblinded assessors." },
  { term: "Recall bias", plain: "People remember past exposures differently once they know they're ill.", watch: "Case-control studies using memory." },
  { term: "Performance and detection bias", plain: "Knowing the group changes how people behave (performance) or how outcomes are measured (detection).", watch: "Why blinding matters, even when participants can't be blinded." },
  { term: "Attrition bias", plain: "Dropouts differ between groups, so the people left aren't comparable any more.", watch: "Compare dropouts per group; prefer intention-to-treat." },
  { term: "Publication bias", plain: "Positive studies are published more often, so the literature overstates effects.", watch: "Funnel plots in meta-analyses; trial registries show unpublished trials." },
  { term: "Outcome switching and p-hacking", plain: "Changing the headline outcome, or running many analyses until one is 'significant'.", watch: "Compare the paper with its registration; count the outcomes and subgroups." },
  { term: "Spin", plain: "Wording that makes results sound better than they are: 'trend towards', 'promising', a secondary result in the title.", watch: "Read the numbers, then reread the abstract." },
  { term: "Conflict of interest", plain: "Authors or funders who gain from a particular result.", watch: "Doesn't make a result wrong; raises the bar for checking the choices that could tilt it." },
];

export const NUMBER_TERMS: Term[] = [
  { term: "p-value", plain: "How surprising the data would be if there were no real effect. Not the chance the finding is true.", watch: "0.04 and 0.06 are nearly the same evidence. Look at the interval instead." },
  { term: "95% confidence interval (CI)", plain: "The range of effects the data are compatible with.", watch: "Wide = uncertain. Crossing 0 (for differences) or 1 (for ratios) = possibly no effect." },
  { term: "Mean difference (MD)", plain: "The average difference between groups, in real units (kg, mmHg).", watch: "Easiest to judge: is that difference worth having?" },
  { term: "Standardised mean difference (SMD, Cohen's d)", plain: "A difference expressed in standard deviations, so different scales can be pooled.", watch: "About 0.2 small, 0.5 medium, 0.8 large." },
  { term: "Risk ratio (RR), odds ratio (OR), hazard ratio (HR)", plain: "How much more or less likely an outcome is in one group. 1 = no difference; 0.80 = 20% lower; 1.25 = 25% higher.", watch: "Odds ratios exaggerate when the outcome is common. Hazard ratios are about rates over time." },
  { term: "Absolute risk reduction (ARR) and number needed to treat (NNT)", plain: "The actual difference in risk (2% → 1% = 1 point), and how many people need treating for one to benefit (1 ÷ ARR = 100).", watch: "Always look for these behind a 'halves the risk' headline." },
  { term: "Statistical power and sample size", plain: "The chance a study would detect a real effect of a given size. Small studies have low power.", watch: "A small 'no effect' study often means 'couldn't tell'." },
  { term: "Intention-to-treat (ITT) vs per-protocol", plain: "ITT analyses everyone as randomised; per-protocol only those who stuck to it.", watch: "ITT keeps the fairness of randomisation. Per-protocol alone can mislead." },
  { term: "Primary vs secondary outcomes", plain: "The primary outcome is the one the study was designed and powered for; secondary ones are extras.", watch: "Positive secondary results with a null primary are hypotheses, not findings." },
  { term: "Surrogate vs hard outcome", plain: "A marker (LDL, blood pressure, muscle protein synthesis) versus what people care about (heart attacks, deaths, function).", watch: "Surrogates don't always move with the hard outcome (Day 42: Look AHEAD)." },
  { term: "Subgroup analysis", plain: "Checking the effect in groups (men/women, young/old).", watch: "Many subgroups = some 'significant' by chance. Trust only pre-specified ones with a test for interaction." },
  { term: "Heterogeneity (I²)", plain: "How much studies in a meta-analysis disagree beyond chance. Roughly: under 30% low, over 75% high.", watch: "High I² means one pooled number may hide real differences." },
  { term: "Funnel plot", plain: "Each study's effect plotted against its size. Missing small negative studies make it lopsided.", watch: "A sign of publication bias, not proof." },
  { term: "Sensitivity analysis", plain: "Re-running the analysis another way (without high-risk studies, a different model) to see if the result holds.", watch: "A result that survives is more trustworthy." },
  { term: "Dose-response", plain: "Whether more exposure goes with more effect.", watch: "Strengthens a causal case; a J- or U-shape needs careful reading." },
  { term: "GRADE certainty", plain: "High, moderate, low or very low confidence that the true effect is close to the estimate.", watch: "The bottom line of good reviews and guidelines (Day 19)." },
];

export const CHECK_SOURCES: { title: string; url: string; note: string }[] = [
  { title: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/", note: "Find the paper, see if it's indexed, and look for 'Retraction', 'Erratum' or 'Comment' links on its page." },
  { title: "Retraction Watch Database", url: "https://retractiondatabase.org/", note: "Search a title or author for retractions and expressions of concern." },
  { title: "ClinicalTrials.gov", url: "https://clinicaltrials.gov/", note: "Look up a trial's registration (NCT number): when it was registered and its planned primary outcome." },
  { title: "WHO trial registry search (ICTRP)", url: "https://trialsearch.who.int/", note: "Covers other registries, including ChiCTR (China), ISRCTN and CTRI (India)." },
  { title: "PROSPERO", url: "https://www.crd.york.ac.uk/prospero/", note: "Registered protocols for systematic reviews." },
  { title: "PubPeer", url: "https://pubpeer.com/", note: "Post-publication comments by scientists, often where problems surface first." },
  { title: "CASP checklists", url: "https://casp-uk.net/casp-tools-checklists/", note: "Free printable checklists, one per study design." },
];
