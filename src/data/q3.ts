import type { Module } from "./types";

export const q3: Module[] = [
  {
    number: 7,
    quarter: 3,
    title: "Cystic Disease and Adult Renal Tumours",
    blurb: "From cystic nephropathies to the WHO classification of adult renal tumours, with the immunohistochemical and molecular toolkit.",
    units: [
      {
        id: "M7U1",
        module: 7,
        title: "Cystic kidney disease",
        minutes: 85,
        body: [
          "Renal cysts are classified by their distribution, their epithelium, and their genetic basis. Simple cortical cysts are common, benign, and lined by a single layer of flattened epithelium. Autosomal dominant polycystic kidney disease (ADPKD) is caused by PKD1 or PKD2 mutations and produces bilaterally enlarged kidneys with thousands of cysts, hypertension, and progression to renal failure; the cysts arise from all segments of the nephron and are lined by a single layer of epithelium that proliferates and secretes fluid.",
          "Autosomal recessive polycystic kidney disease (ARPKD) is caused by PKHD1 mutations and presents in infancy or childhood with bilaterally enlarged, echogenic kidneys and congenital hepatic fibrosis. The collecting ducts are dilated, producing the characteristic 'ray-like' pattern. Nephronophthisis is a tubulointerstitial cystic disease of children and young adults, with cysts at the corticomedullary junction and a salt-wasting tubulopathy.",
          "Acquired cystic kidney disease occurs in patients with long-standing dialysis and is associated with an increased risk of renal cell carcinoma. The cysts are lined by hyperplastic epithelium and can harbour dysplasia. The tumours that arise in this setting are often multifocal and include clear cell, papillary, and acquired cystic disease-associated RCC.",
          "The hereditary cancer syndromes with cystic kidneys are important to recognize. Tuberous sclerosis complex (TSC1/TSC2) produces angiomyolipomas and cysts; von Hippel–Lindau disease (VHL) produces clear cell RCC, cysts, and other tumours; Birt–Hogg–Dubé syndrome (FLCN) produces chromophobe RCC, hybrid oncocytic tumours, and lung cysts. The biopsy in a cystic kidney is usually performed for a suspicious mass or for a cyst that does not fit a benign pattern, and the report should state the cyst type and the presence of atypia."
        ],
        keyPoints: [
          "ADPKD: PKD1/PKD2, bilaterally enlarged kidneys, hypertension, renal failure.",
          "ARPKD: PKHD1, infantile presentation, congenital hepatic fibrosis, collecting duct dilatation.",
          "Nephronophthisis: corticomedullary cysts, salt wasting, young adults.",
          "Acquired cystic kidney disease: dialysis, hyperplastic epithelium, RCC risk.",
          "TSC, VHL, and Birt–Hogg–Dubé produce cystic kidneys plus tumours."
        ],
        traps: [
          "Calling every cystic kidney ADPKD without considering ARPKD or nephronophthisis.",
          "Missing an acquired cystic disease-associated RCC in a dialysis patient.",
          "Forgetting to examine the cyst epithelium for atypia."
        ],
        resources: [
          { label: "KDIGO 2025 ADPKD guideline", url: "https://kdigo.org/guidelines/autosomal-dominant-polycystic-kidney-disease-adpkd", kind: "Guideline", verified: "V" },
          { label: "UniProt — PKD1, PKD2, PKHD1", url: "https://www.uniprot.org", kind: "Tool", verified: "D" },
          { label: "WHO Classification of Tumours Online — cystic lesions", url: "https://tumourclassification.iarc.who.int", kind: "Atlas", verified: "V" }
        ],
        figures: [
          { id: "cystic", caption: "Cystic patterns: simple cortical cysts, ADPKD, ARPKD, and the corticomedullary cysts of nephronophthisis." }
        ]
      },
      {
        id: "M7U2",
        module: 7,
        title: "Adult renal epithelial tumours",
        minutes: 95,
        body: [
          "The WHO 2022 classification of urinary and male genital tumours recognizes clear cell renal cell carcinoma, papillary renal cell carcinoma, chromophobe renal cell carcinoma, collecting duct carcinoma, and renal medullary carcinoma as the major malignant entities, with oncocytoma as the principal benign entity. Each has a characteristic morphology and immunophenotype, and the diagnosis is made by combining the two.",
          "Clear cell RCC is the commonest, accounting for about 70 percent of renal cell carcinomas. It arises from the proximal tubule, shows a network of small vessels, and has clear or granular cytoplasm with a low-grade nucleus. It is graded by the WHO/ISUP system (grades 1–4), which is based on nucleolar prominence. Papillary RCC is the second commonest and shows papillary or tubulopapillary architecture with foamy macrophages; type 1 has a better prognosis than type 2. Chromophobe RCC arises from the intercalated cell, has a perinuclear halo and a 'raisinoid' nucleus, and stains positive for CK7 and CD117.",
          "Collecting duct carcinoma is a high-grade adenocarcinoma that arises in the medulla and shows a desmoplastic stroma and a tubular or glandular pattern. Renal medullary carcinoma occurs almost exclusively in young patients with sickle cell trait and is a highly aggressive tumour with a reticular or cribriform pattern and a dense inflammatory infiltrate. MiT-family translocation RCC is defined by TFE3 or TFEB rearrangements and often affects children and young adults.",
          "Oncocytoma is the principal benign mimic. It is composed of mitochondrion-rich eosinophilic cells in nests, has a central scar in about a third of cases, and stains positive for CK7 (patchy) and CD117. Hybrid oncocytic tumours occur in Birt–Hogg–Dubé syndrome and in oncocytosis. The distinction between oncocytoma and chromophobe RCC can be difficult and is made by a panel of stains, by the nuclear morphology, and by the clinical context."
        ],
        keyPoints: [
          "Clear cell RCC ~70%, proximal tubule origin, WHO/ISUP grades 1–4 by nucleoli.",
          "Papillary RCC type 1 vs type 2; type 1 has a better prognosis.",
          "Chromophobe: perinuclear halo, raisinoid nuclei, CK7+, CD117+.",
          "Collecting duct carcinoma and renal medullary carcinoma are aggressive and medullary.",
          "Oncocytoma is the principal benign mimic."
        ],
        traps: [
          "Diagnosing chromophobe RCC on H&E without CK7 and CD117.",
          "Missing renal medullary carcinoma in a young patient with sickle cell trait.",
          "Calling a high-grade clear cell RCC 'sarcomatoid' without identifying the epithelial component."
        ],
        resources: [
          { label: "WHO Urinary and Male Genital Tumours, 5th ed. (2022)", url: "https://publications.iarc.who.int/Book-And-Report-Series/Who-Classification-Of-Tumours/Urinary-And-Male-Genital-Tumours-2022", kind: "Book", verified: "V" },
          { label: "WHO Classification of Tumours Online", url: "https://tumourclassification.iarc.who.int", kind: "Atlas", verified: "V" },
          { label: "Mohanty et al. 2023 — 2022 WHO urinary revision review", url: "https://pubmed.ncbi.nlm.nih.gov/36084769/", kind: "Paper", verified: "V" },
          { label: "CAP — kidney cancer protocols", url: "https://www.cap.org", kind: "Standard", verified: "D" }
        ],
        figures: [
          { id: "tumors", caption: "The five major renal epithelial entities: clear cell, papillary, chromophobe, collecting duct, and oncocytoma." }
        ]
      },
      {
        id: "M7U3",
        module: 7,
        title: "The immunohistochemical and molecular toolkit",
        minutes: 90,
        body: [
          "A small panel of immunohistochemical stains resolves most renal epithelial tumours. PAX8 and PAX2 confirm renal origin. CA9 (carbonic anhydrase IX) is strongly positive in clear cell RCC with a 'box-like' pattern. CK7 is positive in chromophobe RCC (diffuse) and in papillary RCC (focal). CD117 (c-KIT) is positive in oncocytoma and chromophobe RCC. AMACR (P504S) is positive in papillary RCC. CD10 and MME (CD10) are positive in clear cell RCC. GATA3 is positive in chromophobe RCC and in some other entities. SDHB is lost in SDH-deficient RCC.",
          "The molecular layer is increasingly part of routine diagnosis. VHL mutations and 3p loss define clear cell RCC. MET mutations define hereditary papillary RCC. FH mutations define hereditary leiomyomatosis and renal cell cancer (HLRCC), which produces an aggressive tumour with a prominent nucleolus and a perinucleolar halo. SDHB/SDHC/SDHD mutations define SDH-deficient RCC, which shows loss of SDHB staining. TFE3 and TFEB rearrangements define MiT-family translocation RCC. ELOC (TCEB1) mutations define a distinct entity.",
          "The interpretation of the panel follows an algorithm. First confirm renal origin with PAX8. Then separate clear cell (CA9+, CK7−, CD10+) from papillary (AMACR+, CK7+, CA9−) from chromophobe (CK7+, CD117+, CA9−) from oncocytoma (CD117+, CK7 patchy). Then apply the molecular markers when the morphology is ambiguous: SDHB for SDH-deficient, FH for HLRCC, TFE3/TFEB for translocation, and a broad panel for unclassified tumours.",
          "The pitfalls are real. CA9 can be positive in other entities; CK7 can be patchy; CD117 is not entirely specific; and SDHB loss requires a positive internal control to be interpreted. A panel is more reliable than any single stain, and the report should state the panel used and the interpretation, not just the result."
        ],
        keyPoints: [
          "PAX8 confirms renal origin; CA9, CK7, CD117, AMACR, CD10, GATA3 classify.",
          "SDHB loss defines SDH-deficient RCC; FH loss suggests HLRCC.",
          "TFE3/TFEB rearrangements define MiT-family translocation RCC.",
          "Use a panel and state the interpretation, not the individual results.",
          "Internal controls matter, especially for SDHB."
        ],
        traps: [
          "Diagnosing on the basis of a single stain.",
          "Interpreting SDHB loss without a positive internal control.",
          "Forgetting FH in a young patient with an aggressive, pleomorphic RCC with prominent nucleoli."
        ],
        resources: [
          { label: "Human Protein Atlas — pathology atlas and IHC", url: "https://www.proteinatlas.org/pathology", kind: "Atlas", verified: "D" },
          { label: "GDC portal — TCGA-KIRC project", url: "https://portal.gdc.cancer.gov/projects/TCGA-KIRC", kind: "Tool", verified: "D" },
          { label: "TCGA ccRCC molecular characterization (2013)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3771322/", kind: "Paper", verified: "P" },
          { label: "UniProt — VHL, MET, FH, SDHB, TFE3, TFEB", url: "https://www.uniprot.org", kind: "Tool", verified: "D" }
        ],
        figures: [
          { id: "ihc", caption: "The IHC matrix. Rows are entities, columns are markers; a panel is read as a row, never as a single cell." }
        ]
      },
      {
        id: "M7U4",
        module: 7,
        title: "Paediatric renal tumours",
        minutes: 85,
        body: [
          "Wilms tumour is the commonest paediatric renal tumour and is defined by a triphasic pattern of blastema, epithelium, and stroma. The two histological prognostic categories are favourable histology and anaplastic histology. Anaplasia is defined by enlarged, hyperchromatic nuclei with atypical mitoses and is associated with TP53 mutations and a worse outcome. The treatment of Wilms tumour is stage- and histology-directed, and the pathology report must state the stage, the histological subtype, and the presence of anaplasia.",
          "Congenital mesoblastic nephroma is a spindle-cell tumour of infancy, usually diagnosed in the first year of life. It has three variants: classic, cellular, and mixed. The cellular variant harbours the ETV6–NTRK3 fusion, which is shared with infantile fibrosarcoma, and is treated with surgery. Clear cell sarcoma of the kidney is a second paediatric tumour with a distinctive chromosomal translocation (t(10;15) with BCOR–CCNB3 in some cases) and a propensity for bone metastases.",
          "Malignant rhabdoid tumour is a highly aggressive tumour of infancy characterized by loss of SMARCB1 (INI1), which is demonstrated by loss of nuclear staining on immunohistochemistry. It occurs in the kidney, the brain (atypical teratoid/rhabdoid tumour), and other sites. The identification of INI1 loss is essential because it separates malignant rhabdoid tumour from other small round blue cell tumours.",
          "The hereditary syndromes that produce paediatric renal tumours are important for family counselling. WT1 mutations produce Wilms tumour and the Denys–Drash and WAGR syndromes. DICER1 mutations produce cystic nephroma, pleuropulmonary blastoma, and other tumours. FLCN mutations produce Birt–Hogg–Dubé syndrome. TSC1/TSC2 mutations produce angiomyolipomas. The pathologist's role includes recognizing the pattern, performing the right stains, and recommending genetic testing."
        ],
        keyPoints: [
          "Wilms tumour: triphasic (blastema, epithelium, stroma); anaplasia = TP53, worse prognosis.",
          "CMN: spindle-cell tumour of infancy; cellular variant has ETV6–NTRK3.",
          "CCSK: BCOR–CCNB3 translocation, bone metastases.",
          "Malignant rhabdoid tumour: INI1 (SMARCB1) loss, aggressive.",
          "WT1, DICER1, FLCN, TSC1/2 syndromes require genetic counselling."
        ],
        traps: [
          "Missing anaplasia on a Wilms tumour with a small sample.",
          "Diagnosing malignant rhabdoid tumour without INI1 staining.",
          "Forgetting the hereditary syndrome in a child with a Wilms tumour."
        ],
        resources: [
          { label: "WHO Classification of Tumours — paediatric renal tumours", url: "https://tumourclassification.iarc.who.int", kind: "Atlas", verified: "V" },
          { label: "UniProt — WT1, DICER1, SMARCB1", url: "https://www.uniprot.org", kind: "Tool", verified: "D" },
          { label: "PubMed — paediatric renal tumour reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ]
      },
      {
        id: "M7U5",
        module: 7,
        title: "Hereditary tumour syndromes",
        minutes: 65,
        body: [
          "Hereditary renal tumour syndromes are diagnosed by a combination of pathology, family history, and genetic testing. Von Hippel–Lindau disease is autosomal dominant and caused by VHL mutations; it produces clear cell RCC (often multifocal and bilateral), haemangioblastomas, phaeochromocytomas, and pancreatic cysts. The renal tumours are managed with nephron-sparing surgery and surveillance.",
          "Hereditary papillary renal cell carcinoma is caused by MET mutations and produces multifocal, bilateral type 1 papillary RCC. Hereditary leiomyomatosis and renal cell cancer (HLRCC) is caused by FH mutations and produces cutaneous and uterine leiomyomas plus an aggressive, solitary RCC with a prominent nucleolus. The FH-deficient tumour is often mistaken for a high-grade clear cell RCC; the loss of FH staining and the clinical history point to the diagnosis.",
          "Birt–Hogg–Dubé syndrome is caused by FLCN mutations and produces chromophobe RCC, hybrid oncocytic tumours, lung cysts, and fibrofolliculomas. Tuberous sclerosis complex is caused by TSC1 or TSC2 mutations and produces angiomyolipomas, lymphangioleiomyomatosis, and renal cysts. SDH-deficient RCC is caused by mutations in SDHA, SDHB, SDHC, or SDHD and shows loss of SDHB staining.",
          "The pathologist's contribution is to recognize the morphological clue, perform the right stains (SDHB, FH, and a panel), and recommend genetic testing. The report should state the syndrome if suspected, because it changes surveillance, family screening, and sometimes the surgical approach. Genetic testing is confirmed by a germline test, not by the tumour alone."
        ],
        keyPoints: [
          "VHL: clear cell RCC, multifocal, with haemangioblastoma and phaeochromocytoma.",
          "HLRCC: FH mutation, aggressive RCC with prominent nucleolus, leiomyomas.",
          "Birt–Hogg–Dubé: FLCN, chromophobe/hybrid oncocytic tumours, lung cysts.",
          "TSC: angiomyolipomas, cysts, lymphangioleiomyomatosis.",
          "SDH-deficient RCC: SDHB loss by IHC."
        ],
        traps: [
          "Missing multifocal disease in a VHL patient because only one tumour was sampled.",
          "Calling an HLRCC tumour 'high-grade clear cell RCC' without FH staining.",
          "Diagnosing a syndrome on tumour genetics alone without a germline test."
        ],
        resources: [
          { label: "UniProt — VHL, MET, FH, FLCN, TSC1/2, SDHB", url: "https://www.uniprot.org", kind: "Tool", verified: "D" },
          { label: "NCI — renal cancer genetics resources", url: "https://www.cancer.gov", kind: "Atlas", verified: "D" },
          { label: "PubMed — hereditary RCC syndrome reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ]
      }
    ]
  },
  {
    number: 8,
    quarter: 3,
    title: "Transplant Pathology",
    blurb: "The Banff schema, T-cell and antibody-mediated rejection, polyomavirus, calcineurin toxicity, and recurrence.",
    units: [
      {
        id: "M8U1",
        module: 8,
        title: "The allograft biopsy: schema and adequacy",
        minutes: 85,
        body: [
          "An allograft biopsy is read with a structured schema because the same tissue must answer several questions at once: is there rejection, which type, how severe, is there chronic damage, is there a recurrent or de novo disease, and is there a toxic or infectious cause? The Banff classification provides the framework. The biopsy report should state the number of glomeruli and arteries, the presence and type of inflammation, the presence and distribution of C4d, the presence of DSA if available, and a final diagnosis with a grade.",
          "Adequacy requirements are explicit. A minimum of 10 glomeruli and 2 arteries is recommended, with at least one artery containing a lymphocyte infiltrate for a diagnosis of T-cell-mediated rejection. A biopsy with fewer glomeruli is a limited sample and should be reported as such. The Banff 'borderline' category is used when the inflammatory infiltrate is insufficient for a diagnosis of Banff IA rejection.",
          "The lesion vocabulary is standardized. Interstitial inflammation (i), tubulitis (t), intimal arteritis (v), glomerulitis (g), peritubular capillaritis (ptc), mesangial matrix expansion (mm), C4d deposition, and fibrosis (ci, ct, cv) are scored 0–3. The scores are combined into diagnoses: Banff IA (i2–3, t2), IB (i2–3, t3), IIA (v1), IIB (v2), and III (v3). The score for inflammation must be qualified as active (i) or chronic (i-IFTA), because inflammation in scarred cortex has a different significance.",
          "The Banff 2022 update refined the categories and introduced new concepts. The full Banff 2022 Kidney Meeting Report and the accompanying work plan are the current reference; the 2018 Reference Guide remains the practical summary. The pathologist should document which Banff version was used, because the categories have changed over time and comparisons across eras can be misleading."
        ],
        keyPoints: [
          "Report glomeruli count, arteries, inflammation, C4d, DSA, and a Banff diagnosis.",
          "Minimum adequacy: 10 glomeruli and 2 arteries; one artery with lymphocytes for TCMR.",
          "Banff lesions: i, t, v, g, ptc, mm, C4d, ci, ct, cv.",
          "Borderline = inflammation insufficient for Banff IA.",
          "State the Banff version used."
        ],
        traps: [
          "Diagnosing rejection on a biopsy with no arteries.",
          "Ignoring inflammation in scarred cortex (i-IFTA) or overcalling it as acute rejection.",
          "Reporting C4d without stating the method and the controls."
        ],
        resources: [
          { label: "Banff central repository — reference guide and tables", url: "https://banfffoundation.org/central-repository-for-banff-classification-resources-3", kind: "Guideline", verified: "V" },
          { label: "Roufosse et al. 2018 — Banff 2018 Reference Guide", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7597974/", kind: "Paper", verified: "V" },
          { label: "Naesens et al. — Banff 2022 Kidney Meeting Report", url: "https://pubmed.ncbi.nlm.nih.gov/38032300/", kind: "Paper", verified: "V" },
          { label: "Banff 2022 Work Plan (Roufosse et al.)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11135910/", kind: "Paper", verified: "V" }
        ],
        figures: [
          { id: "banff", caption: "The Banff lesion set: interstitial inflammation, tubulitis, intimal arteritis, glomerulitis, and peritubular capillaritis." }
        ]
      },
      {
        id: "M8U2",
        module: 8,
        title: "T-cell-mediated rejection",
        minutes: 75,
        body: [
          "T-cell-mediated rejection is a cellular immune response against donor antigens. The histological hallmark is a tubulointerstitial infiltrate of lymphocytes with tubulitis. Banff IA is defined by interstitial inflammation involving more than 25 percent of the cortex (i2 or i3) with moderate tubulitis (t2, 4–10 mononuclear cells per tubular cross-section). Banff IB is defined by severe tubulitis (t3, more than 10 cells per tubule). Banff IIA is intimal arteritis (v1), IIB is severe intimal arteritis (v2), and III is transmural arteritis (v3).",
          "The diagnosis requires the presence of both interstitial inflammation and tubulitis. Inflammation without tubulitis is 'borderline' if the inflammation is insufficient for Banff IA. Tubulitis without inflammation can occur in other settings, including viral infection and recurrent disease. The pathologist should also state the presence of inflammation in scarred cortex (i-IFTA), because it carries a worse prognosis and may represent a form of chronic rejection.",
          "Treatment is high-dose steroids for Banff IA and IB, with escalation to thymoglobulin or other agents for steroid-resistant disease. Banff IIA and above are treated more aggressively because of the risk of vascular injury and graft loss. The response to therapy is assessed clinically and by repeat biopsy.",
          "The differential diagnosis of a cellular infiltrate includes infection (pyelonephritis, CMV, BK), recurrent glomerular disease, and post-transplant lymphoproliferative disorder. A plasma cell-rich infiltrate suggests PTLD or a plasma cell-rich rejection. The presence of necrosis, neutrophils, or a monomorphic lymphoid population should prompt an infectious workup and flow cytometry."
        ],
        keyPoints: [
          "Banff IA: i2–3 with t2; IB: i2–3 with t3.",
          "Banff IIA: v1; IIB: v2; III: v3.",
          "Borderline: inflammation without sufficient tubulitis.",
          "i-IFTA is inflammation in scarred cortex and carries a worse prognosis.",
          "Differential includes infection, recurrent disease, and PTLD."
        ],
        traps: [
          "Calling any inflammation 'rejection' without scoring tubulitis.",
          "Missing intimal arteritis because the artery was not examined at multiple levels.",
          "Missing a plasma cell-rich infiltrate and diagnosing PTLD late."
        ],
        resources: [
          { label: "Banff 2022 Kidney Meeting Report", url: "https://pubmed.ncbi.nlm.nih.gov/38032300/", kind: "Paper", verified: "V" },
          { label: "KDIGO — transplant recipient care", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "PubMed — TCMR treatment reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ]
      },
      {
        id: "M8U3",
        module: 8,
        title: "Antibody-mediated rejection",
        minutes: 85,
        body: [
          "Antibody-mediated rejection is a humoral response against donor endothelial antigens. The diagnostic triad is microvascular inflammation, evidence of antibody involvement, and evidence of complement activation. Microvascular inflammation is defined by glomerulitis (g) and peritubular capillaritis (ptc), with a threshold of g + ptc ≥ 2. Antibody evidence is the presence of donor-specific antibodies (DSA) in serum. Complement evidence is C4d deposition in peritubular capillaries.",
          "The Banff 2017/2022 criteria define acute active AMR as microvascular inflammation plus C4d positivity or DSA positivity, with or without acute tissue injury. Chronic active AMR shows the same features plus chronic tissue injury (transplant glomerulopathy, peritubular capillary basement membrane multilayering, or interstitial fibrosis). The category of 'C4d-negative AMR' is important because a substantial proportion of AMR cases are C4d negative but have DSA and microvascular inflammation.",
          "Transplant glomerulopathy is the chronic glomerular manifestation of AMR. It shows double contours of the GBM on silver stain, with mesangial interposition and subendothelial electron-lucent widening on EM. It is a cause of heavy proteinuria and graft loss. Peritubular capillary basement membrane multilayering is the chronic microvascular manifestation and is diagnosed on EM.",
          "Treatment of AMR is directed at the antibody and the plasma cells: plasmapheresis, intravenous immunoglobulin, steroids, and rituximab, sometimes with bortezomib for refractory cases. The response is variable, and chronic AMR is often irreversible. The pathologist's report should state the Banff category, the C4d result, the microvascular inflammation score, and the evidence for DSA if known."
        ],
        keyPoints: [
          "AMR triad: microvascular inflammation (g + ptc ≥ 2), DSA, C4d.",
          "C4d-negative AMR is a real category — do not require C4d.",
          "Transplant glomerulopathy = double contours + subendothelial lucency.",
          "Peritubular capillary multilayering is the chronic microvascular lesion.",
          "Treatment targets antibody and plasma cells."
        ],
        traps: [
          "Excluding AMR because C4d was negative.",
          "Calling transplant glomerulopathy 'recurrent MPGN'.",
          "Missing peritubular capillaritis because the trichrome stain was not examined."
        ],
        resources: [
          { label: "Banff 2022 Report and Work Plan", url: "https://pubmed.ncbi.nlm.nih.gov/38032300/", kind: "Paper", verified: "V" },
          { label: "Banff central repository", url: "https://banfffoundation.org/central-repository-for-banff-classification-resources-3", kind: "Guideline", verified: "V" },
          { label: "PubMed — AMR treatment reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ],
        figures: [
          { id: "amr", caption: "AMR: peritubular capillaritis and C4d along peritubular capillaries, with transplant glomerulopathy in chronic disease." }
        ]
      },
      {
        id: "M8U4",
        module: 8,
        title: "Polyomavirus and other infections",
        minutes: 70,
        body: [
          "BK polyomavirus nephropathy is a significant cause of graft loss. The biopsy shows tubular epithelial cells with enlarged, hyperchromatic nuclei and basophilic or amphophilic viral inclusions, often with a surrounding inflammatory infiltrate and tubulitis. The inclusions are immunopositive for SV40 large T antigen, which cross-reacts with BK virus. The extent of involvement is graded (pyvan class 1–3), and the plasma viral load correlates with the biopsy findings.",
          "The diagnosis of PVAN requires a combination of histology, immunohistochemistry, and viral load. The histological changes can be subtle and can mimic rejection. The SV40 stain is the confirmatory test, and the plasma BK PCR quantifies the viral load. The distinction between PVAN and rejection matters because the treatment is opposite: reduction of immunosuppression for PVAN, intensification for rejection.",
          "Other infections in the allograft include CMV (owl-eye inclusions, often with tubulointerstitial inflammation), adenovirus (smudge cells, necrotizing tubulointerstitial inflammation), EBV (PTLD), and fungal or mycobacterial infection. The biopsy in a patient with fever and AKI should be examined for viral inclusions, and immunohistochemistry should be used liberally.",
          "The report should state the organism, the extent of involvement, and the grade where applicable. In PVAN, the grade (pyvan) predicts response to reduction of immunosuppression. In CMV, the presence of inclusions confirms the diagnosis. In PTLD, the immunophenotype and clonality studies are essential."
        ],
        keyPoints: [
          "PVAN: viral inclusions, SV40+, plasma BK PCR, graded pyvan 1–3.",
          "Reduce immunosuppression for PVAN; intensify for rejection — the treatments are opposite.",
          "CMV: owl-eye inclusions; adenovirus: smudge cells.",
          "EBV drives PTLD; immunophenotype and clonality are essential.",
          "Use immunohistochemistry liberally in a febrile transplant patient."
        ],
        traps: [
          "Treating PVAN as rejection and losing the graft.",
          "Missing viral inclusions because the biopsy was read only for rejection.",
          "Diagnosing PTLD without clonality studies."
        ],
        resources: [
          { label: "Banff — polyomavirus nephropathy grading", url: "https://banfffoundation.org/central-repository-for-banff-classification-resources-3", kind: "Guideline", verified: "V" },
          { label: "PubMed — BK nephropathy reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "KDIGO — transplant infections", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" }
        ]
      },
      {
        id: "M8U5",
        module: 8,
        title: "Calcineurin toxicity, recurrence, and chronic allograft nephropathy",
        minutes: 75,
        body: [
          "Calcineurin inhibitor toxicity produces a characteristic set of lesions. Acute toxicity shows isometric tubular vacuolization, which is reversible. Chronic toxicity shows arteriolar hyalinosis in a peculiar nodular pattern, striped fibrosis, and tubular atrophy. The lesion is distinguished from chronic rejection by the absence of inflammation and by the distribution of the hyalinosis.",
          "Recurrent disease in the allograft is common. IgA nephropathy recurs in a majority of grafts but rarely causes graft loss. Membranous nephropathy can recur or occur de novo. FSGS recurs in about 30–40 percent of grafts, sometimes within hours, and is diagnosed by heavy proteinuria and biopsy. aHUS can recur and requires complement blockade. Primary hyperoxalosis recurs and requires combined liver–kidney transplantation.",
          "Chronic allograft nephropathy is a descriptive term for interstitial fibrosis and tubular atrophy (IFTA) without a specific cause. It is a diagnosis of exclusion, made after rejection, toxicity, infection, and recurrence have been considered. The Banff classification prefers the term 'interstitial fibrosis/tubular atrophy' and requires the pathologist to state the likely cause.",
          "The biopsy report in a failing graft should be structured: first, the acute lesions (rejection, infection, toxicity); second, the chronic lesions (IFTA, vascular fibrosis, transplant glomerulopathy); third, the recurrent or de novo disease; and fourth, a clinicopathological synthesis. The synthesis is the most important part, because it tells the clinician what to do next."
        ],
        keyPoints: [
          "CNI toxicity: isometric vacuolization (acute), nodular arteriolar hyalinosis (chronic).",
          "FSGS recurs in 30–40% of grafts, sometimes within hours.",
          "aHUS recurrence requires complement blockade.",
          "IFTA is a descriptive category, not a diagnosis.",
          "Structure the report: acute, chronic, recurrent/de novo, synthesis."
        ],
        traps: [
          "Calling all IFTA 'chronic rejection'.",
          "Missing recurrent FSGS in a patient with early heavy proteinuria.",
          "Missing CNI toxicity because the biopsy was read only for rejection."
        ],
        resources: [
          { label: "Banff 2022 Report", url: "https://pubmed.ncbi.nlm.nih.gov/38032300/", kind: "Paper", verified: "V" },
          { label: "KDIGO — transplant recipient care", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "PubMed — recurrent glomerular disease in transplants", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ]
      }
    ]
  },
  {
    number: 9,
    quarter: 3,
    title: "Pattern-Based Mastery",
    blurb: "The differential engine: pattern recognition, pair rules for oncocytic and cystic lesions, transplant patterns, and the consultation report.",
    units: [
      {
        id: "M9U1",
        module: 9,
        title: "The pattern-based approach",
        minutes: 80,
        body: [
          "The pattern-based approach replaces memorization of disease lists with a decision procedure. The procedure is: identify the pattern on light microscopy, then use immunofluorescence to determine whether the process is immune-complex or complement-mediated or pauci-immune, then use electron microscopy to localize the deposit, then integrate the clinical data. Each step narrows the differential. This is the method that makes an unfamiliar biopsy interpretable.",
          "The first branch is clinical: nephrotic versus nephritic versus asymptomatic versus rapidly progressive. Nephrotic points to a podocyte disease; nephritic points to a proliferative disease; rapidly progressive points to a crescentic disease; asymptomatic points to IgA nephropathy, thin basement membrane disease, or incidental sclerosis. The clinical branch is not infallible, but it is the fastest way to a shortlist.",
          "The second branch is immunofluorescence. Negative IF points to minimal change, FSGS, thin basement membrane, Alport, or pauci-immune disease. Granular IgG points to membranous or post-infectious disease. Mesangial IgA points to IgA nephropathy. Full house points to lupus. Linear IgG points to anti-GBM. C3-dominant points to C3 glomerulopathy. This branch is the most powerful single discriminator in nephropathology.",
          "The third branch is electron microscopy. The location of the deposit — subepithelial, subendothelial, mesangial, intramembranous — usually resolves the remaining differential. The fourth branch is the clinical context: age, sex, medications, serology, and family history. The curriculum's rule is that the diagnosis must be consistent with all four branches; if one branch disagrees, the biopsy is not yet understood."
        ],
        keyPoints: [
          "Four branches: clinical syndrome, IF pattern, EM location, clinical context.",
          "Negative IF → podocyte disease or pauci-immune.",
          "Granular IgG → membranous or post-infectious; mesangial IgA → IgAN.",
          "Deposit location resolves the remaining differential.",
          "If one branch disagrees, the biopsy is not yet understood."
        ],
        traps: [
          "Jumping to a diagnosis before completing the IF and EM branches.",
          "Letting a single stain overrule the morphology.",
          "Ignoring the clinical context and treating the biopsy as a purely morphological exercise."
        ],
        resources: [
          { label: "Heptinstall's Pathology of the Kidney — pattern approach", kind: "Book", note: "Reference text; preview before purchase." },
          { label: "Diagnostic Pathology: Kidney Diseases (Colvin)", kind: "Book", note: "Pattern-first quick reference." },
          { label: "Arkana — pattern-based teaching", url: "https://www.arkanalabs.com/education", kind: "Course", verified: "V" }
        ]
      },
      {
        id: "M9U2",
        module: 9,
        title: "Oncocytic and cystic pair rules",
        minutes: 75,
        body: [
          "The oncocytic differential is oncocytoma versus chromophobe RCC versus hybrid oncocytic tumour versus the eosinophilic variant of clear cell RCC. The pair rules are: oncocytoma has a central scar, uniform round nuclei, and patchy CK7; chromophobe has a perinuclear halo, raisinoid nuclei, and diffuse CK7; the eosinophilic variant of clear cell RCC has a prominent nucleolus and is CA9 positive; hybrid tumours occur in Birt–Hogg–Dubé syndrome and in oncocytosis.",
          "The cystic differential is more complex. Simple cysts are benign; complex cysts require imaging classification (Bosniak). Haemorrhagic cysts can mimic malignancy. Cystic RCC (multilocular cystic clear cell RCC) has a fibrous capsule with clear cells; tubulocystic RCC has a tubulocystic pattern and is often mistaken for collecting duct carcinoma; acquired cystic disease-associated RCC has a cribriform pattern and occurs in dialysis patients.",
          "The pair rules are heuristics, not proofs. They are most useful when the differential has been narrowed to two entities. The rule states the single feature that best separates the pair, and the feature must be tested. For oncocytoma versus chromophobe, the best test is CK7 (diffuse in chromophobe, patchy in oncocytoma) plus the nuclear morphology.",
          "The validation pass is part of the method. Every pair rule should be re-derived from a source before it is relied on, because the literature changes. The curriculum's 18 one-sentence rules were each source-mapped; the rules that could not be mapped were labelled as curriculum rules and kept separate from the published ones."
        ],
        keyPoints: [
          "Oncocytoma vs chromophobe: central scar vs perinuclear halo; patchy vs diffuse CK7.",
          "Eosinophilic clear cell RCC is CA9 positive and has a prominent nucleolus.",
          "Cystic RCC: multilocular, tubulocystic, and acquired cystic disease-associated.",
          "Pair rules are heuristics, not proofs; test the discriminating feature.",
          "Validate every rule against a source."
        ],
        traps: [
          "Diagnosing oncocytoma on a core biopsy without CK7.",
          "Missing a cystic RCC because the lesion was called a 'complex cyst'.",
          "Applying a pair rule outside the differential it was derived for."
        ],
        resources: [
          { label: "WHO Classification of Tumours Online — oncocytic and cystic entities", url: "https://tumourclassification.iarc.who.int", kind: "Atlas", verified: "V" },
          { label: "Human Protein Atlas — CK7, CD117, CA9", url: "https://www.proteinatlas.org", kind: "Tool", verified: "D" },
          { label: "CAP — kidney tumour protocols", url: "https://www.cap.org", kind: "Standard", verified: "D" }
        ]
      },
      {
        id: "M9U3",
        module: 9,
        title: "Transplant pattern pair rules",
        minutes: 75,
        body: [
          "The transplant biopsy has three high-frequency pattern pairs. The first is T-cell-mediated rejection versus infection. The discriminating feature is the presence of viral inclusions and the SV40 stain; inflammation alone does not distinguish them. The second is antibody-mediated rejection versus CNI toxicity. The discriminating feature is microvascular inflammation and C4d; isometric vacuolization suggests toxicity.",
          "The third pair is recurrent disease versus de novo disease. The discriminating feature is the morphology and the comparison with the native kidney biopsy; recurrent FSGS is often early and heavy, de novo membranous is often later and lighter. The pair rules are useful because the treatments are different and because the biopsy often shows overlapping features.",
          "A fourth pair is chronic AMR versus chronic TCMR versus IFTA. The discriminating features are the microvascular inflammation, the C4d, and the DSA. Chronic AMR shows transplant glomerulopathy and peritubular capillary multilayering; chronic TCMR shows arterial intimal fibrosis with inflammation; IFTA shows fibrosis without a specific immune signature.",
          "The report should state which pair was considered, which feature discriminated it, and what remains uncertain. The most common error is to force a single diagnosis when the biopsy shows two processes; the correct report names both and explains their relative contribution to graft dysfunction."
        ],
        keyPoints: [
          "TCMR vs infection: SV40 and viral inclusions discriminate.",
          "AMR vs CNI toxicity: microvascular inflammation and C4d vs isometric vacuolization.",
          "Recurrent vs de novo: compare with the native biopsy.",
          "Chronic AMR vs chronic TCMR vs IFTA: microvascular inflammation, C4d, DSA.",
          "Name both processes when the biopsy shows both."
        ],
        traps: [
          "Forcing a single diagnosis in a biopsy with overlapping processes.",
          "Missing PVAN because the biopsy was read as rejection.",
          "Calling IFTA 'chronic rejection' without evidence."
        ],
        resources: [
          { label: "Banff central repository", url: "https://banfffoundation.org/central-repository-for-banff-classification-resources-3", kind: "Guideline", verified: "V" },
          { label: "Banff 2022 Report", url: "https://pubmed.ncbi.nlm.nih.gov/38032300/", kind: "Paper", verified: "V" },
          { label: "PubMed — transplant biopsy interpretation reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ]
      },
      {
        id: "M9U4",
        module: 9,
        title: "Consultation, second opinion, and the structured report",
        minutes: 65,
        body: [
          "A second opinion is a structured request, not a casual review. The referring pathologist should send the clinical question, the clinical history, the native biopsy (if any), the stains and their controls, and the images or slides. The consultant should state whether the tissue is adequate, whether the original diagnosis is supported, and whether additional studies are needed. The report should be written so that it can be understood by a clinician who has not seen the slides.",
          "The structured report follows a fixed order: clinical information, gross description, light microscopy, immunofluorescence, electron microscopy, diagnosis, and comment. The diagnosis should be a single line if possible, followed by a comment that explains the reasoning and the differential. The comment is where the pathologist adds value; the diagnosis alone is often insufficient.",
          "The CAP cancer protocols provide synoptic reporting templates for kidney tumours. The protocols require the tumour type, size, grade, margins, lymphovascular invasion, and stage. For medical kidney disease, there is no single synoptic standard, but the Banff classification provides a structured approach for transplant biopsies.",
          "Quality assurance is part of consultation. The report should state any limitations: limited sample, poor fixation, missing clinical information, or a stain that did not work. An honest limitation is more useful than a confident guess. The curriculum's honesty apparatus — stating uncertainty explicitly, correcting errors in the open, and distinguishing primary from secondary sources — applies to consultation reports as much as to research."
        ],
        keyPoints: [
          "A second opinion requires a clinical question, history, slides, and controls.",
          "Structured report: clinical, gross, LM, IF, EM, diagnosis, comment.",
          "CAP synoptic templates for tumours; Banff for transplant.",
          "State limitations explicitly.",
          "The comment adds value; the diagnosis alone is often insufficient."
        ],
        traps: [
          "Giving a second opinion without the clinical question.",
          "Hiding a limitation in a footnote.",
          "Reporting a diagnosis without a differential when the biopsy is ambiguous."
        ],
        resources: [
          { label: "CAP — cancer protocols and checklists", url: "https://www.cap.org", kind: "Standard", verified: "D" },
          { label: "Banff — transplant reporting", url: "https://banfffoundation.org/central-repository-for-banff-classification-resources-3", kind: "Guideline", verified: "V" },
          { label: "ICMJE — authorship and integrity", url: "https://www.icmje.org", kind: "Standard", verified: "D" }
        ]
      }
    ]
  }
];
