import type { DayMaterial } from "../types";
import { DAY06_STUDY } from "../study/day06";

// Day 6: Nunes et al. 2022, protein intake to support muscle mass and function in healthy adults
// (J Cachexia Sarcopenia Muscle 13(2):795–810). PMID 35187864. PROSPERO CRD42020159001.
// Written from the full text (PMC8978023), read 2026-12-18. The text gives no per-g/kg slope for the
// dose-response, so none is quoted.

export const DAY06: DayMaterial = {
  day: 6,
  pmid: "35187864",
  brief: [
    {
      heading: "Why this paper",
      body: "Day 3 (Morton 2018) gave you \"about 1.6 g of protein per kg per day\". This newer review, from the same research group, pools **74 randomised trials** and asks the same question more broadly: does eating more protein add muscle and strength, and does it depend on how much you eat, whether you lift, and your age? It's the natural follow-up, and a lesson in reading a result that's real but small.",
    },
    {
      heading: "The methods idea: dose-response, and subgroups by age",
      body: "A **dose-response** analysis asks: when people eat *more* protein, does the benefit get bigger? This paper does it two ways:\n- **Meta-regression:** does the effect rise as intake rises across studies?\n- **Categories:** split trials into bands (under 1.2, 1.2–1.59, 1.6 g/kg/day or more) and compare.\n\nA **subgroup** analysis splits trials by a feature such as age (under 65 vs 65+). Two rules: a subgroup with few trials is fragile, and \"no significant difference between subgroups\" doesn't prove the groups are the same.",
    },
    {
      heading: "What to look for",
      body: "- How big the extra lean mass is (SMD and kilos), with and without resistance training.\n- Whether more protein gave more benefit, and where the 1.6 g/kg figure comes from this time.\n- What we know for people over 65, and how many trials that's based on.\n- The certainty ratings: moderate for lean mass, low for strength.\n- Who funded it, and which authors work for companies.",
    },
  ],
  passes: {
    pass1: [
      "Abstract, then Table 2 (lean body mass results, with subgroups and meta-regression).",
      "Figure 2: the forest plot of lean mass by daily protein intake in people who lifted.",
      "Write PICO.",
    ],
    pass2: [
      "Methods: eligibility, the intake bands (<1.2, 1.2–1.59, ≥1.6 g/kg/day), how certainty was rated.",
      "Results: lean mass with and without resistance training; the dose-response; the age subgroups.",
      "Tables 3–5: bench press, lower-body strength, handgrip and physical function.",
    ],
    pass3: [
      "Limitations: baseline intake, animal vs plant protein, older adults, single studies driving subgroups.",
      "Funding and conflicts of interest, at the end.",
      "Ask: is \"1.6 g/kg/day or more\" a proven rule here, or a hypothesis?",
    ],
  },
  keyNumbers: [
    { label: "Studies / people", value: "74 RCTs; lean mass: 66 studies, 2,665 people, mean ages 19–85; 62 of them with resistance training" },
    { label: "Lean mass, all trials", value: "SMD 0.22 (95% CI 0.15 to 0.29), I² 7%. Certainty moderate (with training)" },
    { label: "In kilos (with training)", value: "About 1.3–1.4 kg gained vs about 0.8 kg in controls" },
    { label: "Without resistance training", value: "SMD 0.21 (−0.15 to 0.58), 6 studies: not clear" },
    { label: "By intake (with training)", value: "<1.2 g/kg: −0.14 (−0.56 to 0.27) · 1.2–1.59: 0.17 (0.06 to 0.28) · ≥1.6: 0.30 (0.17 to 0.43)" },
    { label: "Age (with training)", value: "Under 65: 0.25 (0.16 to 0.35), 48 studies · 65+: 0.13 (−0.00 to 0.28), 14 studies" },
    { label: "Strength", value: "Lower body SMD 0.20 (0.08 to 0.33); bench 0.20 (0.06 to 0.34); handgrip 0.15 (−0.03 to 0.32). Certainty low to very low" },
  ],
  appraisal: [
    {
      heading: "PICO",
      body: "- **P:** healthy, non-obese adults 18+, trained or untrained; mean ages 19 to 85.\n- **I:** extra protein from diet or supplements. Total intake 1–4.4 g/kg/day.\n- **C:** placebo or no extra protein (total 0.8–2.3 g/kg/day).\n- **O:** lean body mass, strength (lower body, bench press, handgrip), physical function tests.",
    },
    {
      heading: "What they found",
      body: "More protein gave a **small** extra gain in lean mass: SMD 0.22, about 1.3–1.4 kg vs about 0.8 kg in controls, in people who also lifted (moderate certainty). Without lifting, only 6 trials, and the result wasn't clear.\n\nMore was better, up to a point: trials at **1.6 g/kg/day or more** showed the largest effect (0.30), 1.2–1.59 a smaller one (0.17), and under 1.2 no clear effect. The authors suggest 1.6 g/kg/day or more for younger people who lift, and call it a hypothesis that needs testing.\n\nIn people **65 and over**, the effect was smaller and not clear (0.13, −0.00 to 0.28, 14 studies), and there were **no trials** of 1.6 g/kg or more in older adults. Strength gains were small (0.20) and low certainty.",
    },
    {
      heading: "Strengths",
      body: "- Registered in advance (PROSPERO CRD42020159001).\n- Large: 74 randomised trials; lean-mass trials agreed closely (I² 7%).\n- Dose-response looked at two ways, plus subgroups by age and by training.\n- Certainty rated for each outcome, and honest about where it's low.",
    },
    {
      heading: "Weaknesses and things to watch",
      body: "- **Small effects.** About half a kilo of extra lean mass over a trial is real but modest, and the authors say it may not all be muscle.\n- **Older adults are under-studied:** 14 trials, none at 1.6 g/kg+, and the 1.2–1.59 result in older people leans on one study (Nakayama et al.).\n- **Most people already ate enough:** about 80% of trials had a starting intake of 1.2 g/kg/day or more, which can hide effects at lower intakes.\n- **Mostly animal protein** (65 of 74 trials): it says little about plant protein.\n- **Blinding problems** in many trials; strength is low certainty.\n- **Conflicts of interest:** funded through an ILSI Europe grant, and several authors work for or are funded by nutrition companies (Abbott, IFF, Givaudan, Nutricia, Fresenius-Kabi, Ajinomoto); the senior author has dairy and beef honoraria. That's a reason to check the steps where bias could enter, as on Day 3, not to discard it.",
    },
    {
      heading: "What it means for you or your clients",
      body: "For healthy adults who lift, getting total protein to around 1.6 g/kg/day gives a small extra gain in lean mass on top of training. Training stays the main driver. For clients over 65, the evidence is thinner and less clear: don't promise more than it shows. Below about 1.2 g/kg/day, no extra gain was clear. Anyone with kidney disease or other health conditions should check with their doctor or a registered dietitian before raising protein.",
    },
    {
      heading: "Trust rating",
      body: "**4/5** that extra protein adds a small amount of lean mass to resistance training in younger adults. **2/5** for any firm figure in people over 65, and for strength.",
    },
  ],
  quiz: [
    {
      id: "d6q1",
      q: "With resistance training, extra protein gave an SMD of 0.22 for lean mass (about 1.3–1.4 kg vs 0.8 kg). How would you describe that?",
      options: [
        { text: "Moderate: enough to make protein a priority alongside training.", why: "0.22 is small by the authors' own scale (0.2–0.5), about 0.5–0.7 kg more than training alone." },
        { text: "A real but small extra gain on top of what training gives.", why: "The CI (0.15 to 0.29) is above zero, so the effect is real, and 0.22 is small by the usual rule of thumb. Roughly half a kilo extra over the trial, on top of training's gain. The authors add it may not all be muscle." },
        { text: "Small enough that most people wouldn't notice it in the mirror.", why: "Maybe so for many people, but the effect is real and consistent across trials: a small extra gain on top of training." },
        { text: "Small, but the same size as protein without training (0.21).", why: "The no-training estimate (0.21) came from only 6 trials and wasn't significant, so they aren't the same evidence." },
      ],
      answer: 1,
    },
    {
      id: "d6q2",
      q: "By intake band: under 1.2 g/kg showed no clear effect, 1.2–1.59 showed 0.17, and 1.6+ showed 0.30. What does that pattern suggest?",
      options: [
        { text: "Below 1.6 g/kg, extra protein adds little on top of training.", why: "1.2–1.59 still showed 0.17 (0.06 to 0.28), a clear if smaller effect." },
        { text: "Below 1.2 g/kg, extra protein gives no clear benefit on top of training.", why: "Only 4 trials: the interval (−0.56 to 0.27) is too wide to say anything firm either way." },
        { text: "More protein tends to give more, up to the highest band tested.", why: "The effect grows from no clear effect, to 0.17, to 0.30 as intake rises. That's a dose-response pattern, which supports a real effect. It doesn't tell you the exact best number." },
        { text: "The benefit starts at 1.2 g/kg and is about the same above it.", why: "The highest band showed nearly double (0.30 vs 0.17), so more tended to give more." },
      ],
      answer: 2,
    },
    {
      id: "d6q3",
      q: "In people 65+, the effect was 0.13 (−0.00 to 0.28) from 14 studies, and no study tested 1.6 g/kg or more. What's the fairest reading?",
      options: [
        { text: "Extra protein gives older adults a small benefit, just short of significance.", why: "Possible, but the interval runs from about zero to 0.28: the evidence can't separate a small benefit from none." },
        { text: "Older adults need more protein, since they responded less at the same doses.", why: "The idea (anabolic resistance) is plausible, but no trial tested 1.6+ in older adults, so this data can't show it." },
        { text: "The over-65 effect depends mainly on whether they also trained.", why: "All these trials included training; the issue is too little evidence and no high-dose trials." },
        { text: "The benefit for over-65s is unclear; too little evidence.", why: "Few trials, a CI that touches zero, no high-intake trials, and one subgroup leaning on a single study. The honest answer is \"we don't know enough yet\", which matters for older clients." },
      ],
      answer: 3,
    },
    {
      id: "d6q4",
      q: "About 80% of the trials started with people already eating 1.2 g/kg/day or more. Why does that matter?",
      options: [
        { text: "It can hide what happens to people who eat little protein.", why: "Most participants weren't short of protein to begin with, so the trials say less about people eating little protein, who might gain more. It limits who the results apply to." },
        { text: "It suggests 1.2 g/kg/day is a reasonable baseline for most adults.", why: "Maybe, but that's not what this shows. Starting high means the trials can't show what happens to people who eat little." },
        { text: "It makes the control and protein groups too similar to compare.", why: "The groups still differed in extra protein. The issue is who the results apply to." },
        { text: "It explains why the effect on strength was smaller than on lean mass.", why: "A different question. A high starting intake mainly limits what the trials can tell us about people who eat little." },
      ],
      answer: 0,
    },
    {
      id: "d6q5",
      q: "Several authors work for or are funded by nutrition companies. What should you do with that?",
      options: [
        { text: "Read the conclusions with extra caution, since funders can shape them.", why: "Caution is right, but it should be specific: check where bias could enter, such as study choice, analysis and wording." },
        { text: "Note it, but the registered protocol limits how much it can matter.", why: "Registration helps, but choices about wording, emphasis and interpretation can still be shaped. Check them." },
        { text: "Note it, and check where bias could enter: study choice and the wording.", why: "As on Day 3: a conflict means look harder. Here, the methods were registered and the authors were open about small effects and weak areas, which is reassuring. Still note that the 1.6 g/kg advice is called a hypothesis." },
        { text: "Check whether the effect sizes are bigger in industry-funded trials.", why: "A useful check, but only one of the places bias could enter; study choice and wording matter too." },
      ],
      answer: 2,
    },
  ],
  links: [
    { title: "Day 3 for comparison: Morton et al. 2018", url: "/research/day/3", note: "Same question, earlier review, same research group." },
  ],
  paperStudy: DAY06_STUDY,
};
