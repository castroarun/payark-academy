import type { DayMaterial } from "../types";

// Day 2: Murad et al. 2016, "New evidence pyramid" (Evid Based Med). PMID 27339128.
// Written from the full text (PMC4975798), read 2026-12-04.

export const DAY02: DayMaterial = {
  day: 2,
  pmid: "27339128",
  brief: [
    {
      heading: "Why this paper first",
      body: "Yesterday you met the evidence pyramid. This two-page paper, by evidence-based-medicine researchers at the Mayo Clinic, argues the pyramid is too simple, and shows how the field now thinks about it. It's short and has no statistics to wrestle with, so today is about the ideas you'll use for the next 88 days.",
    },
    {
      heading: "The methods idea",
      body: "**Study design is a starting point for how much to trust a result, not the answer.** A trial can be rated down (poor blinding, imprecise result) and an observational study rated up (a huge, consistent effect). That's the GRADE approach, which you'll read properly on Day 19.",
    },
    {
      heading: "What to look for",
      body: "- The two changes the authors make to the pyramid, and the reason for each.\n- Their two examples: one where trials are rated *down*, one where non-randomised evidence is rated *up*.\n- What they say a systematic review *is*, if not the top of the pyramid.\n- This is an opinion piece. Ask: what kind of evidence supports an opinion piece?",
    },
  ],
  passes: {
    pass1: ["Read the abstract and look at Figure 1 (three pyramids, A to C).", "In one sentence: what are they proposing?"],
    pass2: ["Read the two \"Rationale for modification\" sections.", "Note each example and its numbers (the relative risk of 0.95 and its interval; the 9% / 19% / 46% mortality figures)."],
    pass3: ["Read \"Implications and limitations\".", "What could go wrong if a reader took the new pyramid too far?"],
  },
  journal: [
    { id: "pico", label: "What kind of paper is this, and what is it arguing?", hint: "This isn't a study, so PICO doesn't fit. Name the article type and the claim.", kind: "long" },
    { id: "result", label: "The two modifications, in your words", hint: "One line each, with the reason.", kind: "long" },
    { id: "flags", label: "Weaknesses or things to watch", hint: "What kind of evidence is an opinion piece? What does the new pyramid not tell you?", kind: "long" },
    { id: "trust", label: "How far do you trust the argument? (1–5)", kind: "trust" },
    { id: "change", label: "What this changes for you", hint: "How will you read tomorrow's meta-analysis differently?", kind: "long" },
    { id: "lesson", label: "One methods lesson", kind: "short" },
  ],
  keyNumbers: [
    { label: "Article type", value: "Perspective / commentary (no new data)" },
    { label: "Example 1 (rated down)", value: "Meta-analysis of 5 RCTs, glucose control in hospital: RR 0.95 (95% CI 0.72 to 1.25), poor concealment and blinding" },
    { label: "Example 2 (not top of the pyramid)", value: "Meta-analysis of 112 case series: mortality 9% vs 19% vs 46% by repair type" },
  ],
  appraisal: [
    {
      heading: "What it is",
      body: "A perspective article (no new data) from the Mayo Clinic evidence-based practice group, published in *Evidence-Based Medicine* (BMJ). It argues for two changes to the familiar pyramid of study designs.",
    },
    {
      heading: "The argument",
      body: "- **Change 1: the lines between designs become wavy.** Following GRADE, certainty depends on risk of bias, imprecision, inconsistency, indirectness and publication bias, not on design alone. Their example: five RCTs on intensive glucose control in hospital pooled to RR 0.95 (95% CI 0.72 to 1.25). The interval includes a sizeable benefit *and* a sizeable harm, and most trials had weak allocation concealment and blinding, so the evidence is rated down despite being RCTs. In the other direction, hip replacement for disabling osteoarthritis has never needed an RCT; the effect is so large and consistent that the observational evidence is rated up.\n- **Change 2: systematic reviews come off the top.** A review is a *lens* for viewing other studies, not a design of its own. A meta-analysis of 112 surgical case series (mortality 9% vs 19% vs 46%) is still case-series evidence with heavy confounding; pooling didn't make it trial-grade.",
    },
    {
      heading: "Strengths",
      body: "- Clear, concrete examples for each point, with numbers.\n- Matches how guideline bodies now work (GRADE is used by WHO, Cochrane and many others).\n- The authors name a cost of their own idea: treating reviews only as a lens may undersell their power to *discover* things single studies can't (for example a rare side effect).",
    },
    {
      heading: "Weaknesses and what to watch",
      body: "- **It's an opinion piece.** It sits low on any pyramid itself: argument and examples, not data. Its value is in how well the reasoning holds, which here is well.\n- The examples are hand-picked. They show the pyramid *can* mislead; they don't show how often.\n- The new pyramid is less usable as a quick rule. Wavy lines tell you to judge each body of evidence, but not how. You need GRADE (Day 19) to fill that in.\n- Some people read \"design doesn't decide quality\" as \"all designs are equal\". The authors don't say that: randomisation still removes confounding that no observational analysis can fully remove.",
    },
    {
      heading: "What it means for you",
      body: "From tomorrow, when you read a meta-analysis, judge two things separately: (1) was the *review* done well (search, selection, risk-of-bias assessment), and (2) how good is the *evidence it pooled*? A well-done review of weak studies gives a precise answer you still can't trust much.",
    },
    {
      heading: "Trust rating",
      body: "**4/5** as an argument. It's well reasoned and matches mainstream practice; it's still one group's perspective, supported by examples rather than a systematic study.",
    },
  ],
  quiz: [
    {
      id: "d2q1",
      q: "What is the first change Murad and colleagues make to the pyramid?",
      options: [
        { text: "They move randomised trials above systematic reviews.", why: "They don't change the order of the designs. They change what the lines between the designs mean." },
        { text: "They make the lines between the designs wavy, not straight.", why: "They keep the same order of designs but make the straight lines between them wavy. That means a study can move up or down depending on how well it was done: a badly run trial can drop below a good cohort study. This follows GRADE, the system that rates evidence up or down for things like risk of bias, vague results, studies that disagree, or studies done on a different group from the one you care about." },
        { text: "They split the pyramid into separate ones for therapy and harm.", why: "Different questions do suit different designs, but the paper's first change is to make the lines between levels wavy." },
        { text: "They add GRADE certainty ratings beside each level of the pyramid.", why: "GRADE drives the change, but the first visible change is the wavy lines: a study can move up or down a level." },
      ],
      answer: 1,
    },
    {
      id: "d2q2",
      q: "A meta-analysis of five RCTs reports RR 0.95 (95% CI 0.72 to 1.25). Why do the authors say this evidence shouldn't rank high?",
      options: [
        { text: "Five trials are too few for the pooled estimate to be precise enough.", why: "Imprecision is part of it, but the authors' point is both: the interval spans benefit and harm, and most trials had a high risk of bias." },
        { text: "The range covers real benefit and harm, and most trials were poorly run.", why: "Two problems. 1) The result is too vague. RR 0.95 is the best guess, but the range runs from 0.72 (about 28% fewer events) to 1.25 (25% more). That covers real benefit and real harm, so it doesn't answer the question. 2) Most trials weren't run well: the next assignment wasn't properly hidden and people weren't properly blinded, so they could know or guess their group. GRADE lowers evidence for both." },
        { text: "A risk ratio of 0.95 is too close to 1 to matter in practice.", why: "The point estimate is close to 1, but the real problem is the range: it allows a 28% benefit or a 25% harm, from mostly weak trials." },
        { text: "Relative risks can't be pooled across trials with different designs.", why: "They can. Combining relative risks is routine in meta-analyses." },
      ],
      answer: 1,
    },
    {
      id: "d2q3",
      q: "Why do the authors take systematic reviews off the top of the pyramid?",
      options: [
        { text: "Reviewers' choices about which studies to include can bias them.", why: "True of poorly done reviews, but the paper's reason is more basic: a review can only be as trustworthy as the studies it pools." },
        { text: "A review can only be as trustworthy as the studies it pools.", why: "A review doesn't create new evidence; it gathers studies that already exist. So it can only be as strong as what it gathers: a meta-analysis of weak case series is still weak evidence. That's why they show reviews as a lens you look through, not as the top step." },
        { text: "A large, well-run trial can give stronger evidence than a review.", why: "Sometimes true, but it isn't why the authors move reviews: they make them a lens for viewing the studies, not a level above them." },
        { text: "A single large, well-run trial can outweigh a review of small ones.", why: "Sometimes true, but not the paper's reason: a review can only be as trustworthy as the studies it pools." },
      ],
      answer: 1,
    },
    {
      id: "d2q4",
      q: "Where does this paper itself sit as evidence?",
      options: [
        { text: "High, since it's written by leading experts in evidence methods.", why: "Expertise makes it worth reading, but an argument paper is judged by its reasoning and examples, not by who wrote it." },
        { text: "Low: it's an argument, so you judge its reasoning and examples.", why: "It's a perspective piece: experts making an argument, with no new data. On the old pyramid that sits near the bottom. But you don't judge an argument by its label. You judge whether its reasoning holds up and whether its examples are sound." },
        { text: "Moderate: it's peer-reviewed and widely cited in its field.", why: "Peer review and citations don't turn an argument into strong evidence. It sits low; judge its reasoning." },
        { text: "It's hard to appraise, since it reports no new data of its own.", why: "Argument papers can be appraised: you judge the reasoning and examples. It sits low." },
      ],
      answer: 1,
    },
    {
      id: "d2q5",
      q: "Hip replacement for disabling arthritis has no RCT against no surgery. According to the paper, how certain is the evidence it works?",
      options: [
        { text: "Low, because GRADE starts observational evidence at low.", why: "It does start low, but GRADE lets it be rated up when the effect is large and consistent, as here." },
        { text: "Rated up, because the benefit is large and consistent across studies.", why: "There's no trial, but people with disabling arthritis improve a lot after surgery, consistently, study after study. An effect that big and that steady is hard to explain by bias alone. GRADE lets you rate observational evidence up when the effect is large and consistent." },
        { text: "Moderate, because surgery is hard to blind or randomise against no surgery.", why: "That explains why no trial exists, not how certain the evidence is. The paper says it's rated up for a large, consistent effect." },
        { text: "Moderate, because observational studies start at moderate in GRADE.", why: "In GRADE, observational studies start at low, not moderate. They can be rated up from there, which is what happens here because the effect is large and consistent." },
      ],
      answer: 1,
    },
  ],
  links: [
    { title: "GRADE (Day 19): Guyatt et al. 2008, BMJ", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2335261/", note: "The framework behind the wavy lines." },
  ],
};
