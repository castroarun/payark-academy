import type { Unit } from "./types";

// ─────────────────────────────────────────────────────────────
// Unit 1: Lipids. Numbers follow the 2026 ACC/AHA dyslipidemia guideline
// (replaces 2018), the 2019 ESC/EAS guideline and its 2025 focused update,
// the 2022 EAS Lp(a) consensus, LAI 2024 for Indian goals, and the ATP III
// bands most Indian reports still print. Checked 2026-12-14.
// ─────────────────────────────────────────────────────────────

export const UNIT1: Unit = {
  id: "lipids",
  n: 1,
  title: "Lipids",
  blurb: "Cholesterol, the particles that carry it, and the numbers that track heart risk: from total cholesterol to ApoB and Lp(a).",
  lessons: [
    {
      id: "tc",
      unit: "lipids",
      kind: "marker",
      title: "Total cholesterol",
      oneLine: "All the cholesterol in your blood, in every kind of particle added together.",
      aka: ["S. Cholesterol", "Serum cholesterol", "TC", "Cholesterol, total"],
      loinc: [{ code: "2093-3", name: "Cholesterol [Mass/volume] in Serum or Plasma" }],
      sections: [
        { heading: "What it does", body: "Cholesterol is a building material, not a toxin. Every cell uses it for its membrane, and the body makes steroid hormones (cortisol, testosterone, oestrogen), vitamin D and bile acids from it. Fat doesn't dissolve in blood, so cholesterol travels inside protein-coated particles called **lipoproteins**: LDL, HDL, VLDL and others. Total cholesterol adds up the cholesterol in all of them." },
        { heading: "Where it comes from", body: "About 70–80% is made by the body, mostly in the liver; the rest comes from animal foods. For most people, **saturated fat** raises blood cholesterol more than dietary cholesterol does." },
        { heading: "Too high", body: "Common causes: inherited patterns (including familial hypercholesterolaemia), a diet high in saturated or trans fat, excess weight, an underactive thyroid, kidney disease (nephrotic syndrome), some liver diseases, pregnancy, and medicines such as steroids and isotretinoin.\n\nSymptoms: **none**. High cholesterol is silent. Only very high levels over many years (as in FH) can show signs: fatty lumps on tendons, yellow patches around the eyelids (xanthelasma), or a pale ring around the iris before 45." },
        { heading: "Too low", body: "Usually a good thing on treatment. Unexplained low values can come from an overactive thyroid, poor nutrition or absorption, liver disease, or a serious illness. The symptoms are those of the cause." },
        { heading: "What changes it, and how fast", body: "Swapping saturated for unsaturated fat, soluble fibre (oats, psyllium), weight loss and medicines. Changes show in about 4–6 weeks." },
        { heading: "Test traps", body: "- It **includes HDL**, so a high total can partly be good HDL. That's why total cholesterol alone is a weak guide; read it with HDL and non-HDL.\n- Acute illness lowers it for a few weeks; pregnancy raises it." },
      ],
      cutoffs: [
        { label: "Desirable", value: "Under 200 mg/dL", source: "atp3" },
        { label: "Borderline high", value: "200–239 mg/dL", source: "atp3" },
        { label: "High", value: "240 mg/dL or more", source: "atp3" },
      ],
      cutoffNote: "Current guidelines don't set a goal for total cholesterol. It's used inside risk calculators and to work out non-HDL; the bands above are the old ATP III ones still printed on most reports.",
      related: ["hdl", "nonhdl", "ldl"],
      reading: { title: "MedlinePlus: Cholesterol levels", url: "https://medlineplus.gov/lab-tests/cholesterol-levels/", note: "US National Library of Medicine" },
      quiz: [
        {
          id: "tc-1", q: "What does total cholesterol include?", multi: true,
          options: [
            { text: "Cholesterol carried in LDL", correct: true, why: "LDL usually carries most of it." },
            { text: "Cholesterol carried in HDL", correct: true, why: "Yes, which is why a high total isn't always bad news on its own." },
            { text: "Cholesterol carried in VLDL", correct: true, why: "VLDL carries some cholesterol along with its triglyceride." },
            { text: "The triglyceride in the blood", correct: false, why: "Triglyceride is a different fat, measured separately. Total cholesterol counts cholesterol only." },
          ],
        },
        {
          id: "tc-2", q: "Two people both have total cholesterol of 220 mg/dL. Why might their heart risk differ a lot?", multi: true,
          options: [
            { text: "One may have far more HDL in that total", correct: true, why: "A total of 220 with HDL 80 leaves non-HDL 140; with HDL 35 it leaves 185." },
            { text: "Their LDL particle counts can differ", correct: true, why: "The same cholesterol can sit in many small particles or fewer large ones (ApoB lesson)." },
            { text: "Their Lp(a) levels can differ", correct: true, why: "Lp(a) is inherited and adds risk that the total doesn't show." },
            { text: "Total cholesterol varies too much from day to day", correct: false, why: "It varies a little, but that's not why risk differs. The make-up of the total (HDL, LDL particles, Lp(a)) is." },
          ],
        },
        {
          id: "tc-3", q: "Which are common causes of a rise in total cholesterol?", multi: true,
          options: [
            { text: "An underactive thyroid", correct: true, why: "Low thyroid hormone means fewer LDL receptors, so LDL is cleared more slowly." },
            { text: "A big rise in saturated fat", correct: true, why: "Saturated fat reduces LDL clearance by the liver." },
            { text: "Kidney disease with protein loss", correct: true, why: "Nephrotic syndrome makes the liver overproduce lipoproteins." },
            { text: "An overactive thyroid", correct: false, why: "Hyperthyroidism usually lowers cholesterol, because LDL is cleared faster." },
          ],
        },
        {
          id: "tc-4", q: "Which of these is a sign of very high cholesterol?", multi: true,
          options: [
            { text: "Yellow patches on the eyelids before 45", correct: true, why: "Xanthelasma can point to high cholesterol, though half of people with it have normal lipids." },
            { text: "Fatty lumps on the Achilles tendons", correct: true, why: "Tendon xanthomas are a strong sign of familial hypercholesterolaemia." },
            { text: "Swollen ankles at the end of the day", correct: false, why: "That points to the heart, kidneys or veins. High cholesterol itself is silent until it causes heart disease or stroke." },
            { text: "Numbness or tingling in the feet", correct: false, why: "That points to nerves (B12 deficiency, diabetes), not cholesterol. Most people with high cholesterol feel completely well." },
          ],
        },
      ],
    },
    {
      id: "ldl",
      unit: "lipids",
      kind: "marker",
      title: "LDL cholesterol",
      oneLine: "The cholesterol carried in LDL particles, the main cause of plaque and the main number to lower.",
      aka: ["LDL Cholesterol – Calculated", "LDL Cholesterol – Direct", "LDL-C", "\"Bad\" cholesterol"],
      loinc: [
        { code: "13457-7", name: "Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation" },
        { code: "18262-6", name: "Cholesterol in LDL [Mass/volume] in Serum or Plasma by Direct assay" },
        { code: "96259-7", name: "Cholesterol in LDL [Mass/volume] in Serum or Plasma by Calculated by Martin-Hopkins" },
      ],
      widget: { kind: "ldl-formulas" },
      sections: [
        { heading: "What it does", body: "LDL particles deliver cholesterol to cells. LDL-C is the **cargo**: how much cholesterol those particles carry. When LDL particles slip through the artery lining they can get stuck, and that starts **plaque**. Genetic studies and drug trials agree that LDL causes heart disease: the lower and the longer, the less plaque." },
        { heading: "Where it comes from", body: "The liver sends out VLDL particles loaded with triglyceride. As they unload it, they shrink into IDL and then LDL. LDL is cleared mainly by **LDL receptors** on the liver; anything that reduces those receptors raises LDL." },
        { heading: "Too high", body: "Common causes: genes (familial hypercholesterolaemia gives 190 or more from childhood), saturated fat, an underactive thyroid, kidney or liver disease, some medicines.\n\nSymptoms: **none** until it causes a heart attack or stroke." },
        { heading: "Too low", body: "Low LDL on treatment is the goal, and people born with very low LDL have less heart disease. An unexplained very low LDL can come from an overactive thyroid, poor nutrition or liver disease, and a **calculated** LDL can read falsely low when triglycerides are high (see Test traps)." },
        { heading: "What changes it, and how fast", body: "Saturated-to-unsaturated fat swap, soluble fibre (about 3 g a day of oat β-glucan, or psyllium around 10 g a day), plant sterols (about 2 g a day from fortified foods), weight loss, and medicines (a doctor's decision). Diet together usually gives 10–20%. Changes show in 4–6 weeks." },
        { heading: "Test traps", body: "- **How was it worked out?** Most Indian labs still use the **Friedewald formula**: LDL = total − HDL − TG ÷ 5. It fails when TG is 400 or more, and it reads too low when LDL is low and TG raised.\n- The **2026 ACC/AHA guideline** now prefers the **Martin/Hopkins** or **Sampson/NIH** formulas, which stay accurate at higher TG (Sampson up to 800 mg/dL), and prefers them over most direct-LDL tests too.\n- Look at the method column: \"Calculated\" usually means Friedewald unless the lab says otherwise. Try the slider below to see where the formulas part ways.\n\n**Words in the cut-off table:** your LDL **goal** depends on your overall **risk**, meaning your chance of a heart attack or stroke in the next 10 years. The 2026 guideline estimates it with a calculator called **PREVENT**; 10% or more counts as **high risk**. A **risk enhancer** is a finding that pushes your risk up and can tip a doctor toward treatment: for example, LDL that stays at 160–189, or **South Asian ancestry**, which the guideline lists as one." },
      ],
      cutoffs: [
        { label: "Goal, borderline or intermediate risk", value: "Under 100 mg/dL", source: "acc2026" },
        { label: "Goal, high risk (10-year risk 10% or more)", value: "Under 70 mg/dL", source: "acc2026" },
        { label: "Risk enhancer", value: "Persistently 160–189 mg/dL", source: "acc2026" },
        { label: "Severe hypercholesterolaemia", value: "190 mg/dL or more: see a doctor", source: "acc2026" },
        { label: "European goals by risk", value: "Low under 116 · moderate under 100 · high under 70 · very high under 55", source: "esc2019", note: "Unchanged in the 2025 update" },
        { label: "Indian goals, very high risk or heart disease", value: "Under 50; 30 or lower in extreme-risk groups", source: "lai2024" },
        { label: "Bands printed on most reports", value: "Optimal under 100 · near optimal 100–129 · borderline 130–159 · high 160–189 · very high 190+", source: "atp3" },
      ],
      cutoffNote: "Your goal depends on your overall risk, not on the printed band. The 2026 ACC/AHA guideline lists South Asian ancestry as a risk enhancer.",
      related: ["apob", "nonhdl", "tg"],
      reading: { title: "Testing.com: LDL cholesterol", url: "https://www.testing.com/tests/ldl-cholesterol/", note: "Run by a lab-medicine association" },
      quiz: [
        {
          id: "ldl-1", q: "Your report says \"LDL Cholesterol (Calculated)\" and TG is 420 mg/dL. What should you do with the LDL number?", multi: true,
          options: [
            { text: "Treat it as unreliable", correct: true, why: "Friedewald isn't valid at TG of 400 or more. Many labs refuse to print it." },
            { text: "Ask for direct LDL or a newer formula", correct: true, why: "Sampson/NIH works up to TG 800; direct LDL is another option." },
            { text: "Read non-HDL and ApoB instead", correct: true, why: "Both capture the TG-rich particles that LDL-C misses, and neither depends on the formula." },
            { text: "Repeat it non-fasting to lower TG", correct: false, why: "A meal raises TG. If anything, repeat fasting." },
          ],
        },
        {
          id: "ldl-2", q: "Which statements about the 2026 ACC/AHA guideline are correct?", multi: true,
          options: [
            { text: "It prefers Martin/Hopkins or Sampson over Friedewald", correct: true, why: "A class 1 recommendation, upgraded from 2018." },
            { text: "It sets under 70 mg/dL for high-risk primary prevention", correct: true, why: "High risk = 10-year PREVENT risk of 10% or more." },
            { text: "It lists South Asian ancestry as a risk enhancer", correct: true, why: "Alongside Filipino ancestry, in its risk-enhancer table." },
            { text: "It drops LDL goals in favour of statin intensity alone", correct: false, why: "The opposite: LDL and non-HDL goals are back in the 2026 guideline." },
          ],
        },
        {
          id: "ldl-3", q: "LDL is 168 mg/dL in a 38-year-old. Which causes are worth checking before blaming genes?", multi: true,
          options: [
            { text: "A recent jump in saturated fat", correct: true, why: "Ghee, butter, coconut oil and cheese in quantity can raise LDL 20–30% or more." },
            { text: "An underactive thyroid (TSH)", correct: true, why: "A classic hidden cause. It's easy to test and easy to treat." },
            { text: "Kidney protein loss (urine test)", correct: true, why: "Nephrotic syndrome raises LDL." },
            { text: "Low vitamin D from little sun exposure", correct: false, why: "Vitamin D deficiency doesn't meaningfully raise LDL." },
          ],
        },
        {
          id: "ldl-4", q: "How much does a combined diet change usually lower LDL?", multi: false,
          options: [
            { text: "About 2–5%", correct: false, why: "Single small changes might do this. A full set of diet changes does more." },
            { text: "About 10–20%", correct: true, why: "Fat swap, soluble fibre, sterols and weight loss together typically give 10–20%, sometimes a bit more under close supervision." },
            { text: "About 40–50%", correct: false, why: "That's the range of strong medicines, not diet." },
            { text: "About 60–70%", correct: false, why: "Only combinations of medicines reach this." },
          ],
        },
      ],
    },
    {
      id: "hdl",
      unit: "lipids",
      kind: "marker",
      title: "HDL cholesterol",
      oneLine: "Cholesterol carried back to the liver in HDL particles: a useful sign of metabolic health, but not a number to push up.",
      aka: ["HDL Cholesterol – Direct", "HDL-C", "\"Good\" cholesterol"],
      loinc: [{ code: "2085-9", name: "Cholesterol in HDL [Mass/volume] in Serum or Plasma" }],
      sections: [
        { heading: "What it does", body: "HDL particles collect spare cholesterol from tissues, including the artery wall, and carry it back to the liver (**reverse cholesterol transport**). They also have anti-inflammatory roles. HDL-C measures how much cholesterol they're carrying, not how well they're working." },
        { heading: "Where it comes from", body: "Made by the liver and the gut, built around a protein called ApoA-I." },
        { heading: "Too low", body: "Under 40 mg/dL in men, under 50 in women. Common causes: **insulin resistance** (your cells respond poorly to insulin, so the body has to make more of it; it goes with belly fat and high triglycerides, and can lead to diabetes), belly fat, smoking, inactivity, genes, and **anabolic steroids**, which can push HDL very low.\n\nThese same cut-offs (under 40 for men, under 50 for women) are one of the five parts of **metabolic syndrome**: a cluster of belly fat, high triglycerides, low HDL, high blood pressure and high blood sugar. Having three or more of the five counts as metabolic syndrome.\n\nSymptoms: none. Low HDL is a **marker** that the metabolic picture needs work." },
        { heading: "Too high", body: "Usually fine, often from genes, regular exercise, moderate alcohol or oestrogen. But very high HDL (roughly above 90–100 mg/dL) was linked with *higher* death rates in large Danish cohorts. Very high isn't automatically better." },
        { heading: "What changes it, and how fast", body: "Exercise raises it a little; losing belly fat, quitting smoking and cutting refined carbs help. Medicines that raised HDL (niacin, CETP inhibitors) did **not** reduce heart attacks, which is why HDL isn't a treatment target." },
        { heading: "Test traps", body: "- A high HDL does **not** cancel a high LDL or ApoB. Risk follows the harmful particles.\n- Low HDL with high TG is the signature of insulin resistance; read them together." },
      ],
      cutoffs: [
        { label: "Low (metabolic risk)", value: "Under 40 mg/dL (men) · under 50 mg/dL (women)", source: "metsyn2009" },
        { label: "Very high", value: "Roughly above 90–100 mg/dL linked to higher mortality", source: "madsen2017", note: "Observational; not a reason to lower HDL" },
      ],
      cutoffNote: "No guideline sets an HDL goal. The 2026 ACC/AHA guideline sets goals for LDL and non-HDL only.",
      related: ["tg", "nonhdl", "apob"],
      reading: { title: "Testing.com: HDL cholesterol", url: "https://www.testing.com/tests/hdl-cholesterol/", note: "Run by a lab-medicine association" },
      quiz: [
        {
          id: "hdl-1", q: "HDL is 34 mg/dL in a man with TG 220. What does that pair most suggest?", multi: false,
          options: [
            { text: "He needs a supplement to raise HDL", correct: false, why: "Raising HDL with pills hasn't reduced heart attacks. The pair is a signal to fix the cause." },
            { text: "Insulin resistance driving both numbers", correct: true, why: "High TG with low HDL is the classic signature. Fasting insulin and HbA1c are the next tests." },
            { text: "Low HDL from genes, with TG high from diet", correct: false, why: "Possible, but the pair together most often points to insulin resistance driving both." },
            { text: "Inherited high Lp(a)", correct: false, why: "Lp(a) doesn't produce this pattern and is read on its own." },
          ],
        },
        {
          id: "hdl-2", q: "Which statements about HDL are true?", multi: true,
          options: [
            { text: "HDL-raising drugs didn't cut heart attacks", correct: true, why: "Niacin and CETP inhibitors raised HDL in trials with little or no event benefit." },
            { text: "Anabolic steroids can push HDL very low", correct: true, why: "A well-known effect, relevant in gyms." },
            { text: "An HDL of 75 offsets an LDL of 180 mg/dL", correct: false, why: "It doesn't. Risk follows LDL and ApoB particles." },
            { text: "Raising HDL with exercise lowers heart risk by itself", correct: false, why: "Exercise helps the heart, but raising the HDL number itself hasn't been shown to cut risk (HDL-raising drugs failed)." },
          ],
        },
        {
          id: "hdl-3", q: "What's the cut-off for low HDL used in metabolic syndrome?", multi: false,
          options: [
            { text: "Under 40 for men and under 50 for women", correct: true, why: "From the harmonized metabolic syndrome definition." },
            { text: "Under 50 for everyone", correct: false, why: "The cut-off differs by sex." },
            { text: "Under 60 for men and under 70 for women", correct: false, why: "Too high. 60 was the old ATP III 'protective' level, not a low cut-off." },
            { text: "Under 30 for men and under 35 for women", correct: false, why: "Too low; that would miss most people at metabolic risk." },
          ],
        },
        {
          id: "hdl-4", q: "Which changes tend to raise a low HDL?", multi: true,
          options: [
            { text: "Losing belly fat", correct: true, why: "Improving insulin sensitivity lifts HDL." },
            { text: "Stopping smoking", correct: true, why: "Smoking lowers HDL; quitting raises it a few points." },
            { text: "Regular aerobic exercise", correct: true, why: "A modest rise of a few mg/dL." },
            { text: "Eating more refined carbs", correct: false, why: "Refined carbs raise TG and tend to lower HDL." },
          ],
        },
      ],
    },
    {
      id: "tg",
      unit: "lipids",
      kind: "marker",
      title: "Triglycerides",
      oneLine: "The fat your body stores and burns for energy; high levels track sugar, alcohol and insulin resistance.",
      aka: ["S. Triglycerides", "TG", "TGL"],
      loinc: [
        { code: "2571-8", name: "Triglyceride [Mass/volume] in Serum or Plasma" },
        { code: "3048-6", name: "Triglyceride [Mass/volume] in Serum or Plasma --fasting" },
      ],
      widget: { kind: "lipoprotein-journey", focus: "vldl" },
      sections: [
        { heading: "What it does", body: "Triglyceride is the body's main storage fat. It travels in **chylomicrons** (fat from a meal, from the gut) and **VLDL** (fat made by the liver), and muscles and fat tissue take it up for fuel or storage." },
        { heading: "Where it comes from", body: "From meals, and from the liver, which turns **surplus carbs, sugar (especially fructose) and alcohol** into fat and ships it out as VLDL." },
        { heading: "Too high", body: "Common causes: insulin resistance and belly fat, sugar and refined carbs, alcohol, uncontrolled diabetes, an underactive thyroid, kidney disease, pregnancy, some medicines (steroids, oestrogen, retinoids), and genes.\n\nSymptoms: usually none. Very high levels (1,000 mg/dL or more) can cause **pancreatitis** (severe belly pain), small yellow skin bumps (eruptive xanthomas) and milky-looking blood." },
        { heading: "Too low", body: "Usually fine. Unusually low TG can come from poor nutrition or absorption, or an overactive thyroid." },
        { heading: "What changes it, and how fast", body: "The **fastest-moving lipid**: cutting alcohol, sugar and refined carbs, losing weight and exercising can drop it within days to weeks. Prescription-dose omega-3 lowers it; ordinary fish-oil capsules do little." },
        { heading: "Test traps", body: "- It rises for hours after a meal, and after alcohol the night before.\n- Very high TG makes calculated LDL unreliable (LDL lesson).\n- A milky (lipaemic) sample can interfere with other tests on the same report." },
      ],
      cutoffs: [
        { label: "Normal", value: "Under 150 mg/dL", source: "atp3" },
        { label: "Borderline high · high · very high", value: "150–199 · 200–499 · 500 or more", source: "atp3" },
        { label: "Risk enhancer", value: "Persistently 175+ non-fasting or 150+ fasting", source: "acc2026" },
        { label: "Severe", value: "500 mg/dL or more; 1,000+ = pancreatitis risk", source: "acc2026" },
        { label: "Non-fasting abnormal", value: "175 mg/dL or more", source: "eflm2016" },
      ],
      cutoffNote: "European guidance calls TG above about 880 mg/dL (10 mmol/L) severe. Guidelines grade TG differently; the pancreatitis threshold is the one to remember.",
      related: ["hdl", "vldl", "nonhdl"],
      reading: { title: "MedlinePlus: Triglycerides test", url: "https://medlineplus.gov/lab-tests/triglycerides-test/", note: "US National Library of Medicine" },
      quiz: [
        {
          id: "tg-1", q: "TG is 480 mg/dL. Which levers usually lower it fastest?", multi: true,
          options: [
            { text: "Stopping alcohol", correct: true, why: "Alcohol drives VLDL output; stopping can cut TG within days to weeks." },
            { text: "Cutting sugar, juice and sweets", correct: true, why: "Fructose is readily turned into fat by the liver." },
            { text: "Ordinary fish-oil capsules", correct: false, why: "Ordinary doses do little. Prescription-strength omega-3 is a doctor's decision." },
            { text: "Swapping ghee for more white rice", correct: false, why: "Refined carbs raise TG." },
          ],
        },
        {
          id: "tg-2", q: "At what level does pancreatitis risk become a major concern?", multi: false,
          options: [
            { text: "Around 150 mg/dL", correct: false, why: "That's the edge of normal, nowhere near pancreatitis territory." },
            { text: "Around 200 mg/dL", correct: false, why: "High, but pancreatitis needs far higher levels." },
            { text: "Around 1,000 mg/dL", correct: true, why: "Risk starts at about 500 and is clearly high at 1,000 or more." },
            { text: "Around 5,000 mg/dL", correct: false, why: "Risk is already serious well below this." },
          ],
        },
        {
          id: "tg-3", q: "A non-fasting TG is 190 mg/dL. What's true?", multi: true,
          options: [
            { text: "It's above the 175 non-fasting line", correct: true, why: "EAS/EFLM and the 2026 ACC/AHA guideline flag non-fasting TG of 175 or more." },
            { text: "One reading isn't 'persistent'; repeat it", correct: true, why: "The risk enhancer needs persistently raised TG." },
            { text: "It points to diabetes until proven otherwise", correct: false, why: "TG can be raised for many reasons; diabetes is diagnosed with glucose or HbA1c." },
            { text: "It means the calculated LDL is invalid", correct: false, why: "Friedewald fails at 400 or more. At 190 it still works, with some error at low LDL." },
          ],
        },
        {
          id: "tg-4", q: "Which can raise triglycerides?", multi: true,
          options: [
            { text: "An underactive thyroid", correct: true, why: "Hypothyroidism raises both LDL and TG." },
            { text: "Oral steroids", correct: true, why: "Steroids raise glucose and TG." },
            { text: "Pregnancy", correct: true, why: "TG rises normally in pregnancy, especially late on." },
            { text: "Regular aerobic exercise", correct: false, why: "Exercise lowers TG." },
          ],
        },
      ],
    },
    {
      id: "vldl",
      unit: "lipids",
      kind: "marker",
      title: "VLDL and the ratios",
      oneLine: "The VLDL line and the cholesterol ratios Indian reports print: what they are, and why they add little.",
      aka: ["VLDL Cholesterol (Calculated)", "CHOL/HDL Ratio", "LDL/HDL Ratio", "Risk ratio"],
      loinc: [
        { code: "13458-5", name: "Cholesterol in VLDL [Mass/volume] in Serum or Plasma by calculation" },
        { code: "9830-1", name: "Cholesterol.total/Cholesterol in HDL [Mass Ratio] in Serum or Plasma" },
        { code: "11054-4", name: "Cholesterol in LDL/Cholesterol in HDL [Mass Ratio] in Serum or Plasma" },
      ],
      sections: [
        { heading: "What VLDL cholesterol on your report is", body: "VLDL particles carry triglyceride out of the liver. On almost every Indian report, the VLDL line isn't measured: it's **TG ÷ 5**, the same guess the Friedewald formula uses. So it adds no new information beyond your triglyceride result." },
        { heading: "The ratios", body: "- **Total/HDL ratio** (\"CHOL/HDL\"): total cholesterol divided by HDL.\n- **LDL/HDL ratio**: LDL divided by HDL.\nBoth are older summary scores. Labs often print \"desirable\" ranges for them, but **no current guideline** sets a ratio target." },
        { heading: "Why ratios can mislead", body: "A ratio hides the actual levels. Total 300 with HDL 75 gives a ratio of 4, which looks fine, but non-HDL is 225: far above the 2026 ACC/AHA goal of under 130 for most adults (see the Non-HDL lesson). Total 150 with HDL 30 gives a ratio of 5, which looks worse, yet non-HDL is only 120. Read the absolute numbers first." },
        { heading: "What to use instead", body: "LDL, non-HDL and ApoB for the harmful particles; TG with HDL for the metabolic picture. Some clinicians use the **TG/HDL ratio** as a rough insulin-resistance sign (above about 3.5 in mg/dL), but that's research-based, not a guideline cut-off." },
      ],
      cutoffs: [
        { label: "VLDL-C (calculated)", value: "TG ÷ 5; many labs print up to about 30 mg/dL", source: "labs" },
        { label: "Ratios", value: "No guideline target; labs print their own", source: "labs" },
      ],
      related: ["tg", "nonhdl", "hdl"],
      quiz: [
        {
          id: "vldl-1", q: "Your report shows TG 160 and VLDL 32 mg/dL. What's going on?", multi: false,
          options: [
            { text: "VLDL was measured and happens to match", correct: false, why: "It's no coincidence: 160 ÷ 5 = 32." },
            { text: "VLDL was calculated as TG ÷ 5", correct: true, why: "Almost all Indian reports calculate it, so it repeats the TG result in another form." },
            { text: "VLDL is high, so a separate problem exists", correct: false, why: "It's just TG restated; there's no separate VLDL finding." },
            { text: "VLDL was measured, and its link to TG is a coincidence", correct: false, why: "When VLDL is exactly TG ÷ 5, it was calculated (Friedewald), not measured." },
          ],
        },
        {
          id: "vldl-2", q: "Total 300, HDL 75, ratio 4.0 (printed as 'desirable'). What's the right reading?", multi: true,
          options: [
            { text: "Non-HDL is 225 mg/dL, which is high", correct: true, why: "300 − 75 = 225, far above the 2026 goal of under 130 for most adults." },
            { text: "The ratio hides the high absolute level", correct: true, why: "A high HDL makes the ratio look good while the harmful particles are high." },
            { text: "A ratio of 4.0 means overall risk is low", correct: false, why: "No guideline uses the ratio as a target, and here it's misleading." },
            { text: "The high HDL cancels out the high total", correct: false, why: "HDL doesn't cancel LDL or non-HDL." },
          ],
        },
        {
          id: "vldl-3", q: "Which statement about the TG/HDL ratio is accurate?", multi: false,
          options: [
            { text: "Guidelines set a target of under 2", correct: false, why: "No guideline sets one; it's research-based." },
            { text: "A rough pointer to insulin resistance", correct: true, why: "Above about 3.5 (mg/dL units) suggests insulin resistance in studies." },
            { text: "It can replace an ApoB test entirely", correct: false, why: "It's a hint about particle size, not a particle count." },
            { text: "It's measured directly by the lab", correct: false, why: "You work it out from TG and HDL." },
          ],
        },
        {
          id: "vldl-4", q: "Which numbers should you read before any ratio?", multi: true,
          options: [
            { text: "LDL", correct: true, why: "The main treatment target." },
            { text: "Non-HDL", correct: true, why: "Covers every harmful particle; works non-fasting." },
            { text: "ApoB, if tested", correct: true, why: "The particle count." },
            { text: "VLDL (the calculated line)", correct: false, why: "On most reports it's just TG ÷ 5, so read TG itself." },
          ],
        },
      ],
    },
    {
      id: "nonhdl",
      unit: "lipids",
      kind: "marker",
      title: "Non-HDL cholesterol",
      oneLine: "Total cholesterol minus HDL: the cholesterol in every harmful particle, free on any lipid report.",
      aka: ["Non-HDL Cholesterol (Calculated)", "Non-HDL-C"],
      loinc: [{ code: "43396-1", name: "Cholesterol non HDL [Mass/volume] in Serum or Plasma" }],
      widget: { kind: "lipoprotein-journey", focus: "all" },
      sections: [
        { heading: "What it does", body: "It's a calculation, not a particle: **total cholesterol − HDL**. What's left is the cholesterol inside every particle that can cause plaque: LDL, VLDL, the leftover **remnants** of VLDL and chylomicrons, and Lp(a)." },
        { heading: "Why it's useful", body: "- It needs no extra test or cost: if a report has total and HDL, you can work it out.\n- It works **without fasting**.\n- It includes the triglyceride-rich particles that LDL-C misses, so it tracks ApoB better when TG is high.\n- The 2026 ACC/AHA guideline sets non-HDL goals alongside LDL goals." },
        { heading: "Too high", body: "Same causes as high LDL, plus everything that raises triglycerides (insulin resistance, alcohol, sugar). Symptoms: none." },
        { heading: "What changes it", body: "The LDL levers (saturated fat swap, fibre, sterols) plus the TG levers (alcohol, sugar, weight)." },
        { heading: "Test traps", body: "- If your report doesn't print it, calculate it: total − HDL.\n- Its goal is about 30 mg/dL above the LDL goal, because it includes VLDL cholesterol." },
      ],
      cutoffs: [
        { label: "Goal, borderline or intermediate risk", value: "Under 130 mg/dL", source: "acc2026" },
        { label: "Goal, high risk", value: "Under 100 mg/dL", source: "acc2026" },
        { label: "Risk enhancer", value: "Persistently 190–219 mg/dL", source: "acc2026" },
        { label: "European goals", value: "Moderate under 130 · high under 100 · very high under 85", source: "esc2019" },
      ],
      related: ["ldl", "apob", "tg"],
      quiz: [
        {
          id: "nh-1", q: "Total 210, HDL 42, TG 260. What's non-HDL?", multi: false,
          options: [
            { text: "168 mg/dL", correct: true, why: "210 − 42 = 168. TG isn't part of the calculation." },
            { text: "116 mg/dL", correct: false, why: "That subtracts TG ÷ 5 as well, which gives Friedewald LDL, not non-HDL." },
            { text: "252 mg/dL", correct: false, why: "That adds HDL instead of subtracting it." },
            { text: "50 mg/dL", correct: false, why: "That's total minus TG, which isn't a meaningful number." },
          ],
        },
        {
          id: "nh-2", q: "Why is non-HDL especially useful when TG is high?", multi: true,
          options: [
            { text: "It includes VLDL and remnant cholesterol", correct: true, why: "Those TG-rich particles cause plaque too, and LDL-C leaves them out." },
            { text: "It doesn't depend on the LDL formula", correct: true, why: "It's simply total − HDL, so it stays valid at any TG." },
            { text: "It works on a non-fasting sample", correct: true, why: "Total and HDL barely change after a meal." },
            { text: "It shows how large the particles are", correct: false, why: "It's cholesterol content, not size. ApoB gets closer to particle number." },
          ],
        },
        {
          id: "nh-3", q: "What's the 2026 ACC/AHA non-HDL goal for someone at intermediate risk?", multi: false,
          options: [
            { text: "Under 100 mg/dL", correct: false, why: "That's the goal for high risk." },
            { text: "Under 130 mg/dL", correct: true, why: "Borderline and intermediate risk: under 130, matching LDL under 100." },
            { text: "Under 160 mg/dL", correct: false, why: "Too loose: the 2026 goal at borderline or intermediate risk is under 130." },
            { text: "Under 190 mg/dL", correct: false, why: "190–219 is a risk-enhancer range, not a goal." },
          ],
        },
        {
          id: "nh-4", q: "Which particles' cholesterol does non-HDL include?", multi: true,
          options: [
            { text: "LDL", correct: true, why: "Usually the biggest share." },
            { text: "VLDL and remnants", correct: true, why: "The TG-rich ones." },
            { text: "Lp(a)", correct: true, why: "Lp(a) is an ApoB particle, so its cholesterol is counted." },
            { text: "HDL", correct: false, why: "That's the part subtracted." },
            { text: "The triglyceride in VLDL", correct: false, why: "Non-HDL counts cholesterol only, not triglyceride." },
          ],
        },
      ],
    },
    {
      id: "apob",
      unit: "lipids",
      kind: "marker",
      title: "ApoB",
      oneLine: "A head-count of the particles that cause plaque: one ApoB per particle.",
      aka: ["Apolipoprotein B", "Apo B", "Apo B-100"],
      loinc: [
        { code: "1884-6", name: "Apolipoprotein B [Mass/volume] in Serum or Plasma" },
        { code: "76482-9", name: "Apolipoprotein B [Moles/volume] in Serum or Plasma" },
      ],
      widget: { kind: "lipoprotein-journey", focus: "apob" },
      sections: [
        { heading: "What it does", body: "ApoB is the protein that wraps each harmful particle: **exactly one per particle** on VLDL, IDL, LDL and Lp(a). So ApoB is a **count** of the particles that can get stuck in the artery wall. In the truck picture, LDL-C is the cargo and ApoB counts the trucks." },
        { heading: "Why it matters", body: "Plaque risk follows the **number** of particles more closely than the cholesterol inside them. When the two disagree (**discordance**), risk follows ApoB. The common case: insulin resistance makes many small LDL particles, each carrying little cholesterol, so LDL-C looks normal while ApoB is high." },
        { heading: "Too high", body: "Same causes as high LDL, plus insulin resistance and high triglycerides. Symptoms: none." },
        { heading: "Too low", body: "On treatment, that's the goal. Very low ApoB from rare genetic conditions can cause fat-vitamin malabsorption; doctors handle those." },
        { heading: "What changes it", body: "The LDL levers, and fixing insulin resistance (waist loss, training, fewer refined carbs), which cuts the number of VLDL and small LDL particles." },
        { heading: "Test traps", body: "- Not affected by fasting, and not calculated: it's measured directly (immunoturbidimetry).\n- Costs more than a lipid profile; not every lab has it.\n- The 2026 ACC/AHA guideline suggests ApoB especially when TG is high, in diabetes, or once LDL and non-HDL goals are met on treatment." },
      ],
      cutoffs: [
        { label: "Risk enhancer", value: "120 mg/dL or more", source: "acc2026", note: "Was 130 in the 2018 guideline" },
        { label: "European goals by risk", value: "Moderate under 100 · high under 80 · very high under 65", source: "esc2019" },
      ],
      cutoffNote: "There's no single \"normal\" ApoB: the goal depends on your overall risk.",
      related: ["ldl", "nonhdl", "lpa"],
      quiz: [
        {
          id: "apob-1", q: "LDL-C 98, ApoB 118, TG 210, HDL 38. What's the best reading?", multi: true,
          options: [
            { text: "Discordance: risk follows the high ApoB", correct: true, why: "The particle count is high even though the cholesterol cargo looks fine." },
            { text: "Probably many small LDL particles", correct: true, why: "High TG with low HDL is the pattern that makes small, cholesterol-poor LDL." },
            { text: "ApoB is just above the ACC/AHA risk-enhancer line", correct: false, why: "118 is just *under* the 2026 risk-enhancer line of 120, but well above European goals for moderate risk (under 100)." },
            { text: "LDL under 100 means low risk", correct: false, why: "Not with ApoB this high: the cargo is spread over many particles." },
          ],
        },
        {
          id: "apob-2", q: "Why is ApoB a particle count?", multi: false,
          options: [
            { text: "Each harmful particle carries exactly one ApoB", correct: true, why: "One per VLDL, IDL, LDL or Lp(a), so counting ApoB counts particles." },
            { text: "ApoB is made in fixed amounts per gram of cholesterol", correct: false, why: "No: the cholesterol per particle varies, which is the whole point." },
            { text: "ApoB is calculated from LDL and TG", correct: false, why: "It's measured directly, not calculated." },
            { text: "ApoB sits on HDL as well, giving a total", correct: false, why: "HDL carries ApoA-I, not ApoB." },
          ],
        },
        {
          id: "apob-3", q: "What changed for ApoB in the 2026 ACC/AHA guideline?", multi: false,
          options: [
            { text: "Its risk-enhancer cut-off fell to 120", correct: true, why: "Table 13 of the 2026 guideline lists ApoB of 120 mg/dL or more." },
            { text: "ApoB replaced LDL as the only target", correct: false, why: "LDL and non-HDL goals remain the main targets." },
            { text: "ApoB replaced non-HDL as the second target", correct: false, why: "LDL stays the main target with non-HDL alongside; ApoB's change is its lower risk-enhancer cut-off of 120." },
            { text: "ApoB is now advised for everyone at their first check", correct: false, why: "It's most worth testing in specific situations (high TG, diabetes, on treatment); the change was the cut-off falling to 120." },
          ],
        },
        {
          id: "apob-4", q: "Which situations make ApoB most worth testing?", multi: true,
          options: [
            { text: "High triglycerides", correct: true, why: "That's where LDL-C most often undercounts the particles." },
            { text: "Diabetes or insulin resistance", correct: true, why: "Small-particle patterns are common here." },
            { text: "On treatment, once LDL and non-HDL goals are met", correct: true, why: "To check that the particle count is down too." },
            { text: "Low TG and high HDL with LDL of 90", correct: false, why: "Here LDL-C and ApoB usually agree, so ApoB adds less." },
          ],
        },
      ],
    },
    {
      id: "lpa",
      unit: "lipids",
      kind: "marker",
      title: "Lp(a)",
      oneLine: "An inherited, extra-sticky LDL-like particle. Test it once in your life.",
      aka: ["Lipoprotein(a)", "Lipoprotein little a", "Lp little a"],
      loinc: [
        { code: "10835-7", name: "Lipoprotein a [Mass/volume] in Serum or Plasma" },
        { code: "43583-4", name: "Lipoprotein a [Moles/volume] in Serum or Plasma" },
      ],
      widget: { kind: "lipoprotein-journey", focus: "lpa" },
      sections: [
        { heading: "What it does", body: "Lp(a) is an LDL-like particle with an extra protein, **apo(a)**, attached. It carries inflammatory oxidised phospholipids, promotes plaque, speeds up calcium build-up on the aortic valve, and may interfere with clot breakdown. Per particle, a 2024 genetic study estimated it's about **6 times** as plaque-causing as an LDL particle." },
        { heading: "Where it comes from", body: "Mostly **genes** (the LPA gene): your level is largely set from early childhood and stays roughly the same for life. Levels differ by ancestry. Kidney disease, an underactive thyroid and menopause can raise it somewhat." },
        { heading: "Too high", body: "About 1 in 5 people have Lp(a) above 50 mg/dL. Symptoms: none, but it can explain heart attacks in families with normal cholesterol. A high result means relatives (parents, siblings, children) should be tested too." },
        { heading: "Too low", body: "No known problem." },
        { heading: "What changes it", body: "Diet and exercise barely move it. **PCSK9 inhibitors** (injected medicines that lower LDL strongly) lower it about 20–30% as a side effect. Drugs aimed at Lp(a) itself are in late-stage trials, but it isn't yet proven that lowering Lp(a) cuts heart attacks. Niacin lowers it a little, without proven benefit. The practical lever is keeping **every other risk** (LDL, ApoB, blood pressure, sugar, smoking) extra low." },
        { heading: "Test traps", body: "- **Units:** mg/dL weighs particles, nmol/L counts them; there's no exact conversion (roughly nmol/L ≈ mg/dL × 2–2.5). Compare only with cut-offs in the same unit.\n- **Once is enough** for most people. European guidance suggests a repeat after menopause if the first result was borderline." },
      ],
      cutoffs: [
        { label: "Low", value: "Under 30 mg/dL (under 75 nmol/L)", source: "eas2022" },
        { label: "Grey zone", value: "30–50 mg/dL (75–125 nmol/L)", source: "eas2022" },
        { label: "High / risk enhancer", value: "50 mg/dL or more (125 nmol/L or more)", source: "acc2026" },
        { label: "Very high", value: "250 nmol/L or more ≈ twice the risk", source: "acc2026" },
        { label: "European risk modifier", value: "Above 50 mg/dL (above 105 nmol/L)", source: "esc2025" },
      ],
      cutoffNote: "Both the 2026 ACC/AHA guideline and the 2025 European update now recommend measuring Lp(a) at least once in every adult's life.",
      related: ["apob", "ldl"],
      reading: { title: "Testing.com: Lipoprotein (a)", url: "https://www.testing.com/tests/lipoprotein-a/", note: "Run by a lab-medicine association" },
      quiz: [
        {
          id: "lpa-1", q: "Lp(a) is 180 nmol/L with perfect LDL and ApoB. Which next steps fit?", multi: true,
          options: [
            { text: "Parents, siblings and children test once", correct: true, why: "It's inherited; each first-degree relative has about a 50% chance." },
            { text: "Keep LDL, BP and sugar extra low", correct: true, why: "The main lever while Lp(a) itself can't be lowered by lifestyle." },
            { text: "Show a doctor: it's a risk enhancer", correct: true, why: "125 nmol/L or more is listed in the 2026 ACC/AHA guideline." },
            { text: "Retest every 6 months to track it", correct: false, why: "It's stable for life; once is enough for most people." },
          ],
        },
        {
          id: "lpa-2", q: "A result of 60 mg/dL and one of 120 nmol/L: which statements are true?", multi: true,
          options: [
            { text: "60 mg/dL is above the 50 mg/dL line", correct: true, why: "High by both EAS and ACC/AHA." },
            { text: "120 nmol/L is in the 75–125 grey zone", correct: true, why: "Just under the 125 nmol/L line (but above Europe's 105)." },
            { text: "120 nmol/L is double 60 mg/dL", correct: false, why: "There's no exact conversion; it's a rough ×2–2.5." },
            { text: "Both should be converted to mmol/L", correct: false, why: "Lp(a) isn't reported in mmol/L; that's a cholesterol unit." },
          ],
        },
        {
          id: "lpa-3", q: "Which statements about lowering Lp(a) are true?", multi: true,
          options: [
            { text: "Diet and exercise barely change it", correct: true, why: "It's mostly set by the LPA gene." },
            { text: "PCSK9 inhibitors lower it modestly", correct: true, why: "About 20–30%, alongside their LDL effect." },
            { text: "Benefit from lowering Lp(a) isn't proven yet", correct: true, why: "Outcome trials of Lp(a)-specific drugs haven't reported proof of benefit yet." },
            { text: "Fish oil lowers it substantially", correct: false, why: "Omega-3 doesn't meaningfully lower Lp(a)." },
          ],
        },
        {
          id: "lpa-4", q: "Why do new guidelines say to test Lp(a) once in every adult?", multi: false,
          options: [
            { text: "It changes with diet, so a baseline is needed", correct: false, why: "It barely changes with diet; that's why once is enough." },
            { text: "Common, inherited, and not on a standard panel", correct: true, why: "About 1 in 5 people have high levels, and a standard profile doesn't show it." },
            { text: "It's now the main target in place of LDL", correct: false, why: "LDL remains the main target; Lp(a) refines risk." },
            { text: "It predicts who will respond to statins", correct: false, why: "No: it refines heart risk. It doesn't predict how well statins will work, and statins may even nudge Lp(a) up slightly." },
          ],
        },
      ],
    },
  ],
};
