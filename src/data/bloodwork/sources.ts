import type { Source, Tier } from "./types";

// ─────────────────────────────────────────────────────────────
// Where every number in Bloodwork comes from. Each cut-off points to one
// of these by id, and the page shows it as a tag ("ACC/AHA 2026 ·
// Guideline"). PubMed links checked 2026-12-14.
//
// Tiers:
//   guideline  a formal clinical practice guideline
//   consensus  an expert consensus statement from a recognised society
//   research   from studies, but no guideline sets the number
//   lab        laboratory practice: printed ranges, kit inserts, standards
// ─────────────────────────────────────────────────────────────

export const TIER_LABEL: Record<Tier, string> = {
  guideline: "Guideline",
  consensus: "Consensus",
  research: "Research-based",
  lab: "Lab practice",
};

export const TIER_HELP: Record<Tier, string> = {
  guideline: "A formal clinical guideline from a medical society. The firmest kind of number.",
  consensus: "An expert consensus statement: specialists agreeing on the best reading of the evidence.",
  research: "Comes from studies, but no guideline sets this number. Treat it as a useful pointer, not a rule.",
  lab: "Laboratory practice: what labs print or how tests are standardised, not a treatment target.",
};

const S: Source[] = [
  {
    id: "acc2026",
    short: "ACC/AHA 2026",
    full: "2026 ACC/AHA/AACVPR/ABC/ACPM/ADA/AGS/APhA/ASPC/NLA/PCNA Guideline on the Management of Dyslipidemia. J Am Coll Cardiol / Circulation, March 2026. Replaces the 2018 cholesterol guideline.",
    url: "https://doi.org/10.1016/j.jacc.2025.11.016",
    tier: "guideline",
  },
  {
    id: "esc2019",
    short: "ESC/EAS 2019",
    full: "Mach F, et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J 2020;41:111–188. PMID 31504418. LDL and ApoB goals unchanged in the 2025 focused update.",
    url: "https://pubmed.ncbi.nlm.nih.gov/31504418/",
    tier: "guideline",
  },
  {
    id: "esc2025",
    short: "ESC/EAS 2025",
    full: "2025 Focused Update of the 2019 ESC/EAS Guidelines for the management of dyslipidaemias (29 Aug 2025).",
    url: "https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Dyslipidaemias",
    tier: "guideline",
  },
  {
    id: "lai2024",
    short: "LAI 2024",
    full: "Lipid Association of India 2023 update on cardiovascular risk assessment and lipid management in Indian patients: Consensus Statement IV. J Clin Lipidol 2024. PMID 38485619.",
    url: "https://pubmed.ncbi.nlm.nih.gov/38485619/",
    tier: "consensus",
  },
  {
    id: "atp3",
    short: "NCEP ATP III",
    full: "Third Report of the National Cholesterol Education Program (NCEP) Expert Panel (Adult Treatment Panel III). Circulation 2002;106:3143–3421. PMID 12485966. Old, but its bands are still printed on most Indian lipid reports.",
    url: "https://pubmed.ncbi.nlm.nih.gov/12485966/",
    tier: "guideline",
  },
  {
    id: "eas2022",
    short: "EAS 2022",
    full: "Kronenberg F, et al. Lipoprotein(a) in atherosclerotic cardiovascular disease and aortic stenosis: a European Atherosclerosis Society consensus statement. Eur Heart J 2022;43:3925–3946. PMID 36036785.",
    url: "https://pubmed.ncbi.nlm.nih.gov/36036785/",
    tier: "consensus",
  },
  {
    id: "eflm2016",
    short: "EAS/EFLM 2016",
    full: "Nordestgaard BG, et al. Fasting is not routinely required for determination of a lipid profile. Joint consensus of the European Atherosclerosis Society and the European Federation of Clinical Chemistry and Laboratory Medicine. Eur Heart J 2016;37:1944–1958. PMID 27122601.",
    url: "https://pubmed.ncbi.nlm.nih.gov/27122601/",
    tier: "consensus",
  },
  {
    id: "sampson2020",
    short: "Sampson 2020",
    full: "Sampson M, et al. A new equation for calculation of LDL cholesterol in patients with normolipidemia and/or hypertriglyceridemia. JAMA Cardiol 2020;5:540–548. PMID 32101259.",
    url: "https://pubmed.ncbi.nlm.nih.gov/32101259/",
    tier: "research",
  },
  {
    id: "martin2013",
    short: "Martin 2013",
    full: "Martin SS, et al. Comparison of a novel method vs the Friedewald equation for estimating LDL cholesterol. JAMA 2013;310:2061–2068. PMID 24240933.",
    url: "https://pubmed.ncbi.nlm.nih.gov/24240933/",
    tier: "research",
  },
  {
    id: "clsi",
    short: "CLSI EP28",
    full: "Clinical and Laboratory Standards Institute EP28: defining, establishing and verifying reference intervals in the clinical laboratory. The international standard most labs follow: a reference interval is the middle 95% of results from healthy people.",
    tier: "lab",
  },
  {
    id: "nabl",
    short: "NABL",
    full: "National Accreditation Board for Testing and Calibration Laboratories (India). Accredits medical labs to ISO 15189.",
    url: "https://nabl-india.org/",
    tier: "lab",
  },
  {
    id: "loinc",
    short: "LOINC",
    full: "LOINC (Logical Observation Identifiers Names and Codes), Regenstrief Institute. Codes in this course checked on the US National Library of Medicine's LOINC search, 14 Dec 2026.",
    url: "https://loinc.org/",
    tier: "lab",
  },
  {
    id: "labs",
    short: "Typical lab range",
    full: "Typical ranges printed by Indian and international labs. They vary by lab, kit and method: use the range on your own report.",
    tier: "lab",
  },
  {
    id: "madsen2017",
    short: "Madsen 2017",
    full: "Madsen CM, et al. Extreme high high-density lipoprotein cholesterol is paradoxically associated with high mortality in men and women: two prospective cohort studies. Eur Heart J 2017;38:2478–2486. PMID 28419274.",
    url: "https://pubmed.ncbi.nlm.nih.gov/28419274/",
    tier: "research",
  },
  {
    id: "metsyn2009",
    short: "Harmonized MetS 2009",
    full: "Alberti KG, et al. Harmonizing the metabolic syndrome: joint interim statement (IDF, NHLBI, AHA, WHF, IAS, IASO). Circulation 2009;120:1640–1645. PMID 19805654. Uses Asian waist cut-offs (90 cm men, 80 cm women).",
    url: "https://pubmed.ncbi.nlm.nih.gov/19805654/",
    tier: "guideline",
  },
];

export const SOURCES: Record<string, Source> = Object.fromEntries(S.map((s) => [s.id, s]));
export const sourceById = (id: string) => SOURCES[id];
