import type { Unit } from "./types";

// ─────────────────────────────────────────────────────────────
// Unit 0: Reading an Indian lab report. Skill lessons, no single marker.
// ─────────────────────────────────────────────────────────────

export const UNIT0: Unit = {
  id: "report",
  n: 0,
  title: "Reading an Indian lab report",
  blurb: "What every part of the page means, why 'normal' isn't the same as 'good', units, and how to prepare so the numbers mean something.",
  lessons: [
    {
      id: "anatomy",
      unit: "report",
      kind: "skill",
      title: "Anatomy of a lab report",
      oneLine: "Every part of an Indian lab report, from the barcode to the pathologist's signature, and what each one tells you.",
      widget: { kind: "report-anatomy" },
      sections: [
        {
          heading: "Why this matters",
          body: "Most people read only the result column and the red flags. The rest of the page tells you **how far to trust the number**: when the blood was taken, whether you were fasting, which method was used, whether the number was measured or calculated, and whether the test is covered by the lab's accreditation.",
        },
        {
          heading: "The header",
          body: "- **Patient details:** name, age, sex. Ranges for many tests depend on age and sex, so a wrong entry here can give you the wrong range.\n- **Sample ID / barcode:** links the tube to you. Quote it if you ever query a result.\n- **Referred by:** the doctor who asked for the test (\"Self\" if you booked it yourself).\n- **Collected, received and reported times:** a long gap between collection and testing can distort some results (glucose falls in a tube left standing, unless it was taken in a grey-top **fluoride tube** that stops this; potassium can rise as cells leak). Most other tests, such as **HbA1c** (your average blood sugar over about 3 months) or Lp(a), aren't changed by a few hours' delay.",
        },
        {
          heading: "The result table",
          body: "- **Test name:** Indian reports often use older names: **S. Cholesterol** (S = serum), **SGPT** for ALT, **SGOT** for AST.\n- **Liver enzyme names you'll meet:** **ALT** (alanine aminotransferase; old name **SGPT**) is an enzyme found mainly inside liver cells. When liver cells are stressed or damaged, it leaks into the blood, so a high ALT is the classic liver warning sign. **AST** (aspartate aminotransferase; old name **SGOT**) is similar but also sits in heart and muscle, so hard training can raise it. **GGT** (gamma-glutamyl transferase) is a separate liver enzyme that often rises with alcohol. Same test, two names: always match old and new names before comparing reports.\n- **Result:** the number. Bold, starred or red usually means outside the printed range.\n- **Unit:** always read it. The same test can be reported in mg/dL or mmol/L.\n- **Biological reference interval:** the printed range. Lesson 2 explains why it isn't the same as a healthy target.\n- **Method:** how it was measured, e.g. *CHOD-PAP* (enzymatic cholesterol), *GPO-PAP* (triglycerides), *CLIA* or *ECLIA* (immunoassays for hormones and vitamins). The word **Calculated** means the lab worked it out from other results; it wasn't measured.",
        },
        {
          heading: "The footer",
          body: "- **Sample type:** serum, plasma (EDTA, fluoride) or whole blood.\n- **Fasting status:** some labs print \"Fasting\" or \"Random\". It matters for triglycerides, glucose and insulin.\n- **Interpretation notes:** the lab's own comments, e.g. \"LDL not calculated as TG > 400\".\n- **Accreditation:** NABL (National Accreditation Board for Testing and Calibration Laboratories) is India's body that checks labs. Its logo means the lab is accredited to ISO 15189 for the tests in its scope. Reports often mark tests *outside* the scope with an asterisk or a note. Check that line.\n- **Signatures:** a pathologist (MD/DNB) or biochemist signs off. An unsigned report is a draft.",
        },
      ],
      cutoffs: [
        { label: "Accreditation", value: "NABL = accredited to ISO 15189 for the listed scope", source: "nabl" },
      ],
      reading: { title: "MedlinePlus: How to understand your lab results", url: "https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/", note: "US National Library of Medicine" },
      quiz: [
        {
          id: "anat-1",
          q: "On a lipid report, which details tell you how far to trust the LDL number?",
          multi: true,
          options: [
            { text: "Whether LDL is marked Calculated or Direct", correct: true, why: "Calculated LDL is worked out from total cholesterol, HDL and TG, and the formula has limits. Direct LDL is measured by the analyser." },
            { text: "Fasting or random status", correct: true, why: "Triglycerides rise after a meal, and older LDL formulas use TG, so a non-fasting sample can shift a calculated LDL." },
            { text: "The referring doctor's name", correct: false, why: "Useful for follow-up, but it says nothing about how the number was produced." },
            { text: "The method column", correct: true, why: "It tells you whether the result was measured enzymatically, by immunoassay or calculated." },
            { text: "The lab's printed reference interval", correct: false, why: "The range helps you read the number, but it doesn't change how reliable the number itself is." },
          ],
        },
        {
          id: "anat-2",
          q: "A report says \"Tests marked * are not in the NABL scope of accreditation\". What does that tell you?",
          multi: false,
          options: [
            { text: "Starred tests were run without quality checks", correct: false, why: "Accreditation scope isn't the same as quality control: labs still run internal checks. It means NABL didn't audit those tests at this lab." },
            { text: "Starred tests weren't audited by NABL here", correct: true, why: "NABL accredits labs test by test. A starred test may be done well, but it hasn't been checked to the ISO 15189 standard here." },
            { text: "Starred tests were outsourced to another lab", correct: false, why: "Outsourced tests are usually labelled separately (\"referred test\"). The asterisk here is about accreditation scope." },
            { text: "Starred tests are less precise than the rest", correct: false, why: "Not necessarily. Accreditation is about an outside audit of the lab's process, not a measure of each test's precision." },
          ],
        },
        {
          id: "anat-3",
          q: "Which names on an Indian report refer to the same liver enzyme as ALT?",
          multi: true,
          options: [
            { text: "SGPT", correct: true, why: "Serum glutamic-pyruvic transaminase: the older name for ALT, still common on Indian reports." },
            { text: "Alanine aminotransferase", correct: true, why: "The full modern name of ALT." },
            { text: "Aspartate aminotransferase (SGOT)", correct: false, why: "SGOT is the old name for AST, a different enzyme found in liver, heart and muscle." },
            { text: "Gamma-glutamyl transferase", correct: false, why: "GGT, gamma-glutamyl transferase: a separate liver enzyme, often raised by alcohol." },
          ],
        },
        {
          id: "anat-4",
          q: "Your sample was collected at 7:30 am but reported as received at the lab at 4:00 pm. Which results could that delay affect?",
          multi: true,
          options: [
            { text: "Glucose, if no fluoride tube was used", correct: true, why: "Blood cells keep using glucose in the tube, so it falls over the hours. That's why glucose goes in a grey-top fluoride tube." },
            { text: "Potassium, from cells leaking", correct: true, why: "As cells age in the tube, potassium leaks out and the result reads falsely high." },
            { text: "Lp(a), from the particles breaking down in the tube", correct: false, why: "Lp(a) is stable for this kind of delay. The usual worries are glucose and potassium." },
            { text: "HbA1c, from sugar sticking to the cells", correct: false, why: "HbA1c reflects about 3 months of blood sugar; a few hours in a tube doesn't change it." },
          ],
        },
      ],
    },
    {
      id: "ranges",
      unit: "report",
      kind: "skill",
      title: "Reference range vs target",
      oneLine: "Why a result inside the printed range can still be too high, and why one flag out of twenty is often nothing.",
      sections: [
        {
          heading: "What the printed range really is",
          body: "Most printed ranges are **reference intervals**: the lab (or the kit maker) tested a group of healthy people and kept the middle **95%** of their results. The international standard for this is CLSI EP28. So by design, **1 healthy person in 20 falls outside the range** on any single test.",
        },
        {
          heading: "Why that matters with big panels",
          body: "A \"full body check-up\" can have 60 or more results. If each has a 5% chance of a flag in a healthy person, a flag somewhere is almost certain. With 20 independent tests the chance of at least one flag is 1 − 0.95²⁰ ≈ **64%**. One small flag on its own, especially just outside the line, is often nothing; a pattern of related flags is what counts.",
        },
        {
          heading: "Targets are different",
          body: "For some tests, especially lipids and blood sugar, the useful line isn't \"what's common\" but \"what's linked to lower risk\". These are **decision limits** or **targets**, set by guidelines from outcome studies. LDL is the clearest case: in many populations the average LDL is above what's healthy, so a population range would call a risky level \"normal\". That's why lipid reports print bands like *Optimal / Near optimal / Borderline high* instead of a reference interval.\n\nThose bands mostly come from an older US guideline (**ATP III**), and some labs only flag LDL above 130 or 160. The current **2026 ACC/AHA guideline** (the main US heart guideline) aims lower: LDL under 100 mg/dL for most adults, under 70 at high risk. So a missing flag isn't a verdict: compare your number with the goal for your risk.",
        },
        {
          heading: "Ranges differ between labs",
          body: "Different kits, methods and reference groups give different ranges. Many ranges printed in India come from kit inserts based on Western populations. Always read your result against **the range on your own report**, and compare results over time at the same lab where you can.",
        },
      ],
      cutoffs: [
        { label: "Reference interval", value: "Middle 95% of healthy people tested", source: "clsi" },
        { label: "LDL target (most adults)", value: "Under 100 mg/dL; under 70 at high risk", source: "acc2026" },
      ],
      quiz: [
        {
          id: "rng-1",
          q: "A healthy person gets a 40-test check-up. Two results are just outside the printed range. What's the best first reading?",
          multi: false,
          options: [
            { text: "Two separate problems that each need treatment", correct: false, why: "With 40 tests, a couple of borderline flags are expected even in perfect health, because each range leaves out 5% of healthy people." },
            { text: "Maybe chance: look for a pattern, then repeat", correct: true, why: "Each range excludes 1 healthy person in 20, so isolated borderline flags are common. Related flags, or a big miss, matter more." },
            { text: "The lab most likely made errors on those two tests", correct: false, why: "There's no reason to suspect error. Borderline flags are what reference intervals produce by design." },
            { text: "Two early warning signs that need a doctor now", correct: false, why: "Ranges cover about 95% of healthy people, so in 40 tests one or two slightly out is expected by chance. Look for a pattern and repeat first." },
          ],
        },
        {
          id: "rng-2",
          q: "Why do lipid reports print bands like \"Optimal\" and \"Borderline high\" instead of a normal range?",
          multi: true,
          options: [
            { text: "Bands come from outcome studies, not averages", correct: true, why: "LDL bands are decision limits from guidelines, based on links with heart disease, not on what's common." },
            { text: "Average LDL in many populations is too high", correct: true, why: "A range built from 'typical' people would label risky values normal." },
            { text: "Cholesterol can't be measured precisely enough for a range", correct: false, why: "Cholesterol assays are precise. The reason is clinical: the useful line is a risk threshold." },
            { text: "Lipids vary too much day to day for a range", correct: false, why: "They do vary a little, but that isn't why bands are used. The reason is clinical: the useful line is a risk threshold." },
          ],
        },
        {
          id: "rng-3",
          q: "Your LDL is 125 mg/dL and the report shows no flag. What's true?",
          multi: true,
          options: [
            { text: "It's above the usual adult target of under 100", correct: true, why: "The 2026 ACC/AHA guideline sets under 100 mg/dL for borderline and intermediate risk, and under 70 for high risk." },
            { text: "The lab may flag only against wider bands", correct: true, why: "Some labs flag only above 130 or 160 (the old ATP III bands). The absence of a flag isn't a verdict." },
            { text: "No flag means it's within a healthy level for you", correct: false, why: "Flags follow the printed range. Your target depends on your overall risk." },
            { text: "LDL can't be judged without a CAC scan result", correct: false, why: "A CAC (coronary artery calcium) scan is a CT scan that measures calcium in the heart's arteries. It can refine risk, but LDL is read against guideline targets without one." },
          ],
        },
        {
          id: "rng-4",
          q: "You moved from Lab A to Lab B, and Lab B's printed vitamin D range is different. What should you do?",
          multi: false,
          options: [
            { text: "Convert both results to Lab A's range to compare", correct: false, why: "Ranges reflect each lab's method; read each result against its own lab's range, and compare trends at one lab where you can." },
            { text: "Read each result against its own lab's range", correct: true, why: "Methods and reference groups differ. For trends, stick to one lab where you can." },
            { text: "Use the guideline cut-off and ignore both printed ranges", correct: false, why: "For vitamin D, guideline cut-offs do matter, but each lab's method still shapes its numbers. Read each result against its own range." },
            { text: "Treat Lab B's range as the more up to date", correct: false, why: "Newer isn't better here; each range matches its own lab's method. Read each result against its own lab's range." },
          ],
        },
      ],
    },
    {
      id: "units",
      unit: "report",
      kind: "skill",
      title: "Units, conversions and test codes",
      oneLine: "mg/dL vs mmol/L, the units that look different but are the same, the ones that can't be converted, and what LOINC codes are.",
      widget: { kind: "unit-converter" },
      sections: [
        {
          heading: "Two unit systems",
          body: "Most Indian labs report in **mass units** (mg/dL). The Gulf, the UK, Europe and some Indian chains use **molar units** (mmol/L). The number changes, the amount doesn't:\n- Cholesterol (total, LDL, HDL, non-HDL): mmol/L × **38.67** = mg/dL\n- Triglycerides: mmol/L × **88.57** = mg/dL\n- Glucose: mmol/L × **18** = mg/dL\n- Vitamin D: ng/mL × **2.5** = nmol/L\n- HbA1c: % to mmol/mol = (% − 2.15) × 10.929",
        },
        {
          heading: "Same number, different label",
          body: "Some units look different but are numerically identical:\n- **µIU/mL = mIU/L** (insulin, TSH)\n- **pg/mL = ng/L** (vitamin B12)\n- **ng/mL = µg/L** (ferritin)\nSo a TSH of 2.1 µIU/mL is 2.1 mIU/L.",
        },
        {
          heading: "Units that can't be converted",
          body: "**Lp(a)** is the big one. mg/dL weighs the particles; nmol/L counts them. Particle size differs between people, so there's no exact factor. Read it only against cut-offs in the same unit (lesson: Lp(a)). For example, in mg/dL the European (EAS) consensus calls under 30 low, over 50 high, and 30–50 a grey zone.",
        },
        {
          heading: "Test codes (LOINC)",
          body: "Think of **LOINC** as an HSN code for lab tests: a universal ID number. \"SGPT\" at one lab and \"ALT\" at another are the same LOINC code, so software (and you) can tell they're the same test. It also separates tests that look alike on paper: **calculated LDL** (13457-7) and **direct LDL** (18262-6) have different codes. You don't need to memorise any; each marker lesson shows its codes as small chips.",
        },
      ],
      cutoffs: [
        { label: "Codes", value: "Checked on the NLM LOINC search", source: "loinc" },
      ],
      quiz: [
        {
          id: "unit-1",
          q: "A Dubai lab reports LDL as 3.4 mmol/L. About what is that in mg/dL?",
          multi: false,
          options: [
            { text: "About 61 mg/dL (× 18)", correct: false, why: "× 18 is the factor for glucose, not cholesterol." },
            { text: "About 131 mg/dL (× 38.67)", correct: true, why: "3.4 × 38.67 = 131.5. Cholesterol uses 38.67." },
            { text: "About 301 mg/dL (× 88.57)", correct: false, why: "88.57 is for triglycerides only." },
            { text: "About 34 mg/dL (× 10)", correct: false, why: "There's no × 10 rule for cholesterol." },
          ],
        },
        {
          id: "unit-2",
          q: "Which pairs are numerically the same, with no conversion needed?",
          multi: true,
          options: [
            { text: "TSH in µIU/mL and mIU/L", correct: true, why: "Micro-units per millilitre equals milli-units per litre: 1,000 times bigger unit, 1,000 times bigger volume." },
            { text: "B12 in pg/mL and ng/L", correct: true, why: "Picograms per millilitre equals nanograms per litre for the same reason." },
            { text: "Vitamin D in ng/mL and nmol/L", correct: false, why: "These differ: ng/mL × 2.5 = nmol/L. A 30 ng/mL result is about 75 nmol/L." },
            { text: "Glucose in mg/dL and mmol/L", correct: false, why: "These differ by a factor of 18." },
          ],
        },
        {
          id: "unit-3",
          q: "Your Lp(a) is 40 mg/dL and a friend's is 90 nmol/L. What can you say?",
          multi: true,
          options: [
            { text: "Each must be read against cut-offs in its own unit", correct: true, why: "mg/dL measures mass, nmol/L counts particles; particle size varies, so there's no exact conversion." },
            { text: "Yours is in the 30–50 mg/dL grey zone", correct: true, why: "The EAS consensus treats under 30 mg/dL as low and over 50 mg/dL as high, with a grey zone between." },
            { text: "Multiply yours by 38.67 to compare", correct: false, why: "38.67 converts cholesterol mmol/L to mg/dL. It has nothing to do with Lp(a)." },
            { text: "Your friend's is clearly higher, since 90 is more than 40", correct: false, why: "Different units: the numbers can't be compared directly." },
          ],
        },
        {
          id: "unit-4",
          q: "Why do calculated LDL and direct LDL have different LOINC codes?",
          multi: false,
          options: [
            { text: "They are produced differently and can disagree", correct: true, why: "One is worked out from a formula, the other measured. The code records which you got, so they aren't mixed up in trends." },
            { text: "Direct LDL is a different particle from calculated LDL", correct: false, why: "Both aim at the same thing, cholesterol in LDL. The difference is how the number is obtained." },
            { text: "One is in mg/dL and the other in mmol/L", correct: false, why: "Units have separate codes too, but these two differ by method." },
            { text: "Only direct LDL is recognised by guidelines", correct: false, why: "The 2026 ACC/AHA guideline actually prefers newer calculated formulas over most direct assays." },
          ],
        },
      ],
    },
    {
      id: "prep",
      unit: "report",
      kind: "skill",
      title: "Before the test, and how much numbers wobble",
      oneLine: "Fasting, exercise, illness, supplements and timing: what changes your results, and how big a change has to be before it's real.",
      sections: [
        {
          heading: "Fasting",
          body: "- **Lipid profile:** for most people a non-fasting sample is fine; LDL and non-HDL change little after a normal meal. European and US guidelines both accept it. Fast when TG was 400 or more on a non-fasting test, or there's a family history of very high lipids.\n- **Glucose, insulin, HOMA-IR:** need a true fast of 8–12 hours (water only).\n- In India most labs still ask for a 10–12 hour fast for the whole panel, which is fine. Just do it the same way every time.",
        },
        {
          heading: "Exercise",
          body: "Hard training breaks down muscle a little, and the blood shows it for **1–3 days**: **CK** (creatine kinase, a muscle enzyme), AST (SGOT), sometimes ALT (SGPT), creatinine and hsCRP can all rise. Book the draw after **48 hours without hard training**.",
        },
        {
          heading: "Illness and injury",
          body: "Infections and injuries raise **hsCRP** and **ESR** (two inflammation markers) and **ferritin** (normally a marker of iron stores, but it also rises with inflammation), and can temporarily *lower* cholesterol. Test when you've been well for about 2 weeks, unless the test is about the illness.",
        },
        {
          heading: "Supplements and medicines",
          body: "- **Biotin** (often in hair, skin and nail products) can distort many **immunoassays** (tests that use antibodies to detect a substance), including thyroid tests and some hormones, giving falsely high or low results. Labs usually ask you to stop high-dose biotin for a few days first.\n- **Creatine** raises creatinine, a kidney marker, without harming the kidneys. Tell the lab or doctor.\n- Keep taking prescribed medicines unless your doctor says otherwise, and list them on the form.",
        },
        {
          heading: "How much numbers wobble",
          body: "Your values move from week to week even when nothing has changed. This is **biological variation**, plus a little lab error. Roughly: LDL moves about 5–10%, triglycerides 20% or more, hsCRP much more. A change has to be bigger than this wobble, and ideally agree with related markers, before you call it real. Same lab, same time of day, same preparation keeps the wobble small.",
        },
      ],
      cutoffs: [
        { label: "Lipids", value: "Non-fasting acceptable for most people", source: "eflm2016" },
        { label: "Lipids", value: "Fast if non-fasting TG was 400 mg/dL or more", source: "acc2026" },
        { label: "Day-to-day wobble", value: "LDL about 5–10%, TG 20% or more", source: "labs", note: "Approximate; from biological-variation studies" },
      ],
      reading: { title: "MedlinePlus: What you need to know about blood testing", url: "https://medlineplus.gov/lab-tests/what-you-need-to-know-about-blood-testing/", note: "US National Library of Medicine" },
      quiz: [
        {
          id: "prep-1",
          q: "You train hard 6 days a week and want a clean blood test. Which choices help?",
          multi: true,
          options: [
            { text: "Book it after at least 48 hours without hard training", correct: true, why: "CK, AST, creatinine and hsCRP can stay up for 1–3 days after hard sessions." },
            { text: "Mention creatine on the form", correct: true, why: "Creatine raises creatinine without kidney harm; the reader needs to know." },
            { text: "Do a light session the morning of the test", correct: false, why: "Even moderate exercise before the draw can nudge muscle enzymes and glucose. Rest that morning." },
            { text: "Pause high-dose biotin for a few days first", correct: true, why: "Biotin can distort immunoassays such as thyroid tests." },
            { text: "Fast for 24 hours for the most accurate lipids", correct: false, why: "Long fasts can shift results; a normal overnight fast (if asked for) is enough. Drink water as usual." },
          ],
        },
        {
          id: "prep-2",
          q: "When should a lipid profile definitely be done fasting?",
          multi: true,
          options: [
            { text: "A previous non-fasting TG of 400+", correct: true, why: "Very high TG makes calculated LDL unreliable, and a fasting sample gives a cleaner picture." },
            { text: "Strong family history of very high lipids", correct: true, why: "The 2026 ACC/AHA guideline asks for a fasting profile here." },
            { text: "Every routine check in a healthy adult", correct: false, why: "Non-fasting is acceptable for most people; LDL and non-HDL change little after a normal meal." },
            { text: "Whenever HDL comes back below 40 mg/dL", correct: false, why: "HDL changes little with meals; low HDL isn't a reason to fast." },
          ],
        },
        {
          id: "prep-3",
          q: "Your LDL went from 120 to 112 mg/dL in 6 weeks, at two different labs. What's the fairest reading?",
          multi: false,
          options: [
            { text: "A clear improvement from the diet change", correct: false, why: "An 8 mg/dL (about 7%) change is within the normal wobble, and two labs add more uncertainty." },
            { text: "Within normal wobble; repeat at one lab", correct: true, why: "LDL moves about 5–10% on its own. A change this size needs confirming under the same conditions." },
            { text: "The second lab's method is more accurate", correct: false, why: "Nothing here says which lab is more accurate, and it doesn't change the reading: the change is within the normal wobble." },
            { text: "LDL can't change that quickly with diet", correct: false, why: "It can; diet changes show up in 4–6 weeks. This particular change is just too small to call." },
          ],
        },
        {
          id: "prep-4",
          q: "You had dengue 10 days ago. Which results are most likely to be off if you test now?",
          multi: true,
          options: [
            { text: "hsCRP", correct: true, why: "It rises with infection and can stay up for a couple of weeks." },
            { text: "Ferritin", correct: true, why: "Ferritin rises with inflammation, independent of iron stores." },
            { text: "Cholesterol (may read low)", correct: true, why: "Acute illness temporarily lowers cholesterol." },
            { text: "Lp(a) (may read high)", correct: false, why: "Lp(a) is genetically set and changes little with a short illness." },
          ],
        },
      ],
    },
  ],
};
