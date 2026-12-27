import type { DayMaterial } from "../types";

// Day 8: Paluch et al. 2022, daily steps and all-cause mortality: a meta-analysis of 15 international
// cohorts (Lancet Public Health 7(3):e219–e228). PMID 35247352. Written from the full text (PMC9289978),
// read 2026-12-18. Note: papers.ts calls this "pooling raw data"; the paper says each cohort ran the same
// analysis plan on its own data and the results were pooled (not individual-participant pooling).
// The 2-year exclusion result is described without numbers in the text, so none are quoted.

export const DAY08: DayMaterial = {
  day: 8,
  pmid: "35247352",
  brief: [
    {
      heading: "Why this paper",
      body: "\"10,000 steps a day\" is everywhere. This paper asks where the benefit really levels off, and finds it differs by age. It's also a model of **careful observational research**: step counts measured by devices, not memory; one shared analysis plan across 15 cohorts; and checks designed to catch the traps from Day 7.",
    },
    {
      heading: "The methods idea: one plan, many cohorts",
      body: "Most meta-analyses take whatever each published study happened to report. Here, the **Steps for Health Collaborative** asked each of 15 research teams to run the **same analysis** on their own data (same step groups, same adjustments), and then pooled the results. Eight of the 15 cohorts had never published on this, which cuts publication bias.\n\nResults are **hazard ratios (HR)**: like a risk ratio, but over time. HR 0.60 means the group's rate of death was 40% lower than the comparison group's at any moment during follow-up.\n\nThe trap to watch: **reverse causation**. People who are already ill walk less *and* die sooner. Today you'll see two clever ways to test for it.",
    },
    {
      heading: "What to look for",
      body: "- The four step groups (quartiles), their median steps, and the HR for each.\n- Where the benefit levelled off for people over and under 60.\n- Whether walking *faster* mattered once total steps were accounted for.\n- The follow-up and published/unpublished comparisons: what do they suggest?\n- Who was studied, and who wasn't.",
    },
  ],
  passes: {
    pass1: [
      "Abstract and the \"Research in context\" box.",
      "Figure 2 (steps per day and death, overall and by age and sex) and Figure 3 (curves by age).",
      "Write PECO.",
    ],
    pass2: [
      "Methods: how each cohort analysed its data, what the models adjusted for (Model 2), how steps were measured.",
      "Results: HR for each quartile; the levelling-off points by age; the stepping-rate results (Figure 4).",
      "Sensitivity analyses: excluding early deaths, follow-up under vs over 6 years, published vs unpublished.",
    ],
    pass3: [
      "Limitations: one week of steps at the start, high-income countries, device accuracy in slow walkers.",
      "Funding: the US CDC, and its role.",
      "Ask: does this prove walking more makes you live longer?",
    ],
  },
  keyNumbers: [
    { label: "Cohorts / people", value: "15 cohorts, 47,471 adults, 3,013 deaths, median follow-up 7.1 years; mean age 65, 68% women" },
    { label: "Step groups (median steps/day)", value: "3,553 · 5,801 · 7,842 · 10,901" },
    { label: "HR vs lowest group", value: "Q2 0.60 (0.51 to 0.71) · Q3 0.55 (0.49 to 0.62) · Q4 0.47 (0.39 to 0.57)" },
    { label: "Where it levelled off", value: "Age 60+: about 6,000–8,000 steps/day · under 60: about 8,000–10,000" },
    { label: "Follow-up check (Q4 vs Q1)", value: "Under 6 years HR 0.32 (0.25 to 0.41) · 6+ years 0.57 (0.49 to 0.66)" },
    { label: "Published vs unpublished (Q2 vs Q1)", value: "0.54 (0.42 to 0.68) vs 0.73 (0.63 to 0.85)" },
  ],
  appraisal: [
    {
      heading: "PECO",
      body: "- **P:** 47,471 adults 18+ in 15 cohorts (USA, Europe, Japan, Australia, one 40-country study); mean age 65, 68% women; high-income countries, mostly White volunteers.\n- **E:** steps per day, measured by a device worn for about one week at the start.\n- **C:** the lowest quarter of steppers (median 3,553/day).\n- **O:** death from any cause over a median 7.1 years.",
    },
    {
      heading: "What they found",
      body: "More steps went with a lower risk of death, levelling off rather than rising forever. Compared with the lowest group, the HR was **0.60** at about 5,800 steps, **0.55** at about 7,800, and **0.47** at about 10,900.\n\nThe levelling-off point **differed by age**: about **6,000–8,000 steps** for people 60 and over, about **8,000–10,000** for those under 60. Men and women were similar.\n\nWalking **faster** gave mixed results once total steps were accounted for: peak 30- and 60-minute rates still mattered, but time spent above 100 steps/min didn't clearly.",
    },
    {
      heading: "Strengths",
      body: "- **Devices, not memory:** steps were counted by step counters, a big step up from Day 7's questionnaires.\n- **One analysis plan** across all 15 cohorts, adjusting for age, sex, race, education or income, BMI, chronic conditions, self-rated health, smoking and alcohol.\n- **Unpublished cohorts included** (8 of 15), reducing publication bias.\n- **Robustness checks:** leaving out each study or each device type didn't change the results; excluding deaths in the first 2 years weakened but didn't remove the link.",
    },
    {
      heading: "Weaknesses and things to watch",
      body: "- **Still observational:** the authors say it can't prove cause. Leftover confounding is possible.\n- **Reverse causation is visible in the data:** the benefit looks much bigger with **shorter follow-up** (HR 0.32 under 6 years vs 0.57 over 6). That's what you'd expect if people already getting ill walked less and died sooner. The longer-follow-up number is the more trustworthy one.\n- **Published studies showed bigger effects** than unpublished ones (0.54 vs 0.73): a live example of why including unpublished data matters.\n- **One week of steps** at the start may not reflect years of habit.\n- **Who's missing:** low- and middle-income countries, including India; mostly White volunteers.\n- **Devices can undercount** slow walkers, especially frail older adults, by up to about 20%.",
    },
    {
      heading: "What it means for you or your clients",
      body: "For most adults, more daily steps are linked with longer life, with most of the benefit by about 6,000–8,000 steps for people over 60 and 8,000–10,000 for younger adults. There's no magic in 10,000. For a sedentary client, moving from about 3,500 to 5,500–8,000 steps a day is a realistic first goal. Remember it's an association, and this data doesn't come from India.",
    },
    {
      heading: "Trust rating",
      body: "**3–4/5** that more daily steps go with lower risk of death, levelling off at these step counts. **2/5** for the exact size of the benefit, which reverse causation probably inflates.",
    },
  ],
  quiz: [
    {
      id: "d8q1",
      q: "How did this meta-analysis combine its 15 cohorts?",
      options: [
        { text: "It pooled each person's raw data into one shared dataset.", why: "That's an individual-participant-data meta-analysis. Here each team ran the same analysis plan and the results were pooled." },
        { text: "Each team ran one shared analysis plan; the results were pooled.", why: "A shared protocol meant the same step groups and adjustments everywhere, which makes the results more comparable than a usual meta-analysis of published papers. Including unpublished cohorts also reduced publication bias." },
        { text: "It pooled results already published, adjusting them to one scale.", why: "It went further: each cohort ran one shared plan, including unpublished cohorts." },
        { text: "It used one large cohort split into 15 regional groups.", why: "There were 15 separate cohorts, each running the same analysis plan." },
      ],
      answer: 1,
    },
    {
      id: "d8q2",
      q: "Compared with the lowest step group, HR was 0.60 for the second group (median 5,801 steps). What does that mean?",
      options: [
        { text: "Their rate of death during follow-up was about 40% lower.", why: "A hazard ratio compares the rate of the outcome over time. 0.60 = 40% lower, after adjusting for the listed factors. Still an association." },
        { text: "60% of that group's deaths happened compared with the lowest group's.", why: "A hazard ratio compares rates over time, not shares of deaths: 0.60 means about a 40% lower rate." },
        { text: "Walking about 5,800 steps a day lowers the risk of death by 40%.", why: "That claims cause. In a cohort, it means their death rate was about 40% lower during follow-up." },
        { text: "Their risk of dying was about 60% of what it would have been.", why: "Close, but it treats the ratio as caused risk for an individual. It's a lower rate of death, compared between groups." },
      ],
      answer: 0,
    },
    {
      id: "d8q3",
      q: "The benefit looked bigger with follow-up under 6 years (HR 0.32) than with longer follow-up (0.57). What's the likely reason?",
      options: [
        { text: "Walking's benefits fade over time, so people need to keep it up.", why: "Plausible in general, but the pattern here fits reverse causation: people already getting sick walk less and die sooner." },
        { text: "Shorter studies measured steps more accurately with newer devices.", why: "Possible, but it wouldn't explain why the benefit looks bigger. Illness at the start is the likely reason." },
        { text: "Illness: people already getting sick walk less and die sooner.", why: "Reverse causation shows up most in early follow-up, when people with hidden illness both step less and die. With longer follow-up that effect fades, so 0.57 is the more trustworthy figure." },
        { text: "Shorter studies included older people, who benefit more from walking.", why: "A real possibility to check, but the classic explanation is reverse causation from early illness." },
      ],
      answer: 2,
    },
    {
      id: "d8q4",
      q: "Published cohorts showed HR 0.54, unpublished ones 0.73 (second vs lowest group). What does that teach?",
      options: [
        { text: "Unpublished cohorts are usually smaller and less precise.", why: "Size isn't the lesson. Published results can overstate, and unpublished data pull them back." },
        { text: "Published cohorts may have used better step-counting devices.", why: "Possibly, but the pattern is the classic sign of publication bias: published results overstate." },
        { text: "The difference is small enough that either estimate would do.", why: "0.54 vs 0.73 is a sizeable gap. Published results can overstate; including unpublished data helps." },
        { text: "Published results can overstate; unpublished data balance them.", why: "Exciting results are more likely to be published. Including unpublished cohorts pulled the estimate back, which is exactly why this design is valuable." },
      ],
      answer: 3,
    },
    {
      id: "d8q5",
      q: "A 62-year-old client walks about 4,000 steps a day. What's a fair use of this paper?",
      options: [
        { text: "Aim for 10,000 steps, since more steps went with lower risk.", why: "The benefit levelled off for older adults at around 6,000–8,000 steps; 10,000 isn't needed." },
        { text: "Build towards 6,000–8,000 steps: well supported, not a promise.", why: "That's where the benefit levelled off for people 60+. It's observational, from high-income countries, so frame it as a well-supported goal rather than a guarantee." },
        { text: "4,000 steps is a reasonable level to hold, given their age.", why: "Risk kept falling up to about 6,000–8,000 for older adults, so building up is well supported." },
        { text: "Focus on walking pace, since faster walking matters more than steps.", why: "Pace may add something, but in this paper the step count itself is the clear finding." },
      ],
      answer: 1,
    },
  ],
  links: [
    { title: "Day 7 for comparison: Momma 2022", url: "/research/day/7", note: "Self-reported activity vs device-measured steps." },
  ],
};
