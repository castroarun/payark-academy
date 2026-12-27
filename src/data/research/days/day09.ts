import type { DayMaterial } from "../types";

// Day 9: Page et al. 2021, The PRISMA 2020 statement: an updated guideline for reporting systematic reviews
// (BMJ 372:n71). PMID 33782057. Written from the full text (PMC8005924), read 2026-12-18.
// A methods paper (a reporting guideline), so the journal uses its own fields, like Day 2.

export const DAY09: DayMaterial = {
  day: 9,
  pmid: "33782057",
  brief: [
    {
      heading: "Why this paper",
      body: "You've now read five reviews. Each one had a flow chart of studies found and excluded, a search strategy, a risk-of-bias section and a funding statement. That's not a coincidence: it's **PRISMA**, the checklist journals ask review authors to follow. Today you learn the checklist, so you can spot a review that leaves out what you need to judge it.",
    },
    {
      heading: "The methods idea: reporting, not quality",
      body: "PRISMA tells authors what to **report**: why the review was done, what they did, what they found. It's **not** a tool for judging how well a review was done, and the authors say so. A review can tick every PRISMA box and still be badly done; but if it *doesn't* report something, you can't judge that part at all.\n\nThink of it as a food label. A full label doesn't make the food healthy, but a missing label means you can't tell.",
    },
    {
      heading: "What to look for",
      body: "- How many items the checklist has, and its seven sections.\n- What's new since PRISMA 2009, especially certainty of evidence, competing interests, and data and code availability.\n- What the flow diagram shows.\n- What PRISMA says it is *not* for.\n- Who wrote it, and their own competing interests.",
    },
  ],
  passes: {
    pass1: [
      "Abstract and the summary points box.",
      "Table 1 (the 27-item checklist): skim the item names.",
      "Figure 1 (the flow diagram template).",
    ],
    pass2: [
      "How PRISMA 2020 was developed (survey, meeting, feedback).",
      "The list of changes from PRISMA 2009, with item numbers.",
      "The abstract checklist (12 items).",
    ],
    pass3: [
      "What PRISMA is not for (conduct, quality, protocols).",
      "Extensions for network meta-analyses and other review types.",
      "Competing interests. Then open Day 4, 5 or 6 and find its flow diagram.",
    ],
  },
  journal: [
    { id: "pico", label: "What is PRISMA for, and what is it not for?", hint: "One or two sentences each.", kind: "long" },
    { id: "result", label: "Three checklist items you'll look for in every review from now on, and why", hint: "Use the item numbers if you can.", kind: "long" },
    { id: "flags", label: "Try it: pick one review from Days 3–8. Which PRISMA items did it report well, and which were missing or hard to find?", kind: "long" },
    { id: "trust", label: "How useful is PRISMA to you as a reader? (1–5)", kind: "trust" },
    { id: "change", label: "What this changes for you", hint: "How will you open the next review?", kind: "long" },
    { id: "lesson", label: "One methods lesson", kind: "short" },
  ],
  keyNumbers: [
    { label: "Article type", value: "Reporting guideline (methods paper), BMJ 2021" },
    { label: "Checklist", value: "27 items in 7 sections; abstract checklist 12 items" },
    { label: "How it was made", value: "60 documents reviewed; survey (110 of 220 responded); 21-person meeting, Sept 2018; 15 of 22 reviewers gave feedback" },
    { label: "New items", value: "Certainty of evidence (15, 22); competing interests (26); data and code availability (27); full search for every source (7)" },
  ],
  appraisal: [
    {
      heading: "What it is",
      body: "An updated **reporting guideline** for systematic reviews, published in the BMJ in 2021, replacing PRISMA 2009. A checklist of **27 items** across Title, Abstract, Introduction, Methods, Results, Discussion and Other information, plus a 12-item abstract checklist and a flow diagram.",
    },
    {
      heading: "What's new since 2009",
      body: "- **Full search strategies** for every database and source, not just one (item 7).\n- **How screening was done:** how many reviewers, independently or not, any automation tools (item 8).\n- **Synthesis methods** and **results** split into detailed parts (13a–13f, 20a–20d).\n- **Certainty of evidence**, such as GRADE, now has its own items (15, 22).\n- **Studies that almost made it in** and why they were excluded (16b).\n- **Registration and protocol** (24a–24c), **competing interests** (26), and **data and code availability** (27).",
    },
    {
      heading: "Strengths",
      body: "- Built by a broad process: a review of 60 documents, a survey of methodologists and editors, a 21-person meeting and outside feedback.\n- Concrete and usable: numbered items, a flow diagram template, a web checklist and a longer \"explanation and elaboration\" paper.\n- Extensions for special reviews (network meta-analysis, individual-patient data, harms, diagnostic tests, scoping reviews).",
    },
    {
      heading: "Weaknesses and things to watch",
      body: "- **It's consensus, not evidence of better outcomes.** It's agreed good practice from experts.\n- **Reporting isn't quality.** The authors say PRISMA shouldn't be used to judge how well a review was done; other tools exist for that.\n- **Protocols aren't covered** (that's PRISMA-P).\n- **Competing interests among the authors** are mostly editorial roles, plus one author paid by the maker of review software (DistillerSR). Low risk for a reporting checklist, but worth noting: they practise what item 26 preaches.",
    },
    {
      heading: "What it means for you",
      body: "From now on, open every review with three quick checks: the **flow diagram** (how many studies were found and why most were excluded), the **certainty of evidence** (is there a GRADE or similar rating?), and **competing interests and funding**. If a review is missing these, that's a reason to trust it less, because you can't check what it didn't tell you.",
    },
    {
      heading: "Trust rating",
      body: "**5/5** as a reading tool: it tells you where to look. Remember the limit: a well-reported review can still be poorly done.",
    },
  ],
  quiz: [
    {
      id: "d9q1",
      q: "What is the PRISMA 2020 statement for?",
      options: [
        { text: "Scoring the quality of a review's methods, out of 27.", why: "PRISMA isn't a quality score; tools like AMSTAR 2 do that. PRISMA lists what to report." },
        { text: "Guiding authors through how to carry out a review, step by step.", why: "That's closer to the Cochrane Handbook. PRISMA is about what to report." },
        { text: "Listing what a review should report, so readers can judge it.", why: "It's a reporting guideline: 27 items on why the review was done, what was done and what was found. Full reporting lets you judge the review; it doesn't make the review good." },
        { text: "Setting the standard methods a review must follow to be published.", why: "Journals ask for it, but it sets what to report, not how to do the review." },
      ],
      answer: 2,
    },
    {
      id: "d9q2",
      q: "A review ticks all 27 PRISMA items. What can you conclude?",
      options: [
        { text: "It's well reported, but you still have to judge how well it was done.", why: "Reporting isn't quality. A full report lets you check search, bias and certainty; then you judge them yourself." },
        { text: "It's high quality, since full reporting reflects careful methods.", why: "Good reporting makes appraisal possible; it doesn't make the methods good." },
        { text: "It's reliable enough to use without a separate appraisal.", why: "You still need to judge how well it was done; PRISMA only covers reporting." },
        { text: "It met the standard most journals require to publish a review.", why: "True for many journals, but that's still about reporting, not the quality of the work." },
      ],
      answer: 0,
    },
    {
      id: "d9q3",
      q: "Which of these is new in PRISMA 2020 compared with 2009?",
      options: [
        { text: "Reviews should report how they handled studies' risk of bias.", why: "That was already in PRISMA 2009. New in 2020: competing interests and data sharing." },
        { text: "Reviews should include a flow diagram of the study selection.", why: "The flow diagram was already in 2009 (2020 updated it)." },
        { text: "Reviews should state a structured question, such as PICO.", why: "Already expected in 2009. The new items include competing interests and data sharing." },
        { text: "Reviews should declare competing interests and share data.", why: "Items 26 (competing interests) and 27 (data and code availability) are new, as are the certainty-of-evidence items (15, 22)." },
      ],
      answer: 3,
    },
    {
      id: "d9q4",
      q: "What does the PRISMA flow diagram show?",
      options: [
        { text: "How the pooled effect changed as each study was added over time.", why: "That's a cumulative meta-analysis plot. The flow diagram tracks records found, screened, excluded and kept." },
        { text: "How many studies were found, screened, excluded and kept.", why: "It traces records from the search to the final set, with reasons for exclusion. It tells you whether a review's pool of studies makes sense." },
        { text: "How many participants were in each study included in the review.", why: "Study sizes go in the characteristics table; the flow diagram counts records and studies through screening." },
        { text: "Which studies were judged at high, unclear or low risk of bias.", why: "That's the risk-of-bias figure. The flow diagram counts studies through screening." },
      ],
      answer: 1,
    },
    {
      id: "d9q5",
      q: "One PRISMA 2020 author was paid by the maker of review software. How much should that worry you?",
      options: [
        { text: "Some: it could tilt the checklist towards what software makes easy.", why: "A fair worry in principle, but it's declared and the checklist favours no product; a small concern." },
        { text: "None, since it's declared and the paper reports no data.", why: "Declaring helps, but \"none\" is too strong; methods papers can have conflicts too. Here it's a small one." },
        { text: "Little: it's declared, and the checklist favours no product.", why: "A declared interest with little room to bias a reporting checklist. Noting it is the right habit; it doesn't change how you'd use PRISMA." },
        { text: "Enough to check the 2020 changes against the 2009 version.", why: "Comparing versions is useful, but the conflict itself is minor: declared, and the checklist favours no product." },
      ],
      answer: 2,
    },
  ],
  links: [
    { title: "PRISMA 2020 explanation and elaboration (BMJ 2021)", url: "https://www.bmj.com/content/372/bmj.n160", note: "The longer guide with examples for each item." },
  ],
};
