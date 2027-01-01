/** Challenge modalities: image-based diagnosis, immunofluorescence pattern matching,
 *  and a timed rapid-fire drill. Image questions use the licensed micrographs already
 *  stored locally in public/images; each answer names the source page. */

export interface ImageQuestion {
  id: string;
  image: string;        // /images/....jpg
  alt: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  source: string;
}

export interface PatternQuestion {
  id: string;
  pattern: string;
  options: string[];
  answer: number;
  explanation: string;
  source: string;
}

export const imageQuestions: ImageQuestion[] = [
  {
    id: "IMG-01", image: "/images/uthman-glomerulus-pas.jpg",
    alt: "Normal glomerulus, PAS stain",
    prompt: "This PAS-stained glomerulus is the reference image for 'within normal limits'. Which feature is the diagnostic anchor?",
    options: ["Open capillary loops with a thin basement membrane and delicate mesangium", "Segmental sclerosis involving the tip", "A fibrocellular crescent filling Bowman's space", "Double contours of the capillary wall"],
    answer: 0,
    explanation: "The normal glomerulus has open capillary loops, a thin GBM and a delicate mesangium. Sclerosis, crescents and double contours are all lesions, not normal findings.",
    source: "Ed Uthman, normal glomerulus PAS, CC BY 2.0 (Flickr)"
  },
  {
    id: "IMG-02", image: "/images/mn-if-em.jpg",
    alt: "Membranous nephropathy, immunofluorescence and electron microscopy",
    prompt: "The immunofluorescence shows granular capillary-wall staining and the electron micrograph shows subepithelial electron-dense deposits. What is the diagnosis?",
    options: ["Membranous nephropathy", "Minimal change disease", "IgA nephropathy", "Anti-GBM disease"],
    answer: 0,
    explanation: "Granular capillary-wall IgG with subepithelial electron-dense deposits is the defining lesion of membranous nephropathy. Minimal change has no deposits; IgAN is mesangial; anti-GBM is linear.",
    source: "Case report authors, PMC4421397 (open access)"
  },
  {
    id: "IMG-03", image: "/images/igan-pas-silver-if-em.jpg",
    alt: "IgA nephropathy: PAS, silver, IF and EM",
    prompt: "Mesangial hypercellularity on PAS, silver-stained segmental sclerosis, mesangial IgA on immunofluorescence and mesangial deposits on EM. Which diagnosis fits all four panels?",
    options: ["IgA nephropathy", "Membranous nephropathy", "Post-infectious glomerulonephritis", "Alport syndrome"],
    answer: 0,
    explanation: "Dominant mesangial IgA with mesangial deposits, segmental sclerosis and mesangial hypercellularity is IgA nephropathy. Post-infectious GN shows subepithelial 'humps' and low C3 with normal C4.",
    source: "Case report authors, PMC7449059 (open access)"
  },
  {
    id: "IMG-04", image: "/images/mpgn-light-if-em.jpg",
    alt: "Membranoproliferative pattern: silver, IF and EM",
    prompt: "A lobulated glomerulus with double contours on silver, granular capillary-wall and mesangial staining on IF, and subendothelial deposits on EM. Which pattern is this?",
    options: ["Membranoproliferative pattern", "Podocytopathy pattern", "Nodular sclerosing pattern", "Thrombotic microangiopathy pattern"],
    answer: 0,
    explanation: "Lobulation, double contours (tram-tracks) and subendothelial deposits define the membranoproliferative pattern. The differential is then driven by the IF reactant.",
    source: "Article authors, PMC4687465 (open access)"
  },
  {
    id: "IMG-05", image: "/images/ddd-multimodal.jpg",
    alt: "Dense deposit disease: trichrome, PAS, IF and EM",
    prompt: "Ribbony intramembranous positivity on trichrome and PAS, strong C3 with absent immunoglobulin on IF, and ribbon-like intramembranous deposits on EM. What is the diagnosis?",
    options: ["Dense deposit disease", "Membranous nephropathy", "Minimal change disease", "Focal segmental glomerulosclerosis"],
    answer: 0,
    explanation: "C3-dominant staining with ribbon-like intramembranous deposits is dense deposit disease, a subtype of C3 glomerulopathy. Membranous is IgG-dominant with subepithelial deposits.",
    source: "Article authors, PMC5934801 (open access)"
  },
  {
    id: "IMG-06", image: "/images/crescent-mechanisms.jpg",
    alt: "Crescentic GN: mechanism chart with immunostains",
    prompt: "The composite compares crescentic GN by immunostain pattern. Which diagnosis is defined by a pauci-immune pattern?",
    options: ["ANCA-associated vasculitis", "Anti-GBM disease", "Lupus nephritis", "C3 glomerulopathy"],
    answer: 0,
    explanation: "ANCA-associated vasculitis is pauci-immune: few or no immune deposits. Anti-GBM is linear IgG, lupus is full-house, and C3G is C3-dominant.",
    source: "Article authors, PMC7170443 (open access)"
  },
  {
    id: "IMG-07", image: "/images/alport-model-histology.jpg",
    alt: "Alport phenotype on histology, mouse model",
    prompt: "This H&E/PAS comparison from an Alport model shows progressive glomerulosclerosis, tubular injury and interstitial fibrosis. Which basement-membrane change underlies the human disease?",
    options: ["Defective type IV collagen with abnormal alpha-3, -4 or -5 chains", "Absent laminin beta-2", "Excess collagen III in the mesangium", "Loss of podocin from the slit diaphragm"],
    answer: 0,
    explanation: "Alport syndrome is a type IV collagen disorder: mutations in COL4A3, COL4A4 or COL4A5 produce a defective GBM with lamellation, thinning and eventual sclerosis.",
    source: "Article authors, PMC4040157 (open access)"
  },
  {
    id: "IMG-08", image: "/images/ccrcc-histology.jpg",
    alt: "Clear cell renal cell carcinoma on H&E",
    prompt: "Optically clear cytoplasm, delicate 'chicken-wire' vasculature and a rhabdoid component. What is the diagnosis?",
    options: ["Clear cell renal cell carcinoma", "Chromophobe renal cell carcinoma", "Oncocytoma", "Papillary renal cell carcinoma"],
    answer: 0,
    explanation: "Clear cytoplasm with a delicate vascular network is classic clear cell RCC; the rhabdoid component is a sign of intra-tumoural heterogeneity. Chromophobe has plant-like borders and perinuclear halos.",
    source: "Article authors, PMC4556533 (open access)"
  },
  {
    id: "IMG-09", image: "/images/chromophobe-histology.jpg",
    alt: "Chromophobe renal cell carcinoma on H&E",
    prompt: "Solid nests of polygonal cells with distinct plant-like cell borders, perinuclear halos and wrinkled nuclei. Which tumour is this?",
    options: ["Chromophobe renal cell carcinoma", "Clear cell renal cell carcinoma", "Oncocytoma", "Collecting duct carcinoma"],
    answer: 0,
    explanation: "Plant-like cell borders, perinuclear halos and wrinkled nuclei are the chromophobe RCC signature. Oncocytoma has round nuclei and a central scar; clear cell has clear cytoplasm and chicken-wire vessels.",
    source: "Case report authors, PMC6509966 (open access)"
  },
  {
    id: "IMG-10", image: "/images/bk-nephropathy-biopsies.jpg",
    alt: "BK polyomavirus nephropathy: staged allograft biopsies",
    prompt: "Stage B shows viral nuclear change in tubular epithelium (SV40-positive) with interstitial inflammation; stage C shows scarring. What is the diagnosis?",
    options: ["BK polyomavirus nephropathy", "Acute T-cell-mediated rejection", "Antibody-mediated rejection", "Cyclosporine toxicity"],
    answer: 0,
    explanation: "Viral nuclear change with SV40 positivity and interstitial inflammation is BK polyomavirus nephropathy. The stage reflects the balance of viral replication, inflammation and scarring.",
    source: "Case report authors, PMC5442665 (open access)"
  }
];

export const patternQuestions: PatternQuestion[] = [
  {
    id: "PAT-01", pattern: "Linear IgG along the glomerular basement membrane",
    options: ["Anti-GBM disease", "Membranous nephropathy", "IgA nephropathy", "Lupus nephritis"],
    answer: 0,
    explanation: "Linear IgG reflects antibodies bound to the alpha-3 chain of type IV collagen, the basis of anti-GBM disease.",
    source: "KDIGO 2021 Glomerular Diseases (archived PDF)"
  },
  {
    id: "PAT-02", pattern: "Granular IgG along the capillary wall with subepithelial deposits",
    options: ["Membranous nephropathy", "Minimal change disease", "Anti-GBM disease", "C3 glomerulopathy"],
    answer: 0,
    explanation: "Granular capillary-wall IgG with subepithelial deposits is membranous nephropathy. PLA2R is the target antigen in most primary cases.",
    source: "Beck et al., NEJM 2009 (archived full text)"
  },
  {
    id: "PAT-03", pattern: "Mesangial IgA with C3 and absent C1q",
    options: ["IgA nephropathy", "Lupus nephritis", "Membranous nephropathy", "Post-infectious glomerulonephritis"],
    answer: 0,
    explanation: "Dominant or co-dominant mesangial IgA with C3 and absent C1q is IgA nephropathy. Lupus is full-house and post-infectious GN shows subepithelial humps.",
    source: "KDIGO 2025 IgAN/IgAV Guideline (archived PDF)"
  },
  {
    id: "PAT-04", pattern: "Full-house staining of IgG, IgA, IgM, C3 and C1q",
    options: ["Lupus nephritis", "IgA nephropathy", "Anti-GBM disease", "Minimal change disease"],
    answer: 0,
    explanation: "Full-house staining is the immunofluorescence signature of lupus nephritis, reflecting broad autoantibody production.",
    source: "KDIGO 2024 Lupus Nephritis Guideline (archived PDF)"
  },
  {
    id: "PAT-05", pattern: "Dominant C3 with absent or scanty immunoglobulin",
    options: ["C3 glomerulopathy", "Membranous nephropathy", "Anti-GBM disease", "Lupus nephritis"],
    answer: 0,
    explanation: "C3-dominant staining with scanty or absent immunoglobulin defines C3 glomerulopathy, a disease process rather than a morphologic label.",
    source: "Pickering et al., C3 glomerulopathy consensus (archived full text)"
  },
  {
    id: "PAT-06", pattern: "Few or no immune deposits in a crescentic glomerulus",
    options: ["ANCA-associated vasculitis", "Anti-GBM disease", "Lupus nephritis", "C3 glomerulopathy"],
    answer: 0,
    explanation: "A pauci-immune crescentic pattern points to ANCA-associated vasculitis. Anti-GBM is linear, lupus is full-house, C3G is C3-dominant.",
    source: "Jennette et al., Chapel Hill Consensus 2012 (archived full text)"
  },
  {
    id: "PAT-07", pattern: "Linear albumin along the GBM and tubular basement membranes",
    options: ["Diabetic nephropathy", "Membranous nephropathy", "Minimal change disease", "IgA nephropathy"],
    answer: 0,
    explanation: "Linear albumin and IgG along the GBM and tubular basement membranes reflects non-immunologic protein trapping in diabetic nephropathy, not anti-GBM disease.",
    source: "KDIGO 2021 Glomerular Diseases (archived PDF)"
  },
  {
    id: "PAT-08", pattern: "Granular C3 in the mesangium with subepithelial 'humps'",
    options: ["Post-infectious glomerulonephritis", "Membranous nephropathy", "Anti-GBM disease", "Alport syndrome"],
    answer: 0,
    explanation: "Subepithelial 'humps' with granular C3 and low C3/normal C4 are the pattern of post-infectious glomerulonephritis.",
    source: "KDIGO 2021 Glomerular Diseases (archived PDF)"
  }
];

export const externalPractice = [
  { title: "Arkana Laboratories — electron microscopy quiz", url: "https://www.arkanalabs.com/education/quizzes", note: "Image-based EM drills; email registration required." },
  { title: "Arkana Laboratories — immunofluorescence quiz", url: "https://www.arkanalabs.com/quiz/immunofluorescence-quiz", note: "IF patterns across glomeruli, tubulointerstitium and vessels." },
  { title: "PathologyOutlines — board review question bank", url: "https://www.pathologyoutlines.com/review-questions", note: "Board-style questions by subspecialty." },
  { title: "WebPath — renal pathology image quiz", url: "https://webpath.med.utah.edu/EXAM/IMGQUIZ/rnfrm.htm", note: "Classic unknowns with immediate feedback." },
  { title: "AJKD Atlas — clinical quiz", url: "https://ajkdblog.org/2015/08/31/atlas-clinical-quiz-1", note: "Biopsy-based clinical reasoning with a discussion." },
  { title: "ProProfs — renal pathology MCQs", url: "https://www.proprofs.com/quiz-school/story.php?title=renal-pathology-mcqs", note: "General renal pathology MCQ set." }
];
