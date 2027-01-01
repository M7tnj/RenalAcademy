import type { QuizQuestion } from "./types";

export const questions: QuizQuestion[] = [
  // M1
  {
    id: "Q1-01", module: 1, level: "Core",
    stem: "A 34-year-old woman has nephrotic syndrome. Light microscopy shows normal glomeruli. Immunofluorescence is negative. Electron microscopy shows diffuse podocyte foot-process effacement with no deposits. Which mechanism best explains the proteinuria?",
    options: ["Subepithelial immune deposits with complement activation", "A circulating permeability factor acting on the slit diaphragm", "Mesangial interposition with GBM duplication", "Linear antibody binding to the GBM"],
    answer: 1,
    explanation: "Minimal change disease is a podocyte disease without deposits. The proteinuria is driven by a circulating permeability factor that reversibly injures the slit diaphragm, which explains the rapid response to steroids and the recurrence after transplantation.",
    source: "KDIGO 2021 Glomerular Diseases; M2U1"
  },
  {
    id: "Q1-02", module: 1, level: "Core",
    stem: "Which staining pattern on immunofluorescence is characteristic of anti-GBM disease?",
    options: ["Granular IgG along the capillary wall", "Mesangial IgA with C3", "Linear IgG along the GBM", "Full-house staining of all compartments"],
    answer: 2,
    explanation: "Anti-GBM antibodies bind the alpha-3 chain of type IV collagen uniformly along the GBM, producing a linear IgG pattern. Granular capillary-wall IgG suggests membranous or post-infectious disease; mesangial IgA suggests IgA nephropathy; full house suggests lupus.",
    source: "KDIGO 2021 Glomerular Diseases; M5U3"
  },
  {
    id: "Q1-03", module: 1, level: "Advanced",
    stem: "A renal biopsy is received in formalin only. The immunofluorescence is reported as negative. What is the principal technical caveat?",
    options: ["Formalin fixation destroys antigens and can produce falsely negative IF", "Formalin fixation enhances IgG staining and produces false positives", "Formalin fixation makes the tissue unsuitable for light microscopy", "Formalin fixation causes Congo red to fail"],
    answer: 0,
    explanation: "Formalin cross-links proteins and destroys many antigens used for IF. A negative IF on formalin-fixed tissue cannot be interpreted as pauci-immune disease; frozen or transport-medium tissue is required.",
    source: "CAP immunohistochemistry validation guidance; M1U4"
  },
  // M2
  {
    id: "Q2-01", module: 2, level: "Core",
    stem: "Which Columbia variant of FSGS is most strongly associated with HIV infection and APOL1 risk variants, and carries the poorest prognosis?",
    options: ["Tip lesion", "Perihilar", "Collapsing", "Not otherwise specified"],
    answer: 2,
    explanation: "Collapsing FSGS shows collapse of the glomerular tuft with hypertrophied podocytes, is associated with HIV, pamidronate, and APOL1 G1/G2 variants, and has the worst prognosis of the five variants.",
    source: "Columbia classification; M2U2"
  },
  {
    id: "Q2-02", module: 2, level: "Core",
    stem: "Which antigen is the target of autoantibodies in roughly 70–80% of primary membranous nephropathy?",
    options: ["Thrombospondin type-1 domain-containing 7A (THSD7A)", "Phospholipase A2 receptor (PLA2R)", "NELL1", "Sema3B"],
    answer: 1,
    explanation: "PLA2R is the major antigen in primary membranous nephropathy (about 70–80%). THSD7A accounts for a further subset; NELL1, EXT1/2, and Sema3B define additional antigenic subgroups, several of which point to drug or malignant causes.",
    source: "Beck et al. 2009 (PMID 19571279); M2U3"
  },
  {
    id: "Q2-03", module: 2, level: "Advanced",
    stem: "A 7-year-old boy has steroid-resistant nephrotic syndrome. Which gene is most commonly implicated in autosomal recessive familial FSGS presenting in childhood?",
    options: ["NPHS2 (podocin)", "INF2", "TRPC6", "ACTN4"],
    answer: 0,
    explanation: "NPHS2 mutations cause autosomal recessive familial FSGS with early onset and steroid resistance. TRPC6, INF2, and ACTN4 cause autosomal dominant disease with later onset.",
    source: "KDIGO 2021 Glomerular Diseases; M2U4"
  },
  // M3
  {
    id: "Q3-01", module: 3, level: "Core",
    stem: "A patient with long-standing diabetes has a biopsy. Which arteriolar change is most specific for diabetic nephropathy rather than hypertensive hyalinosis?",
    options: ["Afferent arteriolar hyalinosis only", "Efferent arteriolar hyalinosis", "Onion-skin change of interlobular arteries", "Cholesterol clefts in arterioles"],
    answer: 1,
    explanation: "Both afferent and efferent arterioles are hyalinized in diabetes, but efferent arteriolar hyalinosis is nearly specific to diabetes. Hypertension predominantly affects the afferent arteriole. Onion-skin suggests malignant hypertension; cholesterol clefts indicate atheroemboli.",
    source: "Tervaert classification; M3U1"
  },
  {
    id: "Q3-02", module: 3, level: "Advanced",
    stem: "A biopsy shows ischemic glomeruli, arteriolar hyalinosis, and laminated fibrosis of arterioles in a patient with a recent cardiac catheterization and a rising creatinine. What is the best diagnosis?",
    options: ["Hypertensive nephrosclerosis", "Atheroembolic disease", "Thrombotic microangiopathy", "Acute interstitial nephritis"],
    answer: 1,
    explanation: "The combination of a vascular procedure, ischemic glomeruli, and arteriolar lesions points to atheroembolic disease. Cholesterol clefts are birefringent under polarized light and are often missed on routine stains. The laminated fibrosis is a reactive change.",
    source: "M3U2"
  },
  {
    id: "Q3-03", module: 3, level: "Core",
    stem: "Which combination of immunofluorescence and electron microscopy findings defines C3 glomerulopathy?",
    options: ["Dominant C3 with scant immunoglobulin; mesangial or intramembranous deposits", "Dominant IgG with C3; subepithelial deposits", "Linear IgG; GBM rupture without deposits", "Full-house staining; mesangial and subendothelial deposits"],
    answer: 0,
    explanation: "C3 glomerulopathy is defined by dominant C3 staining with little or no immunoglobulin. Dense deposit disease has intramembranous deposits; C3 glomerulonephritis has mesangial and subendothelial deposits.",
    source: "Pickering et al. 2013; M4U2"
  },
  // M4
  {
    id: "Q4-01", module: 4, level: "Core",
    stem: "Which component of the Oxford classification refers to the percentage of glomeruli with crescents?",
    options: ["M", "E", "S", "C"],
    answer: 3,
    explanation: "MEST-C scores mesangial hypercellularity (M), endocapillary hypercellularity (E), segmental glomerulosclerosis (S), tubular atrophy/interstitial fibrosis (T), and crescents (C).",
    source: "KDIGO 2025 IgAN guideline; M4U1"
  },
  {
    id: "Q4-02", module: 4, level: "Advanced",
    stem: "A patient with hepatitis C develops nephrotic-range proteinuria. IF shows IgM and C3 with a membranoproliferative pattern, and EM shows hyaline thrombi. Which pre-analytical requirement is most likely to change the diagnosis?",
    options: ["Drawing cryoglobulins and keeping the sample at 37°C until centrifugation", "Fixing the tissue in formalin for IF", "Performing Congo red on a paraffin section", "Ordering a serum protein electrophoresis only"],
    answer: 0,
    explanation: "Mixed cryoglobulinemia (type II) in hepatitis C produces an MPGN pattern with hyaline thrombi. Cryoglobulins precipitate in the cold, so the sample must be kept at 37°C until centrifugation or the result is falsely negative.",
    source: "M4U4"
  },
  {
    id: "Q4-03", module: 4, level: "Core",
    stem: "Which statement about dense deposit disease is correct?",
    options: ["It is defined by subepithelial deposits and spikes", "It is a subtype of C3 glomerulopathy with intramembranous, extremely electron-dense deposits", "It is defined by linear IgG along the GBM", "It is always associated with a monoclonal gammopathy"],
    answer: 1,
    explanation: "Dense deposit disease is a C3 glomerulopathy characterized by intramembranous, extremely electron-dense deposits within the lamina densa. It is defined by C3 dominance, not immunoglobulin.",
    source: "Pickering et al. 2013; M4U2"
  },
  // M5
  {
    id: "Q5-01", module: 5, level: "Core",
    stem: "A 28-year-old woman with systemic lupus erythematosus has nephrotic proteinuria. The biopsy shows subepithelial deposits with spikes and full-house immunofluorescence. Which ISN/RPS class is most likely?",
    options: ["Class II", "Class III", "Class IV", "Class V"],
    answer: 3,
    explanation: "Class V is membranous lupus nephritis, defined by subepithelial deposits in more than 50% of glomerular capillary loops. It may coexist with class III or IV, which should be reported if present.",
    source: "ISN/RPS classification; M5U1"
  },
  {
    id: "Q5-02", module: 5, level: "Core",
    stem: "A 60-year-old man presents with rapidly progressive renal failure and haemoptysis. Biopsy shows crescents with fibrinoid necrosis and a pauci-immune IF. ANCA is negative. What is the most appropriate next step?",
    options: ["Withhold treatment until the ANCA result is repeated", "Begin high-dose steroids and cyclophosphamide or rituximab without delay", "Treat with plasma exchange alone", "Perform a repeat biopsy before treating"],
    answer: 1,
    explanation: "A pulmonary–renal syndrome with crescentic, pauci-immune glomerulonephritis is a medical emergency. A negative ANCA does not exclude the disease; treatment should not be delayed.",
    source: "KDIGO 2021 Glomerular Diseases; M5U2"
  },
  {
    id: "Q5-03", module: 5, level: "Advanced",
    stem: "Which of the following is the most characteristic finding in scleroderma renal crisis?",
    options: ["Concentric laminated intimal proliferation of interlobular arteries", "Granular subepithelial deposits with spikes", "Mesangial IgA deposition", "Isometric tubular vacuolization"],
    answer: 0,
    explanation: "Scleroderma renal crisis produces an onion-skin arteriopathy with concentric laminated intimal proliferation, ischemic glomeruli, and a TMA-like lesion. Treatment is ACE inhibition.",
    source: "M5U4"
  },
  // M6
  {
    id: "Q6-01", module: 6, level: "Core",
    stem: "A patient on a proton-pump inhibitor develops acute kidney injury with a interstitial infiltrate of lymphocytes and eosinophils and tubulitis. What is the most appropriate management?",
    options: ["Continue the drug and start steroids", "Stop the drug and consider a short steroid course if severe", "Start a calcineurin inhibitor", "Perform a nephrectomy"],
    answer: 1,
    explanation: "Drug-induced acute interstitial nephritis is treated by withdrawing the culprit drug. Steroids are reserved for severe cases or when recovery is delayed.",
    source: "KDIGO AKI guidance; M6U2"
  },
  {
    id: "Q6-02", module: 6, level: "Core",
    stem: "Which stain is required to confirm amyloidosis and to distinguish it from other fibrillar deposits?",
    options: ["Congo red with apple-green birefringence under polarized light", "Jones silver", "Trichrome", "PAS"],
    answer: 0,
    explanation: "Amyloid is defined by Congo red staining with apple-green birefringence under polarized light, with 8–12 nm fibrils on EM. Typing requires immunohistochemistry and mass spectrometry.",
    source: "M6U4"
  },
  {
    id: "Q6-03", module: 6, level: "Advanced",
    stem: "A patient with multiple myeloma has a biopsy showing hard, fractured, eosinophilic casts surrounded by giant cells. What is the diagnosis?",
    options: ["Light-chain deposition disease", "Myeloma cast nephropathy", "AL amyloidosis", "Fibrillary glomerulopathy"],
    answer: 1,
    explanation: "Myeloma cast nephropathy shows hard, fractured casts with a surrounding giant cell and inflammatory reaction. Light-chain deposition disease shows granular deposits along basement membranes; amyloid shows Congo red positivity.",
    source: "M6U3"
  },
  // M7
  {
    id: "Q7-01", module: 7, level: "Core",
    stem: "Which immunophenotype is most consistent with chromophobe renal cell carcinoma?",
    options: ["CA9 positive, CK7 negative", "CK7 diffuse positive, CD117 positive", "AMACR positive, CK7 focal", "SDHB lost, CA9 positive"],
    answer: 1,
    explanation: "Chromophobe RCC is diffusely CK7 positive and CD117 (c-KIT) positive, with a perinuclear halo and raisinoid nuclei. Oncocytoma is CD117 positive with patchy CK7.",
    source: "WHO 2022; M7U3"
  },
  {
    id: "Q7-02", module: 7, level: "Advanced",
    stem: "A 22-year-old patient with sickle cell trait has a highly aggressive renal tumour with a reticular pattern and a dense inflammatory infiltrate. What is the most likely diagnosis?",
    options: ["Clear cell RCC", "Papillary RCC type 2", "Renal medullary carcinoma", "Oncocytoma"],
    answer: 2,
    explanation: "Renal medullary carcinoma occurs almost exclusively in young patients with sickle cell trait and is highly aggressive. It is often mistaken for collecting duct carcinoma.",
    source: "WHO 2022; M7U2"
  },
  {
    id: "Q7-03", module: 7, level: "Core",
    stem: "Loss of SDHB staining in a renal tumour suggests which entity?",
    options: ["SDH-deficient renal cell carcinoma", "Clear cell RCC", "Papillary RCC", "Chromophobe RCC"],
    answer: 0,
    explanation: "SDH-deficient RCC shows loss of SDHB staining, which requires a positive internal control to interpret. It is associated with mutations in SDHA, SDHB, SDHC, or SDHD.",
    source: "WHO 2022; M7U3"
  },
  // M8
  {
    id: "Q8-01", module: 8, level: "Core",
    stem: "According to Banff, which combination defines acute active antibody-mediated rejection?",
    options: ["Microvascular inflammation plus C4d or DSA evidence, with or without acute tissue injury", "Interstitial inflammation with tubulitis only", "Isometric tubular vacuolization alone", "Interstitial fibrosis without inflammation"],
    answer: 0,
    explanation: "Acute active AMR requires microvascular inflammation (g + ptc ≥ 2) plus evidence of antibody involvement (DSA) or complement activation (C4d), with or without acute tissue injury. C4d-negative AMR is a recognized category.",
    source: "Banff 2018/2022; M8U3"
  },
  {
    id: "Q8-02", module: 8, level: "Core",
    stem: "A transplant biopsy shows tubular epithelial cells with enlarged hyperchromatic nuclei and basophilic inclusions. Which confirmatory stain should be ordered?",
    options: ["SV40 large T antigen", "C4d", "Congo red", "PLA2R"],
    answer: 0,
    explanation: "SV40 immunohistochemistry confirms polyomavirus nephropathy. The treatment is reduction of immunosuppression, the opposite of the treatment for rejection.",
    source: "Banff; M8U4"
  },
  {
    id: "Q8-03", module: 8, level: "Advanced",
    stem: "A patient develops heavy proteinuria within hours of transplantation. The native disease was FSGS. What is the most likely cause?",
    options: ["Recurrent FSGS", "Acute T-cell-mediated rejection", "CNI toxicity", "Polyomavirus nephropathy"],
    answer: 0,
    explanation: "FSGS recurs in about 30–40% of grafts, sometimes within hours, mediated by a circulating permeability factor. Early heavy proteinuria in a recipient with FSGS should prompt urgent biopsy and plasma exchange.",
    source: "M8U5"
  },
  // M9
  {
    id: "Q9-01", module: 9, level: "Core",
    stem: "Which feature best separates oncocytoma from chromophobe renal cell carcinoma?",
    options: ["Diffuse CK7 positivity in chromophobe versus patchy CK7 in oncocytoma", "CA9 positivity in oncocytoma", "CD117 positivity only in oncocytoma", "A central scar only in chromophobe"],
    answer: 0,
    explanation: "Chromophobe RCC is diffusely CK7 positive with a perinuclear halo and raisinoid nuclei. Oncocytoma has patchy CK7, uniform round nuclei, and a central scar in about one third of cases. Both are CD117 positive.",
    source: "WHO 2022; M9U2"
  },
  {
    id: "Q9-02", module: 9, level: "Advanced",
    stem: "A transplant biopsy shows interstitial inflammation with tubulitis but no intimal arteritis. Which Banff grade is most likely if tubulitis is severe (more than 10 mononuclear cells per tubular cross-section)?",
    options: ["Banff IA", "Banff IB", "Banff IIA", "Borderline"],
    answer: 1,
    explanation: "Banff IB is defined by interstitial inflammation involving more than 25% of cortex (i2–3) with severe tubulitis (t3). Banff IA has moderate tubulitis (t2). Intimal arteritis defines IIA and above.",
    source: "Banff 2018 Reference Guide; M8U2"
  },
  {
    id: "Q9-03", module: 9, level: "Core",
    stem: "Which is the correct definition of transplant glomerulopathy?",
    options: ["Double contours of the GBM with subendothelial electron-lucent widening", "Subepithelial deposits with spikes", "Mesangial IgA deposits", "Linear IgG along the GBM"],
    answer: 0,
    explanation: "Transplant glomerulopathy is the chronic glomerular manifestation of AMR, showing GBM double contours on silver stain and subendothelial electron-lucent widening on EM. It is not recurrent MPGN.",
    source: "Banff; M8U3"
  },
  // M10
  {
    id: "Q10-01", module: 10, level: "Core",
    stem: "A diabetic patient with nephrotic proteinuria has a biopsy showing nodular mesangial lesions. Which two stains are essential before attributing the lesions to diabetes?",
    options: ["Congo red and kappa/lambda immunofluorescence", "CA9 and CK7", "SV40 and C4d", "Trichrome and iron"],
    answer: 0,
    explanation: "Nodular mesangial lesions in a diabetic patient require exclusion of amyloid (Congo red) and light-chain deposition disease (kappa/lambda). Both can mimic Kimmelstiel–Wilson nodules.",
    source: "M10U2"
  },
  {
    id: "Q10-02", module: 10, level: "Advanced",
    stem: "Which cognitive error is most often responsible for missing a second glomerular disease in a patient with diabetes?",
    options: ["Anchoring on the diabetes explanation", "Availability heuristic", "Framing effect", "Sunk-cost fallacy"],
    answer: 0,
    explanation: "Anchoring on the known disease (diabetes) is the classic reason a second disease is missed. The fix is a mandatory second-disease check when the clinical course is atypical.",
    source: "M10U3"
  },
  {
    id: "Q10-03", module: 10, level: "Core",
    stem: "Why must every pair rule in the differential matrix contain a test rather than a disease name?",
    options: ["Because a test can be performed and audited; a disease name cannot resolve a pair", "Because disease names change with each WHO edition", "Because tests are cheaper than diagnoses", "Because the matrix is designed for patients, not pathologists"],
    answer: 0,
    explanation: "A cell in the matrix must contain a discriminating test, not a disease. A test resolves the pair and can be audited; a disease name merely restates the differential.",
    source: "M10U1"
  },
  // M11
  {
    id: "Q11-01", module: 11, level: "Core",
    stem: "Which reporting standard applies to a case report?",
    options: ["CARE", "STROBE", "PRISMA", "TRIPOD+AI"],
    answer: 0,
    explanation: "CARE is the reporting standard for case reports. STROBE applies to observational studies, PRISMA to systematic reviews, and TRIPOD+AI to prediction models.",
    source: "CARE statement; M11U2"
  },
  {
    id: "Q11-02", module: 11, level: "Core",
    stem: "What are the four fields of the incident-review template?",
    options: ["What happened, why it happened, what was done, what will change", "Who, when, where, how much", "Diagnosis, differential, treatment, follow-up", "Specimen, stains, report, signature"],
    answer: 0,
    explanation: "The incident-review template has four fields: what happened, why it happened, what was done, and what will change. It is blameless but not consequence-free.",
    source: "M11U1"
  },
  {
    id: "Q11-03", module: 11, level: "Advanced",
    stem: "TRIPOD+AI was published in which journal and year?",
    options: ["BMJ 2024;385:e078378", "NEJM 2023;388:1001", "JAMA 2022;327:1234", "Kidney International 2021;99:1"],
    answer: 0,
    explanation: "The TRIPOD+AI statement was published in BMJ in 2024 as BMJ 2024;385:e078378, with the DOI path bmj-2023-078378.",
    source: "TRIPOD+AI statement; M11U2"
  },
  // M12
  {
    id: "Q12-01", module: 12, level: "Board",
    stem: "In the board simulation, what must accompany each ranked differential?",
    options: ["Supporting and contradicting evidence, a stated confidence, and a recommended workup", "Only the single most likely diagnosis", "A list of every possible diagnosis", "A literature review"],
    answer: 0,
    explanation: "The board simulation requires a ranked five-item differential with supporting and contradicting evidence for the top diagnosis, a stated confidence, and a recommended workup. The rubric rewards reasoning as much as the answer.",
    source: "M12U1"
  },
  {
    id: "Q12-02", module: 12, level: "Board",
    stem: "What is the pass mark for each gate in the curriculum?",
    options: ["80%", "70%", "90%", "60%"],
    answer: 0,
    explanation: "Each gate has an 80% bar, is closed book, and uses cases constructed from sources other than the study notes. Q4 uses eight cases rather than six.",
    source: "M12U1"
  },
  {
    id: "Q12-03", module: 12, level: "Board",
    stem: "Which is the largest caveat on a self-assessed program?",
    options: ["The scores were never sampled by an external human expert", "The flashcards were too few", "The textbooks were too old", "The exams were too easy"],
    answer: 0,
    explanation: "All scores in a self-assessed program are self-assessed. Without external sampling by a human expert, the scores cannot be treated as validated evidence of competence. Building external validation into the plan is the fix.",
    source: "M12U2"
  },
  // Advanced layer — questions sourced from the archived guidelines
  {
    id: "Q4-A1", module: 4, level: "Advanced",
    stem: "In the revised Oxford classification, which MEST-C score corresponds to crescents involving at least 25% but fewer than 50% of glomeruli?",
    options: ["C0", "C1", "C2", "E1"],
    answer: 1,
    explanation: "C1 is crescents in at least 25% of glomeruli; C2 is at least 50%. C0 is absent. E1 describes endocapillary hypercellularity, not crescents.",
    source: "KDIGO 2025 IgAN/IgAV Guideline; Oxford MEST-C table (archived PDF)"
  },
  {
    id: "Q4-A2", module: 4, level: "Advanced",
    stem: "A patient with IgA nephropathy at risk of progression is already taking an ACE inhibitor at the maximally tolerated dose. Which statement about sparsentan is correct?",
    options: ["Sparsentan should be added on top of the ACE inhibitor", "Sparsentan must not be combined with a RAS inhibitor because it already contains RAS blockade", "Sparsentan replaces the ACE inhibitor only after 6 months", "Sparsentan is only indicated when the eGFR is below 30 ml/min/1.73 m²"],
    answer: 1,
    explanation: "Sparsentan is a dual endothelin angiotensin receptor antagonist. Because the molecule already combines RAS blockade with endothelin antagonism, it should not be prescribed together with a RAS inhibitor.",
    source: "KDIGO 2025 IgAN/IgAV Guideline, Practice Point 1.4.4.3 (archived PDF)"
  },
  {
    id: "Q5-A1", module: 5, level: "Advanced",
    stem: "Which ISN/RPS class is defined by segmental or global endocapillary proliferative lesions involving 50% or more of glomeruli?",
    options: ["Class II", "Class III", "Class IV", "Class V"],
    answer: 2,
    explanation: "Class IV is diffuse lupus nephritis: proliferative lesions involve 50% or more of glomeruli. Class III is focal (less than 50%), class II is mesangial proliferative, and class V is membranous.",
    source: "KDIGO 2024 Lupus Nephritis Guideline, ISN/RPS classes (archived PDF)"
  },
  {
    id: "Q5-A2", module: 5, level: "Advanced",
    stem: "In active Class III/IV lupus nephritis, which induction option requires an eGFR above 45 ml/min per 1.73 m²?",
    options: ["Glucocorticoids plus MPAA", "Glucocorticoids plus low-dose intravenous cyclophosphamide", "Glucocorticoids plus belimumab plus MPAA", "Glucocorticoids plus MPAA plus a calcineurin inhibitor"],
    answer: 3,
    explanation: "The MPAA plus calcineurin-inhibitor option is recommended when kidney function is not severely impaired, defined as eGFR above 45 ml/min per 1.73 m². The other three options do not carry that threshold.",
    source: "KDIGO 2024 Lupus Nephritis Guideline, Recommendation 10.2.3.1.1 (archived PDF)"
  },
  {
    id: "Q7-A1", module: 7, level: "Advanced",
    stem: "Which set of findings meets the KDIGO 2025 threshold for starting tolvaptan in ADPKD?",
    options: ["eGFR 40 ml/min/1.73 m² and Mayo class 1A", "eGFR 30 ml/min/1.73 m² and Mayo class 1E", "eGFR 20 ml/min/1.73 m² and Mayo class 1E", "eGFR 50 ml/min/1.73 m² with no imaging risk assessment"],
    answer: 1,
    explanation: "Tolvaptan is recommended for adults with eGFR 25 ml/min per 1.73 m² or above who are at risk of rapid progression, indicated by Mayo class 1C to 1E or an eGFR decline of 3 ml/min per 1.73 m² per year or more.",
    source: "KDIGO 2025 ADPKD Guideline, Recommendation 4.1.1.1 and Figure 25 (archived PDF)"
  },
  {
    id: "Q7-A2", module: 7, level: "Advanced",
    stem: "Which change was introduced by the WHO 2022 classification of urinary and male genital tumours?",
    options: ["Papillary RCC is again divided into type 1 and type 2", "Eosinophilic solid and cystic RCC became an independent entity", "Clear cell papillary RCC was renamed chromophobe RCC", "WHO/ISUP grading is now restricted to clear cell RCC"],
    answer: 1,
    explanation: "WHO 2022 made eosinophilic solid and cystic RCC an independent entity, eliminated the type 1/type 2 papillary RCC subcategorisation, renamed clear cell papillary RCC as clear cell renal cell tumor, and recommended WHO/ISUP grading for all RCCs.",
    source: "Mohanty et al., Histopathology 2023 (abstract archived)"
  },
  {
    id: "Q8-A1", module: 8, level: "Advanced",
    stem: "A renal allograft biopsy shows 5–10 mononuclear cells per tubular cross-section in a non-atrophic cortical tubule. What is the Banff t score?",
    options: ["t0", "t1", "t2", "t3"],
    answer: 2,
    explanation: "t1 is 1–4 mononuclear cells per tubular cross-section or per 10 epithelial cells; t2 is 5–10; t3 is more than 10. The most severely affected tubule determines the score.",
    source: "Roufosse et al., Banff 2018 Reference Guide (archived full text)"
  },
  {
    id: "Q4-A3", module: 4, level: "Advanced",
    stem: "Which immunofluorescence profile is required for a diagnosis of C3 glomerulopathy?",
    options: ["Granular IgG along the capillary wall with C3", "Mesangial IgA with C3", "Dominant C3 with absent or scanty immunoglobulin", "Full-house staining with C1q"],
    answer: 2,
    explanation: "C3 glomerulopathy is defined by glomerular C3 accumulation with absent or scanty immunoglobulin, driven by abnormal control of complement activation. C1q and C4c are typically absent.",
    source: "Pickering et al., C3 glomerulopathy consensus report (archived full text)"
  }
];

export const exams = [
  { id: "Q1", title: "Gate Q1 — Biopsy Fundamentals and Glomerular Core", modules: [1, 2, 3], questions: 12, pass: 80, note: "Six synthetic cases in the original program; the quiz here samples the same scope." },
  { id: "Q2", title: "Gate Q2 — Glomerular Core II and Tubulointerstitial", modules: [4, 5, 6], questions: 12, pass: 80, note: "Original program result: 91.3%." },
  { id: "Q3", title: "Gate Q3 — Tumours and Transplant", modules: [7, 8, 9], questions: 12, pass: 80, note: "Original program result: 92.9%." },
  { id: "Q4", title: "Gate Q4 — Board Simulation", modules: [10, 11, 12], questions: 8, pass: 80, note: "Original program result: 160/168 = 95.2%, 8/8 cases." }
];
