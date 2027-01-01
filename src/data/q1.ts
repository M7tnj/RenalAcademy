import type { Module } from "./types";

export const q1: Module[] = [
  {
    number: 1,
    quarter: 1,
    title: "The Biopsy Itself",
    blurb: "Normal structure, tissue triage, and the three reading axes — light, immunofluorescence, electron microscopy.",
    units: [
      {
        id: "M1U1",
        module: 1,
        title: "The nephron and the glomerular filtration barrier",
        minutes: 75,
        body: [
          "The kidney contains roughly one million nephrons, each a filter in series with a tubule. The glomerulus is a tuft of capillaries suspended in Bowman's space, fed by an afferent arteriole and drained by an efferent arteriole. That arrangement creates a high-pressure, high-flow filter — the only capillary bed in the body drained by an arteriole rather than a venule. Every structural change you will ever read on a biopsy is ultimately a change in one of four cell types: the endothelial cell, the glomerular basement membrane (GBM), the podocyte, or the mesangial cell.",
          "The filtration barrier has three layers. The fenestrated endothelium (fenestrae roughly 70–100 nm) is negatively charged and excludes cells. The GBM — a fused basement membrane produced jointly by endothelium and podocytes — is 300–400 nm thick in adults and carries heparan sulfate proteoglycans that provide charge selectivity. The podocyte foot processes, connected by slit diaphragms (nephrin, podocin, CD2AP), form the final size-selective layer. Injury to any one layer produces proteinuria; injury to the slit diaphragm specifically produces the selective albuminuria of minimal change disease.",
          "The mesangium is the fourth compartment: mesangial cells sit in the stalk between capillaries, surrounded by mesangial matrix, and both contract and phagocytose. Mesangial matrix expansion is the hallmark of IgA nephropathy and diabetic nephropathy; mesangial interposition — the insertion of mesangial cell processes between endothelium and GBM — is the structural basis of the membranoproliferative pattern. Learning to say which compartment is injured, rather than which disease is present, is the single habit that most improves biopsy interpretation.",
          "Blood flow matters as much as structure. The glomerular filtration rate depends on the difference between afferent and efferent tone, oncolytic pressure, and on the ultrafiltration coefficient Kf, which is itself a product of hydraulic permeability and surface area. When podocytes are lost, surface area falls, Kf falls, and filtration falls even before scar appears. This is why a patient with heavy proteinuria and a normal-looking glomerulus can still be losing function."
        ],
        keyPoints: [
          "Four cells, four compartments: endothelium, GBM, podocyte, mesangium — name the injured compartment before naming the disease.",
          "Adult GBM thickness is 300–400 nm; thin basement membranes (< 250 nm) raise Alport/thin-basement-membrane disease.",
          "The slit diaphragm (nephrin–podocin–CD2AP) is the size-selective final barrier; its injury causes selective albuminuria.",
          "Mesangial interposition, not endothelial swelling alone, produces the tram-track appearance of membranoproliferative injury.",
          "Kf = hydraulic permeability × surface area: podocyte loss lowers filtration before light microscopy changes."
        ],
        traps: [
          "Calling every dense, pink, stiff GBM 'membranous' — the membrane also thickens in diabetes, transplant glomerulopathy, and chronic thrombotic microangiopathy.",
          "Confusing mesangial matrix with mesangial cellularity; they can dissociate (matrix without cells in diabetes, cells without matrix in early IgA).",
          "Reading a single glomerulus and generalizing: segmental lesions require examining every glomerulus at multiple levels."
        ],
        resources: [
          { label: "OpenStax Anatomy and Physiology 2e — the urinary system", url: "https://openstax.org/details/books/anatomy-and-physiology-2e", kind: "Book", verified: "D" },
          { label: "Khan Academy — renal physiology sequence", url: "https://www.khanacademy.org/science/biology", kind: "Video", verified: "D" },
          { label: "NCBI Bookshelf / StatPearls — renal anatomy", url: "https://www.ncbi.nlm.nih.gov/books/", kind: "Book", verified: "D" }
        ],
        figures: [
          { id: "glomerulus", caption: "Schematic glomerulus in cross-section. The four compartments — endothelium, GBM, podocyte, mesangium — are the four places a disease can act." }
        ]
      },
      {
        id: "M1U2",
        module: 1,
        title: "Triage, adequacy, and tissue allocation",
        minutes: 60,
        body: [
          "A renal biopsy is a limited resource. The core must be allocated for light microscopy, immunofluorescence, and electron microscopy before it reaches the microscope, and the allocation decision is irreversible. The standard approach is to examine the core at the bedside or grossing station, identify cortex by its pale, granular appearance and by the presence of glomeruli on a hand-cut section, and then divide the tissue. Most laboratories take one or two cores for light microscopy, one for immunofluorescence (fresh or in a transport medium such as Michel's or Zeus), and a small 1 mm cube for electron microscopy in glutaraldehyde.",
          "Adequacy has explicit definitions. For a diagnostic medical kidney biopsy, most authorities require at least 10 glomeruli for light microscopy, at least 2–5 for immunofluorescence, and at least 1–2 for electron microscopy; a sample with fewer than 10 glomeruli is a limited sample and should be reported as such, with the clinical question still addressed. In transplant biopsies the thresholds are similar (Banff recommends at least 10 glomeruli and 2 arteries, with at least one artery containing a lymphocyte infiltrate for a diagnosis of T-cell-mediated rejection).",
          "Cortex must be distinguished from medulla. Medullary tissue contains vasa recta, collecting ducts, and the loops of Henle; it is useless for glomerular disease but valuable in suspected crystal nephropathy, myeloma cast nephropathy, or medullary carcinoma. If only medulla is sampled, the report should say so. The number of passes, the needle gauge, and the use of imaging guidance all affect yield; a repeat pass is preferable to an inadequate single core.",
          "Artifacts are systematic and must be recognized before they are mistaken for disease. Cautery artifact produces blurred, smudged architecture and a false sense of necrosis; crush artifact produces nuclear smearing that mimics dysplasia or lymphoma; retraction artifact separates the tubular basement membrane from the epithelium and can mimic tubular atrophy; and poor fixation produces diffuse staining failure that looks like a negative immunofluorescence. A well-run laboratory documents fixation time, transport medium, and ischemia time because each degrades the three axes differently."
        ],
        keyPoints: [
          "Allocate tissue in a fixed order: LM cores, IF sample, EM cube — before fixation, never after.",
          "Minimum adequacy for a medical biopsy: ~10 glomeruli for LM, 2–5 for IF, 1–2 for EM.",
          "Cortex is pale and granular with glomeruli; medulla is darker, with vasa recta and collecting ducts.",
          "Cautery, crush, retraction, and delayed fixation are the four artifacts that most often mimic disease.",
          "Report a limited sample explicitly rather than apologizing for it in a comment."
        ],
        traps: [
          "Sampling medulla in a suspected glomerular disease and reporting 'no glomeruli' as a negative result.",
          "Sending tissue for IF in formalin and then interpreting the loss of antigenicity as true negative staining.",
          "Diagnosing tubular atrophy on a core with retraction artifact."
        ],
        resources: [
          { label: "CAP — kidney biopsy protocols and checklists", url: "https://www.cap.org", kind: "Standard", verified: "D" },
          { label: "Banff central repository — adequacy and processing guidance", url: "https://banfffoundation.org/central-repository-for-banff-classification-resources-3", kind: "Guideline", verified: "V" },
          { label: "WebPathology — normal kidney histology", url: "https://www.webpathology.com", kind: "Atlas", verified: "D" }
        ],
        figures: [
          { id: "glomerulus", caption: "Triage view: cortical tissue with open glomeruli, tubules, and an interlobular artery. Medulla would show vasa recta and collecting ducts instead." }
        ]
      },
      {
        id: "M1U3",
        module: 1,
        title: "Light microscopy: stains, patterns, and the index lesions",
        minutes: 80,
        body: [
          "Four stains carry almost all diagnostic information. Haematoxylin and eosin is the survey stain: it shows cellularity, matrix, inflammation, and necrosis, but it stains basement membranes poorly. Periodic acid–Schiff stains glycogen and mucopolysaccharides and therefore outlines basement membranes and mesangial matrix in magenta — it is the best stain for mesangial matrix and for the glomerular basal membrane's contour. Jones methenamine silver impregnates basement membranes black, making it the reference stain for membrane thickness, spike formation, and the tram-tracks of membranoproliferative injury. Masson trichrome stains collagen blue and immune deposits red-fuchsin, and is the stain on which 'fuchsinophilic' deposits were defined.",
          "Patterns are described with a small, disciplined vocabulary. Diffuse versus focal describes the fraction of glomeruli involved (diffuse means more than 50 percent); global versus segmental describes involvement within a glomerulus; mesangial, endocapillary, extracapillary, and membranous describe the compartment; proliferative, sclerotic, necrotizing, and crescentic describe the injury. A complete description sounds like: 'focal segmental endocapillary proliferation with cellular crescents in 3 of 14 glomeruli.' Every word in that sentence changes the differential.",
          "The index lesions are the ones you should be able to recognize without thinking. Kimmelstiel-Wilson nodules are laminated, eosinophilic, PAS-positive mesangial nodules with a peripheral rim of nuclei, pathognomonic of diabetic nephropathy but mimicked by amyloid and by light-chain deposition disease. Crescents are extracapillary proliferations of podocytes and macrophages filling Bowman's space; their presence, not their composition, defines crescentic glomerulonephritis. Tram-tracks are duplicated GBMs with mesangial interposition, and they indicate a membranoproliferative pattern. The 'wire-loop' is a thickened, rigid, eosinophilic capillary wall, classically of lupus nephritis; 'fibrinoid necrosis' is smudgy, bright eosinophilic destruction of a vessel wall.",
          "Tubulointerstitial scoring is where reports most often lose information. Tubular atrophy, interstitial fibrosis, and inflammation should each be estimated as a percentage of the cortical area and reported in bands (for example 0–5, 6–25, 26–50, >50 percent), because the band, not the exact number, predicts outcome. Inflammation should be qualified as active or chronic, and the presence of eosinophils, granulomas, or neutrophils should be stated, since each redirects the differential."
        ],
        keyPoints: [
          "H&E surveys; PAS outlines matrix and membranes; Jones silver defines membrane contours; trichrome separates collagen (blue) from deposits (red).",
          "Describe pattern with five adjectives: diffuse/focal, global/segmental, compartment, proliferation, and sclerosis.",
          "Kimmelstiel-Wilson nodules = diabetic nephropathy until amyloid and light-chain disease are excluded.",
          "Crescents define crescentic GN; their composition does not change the category.",
          "Report IFTA in percentage bands, not as a single impression."
        ],
        traps: [
          "Diagnosing membranous nephropathy on H&E alone without silver or IF — thickening is not the same as subepithelial deposit.",
          "Calling every large eosinophilic mass in a glomerulus a 'Kimmelstiel-Wilson nodule' when it is amyloid or light chain.",
          "Scoring tubular atrophy from a trichrome stain on a core with crush artifact."
        ],
        resources: [
          { label: "PathPresenter — renal pathology teaching sets", url: "https://pathpresenter.net", kind: "Atlas", verified: "D" },
          { label: "WebPathology — medical kidney disease plates", url: "https://www.webpathology.com", kind: "Atlas", verified: "D" },
          { label: "Arkana Laboratories — education and board-style quizzes", url: "https://www.arkanalabs.com/education", kind: "Course", verified: "V" }
        ],
        figures: [
          { id: "stains", caption: "The same glomerulus in four stains. H&E shows cellularity; PAS shows matrix; silver shows membrane contour; trichrome separates collagen from immune deposits." }
        ]
      },
      {
        id: "M1U4",
        module: 1,
        title: "Immunofluorescence: the second axis",
        minutes: 85,
        body: [
          "Immunofluorescence answers a different question from light microscopy. Light microscopy asks 'what has happened to the architecture'; immunofluorescence asks 'which immunoreactant is deposited, in which compartment, in what pattern.' The two axes are independent, and the most common diagnostic error in nephropathology is to let one axis overrule the other. A glomerulus may look normal on light microscopy and show strong mesangial IgA; it may look membranous and show no immunoreactant at all.",
          "The standard panel includes IgG, IgA, IgM, C3, C1q, kappa, lambda, and fibrin. Each reagent has a characteristic meaning. IgG with C3 in a granular capillary-wall pattern suggests membranous nephropathy or post-infectious glomerulonephritis. IgA with C3 and C1q-negative in the mesangium is IgA nephropathy. IgM and C3 in the mesangium without IgG or IgA suggests lupus or infection. Strong C1q across all compartments ('full house') is lupus nephritis until proven otherwise. Isolated C3 dominance with little or no immunoglobulin defines C3 glomerulopathy. Linear IgG along the GBM is anti-GBM disease. Absent or scant immunoreactant in a crescentic biopsy defines pauci-immune disease.",
          "Compartment localization is as important as the reactant. Mesangial deposits point to IgA nephropathy, lupus, or diabetic nephropathy. Capillary-wall deposits point to membranous, post-infectious, lupus, or C3 glomerulopathy. Tubular basement membrane deposits suggest lupus or light-chain disease. Vascular deposits suggest cryoglobulinemia, amyloid, or light-chain disease. Nuclear staining suggests lupus or other connective tissue disease. A complete IF report states all three: reactant, pattern, and compartment.",
          "Technical pitfalls cause false negatives and false positives. Formalin fixation destroys antigens and produces falsely negative IF; tissue for IF must be fresh-frozen or transported in a compatible medium. Protease digestion can retrieve some antigens in paraffin sections but is not equivalent to frozen-section IF. Non-specific staining of fibrin in crescents can mimic immune deposits. Endogenous autofluorescence of elastic fibers can mimic linear IgG. Bacterial contamination produces granular debris that mimics deposits. The laboratory's positive and negative controls must be reviewed before any pattern is believed."
        ],
        keyPoints: [
          "IF reports three things: reactant, pattern, and compartment. Report all three or the study is incomplete.",
          "Full house (IgG, IgA, IgM, C3, C1q) is lupus nephritis until excluded.",
          "C3-dominant with scant immunoglobulin defines C3 glomerulopathy.",
          "Linear IgG along the GBM is anti-GBM disease; it is not membranous.",
          "Formalin-fixed tissue gives falsely negative IF — use frozen or transport medium."
        ],
        traps: [
          "Interpreting a negative IF on formalin-fixed tissue as 'pauci-immune' — the antigen may simply have been destroyed.",
          "Mistaking fibrin in a crescent for immune deposits.",
          "Calling mesangial IgM in a diabetic 'diabetic nephropathy' without considering lupus."
        ],
        resources: [
          { label: "Arkana — IF pattern interpretation (education library)", url: "https://www.arkanalabs.com/education", kind: "Course", verified: "V" },
          { label: "PathologyOutlines — immunofluorescence patterns in renal disease", url: "https://www.pathologyoutlines.com", kind: "Atlas", verified: "D" },
          { label: "CAP — immunohistochemistry and IF validation guidelines", url: "https://www.cap.org", kind: "Standard", verified: "D" }
        ],
        figures: [
          { id: "ifgrid", caption: "A matrix of reactant × compartment. The diagnostic value of IF is in the cell of this matrix you land on, not in any single channel." }
        ]
      },
      {
        id: "M1U5",
        module: 1,
        title: "Electron microscopy: the third axis",
        minutes: 80,
        body: [
          "Electron microscopy resolves what light microscopy and immunofluorescence cannot: the precise location of a deposit within the capillary wall, the thickness and contour of the GBM, and the integrity of the podocyte. A biopsy is not complete for medical kidney disease without EM, because several entities — minimal change disease, thin basement membrane disease, Alport syndrome, and C3 glomerulopathy among them — are defined by their ultrastructural appearance.",
          "The normal GBM in adults is 300–400 nm thick, with a lamina densa sandwiched between a lamina rara interna and externa. The lamina densa is the electron-dense middle layer; the rarae are the electron-lucent layers where deposits appear. Foot processes are normally interdigitating and separated by slit diaphragms; effacement means the processes have flattened and lost their interdigitation. Endothelial fenestrae are normally abundant; their loss (endothelial swelling, fenestral effacement) indicates endothelial injury.",
          "Deposits are classified by location, and location is diagnosis. Subepithelial deposits sit between the GBM and the podocyte and produce the spikes of membranous nephropathy and the 'humps' of post-infectious glomerulonephritis. Subendothelial deposits sit between the endothelium and the GBM and are typical of lupus and of membranoproliferative injury. Mesangial deposits sit in the mesangial matrix and are typical of IgA nephropathy. Intramembranous deposits within the lamina densa define dense deposit disease. Subendothelial deposits with a 'villous' transformation of the GBM suggest transplant glomerulopathy.",
          "A disciplined EM report states GBM thickness, foot-process effacement (as a percentage), endothelial changes, deposit location and appearance, and tubular or interstitial findings. It should also state what was not seen, because absence is diagnostic: absent deposits with diffuse effacement supports minimal change disease; absent deposits with a thin GBM support thin basement membrane disease; absent deposits with a basket-weave GBM support Alport syndrome. The 'if EM' rule from the curriculum is simple — when light microscopy and IF disagree, believe EM."
        ],
        keyPoints: [
          "EM is not optional for medical kidney disease: minimal change, thin basement membrane, Alport, and C3G are ultrastructural diagnoses.",
          "Normal adult GBM: 300–400 nm; thin < 250 nm; thick > 450 nm.",
          "Deposit location = diagnosis: subepithelial (MN, post-infectious), subendothelial (lupus, MPGN), mesangial (IgA), intramembranous (DDD).",
          "Report GBM thickness, effacement percentage, deposit location, and what was absent.",
          "When LM and IF disagree, believe EM."
        ],
        traps: [
          "Calling thick GBM 'membranous' without seeing subepithelial deposits or spikes.",
          "Missing C3 glomerulopathy because the mesangial deposits were electron-dense but not immunoglobulin by IF.",
          "Diagnosing minimal change disease on EM alone without excluding the secondary causes of effacement."
        ],
        resources: [
          { label: "WebPathology — electron microscopy atlas", url: "https://www.webpathology.com", kind: "Atlas", verified: "D" },
          { label: "UniProt — GBM and podocyte proteins (NPHS1, NPHS2, COL4A3–5)", url: "https://www.uniprot.org", kind: "Tool", verified: "D" },
          { label: "Heptinstall's Pathology of the Kidney — EM chapters", kind: "Book", note: "Reference text; preview before purchase." }
        ],
        figures: [
          { id: "gbm", caption: "The capillary wall at ultrastructural resolution: endothelium, GBM laminae, and podocyte foot processes. Deposits are named by the layer they occupy." }
        ]
      }
    ]
  },
  {
    number: 2,
    quarter: 1,
    title: "The Nephrotic Core",
    blurb: "Minimal change disease, FSGS and its variants, membranous nephropathy in the antigen era, and the inherited podocytopathies.",
    units: [
      {
        id: "M2U1",
        module: 2,
        title: "Minimal change disease",
        minutes: 70,
        body: [
          "Minimal change disease is the prototype of a podocyte disease with no structural deposit. Light microscopy shows normal or nearly normal glomeruli, sometimes with mild mesangial matrix increase; immunofluorescence is negative; electron microscopy shows diffuse podocyte foot-process effacement with no deposits. The clinical picture is abrupt onset of heavy, selective proteinuria — albumin with little globulin — hypoalbuminaemia, oedema, and hyperlipidaemia, most often in a child but increasingly recognized in adults, especially in association with NSAIDs, lithium, and Hodgkin lymphoma.",
          "The mechanism is a circulating permeability factor acting on the slit diaphragm. This explains three clinical observations: the disease responds to steroids within weeks, it can recur immediately after transplantation, and it can be transferred by plasma exchange in some patients. The effacement is reversible; the glomerulus has no scar. A patient who relapses repeatedly may eventually develop secondary FSGS, which is why a biopsy in a long-standing case may show segmental sclerosis.",
          "The differential diagnosis is the differential of normal light microscopy with heavy proteinuria. Early membranous nephropathy can look normal on light microscopy and is excluded by IF and EM. Amyloidosis can look normal on H&E and is excluded by Congo red. FSGS can be missed on a single level and is excluded by examining multiple levels. Alport syndrome can present with proteinuria but has haematuria and a family history. In an adult with new nephrotic syndrome, minimal change disease is a diagnosis of exclusion after these entities have been excluded.",
          "Treatment is prednisone 1 mg/kg/day for 4–16 weeks in adults (or the paediatric regimen), with response expected in 4–8 weeks. Non-responders, frequent relapsers, and steroid-dependent patients move to second-line agents: cyclophosphamide, calcineurin inhibitors, rituximab, or mycophenolate. The biopsy is usually performed in adults before treatment and in children only if the presentation is atypical — haematuria, hypertension, low complement, or steroid resistance."
        ],
        keyPoints: [
          "MCD = normal LM, negative IF, diffuse effacement on EM, no deposits.",
          "Abrupt heavy selective proteinuria; responsive to steroids within weeks.",
          "Circulating permeability factor explains recurrence after transplant.",
          "Adults: biopsy first; exclude early MN, amyloid, FSGS, and Alport.",
          "Steroid-resistant disease should prompt a genetic and second-look review."
        ],
        traps: [
          "Calling a normal-appearing biopsy 'minimal change' without IF and EM — early membranous looks the same on H&E.",
          "Missing segmental sclerosis because only one level was examined.",
          "Treating adult nephrotic syndrome empirically without a biopsy and delaying a diagnosis of membranous or amyloid."
        ],
        resources: [
          { label: "KDIGO 2021 Glomerular Diseases guideline", url: "https://kdigo.org/guidelines/gd", kind: "Guideline", verified: "V" },
          { label: "KDIGO guideline index", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "Arkana — nephrotic syndrome case reviews", url: "https://www.arkanalabs.com/education", kind: "Course", verified: "V" }
        ],
        figures: [
          { id: "podocyte", caption: "Foot-process effacement: normal interdigitating processes on the left, flattened fused processes on the right. This is the whole lesion of minimal change disease." }
        ]
      },
      {
        id: "M2U2",
        module: 2,
        title: "FSGS and its variants",
        minutes: 90,
        body: [
          "Focal segmental glomerulosclerosis is a pattern, not a single disease. 'Focal' means some glomeruli are involved; 'segmental' means only part of each involved glomerulus. The Columbia classification divides FSGS into five pathologic variants — tip, cellular, collapsing, perihilar, and not otherwise specified (NOS) — plus a category for secondary causes. The variants are not merely descriptive: collapsing FSGS carries a poor prognosis and a specific association with HIV, pamidronate, and APOL1 risk variants; tip lesion has a better prognosis and a response profile closer to minimal change disease.",
          "The pathogenesis is podocyte depletion. Once a podocyte is lost it cannot be replaced from the parietal epithelium in sufficient number, the segment becomes denuded, and the denuded segment adheres to Bowman's capsule. That adhesion is the segmental lesion, and it is self-perpetuating: the adhesion allows plasma proteins into the interstitium, which drives inflammation and further sclerosis. This is why FSGS progresses even after the initial insult is removed.",
          "Primary (idiopathic) FSGS is a circulating-permeability-factor disease like minimal change disease, presents with abrupt nephrotic syndrome, and is treated with immunosuppression. Secondary FSGS is adaptive: it results from reduced nephron mass, obesity, hypertension, or chronic hypoxia, and it progresses slowly without heavy proteinuria; treatment is of the underlying driver, not immunosuppression. Genetic FSGS involves podocyte or slit-diaphragm proteins — NPHS1 (nephrin), NPHS2 (podocin), TRPC6, INF2, ACTN4, and others — and often presents with steroid resistance and a family history.",
          "APOL1-associated nephropathy deserves separate mention. Two coding variants (G1 and G2) in the APOL1 gene, common in people of West and Central African ancestry, confer a markedly increased risk of FSGS, HIV-associated nephropathy, and hypertension-attributed kidney disease in a recessive manner. The mechanism is likely a gain-of-function that speeds podocyte injury. Recognition matters clinically: APOL1-associated disease is more often collapsing, more often steroid-resistant, and more likely to recur in a transplant."
        ],
        keyPoints: [
          "Five Columbia variants: tip, cellular, collapsing, perihilar, NOS.",
          "Primary FSGS is immune/circulating; secondary is adaptive; genetic is podocyte-protein driven.",
          "Podocyte loss is irreversible — segmental adhesion is self-perpetuating.",
          "APOL1 G1/G2 variants raise risk of collapsing FSGS and HIVAN.",
          "Examine every glomerulus at multiple levels; a missed segmental lesion changes management."
        ],
        traps: [
          "Diagnosing 'FSGS' on a biopsy with only one or two glomeruli and no juxtamedullary sampling.",
          "Treating adaptive secondary FSGS with immunosuppression.",
          "Missing collapsing FSGS because the glomeruli were read as 'severe tubular injury' on low power."
        ],
        resources: [
          { label: "KDIGO 2021 Glomerular Diseases — FSGS chapter", url: "https://kdigo.org/guidelines/gd", kind: "Guideline", verified: "V" },
          { label: "Columbia classification — FSGS variants (review)", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "Human Protein Atlas — APOL1 and podocyte markers", url: "https://www.proteinatlas.org", kind: "Tool", verified: "D" }
        ],
        figures: [
          { id: "fsgs", caption: "Segmental lesion anatomy: a denuded capillary loop adherent to Bowman's capsule, with hyalinosis and lipid in the sclerotic segment." }
        ]
      },
      {
        id: "M2U3",
        module: 2,
        title: "Membranous nephropathy and the antigen era",
        minutes: 90,
        body: [
          "Membranous nephropathy is defined by subepithelial immune deposits along the outside of the GBM, with thickening, spike formation, and a 'fuchsinophilic' appearance on trichrome. Light microscopy shows rigid, thickened capillary walls; silver stain shows spikes between the deposits, giving the classic 'comb teeth' appearance; immunofluorescence shows granular capillary-wall IgG and C3; electron microscopy shows subepithelial electron-dense deposits with effaced overlying foot processes. The Ehrenreich–Churg staging (I–IV) describes the evolution from small deposits to incorporated, rarefied deposits, and correlates only loosely with prognosis.",
          "The antigen era changed the disease. Roughly 70–80 percent of primary membranous nephropathy is associated with autoantibodies to the phospholipase A2 receptor (PLA2R), a podocyte transmembrane protein; a further subset has antibodies to thrombospondin type-1 domain-containing 7A (THSD7A). These antibodies are deposited in situ — they bind the podocyte antigen and form immune complexes on the outside of the GBM — rather than depositing as circulating complexes. This in-situ mechanism explains why the deposits are subepithelial and why the antigen is podocyte-derived.",
          "A second wave of antigens expanded the differential. NELL1 is associated with membranous nephropathy linked to NSAIDs, mercury, and some malignancies; EXT1/EXT2 with autoimmune disease; Sema3B with a podocyte-derived antigen; and PCDH7, HTRA1, and NCAM1 with further subsets. The practical consequence is that a membranous biopsy should prompt a search for a cause: review medications, screen for malignancy (especially in older patients and in NELL1-associated disease), check hepatitis B, syphilis, and thyroid disease, and consider lupus. Secondary membranous nephropathy is treated by treating the cause.",
          "Treatment follows risk. Patients with low risk (proteinuria < 3.5 g/day, stable eGFR) receive supportive care with renin–angiotensin blockade. Those at moderate or high risk receive rituximab or cyclophosphamide plus steroids; calcineurin inhibitors are an alternative. The KDIGO 2021 guideline recommends risk stratification using proteinuria, eGFR slope, and PLA2R antibody titre. A kidney biopsy is indicated in most adults with nephrotic syndrome because membranous is common, treatable, and easily confused with other causes of nephrotic syndrome."
        ],
        keyPoints: [
          "MN = subepithelial deposits, granular IgG/C3, spikes on silver.",
          "PLA2R accounts for 70–80% of primary MN; THSD7A is a second antigen.",
          "In-situ immune complex formation on the podocyte explains the subepithelial location.",
          "NELL1, EXT1/2, Sema3B expand the antigen map and point to drug or malignant causes.",
          "Risk-stratify with proteinuria, eGFR slope, and PLA2R titre before choosing immunosuppression."
        ],
        traps: [
          "Diagnosing MN on H&E thickening without IF or silver spikes.",
          "Forgetting to screen for malignancy and drugs in NELL1-associated disease.",
          "Using Ehrenreich–Churg stage as a prognostic marker on its own."
        ],
        resources: [
          { label: "Beck et al. 2009 — PLA2R as the target antigen (NEJM)", url: "https://pubmed.ncbi.nlm.nih.gov/19571279/", kind: "Paper", verified: "V" },
          { label: "Ronco et al. 2021 — membranous nephropathy review", url: "https://pubmed.ncbi.nlm.nih.gov/34593809/", kind: "Paper", verified: "V" },
          { label: "van de Logt et al. 2019 — anti-PLA2R and clinical outcome", url: "https://pubmed.ncbi.nlm.nih.gov/31611068/", kind: "Paper", verified: "V" },
          { label: "KDIGO 2021 Glomerular Diseases guideline", url: "https://kdigo.org/guidelines/gd", kind: "Guideline", verified: "V" }
        ],
        figures: [
          { id: "mn", caption: "Membranous nephropathy: subepithelial deposits (red) between the GBM and the podocyte, with silver spikes rising between them." }
        ]
      },
      {
        id: "M2U4",
        module: 2,
        title: "Inherited podocytopathies",
        minutes: 65,
        body: [
          "A growing list of inherited podocyte disorders causes steroid-resistant nephrotic syndrome, often in children but increasingly recognized in adults. The best characterized are NPHS1 (nephrin), which causes congenital nephrotic syndrome of the Finnish type; NPHS2 (podocin), which causes autosomal recessive familial FSGS with early onset; TRPC6, which causes autosomal dominant FSGS with a later onset; INF2, which causes autosomal dominant FSGS sometimes with Charcot–Marie–Tooth neuropathy; ACTN4, which causes a dominant FSGS with variable progression; and COL4A3–5, which causes Alport syndrome (with haematuria, hearing loss, and eye abnormalities) or thin basement membrane disease.",
          "The clinical clues to a genetic cause are a family history of kidney disease, onset in childhood or adolescence, steroid resistance, absence of the usual triggers, and syndromic features such as hearing loss, lenticonus, or neurological signs. Alport syndrome is X-linked in about 85 percent of cases (COL4A5), with autosomal recessive and dominant forms; its GBM shows a lamellated, basket-weave appearance on EM, alternating thinning and thickening.",
          "Thin basement membrane disease, once called benign familial haematuria, is characterized by a GBM thinner than 250 nm, persistent microscopic haematuria, minimal proteinuria, and a benign course. It is usually caused by heterozygous COL4A3 or COL4A4 variants. Distinguishing it from Alport matters because Alport progresses to renal failure and carries a risk of anti-GBM disease after transplantation, whereas thin basement membrane disease usually does not.",
          "Genetic testing is now part of the standard workup of steroid-resistant nephrotic syndrome and of familial FSGS. The results change management: immunosuppression is avoided in genetic disease, family screening is offered, transplant counselling changes (risk of recurrence is higher in some genetic FSGS but low in Alport), and in some cases targeted therapy exists. The biopsy in genetic disease may be subtle or normal early, so a normal biopsy in a child with nephrotic syndrome does not exclude a genetic cause."
        ],
        keyPoints: [
          "NPHS1, NPHS2, TRPC6, INF2, ACTN4, COL4A3–5 are the core inherited podocyte genes.",
          "Suspect genetic disease with family history, childhood onset, steroid resistance, or syndromic features.",
          "Alport: X-linked in 85%, basket-weave GBM, hearing and eye involvement, anti-GBM risk post-transplant.",
          "Thin basement membrane disease: GBM < 250 nm, benign course, usually COL4A3/4 heterozygous.",
          "A normal biopsy does not exclude a genetic podocytopathy."
        ],
        traps: [
          "Treating genetic FSGS with prolonged immunosuppression.",
          "Confusing thin basement membrane disease with Alport on a single EM measurement.",
          "Missing Alport in a patient with isolated haematuria and no family history."
        ],
        resources: [
          { label: "UniProt — NPHS1, NPHS2, COL4A3–5 gene pages", url: "https://www.uniprot.org", kind: "Tool", verified: "D" },
          { label: "PubMed — inherited podocytopathy reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "KDIGO 2021 Glomerular Diseases — genetic FSGS", url: "https://kdigo.org/guidelines/gd", kind: "Guideline", verified: "V" }
        ]
      }
    ]
  },
  {
    number: 3,
    quarter: 1,
    title: "Diabetes, Vessels, and the First Gate",
    blurb: "Diabetic kidney disease, hypertensive and vascular injury, thrombotic microangiopathy, and clinical correlation — then Gate Q1.",
    units: [
      {
        id: "M3U1",
        module: 3,
        title: "Diabetic kidney disease",
        minutes: 85,
        body: [
          "Diabetic kidney disease is the most common cause of end-stage renal disease worldwide and the most common biopsy finding in a patient with nephrotic-range proteinuria. The classic lesions are mesangial matrix expansion (diffuse or nodular), thickening of the GBM, and hyalinosis of both afferent and efferent arterioles. The efferent arteriolar hyalinosis is nearly specific to diabetes; the afferent is also involved, but the efferent is what separates diabetes from hypertensive hyalinosis, which affects the afferent arteriole predominantly.",
          "Kimmelstiel–Wilson nodules are laminated, eosinophilic, PAS-positive mesangial nodules with a peripheral rim of nuclei. They are pathognomonic of diabetic nephropathy in the right setting, but they have mimics. Amyloid deposits are amorphous, Congo red positive, and apple-green birefringent; light-chain deposition disease deposits are powdery, kappa- or lambda-restricted by IF, and dot-like on EM; fibrillary glomerulopathy shows randomly arranged fibrils. The nodule that does not stain for a monoclonal protein or amyloid is diabetic until proven otherwise.",
          "The Tervaert classification grades diabetic glomerulopathy from class I (isolated GBM thickening) through class IIa/IIb (mild or severe mesangial expansion) and class III (nodular sclerosis) to class IV (advanced global glomerulosclerosis). The class correlates with renal outcome but is not a staging system for treatment. More useful is the 'diabetic nephropathy lesion' versus 'diabetic kidney disease without diabetic glomerulopathy' distinction: a substantial minority of patients with diabetes and proteinuria have non-diabetic kidney disease, and biopsy changes management in a meaningful proportion.",
          "A biopsy is considered when the course is atypical: abrupt onset of nephrotic syndrome, rapid decline in eGFR, absence of retinopathy, presence of haematuria, or duration of diabetes under five years. The immunofluorescence in diabetic nephropathy may show linear IgG along the GBM — a non-specific adsorption phenomenon, not anti-GBM disease — and this is a classic trap. Strong IgG with C3 or C1q in a granular pattern suggests a second disease."
        ],
        keyPoints: [
          "Efferent arteriolar hyalinosis is nearly specific to diabetes; afferent predominance suggests hypertension.",
          "Kimmelstiel–Wilson nodules require exclusion of amyloid and light-chain deposition disease.",
          "Tervaert classes I–IV describe lesions, not treatment stages.",
          "Linear IgG on IF is a non-specific adsorption pattern in diabetes, not anti-GBM.",
          "Biopsy when the course is atypical — abrupt nephrotic syndrome, rapid decline, no retinopathy, haematuria."
        ],
        traps: [
          "Calling every nodular mesangial lesion diabetic without Congo red and kappa/lambda.",
          "Mistaking linear IgG in diabetes for anti-GBM disease.",
          "Attributing a rapid decline in a diabetic to diabetes without excluding a second glomerular disease."
        ],
        resources: [
          { label: "KDIGO 2024 Diabetes Management in CKD", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "Tervaert et al. — pathologic classification of diabetic nephropathy", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "Human Protein Atlas — diabetic kidney disease expression", url: "https://www.proteinatlas.org", kind: "Tool", verified: "D" }
        ],
        figures: [
          { id: "dkd", caption: "Diabetic glomerulopathy: diffuse and nodular mesangial expansion with hyalinotic arterioles. The nodule is PAS-positive and laminated." }
        ]
      },
      {
        id: "M3U2",
        module: 3,
        title: "Vascular disease and hypertensive nephrosclerosis",
        minutes: 70,
        body: [
          "The kidney is a vascular organ, and the vessels should be read before the glomeruli. Hypertensive nephrosclerosis shows intimal fibrosis and hyalinosis of interlobular arteries and arterioles, with medial hypertrophy and narrowing of the lumen; the glomeruli show ischemic wrinkling and periglomerular fibrosis, and the tubulointerstitium shows patchy atrophy and fibrosis. The characteristic lesion is the 'onion-skin' of malignant hypertension — laminated fibrosis and myxoid change in the arteriolar wall — which must be distinguished from the onion-skin of scleroderma renal crisis and from transplant vascular injury.",
          "Arterionephrosclerosis is diagnosed on a balance of evidence: the presence of arteriolar hyalinosis and intimal fibrosis, the absence of immune deposits, and the clinical context of long-standing hypertension. It is a clinicopathological diagnosis, not a purely morphological one, because similar vascular changes appear in diabetes, in chronic thrombotic microangiopathy, and in chronic allograft nephropathy. The glomerular lesion of hypertension is ischemic collapse rather than inflammatory proliferation.",
          "Atheroembolic disease produces a different picture: cholesterol clefts within arterioles and glomerular capillaries, with an inflammatory reaction and often eosinophilia. It is a complication of atherosclerotic disease and of invasive vascular procedures. The clefts are birefringent under polarized light and are missed on routine stains unless they are sought. Ischaemic nephropathy from renal artery stenosis produces asymmetric, patchy atrophy with small, sclerotic glomeruli and is usually diagnosed by imaging rather than biopsy.",
          "The vascular-first reading habit is worth adopting as a discipline. On every biopsy, before reading the glomeruli, state: the caliber and wall thickness of the interlobular arteries, the presence of hyalinosis or onion-skin change, the presence of cholesterol clefts, and the relationship between vascular lesions and the pattern of tubular atrophy. Vascular disease explains many biopsies that would otherwise be read as 'nonspecific chronic change'."
        ],
        keyPoints: [
          "Read vessels first: arteriolar hyalinosis, intimal fibrosis, onion-skin, cholesterol clefts.",
          "Onion-skin = malignant hypertension, scleroderma crisis, or thrombotic microangiopathy.",
          "Ischemic glomeruli are small and wrinkled, not inflamed.",
          "Atheroemboli are birefringent cholesterol clefts, often missed without polarized light.",
          "Hypertensive nephrosclerosis is a clinicopathological diagnosis."
        ],
        traps: [
          "Reading a biopsy with severe vascular change as 'chronic tubulointerstitial nephritis' without naming the vessel.",
          "Missing atheroemboli because polarized light was not used.",
          "Attributing all ischemic change to hypertension in a patient with a cardiac procedure."
        ],
        resources: [
          { label: "KDIGO — blood pressure and CKD guidelines", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "WebPathology — vascular and hypertensive renal lesions", url: "https://www.webpathology.com", kind: "Atlas", verified: "D" }
        ],
        figures: [
          { id: "vascular", caption: "Vascular lesions: intimal fibrosis, arteriolar hyalinosis, and the laminated onion-skin of malignant hypertension." }
        ]
      },
      {
        id: "M3U3",
        module: 3,
        title: "Thrombotic microangiopathy",
        minutes: 85,
        body: [
          "Thrombotic microangiopathy is a pattern of endothelial injury, not a single disease. The light microscopic hallmarks are endothelial swelling and detachment, with narrowing of capillary lumina; mesangiolysis with loss of mesangial integrity; fibrin thrombi within capillary loops and arterioles; and, in chronic disease, double contours of the GBM from endothelial injury and new basement membrane formation. The immunofluorescence is typically negative or shows only fibrin in thrombi, and electron microscopy shows endothelial swelling with widening of the subendothelial space and loss of fenestrae.",
          "The differential is broad. Complement-mediated aHUS is caused by loss of regulation of the alternative pathway, often from mutations in CFH, CFI, CFB, C3, or from autoantibodies to factor H; it is treated with complement blockade (eculizumab or ravulizumab). Shiga-toxin-associated HUS follows diarrhoeal infection with E. coli O157:H7 and is managed supportively. Drug-induced TMA is associated with calcineurin inhibitors, VEGF inhibitors, and others. Malignant hypertension, pregnancy-associated TMA (HELLP, pre-eclampsia), autoimmune disease, and disseminated intravascular coagulation complete the list.",
          "In a biopsy, the pattern is the same regardless of cause, which is why the report should describe the lesion and list the possibilities rather than assert a single aetiology. Features that favour a particular cause include the distribution of thrombi (glomerular in aHUS, arteriolar in malignant hypertension), the presence of arteriolar onion-skin, and the clinical context. The finding of 'double contours' in a patient with anaemia, thrombocytopenia, and a raised LDH is TMA until proven otherwise.",
          "Transplant pathology adds a specific TMA: calcineurin inhibitor toxicity can produce a TMA-like lesion, and recurrent aHUS in the allograft can be indistinguishable from acute rejection. The distinction matters because the treatments are opposite — reduction of the calcineurin inhibitor versus complement blockade or intensification of immunosuppression. A high index of suspicion and a low threshold for repeating the biopsy are required."
        ],
        keyPoints: [
          "TMA is a pattern of endothelial injury with fibrin thrombi, mesangiolysis, and double contours.",
          "IF is typically negative except fibrin in thrombi; EM shows subendothelial widening.",
          "Causes: complement-mediated aHUS, Shiga toxin, drugs, malignant hypertension, pregnancy, DIC.",
          "Distribution of thrombi and arteriolar onion-skin help discriminate causes.",
          "In transplant, CNI toxicity versus recurrent aHUS versus rejection is the critical distinction."
        ],
        traps: [
          "Diagnosing 'TMA' as a single entity rather than a pattern requiring a cause.",
          "Missing the lesion because the biopsy was read only for glomerulonephritis.",
          "Interpreting fibrin thrombi as immune deposits on IF."
        ],
        resources: [
          { label: "KDIGO — CKD and TMA-related guidance", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "PubMed — complement-mediated TMA reviews", url: "https://pubmed.ncbi.nlm.nih.gov/", kind: "Paper", verified: "D" },
          { label: "UniProt — CFH, CFI, CFB, C3 gene pages", url: "https://www.uniprot.org", kind: "Tool", verified: "D" }
        ],
        figures: [
          { id: "tma", caption: "TMA: endothelial swelling, narrowed lumina, mesangiolysis, and double contours from new basement membrane formation." }
        ]
      },
      {
        id: "M3U4",
        module: 3,
        title: "Clinical correlation, CKD staging, and Gate Q1",
        minutes: 75,
        body: [
          "A renal biopsy is one half of a conversation. The other half is the clinical data: serum creatinine and eGFR, urine protein quantification, urine microscopy, complement levels, serologies (ANA, anti-dsDNA, ANCA, anti-GBM, PLA2R), and the patient's age, sex, and medication list. The most useful single habit is to read the biopsy with the clinical question written at the top of the page. A biopsy without a clinical question tends to become a description; a biopsy with a question becomes a diagnosis.",
          "CKD staging uses the eGFR category (G1–G5) and the albuminuria category (A1–A3). G1 is eGFR ≥ 90, G2 60–89, G3a 45–59, G3b 30–44, G4 15–29, and G5 < 15 mL/min/1.73 m². A1 is an albumin-to-creatinine ratio < 30 mg/g, A2 30–300, and A3 > 300 mg/g. The combination, not the eGFR alone, predicts risk. A patient with eGFR 75 and ACR 800 is at higher risk than a patient with eGFR 55 and ACR 20.",
          "The proteinuria quantification matters because the differential is different at different levels. Nephrotic-range proteinuria (> 3.5 g/day) points to a podocyte disease — minimal change, FSGS, membranous, or diabetic nephropathy. Sub-nephrotic proteinuria with haematuria points to a proliferative or mesangial disease — IgA nephropathy, lupus, post-infectious GN. Nephritic syndrome with low complement points to post-infectious GN, membranoproliferative GN, or lupus. Low complement with normal immunoglobulin suggests C3 glomerulopathy.",
          "Gate Q1 is the first examination of the curriculum: six synthetic cases, closed book, 80 percent to pass, covering biopsy fundamentals, the nephrotic core, diabetes, vascular disease, and TMA. The cases are constructed from sources other than the study notes, and each requires a three-line answer — pattern, most likely diagnosis, and the single discriminating test. The purpose of the gate is not to grade but to find the gaps; the first gate is expected to fail in most learners, and the repair plan that follows is the point."
        ],
        keyPoints: [
          "Write the clinical question at the top of every biopsy report.",
          "CKD staging combines eGFR category (G1–G5) with albuminuria category (A1–A3).",
          "Nephrotic-range proteinuria points to a podocyte disease; nephritic syndrome with low C3 points to post-infectious, MPGN, or lupus.",
          "Gate Q1: six synthetic cases, 80% bar, closed book, pattern → diagnosis → discriminating test.",
          "A failed gate is information; the repair plan is the deliverable."
        ],
        traps: [
          "Reporting a biopsy without the clinical question and therefore without a diagnosis.",
          "Using eGFR alone to stage CKD and ignoring albuminuria.",
          "Treating a low complement as a diagnosis rather than a branch point."
        ],
        resources: [
          { label: "KDIGO CKD guideline", url: "https://kdigo.org/guidelines/", kind: "Guideline", verified: "V" },
          { label: "NCBI Bookshelf — CKD evaluation", url: "https://www.ncbi.nlm.nih.gov/books/", kind: "Book", verified: "D" },
          { label: "ASN — clinical nephrology teaching resources", url: "https://www.asn-online.org", kind: "Course", verified: "D" }
        ]
      }
    ]
  }
];
