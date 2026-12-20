// ─────────────────────────────────────────────────────────────
// Flow summaries for the 12 Bloodwork lessons (Arun, 20 Dec 2026: "flow summaries in each of the
// 12 chapters", in the style of his own posters). Every fact here is taken from the lesson text in
// unit0.ts / unit1.ts, which carries the sources; add nothing new here without a source there.
// Keys = lesson ids.
// ─────────────────────────────────────────────────────────────

export type FlowIcon =
  | "person" | "clock" | "tag" | "table" | "calc" | "stamp" | "pen" | "people" | "bell" | "warn" | "list" | "target"
  | "repeat" | "ruler" | "scale" | "equals" | "barcode" | "meal" | "dumbbell" | "thermo" | "pill" | "wave" | "liver"
  | "cell" | "particle" | "sum" | "minus" | "receptor" | "artery" | "recycle" | "cross" | "truck" | "tube" | "dna"
  | "family" | "check" | "heart" | "sugar";

export type FlowTone = "blue" | "teal" | "amber" | "red" | "violet" | "green" | "rose" | "slate";

export interface FlowStep { title: string; body: string; icon: FlowIcon; tone?: FlowTone }
export interface FlowPanel { heading: string; bullets: string[]; tone?: FlowTone }
export interface Flow { title: string; tone?: FlowTone; steps: FlowStep[]; panels?: FlowPanel[]; takeaway: string[] }

export const FLOWS: Record<string, Flow> = {
  anatomy: {
    title: "Reading your lab report, top to bottom",
    tone: "blue",
    steps: [
      { title: "Check the header", body: "Name, age and sex. Many ranges depend on age and sex, so a wrong entry gives a wrong range.", icon: "person" },
      { title: "Note the times", body: "Collected → received → reported. A long gap can lower glucose (unless a grey-top fluoride tube) and raise potassium.", icon: "clock" },
      { title: "Match the test name", body: "Old and new names mean the same test: SGPT = ALT, SGOT = AST, S. Cholesterol = serum cholesterol.", icon: "tag" },
      { title: "Read result and flag", body: "Compare with the range printed on your report. H or L only means outside that range.", icon: "table" },
      { title: "Measured or calculated?", body: "The method column says how. \"Calculated\" LDL usually means the Friedewald formula.", icon: "calc", tone: "amber" },
      { title: "Read the footer", body: "Fasting or random, the lab's notes, and NABL accreditation. A star (*) often marks a test outside the lab's accredited scope.", icon: "stamp" },
      { title: "Check the signature", body: "A pathologist or biochemist signs off. An unsigned report is a draft.", icon: "pen", tone: "green" },
    ],
    panels: [
      { heading: "What a long delay can do", tone: "amber", bullets: ["Glucose falls in a standing tube, unless it's a fluoride tube", "Potassium can rise as cells leak", "HbA1c and Lp(a) aren't changed by a few hours"] },
      { heading: "Liver enzyme names", tone: "violet", bullets: ["ALT (SGPT): mainly inside liver cells", "AST (SGOT): liver, heart and muscle; hard training can raise it", "GGT: a separate liver enzyme that often rises with alcohol"] },
    ],
    takeaway: ["The rest of the page tells you how far to trust the number.", "Always match old and new test names before comparing reports.", "Check the NABL scope line and the signature."],
  },
  ranges: {
    title: "From \"in range\" to \"on target\"",
    tone: "teal",
    steps: [
      { title: "A healthy group is tested", body: "The lab or kit maker measures a group of healthy people.", icon: "people" },
      { title: "The middle 95% is kept", body: "That middle 95% becomes the printed reference interval (standard: CLSI EP28).", icon: "bell" },
      { title: "1 in 20 healthy people flag", body: "By design, 1 healthy person in 20 falls outside the range on any single test.", icon: "warn", tone: "amber" },
      { title: "Big panels flag someone", body: "With 20 independent tests, the chance of at least one flag is about 64%. Look for patterns, not one flag.", icon: "list", tone: "amber" },
      { title: "Some tests use targets", body: "For lipids and sugar, the line is what's linked to lower risk. LDL goal: under 100 for most adults (2026 ACC/AHA).", icon: "target", tone: "red" },
      { title: "Use your own lab's range", body: "Kits, methods and reference groups differ. Compare over time at the same lab.", icon: "repeat", tone: "green" },
    ],
    panels: [
      { heading: "Reference range", tone: "teal", bullets: ["What's common in healthy people", "Used for most tests", "Inside the range isn't always ideal"] },
      { heading: "Target (decision limit)", tone: "red", bullets: ["What's linked to lower risk in outcome studies", "Used for LDL, non-HDL, sugar", "A \"normal\" LDL can still be above target"] },
    ],
    takeaway: ["A flag is a prompt to look, not a diagnosis.", "For LDL, read against the target, not the printed range.", "A pattern of related flags matters more than one flag."],
  },
  units: {
    title: "Units: same amount, different numbers",
    tone: "violet",
    steps: [
      { title: "Find the unit", body: "Most Indian labs use mg/dL. The Gulf, UK, Europe and some Indian chains use mmol/L.", icon: "ruler" },
      { title: "Same amount, new number", body: "Changing units changes the number, not the amount in your blood.", icon: "scale" },
      { title: "Convert", body: "Cholesterol: mmol/L × 38.67 = mg/dL. Triglycerides: × 88.57. Glucose: × 18. Vitamin D: ng/mL × 2.5 = nmol/L.", icon: "calc" },
      { title: "Some labels are identical", body: "µIU/mL = mIU/L (TSH, insulin). pg/mL = ng/L (B12). ng/mL = µg/L (ferritin).", icon: "equals", tone: "green" },
      { title: "Lp(a) can't be converted", body: "mg/dL weighs particles; nmol/L counts them. Read it only against cut-offs in the same unit.", icon: "warn", tone: "red" },
      { title: "LOINC: the test's ID", body: "A universal code for each test, like an HSN code. Calculated LDL (13457-7) and direct LDL (18262-6) differ.", icon: "barcode" },
    ],
    takeaway: ["Check the unit before comparing two reports.", "Use the factor for that test; there's no single factor for everything.", "Never convert Lp(a): compare in the same unit."],
  },
  prep: {
    title: "Before the test: what moves your numbers",
    tone: "amber",
    steps: [
      { title: "Fasting", body: "Lipids: non-fasting is fine for most people. Glucose and insulin need a true 8–12 hour fast.", icon: "meal" },
      { title: "Exercise", body: "Hard training raises CK, AST, sometimes ALT, creatinine and hsCRP for 1–3 days. Wait 48 hours.", icon: "dumbbell" },
      { title: "Illness", body: "Infections raise hsCRP, ESR and ferritin, and can lower cholesterol. Test after about 2 weeks well.", icon: "thermo", tone: "red" },
      { title: "Supplements", body: "High-dose biotin can distort immunoassays (thyroid, some hormones). Creatine raises creatinine.", icon: "pill", tone: "violet" },
      { title: "Keep it the same", body: "Same lab, same time of day, same preparation keeps the wobble small.", icon: "repeat", tone: "green" },
      { title: "Is the change real?", body: "Normal wobble: LDL about 5–10%, triglycerides 20% or more, hsCRP much more. A real change is bigger.", icon: "wave", tone: "teal" },
    ],
    panels: [
      { heading: "When to fast for lipids", tone: "amber", bullets: ["Non-fasting TG was 400 mg/dL or more", "Family history of very high lipids", "Most Indian labs ask for 10–12 hours anyway: fine, just be consistent"] },
    ],
    takeaway: ["Book after 48 hours without hard training.", "Tell the lab about biotin, creatine and your medicines.", "Don't call a change real until it beats the normal wobble."],
  },
  tc: {
    title: "Total cholesterol: every particle added together",
    tone: "blue",
    steps: [
      { title: "Mostly made by you", body: "About 70–80% is made by the body, mostly the liver. The rest comes from animal foods.", icon: "liver", tone: "rose" },
      { title: "A building material", body: "Every cell uses it for its membrane. The body makes hormones, vitamin D and bile acids from it.", icon: "cell" },
      { title: "Travels in particles", body: "Fat doesn't dissolve in blood, so cholesterol rides inside lipoproteins: LDL, HDL, VLDL.", icon: "particle" },
      { title: "Total = all of them", body: "Total cholesterol adds up the cholesterol in every particle, including the HDL.", icon: "sum" },
      { title: "So read it with HDL", body: "A high total can partly be HDL. Total − HDL = non-HDL, the more useful number.", icon: "minus", tone: "amber" },
      { title: "The printed bands", body: "Desirable under 200 · borderline 200–239 · high 240 or more mg/dL (ATP III).", icon: "target", tone: "red" },
    ],
    takeaway: ["High cholesterol is silent: only a test shows it.", "Total alone is a weak guide; read HDL and non-HDL with it.", "Saturated fat raises blood cholesterol more than dietary cholesterol for most people."],
  },
  ldl: {
    title: "LDL: from the liver to plaque",
    tone: "red",
    steps: [
      { title: "Liver sends out VLDL", body: "The liver ships triglyceride out in VLDL particles.", icon: "liver", tone: "rose" },
      { title: "VLDL shrinks to LDL", body: "As VLDL unloads its triglyceride, it becomes IDL and then LDL.", icon: "particle", tone: "amber" },
      { title: "LDL delivers cholesterol", body: "LDL carries cholesterol to cells. LDL-C is the cargo it carries.", icon: "truck", tone: "blue" },
      { title: "Liver receptors clear it", body: "LDL receptors on the liver remove it. Anything that reduces these receptors raises LDL.", icon: "receptor", tone: "green" },
      { title: "Stuck in the artery wall", body: "LDL particles that slip through the artery lining can get stuck and start plaque.", icon: "artery" },
      { title: "Lower and longer = less plaque", body: "Goal under 100 mg/dL for most adults; under 70 at high risk (2026 ACC/AHA).", icon: "target" },
    ],
    panels: [
      { heading: "How your lab worked it out", tone: "amber", bullets: ["Friedewald: LDL = total − HDL − TG ÷ 5", "Fails at TG 400 or more; reads too low when TG is raised", "2026 ACC/AHA prefers Martin/Hopkins or Sampson/NIH"] },
      { heading: "What lowers it", tone: "green", bullets: ["Swap saturated for unsaturated fat", "Soluble fibre (oats, psyllium), plant sterols", "Diet together: usually 10–20%; medicines are a doctor's call"] },
    ],
    takeaway: ["Genetic studies and drug trials agree: LDL causes heart disease.", "Check how your LDL was calculated before trusting a low number.", "Changes show in 4–6 weeks."],
  },
  hdl: {
    title: "HDL: the return trip to the liver",
    tone: "green",
    steps: [
      { title: "Made by liver and gut", body: "HDL particles are built around a protein called ApoA-I.", icon: "liver", tone: "rose" },
      { title: "Collects spare cholesterol", body: "HDL picks up spare cholesterol from tissues, including the artery wall.", icon: "particle", tone: "blue" },
      { title: "Brings it back", body: "It carries it back to the liver: reverse cholesterol transport.", icon: "recycle" },
      { title: "HDL-C is the cargo", body: "The test measures how much cholesterol HDL carries, not how well it's working.", icon: "scale", tone: "slate" },
      { title: "Low HDL is a warning sign", body: "Under 40 (men) or 50 (women), with high triglycerides: the signature of insulin resistance.", icon: "warn", tone: "amber" },
      { title: "Not a number to push up", body: "Drugs that raised HDL didn't cut heart attacks. Very high HDL (above about 90–100) isn't better.", icon: "cross", tone: "red" },
    ],
    takeaway: ["A high HDL doesn't cancel a high LDL or ApoB.", "Read low HDL together with triglycerides.", "Exercise, losing belly fat and quitting smoking help."],
  },
  tg: {
    title: "Triglycerides: fat for fuel and storage",
    tone: "amber",
    steps: [
      { title: "From your meals", body: "Fat from a meal travels from the gut in chylomicrons.", icon: "meal" },
      { title: "Made by the liver", body: "The liver turns surplus carbs, sugar (especially fructose) and alcohol into triglyceride.", icon: "sugar", tone: "rose" },
      { title: "Shipped out in VLDL", body: "The liver packs it into VLDL particles and sends them into the blood.", icon: "particle" },
      { title: "Used or stored", body: "Muscle and fat tissue take it up for fuel or storage.", icon: "dumbbell", tone: "green" },
      { title: "Insulin resistance pushes it up", body: "Belly fat, sugar, refined carbs and alcohol are common causes of high TG.", icon: "warn", tone: "red" },
      { title: "The fastest-moving lipid", body: "Cutting alcohol and sugar, weight loss and exercise can drop it within days to weeks.", icon: "clock", tone: "teal" },
    ],
    panels: [
      { heading: "Test traps", tone: "amber", bullets: ["Rises for hours after a meal, and after alcohol the night before", "High TG makes calculated LDL unreliable", "1,000 mg/dL or more: pancreatitis risk"] },
      { heading: "The bands", tone: "slate", bullets: ["Normal under 150 mg/dL (ATP III)", "Borderline 150–199 · high 200–499 · very high 500+", "Non-fasting: 175 or more is abnormal"] },
    ],
    takeaway: ["High TG usually tracks sugar, alcohol and insulin resistance.", "Ordinary fish-oil capsules do little; prescription omega-3 lowers it.", "Read TG together with HDL."],
  },
  vldl: {
    title: "VLDL and the ratios: what they really are",
    tone: "slate",
    steps: [
      { title: "The lab measures three", body: "Total cholesterol, HDL and triglycerides are measured.", icon: "tube", tone: "blue" },
      { title: "VLDL is worked out", body: "On almost every Indian report, VLDL = TG ÷ 5. It adds nothing beyond your TG result.", icon: "calc", tone: "amber" },
      { title: "Ratios are divided out", body: "Total/HDL and LDL/HDL are older summary scores. No current guideline sets a ratio target.", icon: "scale" },
      { title: "Ratios hide levels", body: "Total 300 ÷ HDL 75 = ratio 4, which looks fine. But non-HDL is 225, far above the goal of under 130.", icon: "warn", tone: "red" },
      { title: "Use the real numbers", body: "LDL, non-HDL and ApoB for the harmful particles; TG with HDL for the metabolic picture.", icon: "check", tone: "green" },
    ],
    takeaway: ["VLDL on your report is a calculation, not a measurement.", "Read absolute numbers before any ratio.", "A \"good\" ratio can hide a high non-HDL."],
  },
  nonhdl: {
    title: "Non-HDL: every harmful particle in one number",
    tone: "violet",
    steps: [
      { title: "Start with total", body: "Total cholesterol: the cholesterol in every particle.", icon: "sum", tone: "blue" },
      { title: "Take away HDL", body: "Subtract HDL, the particles that carry cholesterol back.", icon: "minus", tone: "green" },
      { title: "What's left can cause plaque", body: "LDL, VLDL, the remnants of VLDL and chylomicrons, and Lp(a).", icon: "particle", tone: "red" },
      { title: "Free and easy", body: "No extra test, no extra cost, and no fasting needed.", icon: "check", tone: "green" },
      { title: "Catches what LDL misses", body: "It includes triglyceride-rich particles, so it tracks ApoB better when TG is high.", icon: "target" },
      { title: "Goal", body: "Under 130 mg/dL for most adults; under 100 at high risk (2026 ACC/AHA).", icon: "target", tone: "red" },
    ],
    takeaway: ["Non-HDL = total − HDL. Work it out if your report doesn't print it.", "Its goal is about 30 above the LDL goal.", "Both LDL levers and TG levers bring it down."],
  },
  apob: {
    title: "ApoB: counting the trucks",
    tone: "rose",
    steps: [
      { title: "One per harmful particle", body: "Exactly one ApoB wraps each VLDL, IDL, LDL and Lp(a) particle.", icon: "particle" },
      { title: "So it's a head-count", body: "LDL-C is the cargo; ApoB counts the trucks carrying it.", icon: "truck", tone: "blue" },
      { title: "Risk follows the count", body: "Plaque risk follows the number of particles more closely than the cholesterol inside them.", icon: "artery", tone: "red" },
      { title: "When they disagree", body: "Insulin resistance makes many small LDL particles: LDL-C looks normal, ApoB is high. Risk follows ApoB.", icon: "warn", tone: "amber" },
      { title: "Measured directly", body: "Not calculated, and not affected by fasting. Costs more; not every lab has it.", icon: "tube", tone: "teal" },
      { title: "When it helps most", body: "High TG, diabetes, or once LDL and non-HDL goals are met. 120 mg/dL or more is a risk enhancer.", icon: "target", tone: "red" },
    ],
    takeaway: ["ApoB counts the particles that can get stuck in the artery wall.", "A normal LDL-C can hide a high particle count.", "Fixing insulin resistance cuts the number of particles."],
  },
  lpa: {
    title: "Lp(a): the inherited sticky particle",
    tone: "red",
    steps: [
      { title: "Set by your genes", body: "Mostly the LPA gene. Your level is set from early childhood and stays about the same for life.", icon: "dna", tone: "violet" },
      { title: "LDL plus apo(a)", body: "An LDL-like particle with an extra protein, apo(a), attached.", icon: "particle", tone: "amber" },
      { title: "What it does", body: "Promotes plaque, speeds calcium on the aortic valve, and may interfere with clot breakdown.", icon: "artery" },
      { title: "Extra sticky", body: "Per particle, a 2024 genetic study estimated it's about 6 times as plaque-causing as LDL.", icon: "warn" },
      { title: "Test once", body: "Once in life is enough for most people. Units can't be converted: read cut-offs in the same unit.", icon: "tube", tone: "teal" },
      { title: "If it's high", body: "50 mg/dL or more (125 nmol/L or more): test parents, siblings and children, and keep every other risk extra low.", icon: "family", tone: "green" },
    ],
    panels: [
      { heading: "Cut-offs", tone: "slate", bullets: ["Low: under 30 mg/dL (under 75 nmol/L)", "Grey zone: 30–50 mg/dL", "High: 50 mg/dL or more (125 nmol/L or more)"] },
    ],
    takeaway: ["Diet and exercise barely move Lp(a).", "About 1 in 5 people have it above 50 mg/dL.", "The lever is keeping LDL, ApoB, blood pressure and sugar extra low."],
  },
};
