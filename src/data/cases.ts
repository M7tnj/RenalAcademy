import type { SignoutCase } from "./types";

export const cases: SignoutCase[] = [
  {
    id: "C1",
    title: "The nephrotic adult",
    subtitle: "Membranous, diabetic, or amyloid?",
    difficulty: "Core",
    vignette: [
      "A 58-year-old man presents with three months of leg swelling and a weight gain of 6 kg. He has a 12-year history of type 2 diabetes, well controlled on metformin, and a 20 pack-year smoking history. Blood pressure is 148/92 mmHg. Urine protein-to-creatinine ratio is 7.8 g/g. Serum albumin is 24 g/L. Creatinine is 1.4 mg/dL (eGFR 58). HbA1c is 7.1%. There is no haematuria. Retinopathy is absent.",
      "The clinical question on the requisition reads: 'Nephrotic syndrome — is this diabetic nephropathy or something else?'"
    ],
    initial: [
      { label: "Light microscopy", findings: "Eight glomeruli. Diffuse mesangial matrix expansion; three glomeruli contain nodular, laminated, PAS-positive lesions with a peripheral rim of nuclei. Arterioles show hyalinosis of both afferent and efferent vessels. No crescents. Tubulointerstitial fibrosis about 20%." },
      { label: "Immunofluorescence", findings: "Granular IgG and C3 along capillary walls in a global pattern. No IgA, IgM, or C1q. Kappa and lambda are both present without restriction." },
      { label: "Electron microscopy", findings: "Subepithelial electron-dense deposits with overlying foot-process effacement. No mesangial deposits." }
    ],
    steps: [
      {
        prompt: "Which single stain or study best separates diabetic nephropathy from the alternative suggested by the IF?",
        options: [
          { label: "Congo red", detail: "Would identify amyloid; the IF here is not amyloid-like." },
          { label: "Jones silver stain", detail: "Would demonstrate spikes between subepithelial deposits." },
          { label: "Congo red with polarized light", detail: "Correct for amyloid, but the IF pattern already argues against it." },
          { label: "PLA2R immunostain or serum anti-PLA2R", detail: "Confirms the antigenic subtype of membranous nephropathy." }
        ],
        answer: 1,
        teaching: "The subepithelial deposits on EM and the granular capillary-wall IgG on IF are not the pattern of diabetic nephropathy. Silver staining shows spikes between the deposits, confirming membranous nephropathy. The nodules are diabetic; the membranous disease is a second, superimposed process."
      },
      {
        prompt: "Which second disease is present, and what is the best next test to characterize it?",
        options: [
          { label: "Membranous nephropathy — PLA2R immunostain and serum anti-PLA2R", detail: "Characterizes the antigen and supports the diagnosis." },
          { label: "AL amyloidosis — serum free light chains only", detail: "Amyloid is not supported by the IF or EM." },
          { label: "Diabetic nephropathy only — no further test", detail: "Misses the membranous disease." },
          { label: "IgA nephropathy — repeat IF", detail: "IgA is negative." }
        ],
        answer: 0,
        teaching: "Membranous nephropathy is the second disease. PLA2R positivity would classify it as primary; a negative PLA2R would prompt a search for secondary causes including drugs, malignancy, and autoimmune disease. The coexistence of diabetic nodules and membranous deposits is exactly the 'second disease in a diabetic' trap."
      }
    ],
    finalDifferential: ["Membranous nephropathy (PLA2R-associated until proven otherwise) superimposed on diabetic glomerulopathy", "Diabetic nephropathy alone", "AL amyloidosis", "Light-chain deposition disease", "FSGS"],
    synthesis: [
      "The biopsy shows two processes. Diabetic glomerulopathy accounts for the nodular mesangial lesions and the efferent arteriolar hyalinosis. Membranous nephropathy accounts for the subepithelial deposits, the granular IgG, and the heavy proteinuria.",
      "The presence of two diseases is common in diabetic patients and is the classic anchoring trap. The clinical course was atypical for pure diabetic nephropathy: abrupt heavy proteinuria, no retinopathy, and a relatively short duration of diabetes.",
      "The report should state both diagnoses, the estimated contributions, and the recommended workup: PLA2R, malignancy screen, hepatitis B and syphilis serology, and a medication review."
    ],
    pearls: [
      "Diabetic nodules do not exclude a second glomerular disease.",
      "Efferent arteriolar hyalinosis points to diabetes; it does not explain subepithelial deposits.",
      "In a diabetic with atypical nephrotic syndrome, biopsy before assuming diabetic nephropathy."
    ]
  },
  {
    id: "C2",
    title: "The pulmonary–renal emergency",
    subtitle: "Pauci-immune, anti-GBM, or lupus?",
    difficulty: "Advanced",
    vignette: [
      "A 67-year-old woman presents with two weeks of fatigue, low-grade fever, and a cough. Over the last 48 hours she has become breathless and has noticed blood in her sputum. Creatinine has risen from 1.0 to 4.2 mg/dL over three weeks. Urinalysis shows 2+ blood with dysmorphic red cells and red cell casts. Urine protein-to-creatinine ratio is 1.8 g/g.",
      "She has a history of hypertension and takes amlodipine. There is no rash, no joint pain, and no family history of renal disease. ANA is negative. C3 and C4 are normal."
    ],
    initial: [
      { label: "Light microscopy", findings: "Twelve glomeruli. Five show cellular crescents. There is fibrinoid necrosis of capillary loops in four glomeruli. No endocapillary proliferation. Arteries show no arteritis." },
      { label: "Immunofluorescence", findings: "No immunoglobulin or complement deposition. Fibrin is present within crescents. Kappa and lambda are negative." },
      { label: "Electron microscopy", findings: "No electron-dense deposits. GBM rupture is seen in areas of necrosis." }
    ],
    steps: [
      {
        prompt: "Which serological test is the most urgent next step?",
        options: [
          { label: "ANCA (PR3 and MPO) and anti-GBM antibodies", detail: "Distinguishes pauci-immune vasculitis from anti-GBM disease." },
          { label: "Anti-PLA2R", detail: "Relevant to membranous nephropathy, not crescentic GN." },
          { label: "Serum protein electrophoresis", detail: "Relevant to MGRS, not this acute presentation." },
          { label: "Hepatitis C polymerase chain reaction", detail: "Relevant to cryoglobulinemic MPGN." }
        ],
        answer: 0,
        teaching: "A pulmonary–renal syndrome with crescentic, pauci-immune GN requires immediate ANCA and anti-GBM testing. Treatment should not wait for the result if the clinical picture is classic."
      },
      {
        prompt: "The IF is negative and ANCA is positive at high titre. What is the most likely diagnosis and the immediate management?",
        options: [
          { label: "ANCA-associated vasculitis — high-dose steroids plus cyclophosphamide or rituximab", detail: "The standard induction regimen." },
          { label: "Anti-GBM disease — plasma exchange alone", detail: "Would require linear IgG on IF." },
          { label: "Lupus nephritis — mycophenolate", detail: "Would require full-house IF." },
          { label: "Post-infectious GN — supportive care", detail: "Would require low complement and humps." }
        ],
        answer: 0,
        teaching: "Pauci-immune crescentic GN with a positive ANCA is ANCA-associated vasculitis. Induction is high-dose steroids plus cyclophosphamide or rituximab, with plasma exchange in severe cases. The renal prognosis depends on the creatinine at presentation and the speed of treatment."
      }
    ],
    finalDifferential: ["ANCA-associated vasculitis (MPA or GPA) with pauci-immune crescentic GN", "Anti-GBM disease", "Lupus nephritis (class IV)", "Post-infectious GN", "Cryoglobulinemic MPGN"],
    synthesis: [
      "The combination of pulmonary haemorrhage, rapidly progressive GN, crescents, fibrinoid necrosis, and a pauci-immune IF is the classic pulmonary–renal syndrome of ANCA-associated vasculitis.",
      "The negative IF excludes immune-complex disease. The absence of linear IgG excludes anti-GBM disease. The normal complement excludes post-infectious GN and cryoglobulinemia.",
      "The biopsy is the arbiter: a negative ANCA does not exclude vasculitis, and a positive ANCA does not prove it. In this case both point the same way."
    ],
    pearls: [
      "Pauci-immune crescentic GN = ANCA vasculitis until excluded.",
      "Do not delay immunosuppression in a pulmonary–renal syndrome.",
      "Fibrin in crescents is not an immune deposit."
    ]
  },
  {
    id: "C3",
    title: "The failing graft",
    subtitle: "Rejection, infection, or toxicity?",
    difficulty: "Board",
    vignette: [
      "A 45-year-old man received a deceased-donor kidney 14 months ago. Baseline creatinine was 1.3 mg/dL. Over the last three weeks it has risen to 2.1 mg/dL. He is on tacrolimus, mycophenolate, and prednisone. He feels well. There is no fever, no dysuria, and no cough. BK virus PCR in plasma is 12,000 copies/mL.",
      "Donor-specific antibodies are negative. Tacrolimus trough is 11 ng/mL. Urinalysis shows 1+ protein and no blood."
    ],
    initial: [
      { label: "Light microscopy", findings: "Ten glomeruli. Interstitial inflammation involving about 30% of cortex, with tubulitis in several tubules. Several tubular epithelial cells show enlarged, hyperchromatic nuclei with basophilic inclusions. No arteritis. Mild interstitial fibrosis (ci1)." },
      { label: "Immunofluorescence", findings: "C4d negative in peritubular capillaries. No glomerular deposits." },
      { label: "Special studies", findings: "SV40 immunohistochemistry is positive in about 15% of tubular nuclei." }
    ],
    steps: [
      {
        prompt: "What is the primary diagnosis?",
        options: [
          { label: "BK polyomavirus nephropathy (pyvan class 2)", detail: "Viral cytopathic changes with SV40 positivity and viraemia." },
          { label: "Acute T-cell-mediated rejection Banff IB", detail: "There is inflammation and tubulitis, but the viral changes and SV40 positivity explain them." },
          { label: "Antibody-mediated rejection", detail: "C4d negative, DSA negative, no microvascular inflammation." },
          { label: "Calcineurin inhibitor toxicity", detail: "No isometric vacuolization; the trough is therapeutic." }
        ],
        answer: 0,
        teaching: "The viral cytopathic changes, SV40 positivity, and plasma viraemia establish BK polyomavirus nephropathy. The inflammation is secondary to the virus. Treatment is reduction of immunosuppression, the opposite of the treatment for rejection."
      },
      {
        prompt: "Why is the distinction between PVAN and rejection critical in this case?",
        options: [
          { label: "The treatments are opposite: reduce immunosuppression for PVAN, intensify it for rejection", detail: "Choosing wrong can lose the graft." },
          { label: "PVAN requires nephrectomy", detail: "Not standard." },
          { label: "Rejection is always self-limited", detail: "False." },
          { label: "Both are treated with the same drugs", detail: "False." }
        ],
        answer: 0,
        teaching: "PVAN is treated by reducing immunosuppression to allow immune control of the virus; rejection is treated by intensifying immunosuppression. The biopsy must distinguish them because the therapeutic directions are opposite."
      }
    ],
    finalDifferential: ["BK polyomavirus nephropathy (pyvan class 2)", "T-cell-mediated rejection with incidental viraemia", "Antibody-mediated rejection", "Calcineurin inhibitor toxicity", "Recurrent glomerular disease"],
    synthesis: [
      "The biopsy shows three findings that could each explain graft dysfunction: inflammation with tubulitis, viral cytopathic changes, and a positive SV40 stain. The SV40 positivity and the plasma viraemia tie the inflammation to the virus.",
      "The C4d negativity and the negative DSA exclude antibody-mediated rejection. The absence of isometric vacuolization and the therapeutic tacrolimus trough argue against toxicity.",
      "The report should state the PVAN grade, the extent of involvement, the plasma viral load, and the recommendation to reduce immunosuppression with repeat PCR monitoring."
    ],
    pearls: [
      "In a transplant biopsy with inflammation, always stain for SV40.",
      "A positive BK PCR does not prove nephropathy; the biopsy does.",
      "Reduction of immunosuppression is the treatment for PVAN."
    ]
  },
  {
    id: "C4",
    title: "The incidental renal mass",
    subtitle: "Oncocytic tumour — benign or malignant?",
    difficulty: "Advanced",
    vignette: [
      "A 61-year-old woman has a 3.2 cm incidentally discovered solid renal mass during evaluation of flank pain. She has no haematuria and no weight loss. A contrast-enhanced CT shows a homogeneous, well-circumscribed, enhancing mass in the left kidney. There is no lymphadenopathy and no metastasis.",
      "A core biopsy is performed."
    ],
    initial: [
      { label: "Light microscopy", findings: "Nests and cords of large cells with abundant eosinophilic, granular cytoplasm. Nuclei are round and uniform with small nucleoli. No clear cells, no papillae. A central scar is suggested by imaging." },
      { label: "Immunohistochemistry", findings: "PAX8 positive. CK7 patchy and focal. CD117 (c-KIT) positive. CA9 negative. AMACR negative." },
      { label: "Additional findings", findings: "No necrosis, no mitoses, no vascular invasion." }
    ],
    steps: [
      {
        prompt: "Which diagnosis is best supported by the morphology and the immunophenotype?",
        options: [
          { label: "Oncocytoma", detail: "Eosinophilic nests, uniform nuclei, patchy CK7, CD117 positive, CA9 negative." },
          { label: "Chromophobe RCC", detail: "Would show a perinuclear halo and diffuse CK7." },
          { label: "Clear cell RCC", detail: "Would show clear cells and CA9 positivity." },
          { label: "Papillary RCC", detail: "Would show papillae and AMACR positivity." }
        ],
        answer: 0,
        teaching: "The combination of eosinophilic nests, uniform round nuclei, patchy CK7, CD117 positivity, and CA9 negativity supports oncocytoma. Chromophobe RCC would show a perinuclear halo, raisinoid nuclei, and diffuse CK7."
      },
      {
        prompt: "Which feature, if present, would most strongly argue against oncocytoma?",
        options: [
          { label: "Diffuse CK7 positivity with a perinuclear halo", detail: "Suggests chromophobe RCC." },
          { label: "A central scar", detail: "Supports oncocytoma." },
          { label: "CD117 positivity", detail: "Seen in both oncocytoma and chromophobe." },
          { label: "PAX8 positivity", detail: "Confirms renal origin in both." }
        ],
        answer: 0,
        teaching: "Diffuse CK7 positivity with a perinuclear halo is the signature of chromophobe RCC. Oncocytoma has patchy CK7. The distinction matters because chromophobe is malignant and oncocytoma is benign."
      }
    ],
    finalDifferential: ["Oncocytoma", "Chromophobe renal cell carcinoma", "Hybrid oncocytic tumour (Birt–Hogg–Dubé)", "Eosinophilic variant of clear cell RCC", "Papillary RCC (oncocytic variant)"],
    synthesis: [
      "The morphology and immunophenotype support oncocytoma. The principal mimic is chromophobe RCC, which is separated by the perinuclear halo, raisinoid nuclei, and diffuse CK7.",
      "A core biopsy cannot exclude a hybrid oncocytic tumour, especially in a patient with Birt–Hogg–Dubé syndrome. The report should state the limitations of the sample and recommend correlation with imaging and, where appropriate, genetic testing.",
      "The clinical management of a small oncocytic mass is often active surveillance or nephron-sparing surgery, which is why the diagnosis matters."
    ],
    pearls: [
      "Oncocytoma vs chromophobe is a CK7 pattern question.",
      "A core biopsy cannot exclude a hybrid tumour.",
      "PAX8 confirms renal origin but does not classify the tumour."
    ]
  },
  {
    id: "C5",
    title: "The young man with haematuria",
    subtitle: "IgA, thin membrane, or Alport?",
    difficulty: "Core",
    vignette: [
      "A 19-year-old man is referred with persistent microscopic haematuria found on a sports medical. He has no proteinuria on dipstick and a normal creatinine. His mother has microscopic haematuria. His maternal grandfather developed renal failure in his forties and received a transplant. There is no hearing loss, no eye abnormality, and no hypertension.",
      "A biopsy is performed."
    ],
    initial: [
      { label: "Light microscopy", findings: "Fourteen glomeruli, normal cellularity. No sclerosis. Tubulointerstitial compartment normal." },
      { label: "Immunofluorescence", findings: "Negative for IgG, IgA, IgM, C3, and C1q. No light-chain restriction." },
      { label: "Electron microscopy", findings: "GBM thickness measures 210–240 nm in most loops, with focal thinning to 180 nm. There is focal lamellation of the lamina densa in a few loops. No deposits." }
    ],
    steps: [
      {
        prompt: "Which diagnosis is most likely given the family history and the EM findings?",
        options: [
          { label: "Alport syndrome (X-linked, COL4A5)", detail: "X-linked inheritance, renal failure in the maternal grandfather, GBM lamellation." },
          { label: "Thin basement membrane disease", detail: "Uniform thinning without lamellation and a benign family history." },
          { label: "IgA nephropathy", detail: "Would require mesangial IgA." },
          { label: "Minimal change disease", detail: "Would present with nephrotic syndrome." }
        ],
        answer: 0,
        teaching: "The family history is consistent with X-linked Alport syndrome: an affected maternal grandfather, a carrier mother, and an affected grandson. The GBM shows thinning with focal lamellation, which is the ultrastructural signature of Alport."
      },
      {
        prompt: "Which test would confirm the diagnosis and inform family screening?",
        options: [
          { label: "Genetic testing for COL4A5 and COL4A3/COL4A4", detail: "Confirms the syndrome and enables cascade screening." },
          { label: "Serum PLA2R", detail: "Relevant to membranous nephropathy." },
          { label: "ANCA", detail: "Relevant to vasculitis." },
          { label: "Urine culture", detail: "Does not explain the family history." }
        ],
        answer: 0,
        teaching: "Genetic testing confirms Alport syndrome and enables family screening. It also informs transplant counselling because Alport recipients can develop anti-GBM disease against the donor antigen."
      }
    ],
    finalDifferential: ["Alport syndrome (X-linked COL4A5)", "Thin basement membrane disease", "IgA nephropathy", "Post-infectious GN", "Hereditary FSGS"],
    synthesis: [
      "The X-linked family history and the GBM lamellation point to Alport syndrome rather than thin basement membrane disease. The absence of hearing loss does not exclude Alport, because the extra-renal features are variable.",
      "The negative IF excludes IgA nephropathy, which is the commonest cause of isolated haematuria in a young adult. The normal light microscopy excludes a proliferative disease.",
      "The report should state the GBM measurements, the presence of lamellation, and the recommendation for genetic testing and family screening."
    ],
    pearls: [
      "Isolated haematuria with a family history is Alport until excluded.",
      "The absence of hearing loss does not exclude Alport.",
      "GBM lamellation, not thinning alone, separates Alport from thin basement membrane disease."
    ]
  },
  {
    id: "C6",
    title: "The acute kidney injury with a rash",
    subtitle: "Interstitial nephritis or tubular injury?",
    difficulty: "Core",
    vignette: [
      "A 72-year-old woman is admitted with a three-day history of diarrhoea and a new erythematous maculopapular rash. She takes amlodipine and started omeprazole six weeks ago. Creatinine has risen from 1.1 to 3.4 mg/dL. There is no obstruction on ultrasound. Urinalysis shows 1+ blood, 1+ protein, and white cell casts. Urine culture is negative.",
      "A biopsy is performed."
    ],
    initial: [
      { label: "Light microscopy", findings: "Interstitial oedema with a dense infiltrate of lymphocytes, macrophages, and eosinophils. Tubulitis is present. There is no granuloma and no necrosis. Glomeruli are normal." },
      { label: "Immunofluorescence", findings: "Negative." },
      { label: "Electron microscopy", findings: "No deposits." }
    ],
    steps: [
      {
        prompt: "What is the most likely diagnosis?",
        options: [
          { label: "Acute interstitial nephritis (drug-induced, omeprazole)", detail: "Interstitial inflammation with eosinophils and tubulitis after a new drug." },
          { label: "Acute tubular injury", detail: "Would show tubular necrosis without a dense interstitial infiltrate." },
          { label: "Thrombotic microangiopathy", detail: "Would show endothelial injury and thrombi." },
          { label: "Minimal change disease", detail: "Would present with nephrotic syndrome." }
        ],
        answer: 0,
        teaching: "The dense interstitial infiltrate with eosinophils and tubulitis, occurring six weeks after starting omeprazole, is drug-induced acute interstitial nephritis. Proton-pump inhibitors are among the commonest causes."
      },
      {
        prompt: "What is the most important immediate management step?",
        options: [
          { label: "Stop omeprazole and consider a short steroid course if recovery is delayed", detail: "Withdrawal of the culprit drug is the primary treatment." },
          { label: "Start cyclophosphamide", detail: "Reserved for refractory disease." },
          { label: "Increase the omeprazole dose", detail: "Would worsen the injury." },
          { label: "Perform a nephrectomy", detail: "Not indicated." }
        ],
        answer: 0,
        teaching: "The primary treatment is withdrawal of the culprit drug. Steroids are used in severe cases or when recovery is delayed after withdrawal."
      }
    ],
    finalDifferential: ["Drug-induced acute interstitial nephritis", "Acute tubular injury", "Thrombotic microangiopathy", "Pyelonephritis", "IgG4-related kidney disease"],
    synthesis: [
      "The biopsy shows a dense interstitial infiltrate with eosinophils and tubulitis, which is the histological pattern of acute interstitial nephritis. The temporal relationship to omeprazole identifies the cause.",
      "The normal glomeruli and negative IF exclude a glomerular disease. The absence of thrombi excludes TMA. The negative urine culture excludes pyelonephritis.",
      "The report should state the diagnosis, the drug association, and the recommendation to withdraw the drug and monitor renal function."
    ],
    pearls: [
      "A new drug plus AKI plus an interstitial infiltrate is AIN until excluded.",
      "The full triad of fever, rash, and eosinophilia is uncommon.",
      "Withdraw the culprit drug before adding immunosuppression."
    ]
  }
];
