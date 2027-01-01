import type { Module } from "./types";

export const q2: Module[] = [
  {
    number: 4,
    quarter: 2,
    title: "IgA Nephropathy and the Complement Family",
    blurb: "The most common glomerulonephritis worldwide, the alternative pathway, and the C3 glomerulopathies.",
    units: [
      {
        id: "M4U1",
        module: 4,
        title: "IgA nephropathy and the Oxford classification",
        minutes: 95,
        body: [
          "IgA nephropathy is defined by dominant mesangial IgA deposition, usually with C3 and often with IgG or IgM, in a patient with haematuria and variable proteinuria. Light microscopy ranges from normal through mesangial proliferation to endocapillary proliferation and crescents. Immunofluorescence is the diagnostic study: mesangial IgA, usually with C3 and C1q-negative, in a pattern that is granular and often most intense in the paramesangial region. Electron microscopy shows mesangial electron-dense deposits.",
          "The pathogenesis is now well mapped. IgA1 with incompletely galactosylated hinge-region O-glycans (Gd-IgA1) is recognized by IgG autoantibodies, forming circulating immune complexes that deposit in the mesangium and activate the alternative complement pathway. This is why IgA nephropathy behaves as an immune-complex disease with a complement signature. The four hits are: increased production of Gd-IgA1, anti-glycan antibodies, complex formation, and mesangial deposition with complement activation.",
          "The Oxford (MEST-C) classification scores five features: mesangial hypercellularity (M0/M1), endocapillary hypercellularity (E0/E1), segmental glomerulosclerosis (S0/S1), tubular atrophy/interstitial fibrosis (T0/T1/T2), and crescents (C0/C1/C2). The score predicts outcome and guides risk stratification. M1, E1, S1, T1/T2, and C1/C2 are each associated with worse renal survival, though the weight of each varies by cohort and by treatment.",
          "IgA vasculitis (Henoch–Schönlein purpura) is the same disease with a systemic small-vessel vasculitis: palpable purpura, abdominal pain, arthritis, and renal involvement. The renal lesion is identical to IgA nephropathy. Post-infectious glomerulonephritis is the main differential and is distinguished by its temporal relationship to infection, low complement C3 with normal C4, and 'hump'-like subepithelial deposits on EM rather than mesangial deposits."
        ],
        keyPoints: [
          "IgAN = dominant mesangial IgA with C3, C1q-negative, mesangial deposits on EM.",
          "Pathogenesis: Gd-IgA1 + anti-glycan IgG → complexes → mesangial deposition → alternative pathway.",
          "Oxford MEST-C: mesangial, endocapillary, segmental sclerosis, IFTA, crescents.",
          "IgA vasculitis is the same renal lesion with systemic vasculitis.",
          "Post-infectious GN is the main mimic: humps, low C3 with normal C4."
        ],
        traps: [
          "Diagnosing IgAN on light microscopy alone — the mesangial proliferation is nonspecific.",
          "Forgetting to report crescents (C) when scoring MEST-C.",
          "Confusing post-infectious GN with IgAN because both can show mesangial IgA."
        ],
        resources: [
          { label: "KDIGO 2025 IgA Nephropathy / IgA Vasculitis guideline", url: "https://kdigo.org/guidelines/iga-nephropathy", kind: "Guideline", verified: "V" },
          { label: "KDIGO 2025 IgAN/IgAV — full PDF", url: "https://kdigo.org/wp-content/uploads/2024/08/KDIGO-2025-IgAN-IgAV-Guideline.pdf", kind: "Guideline", verified: "V" },
          { label: "PubMed — Oxford classification validation studies", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ],
        figures: [
          { id: "igan", caption: "Mesangial IgA deposition. The paramesangial, granular pattern with C3 is the signature of IgA nephropathy." }
        ]
      },
      {
        id: "M4U2",
        module: 4,
        title: "The complement alternative pathway in renal disease",
        minutes: 80,
        body: [
          "The alternative pathway is always on. It is continuously activated at a low rate by spontaneous hydrolysis of C3 ('tick-over'), and it is held in check by regulators: factor H, factor I, membrane cofactor protein (CD46), and thrombomodulin. Loss of any of these regulators, or gain of function in C3 or factor B, produces uncontrolled amplification on endothelial and glomerular surfaces. That is the mechanism of atypical haemolytic uraemic syndrome and of the C3 glomerulopathies.",
          "Two patterns result from uncontrolled alternative pathway activation. In C3 glomerulopathy, the activation occurs on the glomerular basement membrane and mesangium, producing dense deposit disease (intramembranous, extremely electron-dense deposits) or C3 glomerulonephritis (mesangial and subendothelial deposits, often with a membranoproliferative pattern). In aHUS, the activation occurs on endothelium, producing thrombotic microangiopathy. The two are related but clinically distinct, and the same mutation can produce either phenotype in different families.",
          "C3 glomerulopathy is defined by dominant C3 staining on immunofluorescence with scant or absent immunoglobulin. This definition replaced the older 'membranoproliferative glomerulonephritis type I/II/III' scheme, which mixed immune-complex and complement-mediated disease. The diagnosis requires IF, EM, and ideally a complement workup (C3, C4, factor H, factor I, anti-factor H antibodies, and genetic testing).",
          "The therapeutic implication is significant: complement-mediated disease may respond to complement blockade (eculizumab or ravulizumab), whereas immune-complex disease does not. This is why the distinction between C3 glomerulopathy and immune-complex MPGN is not academic. The same logic applies to aHUS, where early complement blockade can prevent permanent renal failure."
        ],
        keyPoints: [
          "The alternative pathway is constitutively active and restrained by factor H, factor I, CD46, and thrombomodulin.",
          "C3 glomerulopathy = dominant C3 with scant immunoglobulin on IF.",
          "Dense deposit disease has intramembranous, extremely dense deposits; C3GN has mesangial/subendothelial deposits.",
          "aHUS is endothelial alternative-pathway dysregulation producing TMA.",
          "Complement-mediated disease may respond to complement blockade."
        ],
        traps: [
          "Using the old MPGN type I/II/III labels as if they were mechanisms.",
          "Calling C3-dominant staining 'post-infectious' without checking the time course.",
          "Missing aHUS because the biopsy was read as 'malignant hypertension'."
        ],
        resources: [
          { label: "Pickering et al. 2013 — C3 glomerulopathy consensus report", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3842953/", kind: "Paper", verified: "V" },
          { label: "UniProt — CFH, CFI, CFB, C3, CD46", url: "https://www.uniprot.org", kind: "Tool", verified: "D" },
          { label: "PubMed — complement in renal disease reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ],
        figures: [
          { id: "complement", caption: "The alternative pathway and its regulators. Loss of factor H or factor I, or gain of function in C3/factor B, removes the brake." }
        ]
      },
      {
        id: "M4U3",
        module: 4,
        title: "The membranoproliferative pattern",
        minutes: 80,
        body: [
          "Membranoproliferative glomerulonephritis is a pattern: mesangial proliferation with interposition, double contours of the GBM, and lobular accentuation of the tuft. It is not a disease. The pattern arises from two mechanisms — immune-complex deposition and complement-mediated injury — and the distinction is made by immunofluorescence and, where needed, complement studies.",
          "Immune-complex MPGN shows immunoglobulin and complement on IF, with subendothelial deposits on EM. Causes include infections (hepatitis C with cryoglobulinemia, hepatitis B, endocarditis, shunt nephritis, malaria), autoimmune disease (lupus, Sjögren), and cryoglobulinemia. The pattern is driven by deposition of circulating complexes in the subendothelial space, with mesangial interposition as a response.",
          "Complement-mediated MPGN is C3 glomerulopathy, with dominant C3 and scant immunoglobulin. It includes dense deposit disease and C3 glomerulonephritis. The distinction is therapeutic and prognostic: immune-complex disease is treated by treating the cause, whereas complement-mediated disease may respond to complement blockade.",
          "A third group is 'MPGN with monoclonal immunoglobulin', seen in the setting of a monoclonal gammopathy. This may be cryoglobulinemic, or it may be a proliferative glomerulonephritis with monoclonal Ig deposits (PGNMID), which often has a 'powdery' appearance and may be C3-positive with a monoclonal heavy or light chain. Recognizing the monoclonal group matters because the treatment is directed at the clone, not at the kidney."
        ],
        keyPoints: [
          "MPGN is a pattern with two mechanisms: immune-complex and complement-mediated.",
          "IF distinguishes: immunoglobulin-rich = immune complex; C3-dominant = complement.",
          "EM localizes: subendothelial deposits = immune complex; intramembranous = dense deposit disease.",
          "Infections, cryoglobulins, and lupus are the main immune-complex causes.",
          "Monoclonal immunoglobulin MPGN requires a clone-directed workup."
        ],
        traps: [
          "Reporting 'MPGN type I' as a diagnosis without a mechanism.",
          "Missing hepatitis C cryoglobulinemia because cryoglobulins were not drawn at the correct temperature.",
          "Missing a monoclonal gammopathy because serum protein electrophoresis was not ordered."
        ],
        resources: [
          { label: "KDIGO 2021 Glomerular Diseases — MPGN and complement", url: "https://kdigo.org/guidelines/gd", kind: "Guideline", verified: "V" },
          { label: "PubMed — MPGN mechanism reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "Arkana — MPGN pattern teaching", url: "https://www.arkanalabs.com/education", kind: "Course", verified: "V" }
        ],
        figures: [
          { id: "mpgn", caption: "The membranoproliferative pattern: lobular accentuation, mesangial interposition, and double contours of the GBM." }
        ]
      },
      {
        id: "M4U4",
        module: 4,
        title: "Infection-related and cryoglobulinemic glomerulonephritis",
        minutes: 70,
        body: [
          "Post-infectious glomerulonephritis classically follows streptococcal pharyngitis or impetigo by 1–3 weeks, presenting with haematuria, oliguria, hypertension, oedema, and a low C3 with normal C4. Light microscopy shows diffuse endocapillary proliferation with neutrophils; IF shows granular 'starry sky' IgG and C3 along capillary walls and in the mesangium; EM shows subepithelial 'humps'. The disease usually resolves spontaneously in children; in adults it may persist.",
          "Infective endocarditis produces a similar pattern, often with a low C3 and a positive rheumatoid factor, and the glomerular lesion may be the first clue to the infection. Shunt nephritis, usually associated with ventriculoatrial shunts, produces an MPGN-like pattern with low complement. Hepatitis C-associated glomerulonephritis is usually cryoglobulinemic, with type II mixed cryoglobulins (monoclonal IgM with rheumatoid factor activity) and a membranoproliferative pattern with hyaline thrombi.",
          "Cryoglobulinemic vasculitis is a small-vessel vasculitis caused by cryoglobulin deposition. Type I is monoclonal (usually IgM or IgG), type II is mixed monoclonal + polyclonal, and type III is polyclonal. The renal lesion is often an MPGN pattern with intraluminal hyaline thrombi, and the diagnosis is confirmed by detecting cryoglobulins in serum kept at 37°C until centrifugation — a pre-analytical requirement that is easy to fail.",
          "The unifying principle is that infection-related GN is driven by an antigen that persists. Treatment is directed at the infection: antibiotics for endocarditis, antivirals for hepatitis B or C, shunt removal for shunt nephritis. Immunosuppression is used only when the glomerular inflammation is severe and the infection is controlled. The biopsy pattern rarely identifies the organism; the serology does."
        ],
        keyPoints: [
          "Post-streptococcal GN: 1–3 weeks after infection, low C3, humps on EM.",
          "Endocarditis GN: low C3, positive rheumatoid factor, MPGN-like pattern.",
          "Hepatitis C GN: cryoglobulinemic, type II mixed, MPGN with hyaline thrombi.",
          "Cryoglobulins must be drawn and kept at 37°C until centrifugation.",
          "Treat the infection first; immunosuppress only when infection is controlled."
        ],
        traps: [
          "Sending cryoglobulin samples at room temperature and getting a false negative.",
          "Missing endocarditis in a patient with a low complement and a murmur.",
          "Treating infection-related GN with immunosuppression without addressing the infection."
        ],
        resources: [
          { label: "KDIGO 2021 Glomerular Diseases — infection-related GN", url: "https://kdigo.org/guidelines/gd", kind: "Guideline", verified: "V" },
          { label: "PubMed — cryoglobulinemic vasculitis reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "NCBI Bookshelf — post-streptococcal glomerulonephritis", url: "https://www.ncbi.nlm.nih.gov/books/", kind: "Book", verified: "D" }
        ]
      }
    ]
  },
  {
    number: 5,
    quarter: 2,
    title: "Autoimmune and Vascular Injury",
    blurb: "Lupus nephritis, the crescentic group, anti-GBM disease, and the scleroderma–pregnancy vascular family.",
    units: [
      {
        id: "M5U1",
        module: 5,
        title: "Lupus nephritis: classes, indices, and mimics",
        minutes: 95,
        body: [
          "Lupus nephritis is classified by the International Society of Nephrology and the Renal Pathology Society into six classes. Class I is minimal mesangial lupus nephritis, with normal light microscopy and mesangial deposits on IF/EM. Class II is mesangial proliferative, with mesangial hypercellularity and matrix expansion. Class III is focal proliferative, involving less than 50 percent of glomeruli. Class IV is diffuse proliferative, involving 50 percent or more, and is the most common and most severe class. Class V is membranous, with subepithelial deposits, and may coexist with III or IV. Class VI is advanced sclerotic, with more than 90 percent global glomerulosclerosis.",
          "The immunofluorescence pattern is the diagnostic signature: 'full house' staining for IgG, IgA, IgM, C3, and C1q, often with a granular capillary-wall and mesangial pattern. The presence of C1q is particularly helpful, since few other diseases deposit C1q strongly. Tubular basement membrane and vascular deposits may also be seen. EM shows mesangial, subendothelial, and sometimes subepithelial deposits, with 'fingerprint' or 'tubuloreticular' inclusions in endothelial cells.",
          "Activity and chronicity indices are scored separately. Activity lesions include endocapillary hypercellularity, glomerular leukocyte infiltration, fibrinoid necrosis, cellular crescents, and interstitial inflammation; chronicity lesions include glomerular sclerosis, fibrous crescents, tubular atrophy, and interstitial fibrosis. The activity index predicts response to immunosuppression; the chronicity index predicts irreversibility. A high chronicity index argues against aggressive immunosuppression.",
          "Lupus podocytopathy is an important mimic: a patient with lupus and nephrotic syndrome whose biopsy shows diffuse foot-process effacement without immune deposits. It responds to steroids like minimal change disease. Transformation between classes occurs, and a repeat biopsy is indicated when proteinuria or renal function changes unexpectedly. The 2024 KDIGO guideline recommends a target of complete renal response and emphasizes multi-target therapy and the use of voclosporin or belimumab in selected patients."
        ],
        keyPoints: [
          "ISN/RPS classes I–VI: mesangial, focal, diffuse, membranous, sclerotic.",
          "Full house IF with C1q is the lupus signature.",
          "Activity index predicts response; chronicity index predicts irreversibility.",
          "Lupus podocytopathy mimics MCD and responds to steroids.",
          "Repeat biopsy when the clinical course changes unexpectedly."
        ],
        traps: [
          "Diagnosing class IV on a sample with fewer than 10 glomeruli.",
          "Using the activity index alone to justify aggressive immunosuppression in a high-chronicity biopsy.",
          "Missing lupus podocytopathy because the biopsy was read as 'class V' without EM."
        ],
        resources: [
          { label: "KDIGO 2024 Lupus Nephritis guideline", url: "https://kdigo.org/guidelines/lupus-nephritis", kind: "Guideline", verified: "V" },
          { label: "KDIGO 2024 Lupus Nephritis — full PDF", url: "https://kdigo.org/wp-content/uploads/2024/01/KDIGO_2024_Lupus_Nephritis_Guideline.pdf", kind: "Guideline", verified: "V" },
          { label: "PubMed — ISN/RPS 2003 classification", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ],
        figures: [
          { id: "lupus", caption: "Lupus nephritis: endocapillary proliferation with wire-loop lesions and full-house immunofluorescence." }
        ]
      },
      {
        id: "M5U2",
        module: 5,
        title: "Crescentic glomerulonephritis and ANCA vasculitis",
        minutes: 85,
        body: [
          "Crescentic glomerulonephritis is defined by the presence of crescents in Bowman's space. It is the histological expression of a rapidly progressive glomerulonephritis — a loss of renal function over days to weeks. The three immunopathological categories are: type I, anti-GBM disease (linear IgG); type II, immune-complex disease (granular deposits, as in lupus, IgA, or post-infectious GN); and type III, pauci-immune disease (little or no immunoglobulin), which is usually ANCA-associated.",
          "ANCA-associated vasculitis comprises microscopic polyangiitis (MPA), granulomatosis with polyangiitis (GPA), and eosinophilic granulomatosis with polyangiitis (EGPA). The renal lesion is a necrotizing, crescentic glomerulonephritis with fibrinoid necrosis and a pauci-immune IF pattern. The 2012 Chapel Hill Consensus Conference nomenclature defines these entities by their clinical and serological features, and the 2022 revision refined the definitions and introduced the concept of ANCA-associated vasculitis with both PR3 and MPO antibodies.",
          "The diagnostic workup includes ANCA (PR3 and MPO), anti-GBM antibodies, complement, cryoglobulins, hepatitis serologies, and a search for infection. The 'pulmonary–renal syndrome' — alveolar haemorrhage plus rapidly progressive GN — is a medical emergency and requires immediate treatment with high-dose steroids plus cyclophosphamide or rituximab, often with plasma exchange. Delay in treatment is the main cause of irreversible renal failure.",
          "The biopsy in ANCA vasculitis shows focal segmental fibrinoid necrosis, crescents, and a pauci-immune IF. The differential includes anti-GBM disease (linear IgG), lupus (full house), and infective endocarditis. A negative ANCA does not exclude the disease, and a positive ANCA does not prove it — the biopsy is the arbiter. The 'double-positive' patient with both ANCA and anti-GBM antibodies has a worse prognosis and is treated as anti-GBM disease."
        ],
        keyPoints: [
          "Crescents define crescentic GN; the IF pattern classifies it into anti-GBM, immune complex, or pauci-immune.",
          "ANCA vasculitis: MPA, GPA, EGPA; pauci-immune necrotizing crescentic GN.",
          "Pulmonary–renal syndrome is an emergency: treat before the biopsy returns.",
          "Negative ANCA does not exclude vasculitis; biopsy is the arbiter.",
          "Double-positive (ANCA + anti-GBM) behaves as anti-GBM disease."
        ],
        traps: [
          "Waiting for the biopsy before starting immunosuppression in a pulmonary–renal syndrome.",
          "Reading a crescentic biopsy as 'lupus' without IF.",
          "Missing the pauci-immune pattern because fibrin in crescents was mistaken for deposits."
        ],
        resources: [
          { label: "CHCC 2013 vasculitis nomenclature (Jennette et al.)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4029362/", kind: "Paper", verified: "P" },
          { label: "KDIGO 2021 Glomerular Diseases — ANCA vasculitis", url: "https://kdigo.org/guidelines/gd", kind: "Guideline", verified: "V" },
          { label: "PubMed — ANCA vasculitis management reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ],
        figures: [
          { id: "crescent", caption: "Crescent formation: fibrin and macrophages fill Bowman's space, compressing the capillary tuft." }
        ]
      },
      {
        id: "M5U3",
        module: 5,
        title: "Anti-GBM disease and double-positive vasculitis",
        minutes: 60,
        body: [
          "Anti-GBM disease is caused by autoantibodies directed against the non-collagenous domain of the alpha-3 chain of type IV collagen (α3(IV)NC1) in the glomerular basement membrane. The IF signature is linear IgG along the GBM, often with linear C3. Light microscopy shows fibrinoid necrosis and crescents, and EM shows GBM rupture without electron-dense deposits. The clinical presentation ranges from isolated rapidly progressive GN to pulmonary haemorrhage with GN (Goodpasture syndrome).",
          "The diagnosis is confirmed by detecting anti-GBM antibodies in serum and by the linear IF pattern on biopsy. Both are usually concordant, but a negative antibody titre does not exclude the disease in a patient with the classic biopsy. Treatment is plasma exchange plus cyclophosphamide and steroids, started urgently. The renal prognosis depends on the serum creatinine at presentation and on the presence of oliguria or dialysis dependence.",
          "Double-positive disease — both ANCA and anti-GBM antibodies — occurs in a minority of patients. It behaves clinically as anti-GBM disease, with a high risk of renal failure and pulmonary haemorrhage. The treatment is plasma exchange plus immunosuppression, and the presence of ANCA should not delay therapy.",
          "Alport syndrome is relevant here in two ways. First, it is caused by mutations in COL4A3, COL4A4, or COL4A5, producing a defective GBM. Second, patients with Alport who receive a kidney transplant can develop anti-GBM antibodies against the normal donor α3(IV)NC1 antigen, producing a post-transplant anti-GBM disease — usually a linear IgG deposit and a crescentic GN — that is distinct from the native disease. This is why the transplant pathology of Alport is a specific chapter."
        ],
        keyPoints: [
          "Anti-GBM = linear IgG on IF, fibrinoid necrosis, crescents, no deposits on EM.",
          "Goodpasture syndrome = pulmonary haemorrhage + rapidly progressive GN.",
          "Treat with plasma exchange + cyclophosphamide + steroids urgently.",
          "Double-positive (ANCA + anti-GBM) behaves as anti-GBM disease.",
          "Post-transplant anti-GBM in Alport recipients is a separate entity."
        ],
        traps: [
          "Diagnosing anti-GBM on a negative serology without the linear IF.",
          "Delaying plasma exchange while waiting for confirmatory serology.",
          "Missing the anti-GBM component in a double-positive patient."
        ],
        resources: [
          { label: "KDIGO 2021 Glomerular Diseases — anti-GBM", url: "https://kdigo.org/guidelines/gd", kind: "Guideline", verified: "V" },
          { label: "UniProt — COL4A3, COL4A4, COL4A5", url: "https://www.uniprot.org", kind: "Tool", verified: "D" },
          { label: "PubMed — anti-GBM disease reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" }
        ],
        figures: [
          { id: "antigbm", caption: "Linear IgG along the GBM — the immunofluorescence signature of anti-GBM disease." }
        ]
      },
      {
        id: "M5U4",
        module: 5,
        title: "Scleroderma, pregnancy, and the vascular mimics",
        minutes: 60,
        body: [
          "Scleroderma renal crisis produces a thrombotic microangiopathy-like lesion with concentric laminated intimal proliferation ('onion-skin') of interlobular arteries and arterioles, ischemic glomeruli, and sometimes fibrinoid necrosis. It occurs in patients with diffuse cutaneous systemic sclerosis, often with a preceding steroid exposure. The treatment is ACE inhibition, not immunosuppression, and the renal outcome depends on how quickly blood pressure is controlled.",
          "Pregnancy-related renal disease includes pre-eclampsia (endothelial swelling, 'glomerular endotheliosis', and TMA), HELLP syndrome, and pre-existing glomerular disease that flares post partum. The biopsy in pre-eclampsia shows endothelial swelling with occlusion of capillary lumina and no immune deposits — a lesion that can mimic TMA but resolves after delivery. Differentiating pre-eclampsia from a flare of lupus nephritis is a common clinical problem.",
          "Antiphospholipid syndrome produces a TMA with thrombi in arterioles and glomerular capillaries, often with a positive lupus anticoagulant or anticardiolipin antibodies. The lesion is distinguished from aHUS by the serology and by the presence of thrombi without the endothelial proliferation of TMA. Treatment is anticoagulation.",
          "The 'vascular mimics' group teaches a general principle: the same light microscopic appearance can arise from several mechanisms, and the biopsy must be read with the clinical context, the serology, and the medication list. A biopsy read as 'TMA' without a cause is an incomplete report. The curriculum's rule is to list the pattern and then the three most likely causes, with the test that would discriminate them."
        ],
        keyPoints: [
          "Scleroderma renal crisis: onion-skin arteriopathy, treat with ACE inhibitors.",
          "Pre-eclampsia: endotheliosis and TMA, resolves after delivery.",
          "APS: thrombi without the endothelial proliferation of TMA; anticoagulate.",
          "A biopsy read as 'TMA' without a cause is incomplete.",
          "Pattern + three causes + discriminating test is the report structure."
        ],
        traps: [
          "Treating scleroderma renal crisis with immunosuppression instead of ACE inhibition.",
          "Diagnosing lupus flare in a patient with pre-eclampsia.",
          "Missing antiphospholipid syndrome because the antibody panel was incomplete."
        ],
        resources: [
          { label: "PubMed — scleroderma renal crisis reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "KDIGO — pregnancy and renal disease guidance", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "NCBI Bookshelf — TMA in pregnancy", url: "https://www.ncbi.nlm.nih.gov/books/", kind: "Book", verified: "D" }
        ]
      }
    ]
  },
  {
    number: 6,
    quarter: 2,
    title: "Tubulointerstitial Disease, Crystals, Amyloid, and MGRS",
    blurb: "The tubules, the interstitium, the crystals, the amyloid, and the monoclonal immunoglobulin diseases.",
    units: [
      {
        id: "M6U1",
        module: 6,
        title: "Acute tubular injury",
        minutes: 65,
        body: [
          "Acute tubular injury is the most common cause of acute kidney injury in hospitalized patients. The light microscopic findings are deceptively mild: tubular epithelial flattening, loss of brush border, vacuolization, and individual cell necrosis with sloughing into the lumen. The interstitium shows oedema and a sparse inflammatory infiltrate. The glomeruli are normal. The absence of dramatic change is the diagnostic clue — ATI is a diagnosis of exclusion in a biopsy taken for acute kidney injury.",
          "The causes are ischaemic (hypotension, sepsis, surgery), nephrotoxic (contrast, aminoglycosides, cisplatin, amphotericin), pigment-driven (myoglobin in rhabdomyolysis, haemoglobin in haemolysis), and crystal-driven (oxalate, urate, drug crystals). Each cause leaves a subtle signature: myoglobin casts are red-brown and immunopositive for myoglobin; haemoglobin casts are similar; oxalate crystals are birefringent plates; urate crystals are needle-shaped and birefringent.",
          "Tubular regeneration is recognized by enlarged, hyperchromatic nuclei, mitoses, and a 'recovery' epithelium that can look atypical enough to mimic carcinoma. The pathologist should resist the temptation to diagnose malignancy in a recovering tubule. Isometric tubular vacuolization is the signature of calcineurin inhibitor toxicity; it is also seen in osmotic nephropathy from intravenous immunoglobulin or hydroxyethyl starch.",
          "The biopsy in ATI is usually performed when the cause is unclear or when a second disease is suspected. The report should state the presence and extent of tubular injury, the type of casts, the presence of crystals or pigments, and the degree of interstitial fibrosis. A biopsy with severe ATI and minimal fibrosis has a good chance of recovery; a biopsy with severe ATI and established fibrosis does not."
        ],
        keyPoints: [
          "ATI is a diagnosis of exclusion: mild tubular changes in a patient with AKI.",
          "Causes: ischaemia, nephrotoxins, pigment (myoglobin/haemoglobin), crystals.",
          "Regenerating tubules look atypical — do not call them carcinoma.",
          "Isometric vacuolization suggests calcineurin inhibitor toxicity.",
          "Extent of interstitial fibrosis predicts recovery better than the degree of injury."
        ],
        traps: [
          "Calling regenerating tubules atypical or malignant.",
          "Missing myoglobin casts because a myoglobin immunostain was not performed.",
          "Diagnosing ATI in a biopsy that also contains a treatable glomerular disease."
        ],
        resources: [
          { label: "KDIGO — AKI guideline", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "PubMed — ATN and tubular injury reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "WebPathology — tubular injury plates", url: "https://www.webpathology.com", kind: "Atlas", verified: "D" }
        ],
        figures: [
          { id: "casts", caption: "Tubular casts: granular, pigment, and crystal casts. Cast composition narrows the cause of tubular injury." }
        ]
      },
      {
        id: "M6U2",
        module: 6,
        title: "Interstitial nephritis",
        minutes: 75,
        body: [
          "Acute interstitial nephritis is an inflammatory infiltrate of the interstitium with tubular injury and oedema. The classic drug-induced form presents with AKI, fever, rash, and eosinophilia, but the full syndrome is present in a minority. The commonest causes are proton-pump inhibitors, NSAIDs, antibiotics (penicillins, cephalosporins, sulfonamides, rifampin), and immune checkpoint inhibitors. The biopsy shows an interstitial infiltrate of lymphocytes, macrophages, and often eosinophils, with tubulitis and variable granulomas.",
          "The differential of an interstitial nephritis pattern includes infection (pyelonephritis, tuberculosis, leptospirosis), autoimmune disease (sarcoidosis, Sjögren, IgG4-related disease, lupus), and infiltrative disease (lymphoma, leukaemia). Granulomas point to sarcoidosis, tuberculosis, or drug reaction. A storiform fibrosis with a rich IgG4 plasma cell infiltrate suggests IgG4-related disease, which is steroid-responsive and often involves other organs.",
          "Chronic tubulointerstitial nephritis is characterized by tubular atrophy, interstitial fibrosis, and a mononuclear infiltrate, often with thickened tubular basement membranes. Causes include chronic obstruction, reflux nephropathy, analgesic nephropathy, lithium, heavy metals, and sickle cell disease. The biopsy in chronic disease is often nonspecific, and the diagnosis is made by the clinical context.",
          "The treatment of drug-induced AIN is withdrawal of the drug and, in severe cases, a short course of steroids. Recovery is the rule when the drug is stopped early. The biopsy is most useful when the cause is not obvious, when a second disease is suspected, or when the patient does not recover after drug withdrawal."
        ],
        keyPoints: [
          "AIN = interstitial inflammation with tubulitis; the full triad (fever, rash, eosinophilia) is uncommon.",
          "Commonest causes: PPIs, NSAIDs, antibiotics, checkpoint inhibitors.",
          "Granulomas suggest sarcoidosis, TB, or drug reaction.",
          "Storiform fibrosis with IgG4 plasma cells suggests IgG4-related disease.",
          "Withdraw the drug; steroids for severe cases."
        ],
        traps: [
          "Continuing the culprit drug because the biopsy 'looked chronic'.",
          "Missing granulomas on a single level.",
          "Diagnosing AIN without excluding infection or autoimmune disease."
        ],
        resources: [
          { label: "KDIGO — AKI and interstitial nephritis guidance", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "PubMed — drug-induced AIN reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "PathologyOutlines — interstitial nephritis", url: "https://www.pathologyoutlines.com", kind: "Atlas", verified: "D" }
        ]
      },
      {
        id: "M6U3",
        module: 6,
        title: "Crystal and cast nephropathies",
        minutes: 70,
        body: [
          "Crystal nephropathies are diagnosed by finding crystals in the tubules, usually with tubular injury and a surrounding interstitial reaction. Oxalate crystals are birefringent, colourless, and plate-like or envelope-shaped; they occur in primary hyperoxaluria (genetic), in enteric hyperoxaluria (after bariatric surgery or bowel resection), and in ethylene glycol poisoning. Urate crystals are needle-shaped and birefringent; they occur in tumour lysis syndrome and in gout. Calcium phosphate crystals are smaller and less birefringent.",
          "Drug crystals are an under-recognized cause. Sulfadiazine, methotrexate, indinavir, triamterene, and ciprofloxacin can all crystallize in tubules, particularly at high dose or with low urine flow. The biopsy shows intratubular crystals with a surrounding giant cell reaction. The history of a new medication is the diagnostic key.",
          "Myeloma cast nephropathy is the renal complication of multiple myeloma. Monoclonal light chains bind to Tamm–Horsfall protein in the distal tubule, forming hard, eosinophilic, fractured casts with a surrounding giant cell and inflammatory reaction. The biopsy shows these casts, often with tubular atrophy and interstitial fibrosis. The diagnosis is confirmed by a monoclonal protein in serum or urine, a free light chain assay, and a bone marrow biopsy.",
          "Light-chain deposition disease is a different lesion: monoclonal light chains deposit along the tubular basement membranes and GBMs in a granular, linear fashion, producing a nodular glomerulopathy that mimics diabetes. The IF shows kappa or lambda restriction along the tubular basement membranes. The distinction from cast nephropathy matters because the treatment and prognosis differ. Both fall under the broader category of monoclonal gammopathy of renal significance (MGRS)."
        ],
        keyPoints: [
          "Oxalate: birefringent plates; urate: needles; both cause tubular injury.",
          "Drug crystals: sulfadiazine, methotrexate, indinavir, triamterene, ciprofloxacin.",
          "Myeloma casts: hard, fractured, surrounded by giant cells.",
          "Light-chain deposition disease: nodular glomerulopathy with tubular basement membrane deposits.",
          "MGRS encompasses both and requires a monoclonal protein workup."
        ],
        traps: [
          "Missing oxalate because the biopsy was read under bright field only.",
          "Calling myeloma casts 'ATN casts' without a monoclonal protein workup.",
          "Diagnosing diabetic nodules in a patient with light-chain deposition disease."
        ],
        resources: [
          { label: "PubMed — crystal nephropathy reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "PubMed — MGRS consensus", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "Arkana — MGRS teaching", url: "https://www.arkanalabs.com/education", kind: "Course", verified: "V" }
        ],
        figures: [
          { id: "casts", caption: "Crystal and cast nephropathy: birefringent oxalate plates, urate needles, and fractured myeloma casts." }
        ]
      },
      {
        id: "M6U4",
        module: 6,
        title: "Amyloidosis and the fibrillar glomerulopathies",
        minutes: 75,
        body: [
          "Amyloidosis is defined by the deposition of insoluble fibrils in a beta-pleated sheet conformation. On light microscopy the deposits are amorphous, eosinophilic, and PAS-negative or weakly positive; on Congo red they stain orange-red and show apple-green birefringence under polarized light. Electron microscopy shows rigid, non-branching fibrils of 8–12 nm. The kidney is involved in most forms, and the glomerular deposits produce a nodular or diffuse pattern that mimics diabetes.",
          "The two common types are AL (primary, monoclonal immunoglobulin light chain) and AA (secondary, serum amyloid A protein, associated with chronic inflammation). Less common types include ApoA1, ApoE, fibrinogen, transthyretin, and beta-2 microglobulin. Typing matters because AL is treated with chemotherapy targeting the plasma cell clone, whereas AA is treated by controlling the underlying inflammation.",
          "Typing is performed by immunohistochemistry for kappa and lambda (AL), serum amyloid A protein (AA), and by mass spectrometry, which is now the reference method for defining amyloid type. A panel approach is preferred because immunohistochemistry can be misleading in AL amyloidosis: the light chains may be poorly fixed or masked. Genetic testing is used for hereditary forms.",
          "Fibrillary glomerulopathy and immunotactoid glomerulopathy are separate entities with organized deposits. Fibrillary glomerulopathy has randomly arranged fibrils of 16–24 nm (thicker than amyloid) and is usually polyclonal, often with a proliferative pattern. Immunotactoid glomerulopathy has microtubules of 10–90 nm in parallel arrays and is often associated with a monoclonal gammopathy. Both are diagnosed by EM, and neither is amyloid on Congo red."
        ],
        keyPoints: [
          "Amyloid = Congo red + apple-green birefringence, 8–12 nm fibrils on EM.",
          "AL is plasma-cell dyscrasia; AA is chronic inflammation; type by IHC and mass spectrometry.",
          "Mass spectrometry is the reference method for amyloid typing.",
          "Fibrillary glomerulopathy: 16–24 nm randomly arranged fibrils, usually polyclonal.",
          "Immunotactoid: microtubules in parallel arrays, often monoclonal."
        ],
        traps: [
          "Typing amyloid by Congo red alone — it stains all types identically.",
          "Missing AL amyloid because the light-chain immunostain was negative.",
          "Calling fibrillary glomerulopathy amyloid because the fibrils 'look similar'."
        ],
        resources: [
          { label: "PubMed — amyloidosis typing and renal involvement", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "Arkana — amyloidosis case reviews", url: "https://www.arkanalabs.com/education", kind: "Course", verified: "V" },
          { label: "UniProt — amyloid precursor proteins", url: "https://www.uniprot.org", kind: "Tool", verified: "D" }
        ],
        figures: [
          { id: "amyloid", caption: "Amyloid: amorphous eosinophilic deposits that are Congo red positive and apple-green under polarized light." }
        ]
      },
      {
        id: "M6U5",
        module: 6,
        title: "Monoclonal gammopathy of renal significance",
        minutes: 65,
        body: [
          "MGRS is defined as renal disease caused by a monoclonal immunoglobulin in a patient who does not meet the criteria for a frank plasma cell neoplasm or lymphoma. The clone is small and often difficult to detect, but the kidney is damaged by the monoclonal protein. The category replaced the older term 'monoclonal immunoglobulin deposition disease' and now includes a growing list of entities.",
          "The lesions are classified by the morphology and the deposited material. AL amyloidosis deposits fibrils; light-chain deposition disease deposits granular material along basement membranes; cast nephropathy forms intratubular casts with giant cells; C3 glomerulopathy with monoclonal gammopathy has C3-dominant deposits; proliferative glomerulonephritis with monoclonal Ig deposits (PGNMID) has endocapillary proliferation with a powdery deposit. Each has a different treatment and prognosis.",
          "The diagnostic workup includes serum protein electrophoresis, immunofixation, serum free light chain assay, urine protein electrophoresis, and a bone marrow biopsy. The bone marrow is often normal or shows a small clone, which is why the renal biopsy is the key diagnostic test. The IF is often the first clue: kappa or lambda restriction, or a monoclonal heavy chain.",
          "Treatment is directed at the clone. In AL amyloidosis, this is chemotherapy (bortezomib-based regimens) or autologous stem cell transplantation. In light-chain deposition disease and cast nephropathy, clone-directed therapy is also used. In PGNMID, the clone may be difficult to find and treatment is less established. The nephrologist and haematologist must work together, and the pathologist's report should state the lesion, the restriction, and the recommendation for a clone workup."
        ],
        keyPoints: [
          "MGRS = renal damage from a monoclonal protein without a frank plasma cell neoplasm.",
          "Lesions: AL amyloid, LCDD, cast nephropathy, C3G with monoclonal gammopathy, PGNMID.",
          "IF restriction is often the first clue.",
          "Workup: SPEP, immunofixation, free light chains, urine electrophoresis, bone marrow.",
          "Treatment is clone-directed."
        ],
        traps: [
          "Reporting 'MGRS' without specifying the lesion type.",
          "Missing the diagnosis because the bone marrow was normal.",
          "Treating the kidney with immunosuppression instead of targeting the clone."
        ],
        resources: [
          { label: "PubMed — MGRS consensus and reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "Arkana — MGRS educational content", url: "https://www.arkanalabs.com/education", kind: "Course", verified: "V" },
          { label: "KDIGO — monoclonal gammopathy and the kidney", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" }
        ]
      }
    ]
  }
];
