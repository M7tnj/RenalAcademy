/** Advanced layer: guideline tables and board-level notes, extracted from the archived
 *  library documents (KDIGO 2021/2024/2025, Banff, WHO 2022 review, TCGA, C3G consensus).
 *  Every table names the document it comes from; nothing here is invented. */

export interface GuidelineTable {
  id: string;
  module: number;
  title: string;
  source: string;
  note?: string;
  columns: string[];
  rows: string[][];
}

export interface AdvancedNote {
  module: number;
  title: string;
  points: { text: string; source: string }[];
}

export const guidelineTables: GuidelineTable[] = [
  {
    id: "igan-mestc",
    module: 4,
    title: "Oxford MEST-C score (revised classification)",
    source: "KDIGO 2025 IgA Nephropathy / IgA Vasculitis Guideline, Kidney Int 2025;108(Suppl 4S):S1–S71",
    note: "The guideline requires MEST-C to be reported in every primary IgAN biopsy. It is prognostic, not yet a treatment selector on its own.",
    columns: ["Score", "Lesion", "Definition"],
    rows: [
      ["M0 / M1", "Mesangial hypercellularity", "M0: ≤4 mesangial cells per mesangial area. M1: more than 4 mesangial cells per mesangial area."],
      ["E0 / E1", "Endocapillary hypercellularity", "E0: absent. E1: present — occlusion of capillary lumens by proliferating endothelial or infiltrating cells."],
      ["S0 / S1", "Segmental glomerulosclerosis", "S0: absent. S1: any amount of segmental sclerosis in at least one glomerulus (excluding post-adhesive lesions)."],
      ["T0 / T1 / T2", "Interstitial fibrosis and tubular atrophy", "T0: 0–25% of cortical area. T1: 26–50%. T2: more than 50%."],
      ["C0 / C1 / C2", "Crescents", "C0: absent. C1: crescents in at least 25% of glomeruli. C2: crescents in at least 50% of glomeruli."]
    ]
  },
  {
    id: "igan-treatment",
    module: 4,
    title: "KDIGO 2025 IgAN treatment recommendations",
    source: "KDIGO 2025 IgAN/IgAV Guideline, Section 1.4 (recommendations 1.4.4.1–1.4.4.3; practice points 1.4.2.1, 1.4.3.1–1.4.3.2)",
    note: "Grades in parentheses. Sparsentan must not be combined with a RAS inhibitor because the molecule already contains RAS blockade.",
    columns: ["Topic", "Recommendation", "Grade"],
    rows: [
      ["Treatment goal", "Reduce the rate of kidney-function loss to the physiological state (under 1 ml/min/year for most adults); keep urine protein under 0.5 g/day, ideally under 0.3 g/day.", "Practice Point 1.4.2.1"],
      ["RAS blockade", "Treat all patients with IgAN with an optimized, maximally tolerated dose of an ACE inhibitor or ARB.", "1B"],
      ["Sparsentan", "Suggest sparsentan for patients at risk of progressive loss of kidney function.", "2B"],
      ["SGLT2 inhibitor", "Suggest an SGLT2 inhibitor for patients at risk of progressive loss of kidney function.", "2B"],
      ["Targeted-release budesonide", "Suggest a 9-month course of Nefecon for patients at risk of progressive loss of kidney function.", "Suggestion"],
      ["Systemic glucocorticoids", "Where Nefecon is unavailable, suggest reduced-dose systemic glucocorticoids (e.g. 0.4 mg/kg/day for 2 months, tapered over 6 months).", "Suggestion"],
      ["Rapidly progressive IgAN", "Treat with cyclophosphamide plus systemic glucocorticoids, following the KDIGO 2024 ANCA-associated vasculitis guideline.", "Practice Point 1.5.3"],
      ["Crescents without a creatinine rise", "Crescents on biopsy without a concomitant change in serum creatinine do not constitute rapidly progressive IgAN; follow closely and consider repeat biopsy if function declines.", "Practice Point 1.5.3"]
    ]
  },
  {
    id: "ln-classes",
    module: 5,
    title: "ISN/RPS lupus nephritis classes",
    source: "KDIGO 2024 Lupus Nephritis Guideline, Kidney Int 2024;105(Suppl 1S):S1–S69 (adopting the 2003 ISN/RPS classification)",
    note: "Class is a morphologic label; activity and chronicity are scored separately and drive treatment decisions.",
    columns: ["Class", "Name", "Defining lesion"],
    rows: [
      ["I", "Minimal mesangial LN", "Normal glomeruli by light microscopy; mesangial immune deposits by immunofluorescence or electron microscopy."],
      ["II", "Mesangial proliferative LN", "Mesangial hypercellularity with mesangial immune deposits; light microscopy otherwise unremarkable."],
      ["III", "Focal LN", "Segmental or global endocapillary proliferative lesions involving less than 50% of glomeruli."],
      ["IV", "Diffuse LN", "Segmental or global endocapillary proliferative lesions involving 50% or more of glomeruli."],
      ["V", "Membranous LN", "Subepithelial immune deposits, global or segmental, with or without a proliferative component."],
      ["VI", "Advanced sclerotic LN", "More than 90% globally sclerosed glomeruli with no residual activity."]
    ]
  },
  {
    id: "ln-induction",
    module: 5,
    title: "Initial therapy of active Class III/IV lupus nephritis",
    source: "KDIGO 2024 Lupus Nephritis Guideline, Recommendation 10.2.3.1.1",
    note: "All four options combine glucocorticoids with the listed agent. The CNI option requires eGFR above 45 ml/min/1.73 m².",
    columns: ["Option", "Regimen", "Grade"],
    rows: [
      ["1", "Glucocorticoids plus a mycophenolic acid analog (MPAA)", "1B"],
      ["2", "Glucocorticoids plus low-dose intravenous cyclophosphamide", "1B"],
      ["3", "Glucocorticoids plus belimumab plus either MPAA or low-dose intravenous cyclophosphamide", "1B"],
      ["4", "Glucocorticoids plus MPAA plus a calcineurin inhibitor (when eGFR is above 45 ml/min/1.73 m²)", "1B"]
    ]
  },
  {
    id: "banff-lesions",
    module: 8,
    title: "Banff lesion scores for interstitial inflammation and tubulitis",
    source: "Roufosse et al., A 2018 Reference Guide to the Banff Classification of Renal Allograft Pathology, Transplantation 2018 (archived full text)",
    note: "Scores are assigned in nonscarred cortex; the most severely affected tubule determines the t score. Tubulitis in severely atrophic tubules does not count toward rejection.",
    columns: ["Score", "Definition"],
    rows: [
      ["i0", "No inflammation, or inflammation in less than 10% of unscarred cortical parenchyma."],
      ["i1", "Inflammation in 10–25% of unscarred cortical parenchyma."],
      ["i2", "Inflammation in 26–50% of unscarred cortical parenchyma."],
      ["i3", "Inflammation in more than 50% of unscarred cortical parenchyma."],
      ["t0", "No tubulitis."],
      ["t1", "Foci of 1–4 mononuclear cells per tubular cross-section or per 10 tubular epithelial cells."],
      ["t2", "5–10 mononuclear cells per tubular cross-section or per 10 epithelial cells."],
      ["t3", "More than 10 mononuclear cells per tubular cross-section."]
    ]
  },
  {
    id: "banff-categories",
    module: 8,
    title: "Banff diagnostic categories",
    source: "Banff 2018 Reference Guide (archived) and Banff 2022 Kidney Meeting Report (abstract archived)",
    note: "The 2022 meeting reappraised microvascular inflammation and introduced 'probable AMR'; the category spine below is unchanged.",
    columns: ["Category", "Diagnosis"],
    rows: [
      ["1", "Normal biopsy"],
      ["2", "Antibody-mediated rejection (acute or chronic active)"],
      ["3", "Borderline changes"],
      ["4", "T-cell-mediated rejection (acute or chronic active)"],
      ["5", "Interstitial fibrosis and tubular atrophy"],
      ["6", "Other changes not considered rejection"]
    ]
  },
  {
    id: "adpkd-tolvaptan",
    module: 7,
    title: "When to start tolvaptan in ADPKD",
    source: "KDIGO 2025 ADPKD Guideline, Recommendation 4.1.1.1 and Figure 25, Kidney Int 2025;107(Suppl 2S):S1–S239",
    note: "Rapid progression is defined as kidney failure due to ADPKD before about age 60.",
    columns: ["Criterion", "Threshold"],
    rows: [
      ["Kidney function", "eGFR 25 ml/min per 1.73 m² or above."],
      ["Risk of rapid progression (either)", "Mayo Imaging Class 1C to 1E, or a historical eGFR decline of 3 ml/min per 1.73 m² per year or more."],
      ["Caveat for class 1C", "Some people in class 1C do not progress rapidly; use clinical judgment, age-calibrated htTKV, PROPKD score above 6, or family history of kidney replacement therapy before age 60."]
    ]
  },
  {
    id: "who-2022-changes",
    module: 7,
    title: "What changed in the WHO 2022 urinary and male genital classification",
    source: "Mohanty et al., The 2022 revision of the WHO classification of urinary and male genital tumours, Histopathology 2023 (abstract archived; full text paywalled)",
    note: "The blue book itself is paywalled; this table is the open-access summary of its renal changes.",
    columns: ["Change", "Detail"],
    rows: [
      ["New category", "A group of 'other oncocytic tumors' with oncocytoma / chromophobe RCC-like features."],
      ["Papillary RCC", "The type 1 / type 2 subcategorisation was eliminated."],
      ["New entity", "Eosinophilic solid and cystic RCC is now an independent tumour entity."],
      ["Grading", "WHO/ISUP grading is recommended for all renal cell carcinomas."],
      ["Renaming", "Clear cell papillary RCC becomes 'clear cell renal cell tumor'; TCEB1-mutated RCC becomes 'ELOC-mutated RCC'."],
      ["Renaming", "Hereditary leiomyomatosis and RCC becomes 'fumarate hydratase-deficient RCC'; RCC-Unclassified becomes 'RCC-NOS'."],
      ["Renaming", "Primitive neuroectodermal tumour becomes 'embryonic neuroectodermal tumour'; testicular carcinoid becomes 'testicular neuroendocrine tumour'."]
    ]
  },
  {
    id: "tcga-ccrcc",
    module: 7,
    title: "ccRCC molecular landmarks (TCGA 2013)",
    source: "The Cancer Genome Atlas Research Network, Comprehensive molecular characterization of clear cell renal cell carcinoma, Nature 2013 (full text archived)",
    columns: ["Feature", "Frequency / meaning"],
    rows: [
      ["VHL", "The defining tumour suppressor; mutation or silencing stabilises HIF-1α and HIF-2α. Epigenetic silencing accounts for about 7% of cases."],
      ["PBRM1", "Mutated in 41% of ccRCC; a subunit of the PBAF SWI/SNF chromatin-remodelling complex."],
      ["BAP1", "Mutated in 15%; the only significantly mutated gene associated with poor survival."],
      ["SETD2", "Mutated in 12%; an H3K36 methyltransferase whose loss redistributes DNA methylation."],
      ["Chromosome 3p loss", "Present in 91% of samples and encompasses VHL, PBRM1, BAP1 and SETD2."],
      ["Expression clusters", "Four stable mRNA subsets (m1–m4); m1 corresponds to the favourable ccA subtype."],
      ["PI3K/Akt/mTOR", "Altered in 28% of tumours, often through mutually exclusive module members."],
      ["Significantly mutated genes", "Nineteen genes at q < 0.1, led by VHL, PBRM1, SETD2, KDM5C, PTEN, BAP1, MTOR and TP53."]
    ]
  },
  {
    id: "c3g-definition",
    module: 4,
    title: "C3 glomerulopathy: consensus definition",
    source: "Pickering et al., C3 glomerulopathy: consensus report, Kidney Int 2013 (full text archived)",
    columns: ["Element", "Consensus"],
    rows: [
      ["Core definition", "Glomerular accumulation of C3 with absent or scanty immunoglobulin, driven by abnormal control of complement activation."],
      ["Subtypes", "Dense deposit disease (highly electron-dense osmiophilic intramembranous deposits) and C3 glomerulonephritis (deposits without that density)."],
      ["Staining", "C3 is detected with an antibody to C3c; C1q and C4c are typically absent because the classical and lectin pathways are not involved."],
      ["Distinction from aHUS", "In atypical HUS complement activates on endothelium causing thrombotic microangiopathy, usually without electron-dense deposits or glomerular C3."],
      ["Clinical implication", "A C3 glomerulopathy report should prompt a complement work-up; the diagnosis is a disease process, not just a staining pattern."]
    ]
  }
];

export const advancedNotes: AdvancedNote[] = [
  {
    module: 1,
    title: "Biopsy adequacy and the three axes",
    points: [
      { text: "Adequacy is a number first: at least 10 glomeruli for light microscopy and at least 5 for immunofluorescence is the usual working floor; fewer glomeruli means the report must say so.", source: "Heptinstall's Pathology of the Kidney, 7th ed. (dossier archived)" },
      { text: "Three tissue cores, each examined by a different axis, is the standard allocation: light microscopy, immunofluorescence and electron microscopy should not compete for the same core.", source: "Diagnostic Pathology: Kidney Diseases, 4th ed. (dossier archived)" },
      { text: "Cortical tissue is mandatory: medulla contains no glomeruli, so a medullary-only core cannot exclude a glomerular disease.", source: "KDIGO 2021 Glomerular Diseases Guideline (archived PDF)" },
      { text: "Silver and trichrome are not decorative: silver outlines basement membranes and double contours, trichrome separates immune deposits from matrix and identifies crescents.", source: "Roufosse et al., Banff 2018 Reference Guide (archived full text)" }
    ]
  },
  {
    module: 2,
    title: "Nephrotic syndrome: the pattern first",
    points: [
      { text: "The first fork is 'podocytopathy versus immune-complex disease': minimal change and FSGS are podocyte injuries with negative immunofluorescence; membranous is an immune-complex disease with granular capillary-wall IgG.", source: "KDIGO 2021 Glomerular Diseases Guideline (archived PDF)" },
      { text: "Membranous nephropathy is now antigen-guided: PLA2R is the target antigen in most primary cases, and a PLA2R-negative biopsy should trigger a search for alternative antigens such as THSD7A, NELL1 or PCDH7.", source: "Beck et al., NEJM 2009 (full text archived); Ronco et al. 2021 (abstract archived)" },
      { text: "Anti-PLA2R titre at diagnosis predicts time to remission and relapse, but a negative titre does not exclude membranous nephropathy and a positive titre does not prove primary disease.", source: "van de Logt et al. 2019 (abstract archived)" },
      { text: "In minimal change disease the glomerulus is normal by light microscopy and the only ultrastructural finding is foot-process effacement; sclerosis is what separates FSGS from it.", source: "Diagnostic Pathology: Kidney Diseases, 4th ed. (dossier archived)" }
    ]
  },
  {
    module: 3,
    title: "Diabetes, vessels and the first gate",
    points: [
      { text: "Diabetic nephropathy is a clinical-pathologic diagnosis: diffuse glomerular basement membrane thickening and mesangial expansion with linear IgG and albumin staining, and absent electron-dense immune deposits.", source: "KDIGO 2021 Glomerular Diseases Guideline (archived PDF)" },
      { text: "Thrombotic microangiopathy is a pattern, not a diagnosis: the biopsy shows endothelial swelling, widening of the subendothelial space and red-cell fragmentation, and the differential ranges from complement dysregulation to hypertension and drugs.", source: "KDIGO 2021 Glomerular Diseases Guideline (archived PDF)" },
      { text: "The urinalysis is the first test in haematuria: dysmorphic red cells and red-cell casts localise bleeding to the glomerulus; isomorphic cells point to the lower tract.", source: "Comprehensive Clinical Nephrology, 7th ed. (dossier archived)" },
      { text: "Arteriolar hyalinosis is not specific for diabetes: it also appears in hypertension, calcineurin-inhibitor toxicity and amyloidosis, so the clinical setting decides its weight.", source: "Robbins & Cotran Pathologic Basis of Disease, 10th ed. (dossier archived)" }
    ]
  },
  {
    module: 4,
    title: "IgA nephropathy and the complement family",
    points: [
      { text: "Mesangial IgA with dominant or co-dominant IgA staining is the diagnostic minimum; C3 is usually present and C1q is typically absent, which separates IgAN from lupus nephritis.", source: "KDIGO 2025 IgAN/IgAV Guideline (archived PDF)" },
      { text: "MEST-C is reported in every primary IgAN biopsy and is prognostic, but it is not yet a stand-alone treatment selector; proteinuria and eGFR slope remain the decision anchors.", source: "KDIGO 2025 IgAN/IgAV Guideline, Practice Point 1.3.1 (archived PDF)" },
      { text: "C3 glomerulopathy is defined by C3-dominant staining with scanty or absent immunoglobulin; it is a disease process that prompts a complement work-up, not a morphologic label.", source: "Pickering et al., C3 glomerulopathy consensus report (archived full text)" },
      { text: "Infection-related GN can show isolated C3 staining, but the clinical course is self-limiting; the distinction from C3G is made by synthesis of serology, time course and biopsy, not by the stain alone.", source: "Pickering et al., C3 glomerulopathy consensus report (archived full text)" }
    ]
  },
  {
    module: 5,
    title: "Autoimmune and vascular injury",
    points: [
      { text: "Lupus class is a morphologic label, but the treatment decision follows activity and chronicity: a class IV biopsy with heavy chronicity may need less immunosuppression than a pure class III with active lesions.", source: "KDIGO 2024 Lupus Nephritis Guideline (archived PDF)" },
      { text: "Active class III/IV lupus nephritis is induced with glucocorticoids plus one of four regimens: MPAA, low-dose intravenous cyclophosphamide, belimumab with MPAA or cyclophosphamide, or MPAA plus a calcineurin inhibitor.", source: "KDIGO 2024 Lupus Nephritis Guideline, Rec 10.2.3.1.1 (archived PDF)" },
      { text: "ANCA-associated vasculitis is a pauci-immune crescentic GN: few or no immune deposits, fibrinoid necrosis, and a break in the glomerular basement membrane.", source: "Jennette et al., Chapel Hill Consensus Conference 2012 (archived full text)" },
      { text: "Anti-GBM disease is defined by linear IgG along the glomerular basement membrane; when pulmonary haemorrhage coexists it is Goodpasture syndrome, and the biopsy is the fastest way to separate it from vasculitis.", source: "KDIGO 2021 Glomerular Diseases Guideline (archived PDF)" }
    ]
  },
  {
    module: 6,
    title: "Tubulointerstitial disease, crystals and amyloid",
    points: [
      { text: "Acute interstitial nephritis is a pattern of interstitial oedema and a mononuclear infiltrate with tubulitis; drug exposure is the commonest trigger, and the biopsy is what separates it from acute tubular injury.", source: "Comprehensive Clinical Nephrology, 7th ed. (dossier archived)" },
      { text: "Cast nephropathy is recognised by fractured, dense casts with a surrounding cellular reaction; the crystals are light-chain derived, so the lesion is a protein-handling disease, not an immune-complex one.", source: "Heptinstall's Pathology of the Kidney, 7th ed. (dossier archived)" },
      { text: "Amyloid is diagnosed by apple-green birefringence under polarised light after Congo red staining; typing requires immunohistochemistry or mass spectrometry because the treatment differs completely between AL and AA.", source: "Robbins & Cotran Pathologic Basis of Disease, 10th ed. (dossier archived)" },
      { text: "Tubular atrophy and interstitial fibrosis are the strongest structural predictors of progression in every medical kidney disease, which is why T is scored in IgAN and IFTA is graded in transplant biopsies.", source: "KDIGO 2021 Glomerular Diseases Guideline (archived PDF); Banff 2018 Reference Guide (archived full text)" }
    ]
  },
  {
    module: 7,
    title: "Cystic disease and renal tumours",
    points: [
      { text: "ADPKD is a clinical diagnosis of bilateral cystic enlargement with a family history; the Mayo Imaging Class grades risk from height-adjusted total kidney volume and age, and tolvaptan is reserved for rapid progressors.", source: "KDIGO 2025 ADPKD Guideline (archived PDF)" },
      { text: "Renal tumour classification is now molecular: WHO 2022 added 'other oncocytic tumors', made eosinophilic solid and cystic RCC an independent entity, and renamed clear cell papillary RCC as clear cell renal cell tumor.", source: "Mohanty et al., Histopathology 2023 (abstract archived)" },
      { text: "ccRCC is defined by VHL loss and HIF stabilisation, with PBRM1, BAP1 and SETD2 as the epigenetic modifiers; chromosome 3p loss is present in 91% of cases.", source: "TCGA, Nature 2013 (archived full text)" },
      { text: "Immunohistochemistry is a panel, not a single stain: CA9 and CK7 for clear cell versus chromophobe, AMACR and CK7 for papillary, CD10 and GATA3 for the differential, and SDHB for the hereditary paraganglioma-associated tumours.", source: "WHO 2022 review (abstract archived); Human Protein Atlas (library)" }
    ]
  },
  {
    module: 8,
    title: "Transplant pathology",
    points: [
      { text: "Banff categories run from normal through antibody-mediated rejection, borderline changes and T-cell-mediated rejection to interstitial fibrosis/tubular atrophy; the category is derived from lesion scores plus serology.", source: "Banff 2018 Reference Guide (archived full text)" },
      { text: "Tubulitis is scored in non-atrophic or mildly atrophic tubules, and the most severely affected tubule determines the t score; tubulitis in severely atrophic tubules does not count toward rejection.", source: "Roufosse et al., Banff 2018 Reference Guide (archived full text)" },
      { text: "The 2022 Banff meeting reappraised microvascular inflammation and introduced 'probable AMR', refining rather than replacing the category structure.", source: "Naesens et al., Banff 2022 Kidney Meeting Report (abstract archived)" },
      { text: "BK polyomavirus nephropathy is staged by the virally induced nuclear changes and the degree of interstitial inflammation and fibrosis; SV40 immunohistochemistry is the confirmatory stain.", source: "Roufosse et al., Banff 2018 Reference Guide (archived full text)" }
    ]
  },
  {
    module: 9,
    title: "Pattern-based mastery",
    points: [
      { text: "The pattern approach runs from the light-microscopy pattern to a shortlist, then uses immunofluorescence and electron microscopy to cut it down; the final diagnosis is a synthesis, not a stain.", source: "Diagnostic Pathology: Kidney Diseases, 4th ed. (dossier archived)" },
      { text: "Oncocytoma and chromophobe RCC share eosinophilic cytoplasm but differ in architecture and nuclei: oncocytoma has round nuclei and a central scar, chromophobe has plant-like cell borders and perinuclear halos.", source: "WHO 2022 review (abstract archived)" },
      { text: "Papillary RCC is no longer typed 1 versus 2 in WHO 2022; the diagnosis rests on papillary or tubulopapillary architecture and immunohistochemistry, with molecular testing for the hereditary syndromes.", source: "Mohanty et al., Histopathology 2023 (abstract archived)" },
      { text: "The differential for a 'clear cell' tumour includes clear cell RCC, clear cell renal cell tumor (formerly clear cell papillary RCC), translocation RCC and the epithelioid angiomyolipoma; the panel decides.", source: "WHO 2022 review (abstract archived)" }
    ]
  },
  {
    module: 10,
    title: "The differential engine and appraisal",
    points: [
      { text: "A written differential is ranked by probability plus danger, not by frequency alone: a rare but treatable cause belongs above a common self-limiting one.", source: "The Craft of Research, 4th ed. (dossier archived)" },
      { text: "TRIPOD+AI updates the reporting standard for prediction models, including AI: it asks for participant flow, predictor handling, model specification, performance and fairness.", source: "TRIPOD+AI statement, BMJ 2024;385:e078378 (archived full text)" },
      { text: "Read a paper in the order question, design, participants, measurement, analysis, result, bias — not introduction to discussion; the abstract is the last thing you trust.", source: "How to Read a Paper, 6th ed. (dossier archived)" },
      { text: "Confidence intervals beat P values for judging whether an effect is compatible with clinical importance; a wide interval is an honest negative.", source: "Intuitive Biostatistics, 4th ed. (dossier archived)" }
    ]
  },
  {
    module: 11,
    title: "Professional, research and teaching craft",
    points: [
      { text: "A teaching set is a short, well-labelled sequence of unknowns, not a textbook chapter: the learner should have to decide before the answer appears.", source: "The Craft of Research, 4th ed. (dossier archived)" },
      { text: "Reporting checklists are minimum standards, not scoring systems: CARE for case reports, STROBE for observational studies, PRISMA for systematic reviews, TRIPOD+AI for prediction models.", source: "EQUATOR Network (library); TRIPOD+AI (archived full text)" },
      { text: "A specific-aims page states the gap, the hypothesis, the approach and the payoff in one page; if it needs two, the question is not yet one question.", source: "The Craft of Research, 4th ed. (dossier archived)" },
      { text: "Digital pathology and AI are held to the same evidence bar as any other test: external validation, calibration, and a stated decision threshold before deployment.", source: "TRIPOD+AI statement, BMJ 2024 (archived full text)" }
    ]
  },
  {
    module: 12,
    title: "Capstone",
    points: [
      { text: "The capstone is a synthesis test: choose a real case, state the requisition question, show the three axes, give a ranked differential and defend the top diagnosis against the nearest competitor.", source: "Diagnostic Pathology: Kidney Diseases, 4th ed. (dossier archived)" },
      { text: "A good sign-out names the lesion, the pattern, the entity and the uncertainty in that order; the clinician needs the uncertainty stated, not hidden.", source: "Heptinstall's Pathology of the Kidney, 7th ed. (dossier archived)" },
      { text: "Every archived guideline in this library is a living document: check the publication date and the chapter update before you cite a recommendation in a report.", source: "KDIGO 2021 GD 2024 chapter updates (archived PDF)" },
      { text: "Teach the decision, not the answer: the learner who can reproduce the fork can handle the next case, while the learner who memorised the answer cannot.", source: "The Craft of Research, 4th ed. (dossier archived)" }
    ]
  }
];

export function tablesForModule(module: number): GuidelineTable[] {
  return guidelineTables.filter((t) => t.module === module);
}

export function notesForModule(module: number): AdvancedNote | undefined {
  return advancedNotes.find((n) => n.module === module);
}

/** Archive status for every book, article and guideline in the library. */
export interface ArchiveEntry {
  title: string;
  status: "Full text archived" | "Abstract only (paywalled)" | "Dossier only (paywalled)" | "Archived PDF" | "Index page archived";
  file: string;
}

export const archiveIndex: ArchiveEntry[] = [
  { title: "KDIGO guidelines index", status: "Index page archived", file: "guidelines/KDIGO_guidelines_index.md" },
  { title: "KDIGO 2021 Glomerular Diseases", status: "Archived PDF", file: "guidelines/KDIGO_2021_Glomerular_Diseases_Guideline_English_LN-2024-Update_part1of3.pdf" },
  { title: "KDIGO 2024 Lupus Nephritis", status: "Archived PDF", file: "guidelines/KDIGO_2024_Lupus_Nephritis_Guideline.pdf" },
  { title: "KDIGO 2025 IgA Nephropathy / IgA Vasculitis", status: "Archived PDF", file: "guidelines/KDIGO_2025_IgAN_IgAV_Guideline.pdf" },
  { title: "KDIGO 2025 ADPKD", status: "Archived PDF", file: "guidelines/KDIGO_2025_ADPKD_Guideline_part1of2.pdf" },
  { title: "Banff Foundation — central repository", status: "Archived PDF", file: "guidelines/Banff_Tables_2023.pdf" },
  { title: "WHO Classification of Tumours Online", status: "Dossier only (paywalled)", file: "books/who-urinary-and-male-genital-tumours-5th.md" },
  { title: "Beck et al. 2009 — M-type phospholipase A2 receptor as target antigen in membranous nephropathy (NEJM)", status: "Full text archived", file: "articles/beck-2009-pla2r/" },
  { title: "Ronco et al. 2021 — Membranous nephropathy review", status: "Abstract only (paywalled)", file: "articles/ronco-2021-mn-review/" },
  { title: "van de Logt et al. 2019 — Anti-PLA2R antibodies and clinical outcome", status: "Abstract only (paywalled)", file: "articles/vandelogt-2019-anti-pla2r/" },
  { title: "Pickering et al. 2013 — C3 glomerulopathy consensus report", status: "Full text archived", file: "articles/pickering-2013-c3g-consensus/" },
  { title: "Jennette et al. 2013 — Chapel Hill Consensus Conference nomenclature of vasculitides", status: "Full text archived", file: "articles/jennette-2013-chcc/" },
  { title: "Roufosse et al. 2018 — Banff 2018 Reference Guide", status: "Full text archived", file: "articles/roufosse-2018-banff-reference-guide/" },
  { title: "Naesens et al. — Banff 2022 Kidney Meeting Report", status: "Abstract only (paywalled)", file: "articles/naesens-2022-banff-report/" },
  { title: "Roufosse et al. — Banff 2022 Work Plan", status: "Full text archived", file: "articles/roufosse-2022-banff-work-plan/" },
  { title: "TCGA — Molecular characterization of clear cell renal cell carcinoma (2013)", status: "Full text archived", file: "articles/tcga-2013-ccrcc/" },
  { title: "Mohanty et al. 2023 — 2022 WHO urinary tract revision review", status: "Abstract only (paywalled)", file: "articles/mohanty-2023-who-urinary-review/" },
  { title: "TRIPOD+AI statement (BMJ 2024;385:e078378)", status: "Full text archived", file: "articles/tripod-ai-2024/" },
  { title: "Heptinstall's Pathology of the Kidney", status: "Dossier only (paywalled)", file: "books/heptinstalls-pathology-of-the-kidney.md" },
  { title: "Diagnostic Pathology: Kidney Diseases (Colvin)", status: "Dossier only (paywalled)", file: "books/diagnostic-pathology-kidney-diseases-colvin.md" },
  { title: "Robbins & Cotran Pathologic Basis of Disease", status: "Dossier only (paywalled)", file: "books/robbins-cotran-pathologic-basis-of-disease.md" },
  { title: "Brenner & Rector's The Kidney", status: "Dossier only (paywalled)", file: "books/brenner-rectors-the-kidney.md" },
  { title: "Comprehensive Clinical Nephrology (Feehally, Floege et al.)", status: "Dossier only (paywalled)", file: "books/comprehensive-clinical-nephrology.md" },
  { title: "WHO Urinary and Male Genital Tumours, 5th ed. (2022)", status: "Dossier only (paywalled)", file: "books/who-urinary-and-male-genital-tumours-5th.md" },
  { title: "How to Read a Paper (Greenhalgh)", status: "Dossier only (paywalled)", file: "books/how-to-read-a-paper-greenhalgh.md" },
  { title: "The Craft of Research (Booth, Colomb, Williams)", status: "Dossier only (paywalled)", file: "books/the-craft-of-research.md" },
  { title: "Intuitive Biostatistics (Motulsky)", status: "Dossier only (paywalled)", file: "books/intuitive-biostatistics-motulsky.md" }
];

export const archiveFolderUrl =
  "https://drive.google.com/drive/folders/1Zck9r71OIkqK865GSLaeA86Ct5QzKLjR";
