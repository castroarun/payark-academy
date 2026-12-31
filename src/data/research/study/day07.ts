import type { PaperStudy, TreeNode } from "../types";
import { PMC9209691 } from "../papertext/PMC9209691";

// Day 7, Momma et al. 2022 (Br J Sports Med, PMC9209691), paper + study, built 31 Dec 2026 (Arun on Day 7 asked why the
// paper wasn't inside the app as on Day 6). Every number below is copied from the paper's text (PMC XML read 31 Dec 2026).
// Table 1 and the figures aren't in the text we can show, so nothing is taken from them.
// Where the paper contradicts itself (study counts in p17; what explains heterogeneity, p20/p28 vs p44), the study says so.
// Licence CC BY 4.0. Paragraphs are still shown whole; the one repeat (the Conclusion) is left out whole.

const R = (rr: string, lo: string, hi: string) => `RR ${rr} · 95% CI ${lo} to ${hi}`;

const ANY_TREE: TreeNode = {
  title: "Any muscle-strengthening vs none", sub: "adults 18+ without serious illness at the start · cohort studies", tone: "base",
  split: "split by outcome",
  children: [
    { title: "Death, any cause", stat: R("0.85", "0.79", "0.93"), sub: "7 studies · 263,058 people · P < 0.001 · I² 83% · very low certainty", tone: "sig" },
    { title: "Heart disease (CVD)", stat: R("0.83", "0.73", "0.93"), sub: "7 studies · 257,888 people · P = 0.002 · I² 72.9% · very low", tone: "sig" },
    { title: "Cancer, total", stat: R("0.88", "0.80", "0.97"), sub: "6 studies · 540,543 people · P = 0.008 · I² 75.8% · very low", tone: "sig" },
    { title: "Type 2 diabetes", stat: R("0.83", "0.77", "0.89"), sub: "5 studies · 202,486 people · P < 0.001 · I² 35.8% · low", tone: "sig" },
    { title: "Lung cancer", stat: R("0.90", "0.83", "0.98"), sub: "2 studies · 248,909 people · P = 0.01 · I² 0% · very low", tone: "sig" },
  ],
};

const JOINT_TREE: TreeNode = {
  title: "Strength + aerobic together vs neither", sub: "3 studies for each outcome · about 581,000–586,000 people", tone: "base",
  split: "split by outcome",
  children: [
    { title: "Death, any cause", stat: R("0.60", "0.54", "0.67"), sub: "68,637 deaths · I² 59.3% · 40% lower", tone: "sig" },
    { title: "Death from CVD", stat: R("0.54", "0.41", "0.70"), sub: "15,643 cases · I² 62.6% · 46% lower", tone: "sig" },
    { title: "Death from cancer", stat: R("0.72", "0.53", "0.98"), sub: "17,212 cases · I² 84.8% · 28% lower", tone: "sig" },
  ],
};

export const DAY07_STUDY: PaperStudy = {
  text: PMC9209691,
  repeats: [
    { para: "p46", repeats: "the Discussion summary (p39) and the guideline paragraph (p45)" },
  ],
  blocks: [
    {
      paras: ["p0"], tag: "Background", title: "Why ask this question",
      marks: ["≥2 days/week"],
      points: `- **Physical inactivity** is a worldwide public health problem.
- Guidelines, including **WHO's**, tell adults to do **muscle-strengthening** on **2 or more days a week**.
- Strength training builds or keeps **muscle strength**, and strength is linked to **lower death rates** and fewer **non-communicable diseases (NCDs)** like heart disease and cancer.
- So the hope: more strength training → fewer early deaths and NCDs.`,
    },
    {
      paras: ["p1"], tag: "Background", title: "What was already known, and the gap",
      marks: ["dose–response association was not quantified"],
      points: `- Strength training has been studied **far less** than aerobic exercise for preventing death and disease.
- An earlier review (**Saeidifard**, 11 studies): linked to lower **all-cause** death, but **no clear link** with heart or cancer deaths.
- Another review: lower **kidney cancer**.
- **The gap**: nobody had worked out the **dose**, how many minutes a week.
- Why it matters now: countries like **Japan** were rewriting guidelines and debating whether to include strength training at all. Most guidelines recommend it for **bones and muscles**, not for preventing disease.`,
    },
    {
      paras: ["p2"], tag: "Aim", title: "The three questions",
      points: `- **Design**: a systematic review and meta-analysis of **prospective cohort studies** (people followed forward in time), adults **18+**.
- **Q1**: any strength training vs **none**, after allowing for aerobic exercise.
- **Q2**: the **dose–response**: how risk changes with minutes per week.
- **Q3**: strength **plus** aerobic exercise together.
- PECO: **P** adults without serious illness · **E** muscle-strengthening · **C** none · **O** death and major diseases.`,
    },
    {
      paras: ["p3", "p4", "p5"], tag: "Method", title: "How they found the studies",
      marks: ["registered a priori in the PROSPERO database", "minimum follow-up period of 2 years", "were published in English"],
      points: `- Followed reporting rules (**MOOSE**, **PRISMA 2020**) and **registered the plan in advance** on PROSPERO. Good: it limits changing the question after seeing the data.
- Searched **2 databases** (MEDLINE, Embase) to Oct 2020, updated June 2021.
- Included: **prospective** design, **≥2 years** follow-up, strength training looked at **separately from and together with** aerobic activity, **English only**, real health outcomes (no **surrogate markers** like blood tests).
- **Two people screened** every title and full text independently.
- Watch: **English only** and **only 2 databases** can miss studies (they admit this in p44).`,
    },
    {
      paras: ["p6", "p7"], tag: "Method", title: "Taking the data and judging quality",
      marks: ["The most adjusted effect estimates", "8 stars in total were achievable"],
      points: `- Pulled out who, where, how long, how strength training was measured, what was **adjusted for**, and the results.
- Used the **most adjusted** estimate from each study (closest to removing confounders).
- **Wrote to authors** for missing numbers; three replied.
- If one cohort had several papers, they kept **only the newest** (avoids counting the same people twice).
- Quality: a modified **Newcastle–Ottawa Scale**, out of **8 stars** (one item on how representative the sample was was dropped on purpose).`,
    },
    {
      paras: ["p8"], tag: "Jargon", title: "Hazard ratios, odds ratios, random effects",
      marks: ["considered equivalent to relative risks (RRs)", "random-effects model of DerSimonian and Laird"],
      points: `- Most studies gave **hazard ratios**; they treated them as **risk ratios (RR)**. RR 0.85 = **15% lower** risk than people who did none.
- One study (**Sheehan**) only gave **odds ratios**. They treated those as RRs too, arguing the outcome was uncommon (**16.5%**), and checked by **leaving that study out**.
- **Random-effects** pooling: assumes the true effect **differs** a bit between studies, so it gives wider, more honest intervals.
- If a study had several training groups (e.g. 1–59 and 60+ min), they **combined** them first into one "any vs none" number.`,
    },
    {
      paras: ["p9"], tag: "Jargon", title: "How the dose curves were built",
      marks: ["restricted cubic spline model", "For open-ended categories, we assumed that they had the same widths as the closest category"],
      points: `- **Dose–response**: risk at each level of minutes a week, compared with **none**.
- Each category got a **middle value** (e.g. 1–59 min → its median or midpoint).
- **Open-ended top groups** ("60 min or more") were **assumed** to be as wide as the group below. An assumption that shapes the **high end** of every curve.
- A **straight line** (linear) model, and a **curved** one (**restricted cubic spline**, 3 knots), with a test for whether the curve fits better.
- Keep in mind: the curves' right-hand end rests on **few people** and on that **assumed width**.`,
    },
    {
      paras: ["p10", "p11", "p12", "p13", "p14"], tag: "Method", title: "Combined exercise, heterogeneity, checks",
      marks: ["I2 statistic with values of 25%, 50% and 75% corresponded to low, moderate and high level of heterogeneity", "if the number of included studies was ≥10"],
      points: `- **Joint analysis**: strength + aerobic vs neither, using each study's own cut-offs (e.g. ≥2 times/week; ≥150 min/week).
- **I²** = how much the studies disagree beyond chance: **25% low, 50% moderate, 75% high**.
- **Leave-one-out**: redo the result without each study in turn.
- **Subgroups**: sex, age (over/under 65), how exercise was asked, study quality. Two of these were **decided after** seeing the data (**post hoc**): weaker evidence.
- **Publication bias** test only if **10 or more studies**. (Spoiler: no outcome had 10.)`,
    },
    {
      paras: ["p15"], tag: "Method", title: "GRADE",
      points: `- **GRADE** rates how sure we can be: high, moderate, low, very low.
- Cohort studies **start at low**, because they can't rule out confounding. They can go **down** for inconsistency, indirectness, imprecision or bias.
- One reviewer graded; two checked.`,
    },
    {
      paras: ["p16"], tag: "Method", title: "From 1,252 records to 16 studies",
      marks: ["Finally, 16 studies were included in the meta-analysis"],
      points: `- Only **9 outcomes** were reported by 2 or more studies, so 17 other outcomes (and 3 studies) were dropped.
- **Prostate cancer** and **lymphoma** dropped: studies defined them differently.
- **8** dropped as repeat papers from the same cohort.
- **16 studies** at the end. A small base for a meta-analysis.`,
      visual: {
        kind: "funnel",
        steps: [
          { n: "1,252", label: "records found (duplicates removed)" },
          { n: "47", label: "read in full" },
          { n: "29", label: "eligible" },
          { n: "26", label: "after dropping outcomes reported by only one study" },
          { n: "18", label: "after removing repeat papers from the same cohort" },
          { n: "16", label: "in the meta-analysis (1 lacked numbers, 1 couldn't be combined)" },
        ],
      },
    },
    {
      paras: ["p17"], tag: "Caveat", title: "Who was studied, and a count that doesn't add up",
      marks: ["Most studies were conducted in the USA", "Thirteen studies used self-reporting methods", "but not on muscle-strengthening activities such as carrying heavy loads and heavy gardening"],
      points: `- Published **2012–2020**. **Mostly USA**; one each from England/Scotland, Australia, Japan.
- From **3,809 to 479,856** people per study; ages **18 to 97.8**.
- **Every study asked people** what they did: 13 by questionnaire, 3 by interview. Nobody **measured** training.
- Only **gym-type exercise** (weights, callisthenics) counted, not heavy carrying or gardening.
- Adjustment varied: most for **age, BMI, alcohol, smoking**; only several for **diet** or **income/education**.
- **The count doesn't add up**: 12 mixed + 2 men-only + 3 women-only = **17**, but the paper says **16** studies. The text doesn't explain it (perhaps one study reported men and women separately). Worth noticing, not a reason to throw it out.`,
    },
    {
      paras: ["p18", "p19"], tag: "Caveat", title: "Quality: 4–7 stars, and very low certainty",
      marks: ["The grading of the certainty of the evidence was generally very low", "indirectness because most of the studies included in this review were conducted in the USA"],
      points: `- Studies scored **4 to 7** of 8 stars; none got full marks.
- Certainty: **very low** for most outcomes (**low** for diabetes).
- Their **main reason**: **indirectness**, because most studies are from the **USA** (does it apply to people in India, Japan, Europe?).
- Read beyond the text: high **I²** (studies disagreeing) and **self-report** are also reasons to be less sure, and cohort studies start at "low" anyway.`,
    },
    {
      paras: ["p20", "p23"], tag: "Main result", title: "Death from any cause: 15% lower",
      marks: ["RR 0.85; 95% CI 0.79 to 0.93", "with an RR of <1.00 in all studies", "the high heterogeneity was not explained by sex, quality score or exposure assessment"],
      points: `- **RR 0.85** (95% CI 0.79 to 0.93): **15% lower** risk of dying in people who did any strength training.
- **7 studies**, **263,058 people**, **42,133 deaths**.
- **I² 83%**: studies disagree a lot on **how much**, but **every study** pointed the **same way** (all RRs below 1).
- Without Sheehan's odds-ratio study: **RR 0.84** (0.76 to 0.92). Leaving out any one study didn't change the picture.
- The disagreement was **not explained** by sex, quality or how exercise was asked.
- Certainty: **very low**.`,
      visual: { kind: "tree", root: ANY_TREE, legend: true, nullAt: "1" },
    },
    {
      paras: ["p21"], tag: "Main result", title: "The dose: lowest at 40 minutes a week",
      marks: ["The lowest RR (RR 0.83; 95% CI 0.79 to 0.86) was observed at 40 min/week", "the RR estimate for up to approximately 140 min/week was <1.00"],
      points: `- **No straight-line** link, but a **curved** one.
- Lowest risk at **40 min/week**: **RR 0.83** (0.79 to 0.86).
- Risk stays **below 1** up to about **140 min/week**, then the curve rises.
- 6 studies, 236,331 people.
- Read carefully: "above 140 minutes the risk goes up" is **not what the paper shows**. Few people train that much, and the high end rests on the **assumed** width of open-ended groups (p9).`,
      visual: {
        kind: "table",
        head: ["Outcome", "Lowest risk at", "RR there (95% CI)", "Risk below 1 up to"],
        rows: [
          ["Death, any cause", "40 min/week", "0.83 (0.79 to 0.86)", "about 140 min/week"],
          ["Heart disease", "60 min/week", "0.82 (0.76 to 0.90)", "about 130 min/week"],
          ["Cancer, total", "30 min/week", "0.91 (0.85 to 0.97)", "about 130 min/week"],
          ["Diabetes", "drops fast to 60 min, then slowly", "per 10 min: 0.98 (0.97 to 0.99)", "L-shaped, no rise reported"],
        ],
      },
    },
    {
      paras: ["p22"], tag: "Main result", title: "Strength plus aerobic: 40% lower",
      marks: ["40% lower risk of all-cause mortality (RR 0.60; 95% CI 0.54 to 0.67; I2=59.3%)"],
      points: `- People who did **both** strength and aerobic exercise vs **neither**: **RR 0.60** (0.54 to 0.67), **40% lower** risk of death.
- **3 studies**, 581,194 people.
- Bigger than strength alone (0.85). But the comparison group did **neither**: people who do both tend to differ in many other ways too (diet, income, health).`,
      visual: { kind: "tree", root: JOINT_TREE, legend: true, nullAt: "1" },
    },
    {
      paras: ["p24", "p25", "p26", "p27"], tag: "Main result", title: "Heart disease: 17% lower, best around 60 minutes",
      marks: ["RR 0.83; 95% CI 0.73 to 0.93", "the heterogeneity disappeared (I2=0.0%) when the study by Liu et al ⟦44⟧ was excluded", "The lowest RR (RR 0.82; 95% CI 0.76 to 0.90) was observed at 60 min/week"],
      points: `- Any vs none: **RR 0.83** (0.73 to 0.93), **17% lower**. 7 studies, 257,888 people.
- **I² 72.9%**, but it dropped to **0%** when **one study (Liu)** was left out: one study drove the disagreement.
- Same result when looking only at **deaths** from heart disease.
- Dose: lowest at **60 min/week** (RR **0.82**, 0.76 to 0.90); below 1 up to about **130 min**.
- With aerobic too: **RR 0.54** (0.41 to 0.70), **46% lower**.
- Certainty: **very low**.`,
    },
    {
      paras: ["p28", "p29", "p30", "p31"], tag: "Main result", title: "Cancer: 12% lower, best around 30 minutes",
      marks: ["RR 0.88; 95% CI 0.80 to 0.97", "The lowest RR (RR 0.91; 95% CI 0.85 to 0.97) was observed at 30 min/week", "RR 0.72; 95% CI 0.53 to 0.98"],
      points: `- Any vs none: **RR 0.88** (0.80 to 0.97), **12% lower**. 6 studies; 5 of them were about **cancer deaths**, 1 about new cancers.
- **I² 75.8%**, not explained by quality or how exercise was asked.
- Dose: lowest at **30 min/week** (RR **0.91**, 0.85 to 0.97): only **9% lower** at best.
- With aerobic: **RR 0.72** (0.53 to 0.98). Look at the upper end, **0.98**: barely clear of 1, with **I² 84.8%**. A fragile result.
- Certainty: **very low**.`,
    },
    {
      paras: ["p32", "p33", "p34"], tag: "Main result", title: "Diabetes: the strongest result here",
      marks: ["RR 0.83; 0.77 to 0.89", "an L-shaped relationship was found", "The overall quality of the evidence on diabetes was rated as ‘low’"],
      points: `- Any vs none: **RR 0.83** (0.77 to 0.89), **17% lower** chance of getting diabetes. 5 studies, 202,486 people.
- Studies **agree** better here: **I² 35.8%**, down to **9.5%** without one low-quality study (Mielke, 4 stars).
- Each extra **10 min/week**: **RR 0.98** (0.97 to 0.99), about 2% lower each step.
- **L-shaped**: risk falls fast up to **60 min/week**, then keeps falling slowly. **No rise** at higher doses.
- Certainty: **low**, the best of all outcomes in this paper.`,
    },
    {
      paras: ["p35", "p36", "p37"], tag: "Subgroup", title: "Specific cancers: only lung, from two studies",
      points: `- Only **2 studies** looked at specific cancers (colon, kidney, bladder, lung, pancreas).
- **Lung cancer**: **RR 0.90** (0.83 to 0.98), 10% lower; per 10 min: 0.99 (0.98 to 1.00).
- **No link** found for the other four.
- Two studies, no checks possible, **very low** certainty. Treat as a hint, not a finding.`,
    },
    {
      paras: ["p38"], tag: "Limitation", title: "Publication bias couldn't be tested",
      points: `- Every outcome had **7 or fewer** studies, below the **10** needed for the test.
- So we **don't know** whether small studies with no effect stayed unpublished. If they did, the results here are **too rosy** (the authors say so in p44).`,
    },
    {
      paras: ["p39", "p40"], tag: "Context", title: "What they conclude, and how it fits older reviews",
      marks: ["independent of aerobic activities", "with the maximum risk reduction (approximately 10–20%) at approximately 30–60 min/week"],
      points: `- Summary: strength training is **linked** to lower death, heart disease, cancer, diabetes and lung cancer, **after allowing for aerobic exercise**.
- **J-shaped** curves for death, heart disease, cancer: best at **30–60 min/week**, "about **10–20%**" lower. (The actual low points are 17%, 18% and **9%**, so cancer sits just under their range.)
- Unlike the earlier review, they **did** find links with heart and cancer deaths.
- Lung vs kidney cancer differs from another review because of **how the numbers were taken** (pooled groups vs the top group only). The same studies can give different answers depending on choices like this.
- "Independent of aerobic activity" means they **adjusted** for it, not that confounding is gone (see p44).`,
    },
    {
      paras: ["p41", "p42"], tag: "Strength", title: "Combined exercise and the dose curve",
      marks: ["optimal doses of muscle-strengthening activities", "the lowest risk of all-cause mortality was observed at 82 min/week"],
      points: `- **Both kinds** of exercise together gave the biggest benefit, matching earlier reviews.
- Their main **strength**: putting a **number** on the dose.
- Other studies also found curves: one (**Kamada**) had the lowest death risk at **82 min/week**; an earlier review found **1–2 sessions a week** helpful but **more than 2** not more so.
- They suggest an **optimal dose may exist**. "May" is the right word with very low certainty.`,
    },
    {
      paras: ["p43"], tag: "Context", title: "Why diabetes makes biological sense",
      points: `- First review to follow **strength training and diabetes over years** (earlier work was short trials of blood markers).
- **Muscle** is the main tissue that **uses blood sugar**. More or better-kept muscle → better sugar control.
- That's why a clear dose–response for diabetes is **plausible**.`,
    },
    {
      paras: ["p44"], tag: "Limitation", title: "Their own limits, and a contradiction",
      marks: ["the meta-analysis included only a small number of studies", "might have been overestimated because of potential publication bias", "the heterogeneities in this review were partially explained by differences in exposure assessment", "residual, unknown and unmeasured confounding factors"],
      points: `- **Few studies**: not enough to explain the disagreements.
- **Publication bias** untested: results **might be overestimated**.
- **Self-reported** exercise.
- **Mostly USA**: may not apply everywhere.
- **Observational**: **confounding** can't be ruled out. People who lift weights may also eat better, smoke less, earn more.
- **Only 2 databases**.
- **Contradiction**: here they say heterogeneity was **partly explained by how exercise was asked**. In the Results (p20, p28) it was **not explained** by exposure assessment. The text doesn't resolve this.
- Not mentioned: **reverse causation**. People who are already getting sick may stop training, which would make training look more protective than it is.`,
    },
    {
      paras: ["p45"], tag: "Context", title: "What it means for the guidelines",
      marks: ["the current recommendation of at least 2 days/week could be reasonable, although a higher volume may require caution", "we could not directly examine the frequency"],
      points: `- The **2 days a week** advice is **partly supported** for preventing early death and disease, not only for muscles and bones.
- Best results around **30–60 min/week**; risk still lower up to **130–140 min/week**.
- Their words: higher volumes "**may require caution**". That's a call for more research, **not** evidence of harm.
- They **couldn't study frequency** (days a week), only minutes.
- Older people may need **2+ days a week** for muscle and bone benefits.
- **Education only: talk to your doctor before changing your training, especially with a health condition.**`,
    },
  ],
};
