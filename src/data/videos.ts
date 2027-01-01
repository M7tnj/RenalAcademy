/** Real lecture videos, embedded per unit and module.
 *  Every entry was verified live via YouTube oEmbed at the "checked" date.
 *  Embeds use the privacy-enhanced youtube-nocookie.com domain. */
export interface Lecture {
  id: string;        // YouTube video id
  title: string;     // verified title at check time
  channel: string;   // verified channel at check time
  module: number;
  unit: string | null; // null = shown across the whole module
  checked: string;   // YYYY-MM-DD
}

export const lectures: Lecture[] = [
  { id: "FufiSx-CjzA", title: "Histology and physiology of the Nephron [Urinary Histology Part 3 of 4]", channel: "DaVinci Academy", module: 1, unit: "M1U1", checked: "2026-12-30" },
  { id: "rwZIT_N75Bs", title: "Renal | Filtration, Reabsorption, and Secretion: Overview", channel: "Ninja Nerd", module: 1, unit: "M1U1", checked: "2026-12-30" },
  { id: "_ZZHfiM_pk0", title: "UF Health Pathology Laboratories Renal Specimen Collection and Handling Tutorial", channel: "UF Health", module: 1, unit: "M1U2", checked: "2026-12-30" },
  { id: "OyVUgoEl7T0", title: "Renal biopsy bedside to microscope and interpreting patterns of glomerular disease.Prof Wesam Ismail", channel: "Academy of Kidney Diseases and Transplantation", module: 1, unit: "M1U2", checked: "2026-12-30" },
  { id: "tyo-rhqBKaQ", title: "22. My approach to kidney biopsies – Dr Chitra Madiwale", channel: "The Royal College of Pathologists", module: 1, unit: "M1U2", checked: "2026-12-30" },
  { id: "BEH38JPWcfk", title: "Kidney Pathology Sample Processing - INTRO", channel: "Vanesa Bijol", module: 1, unit: "M1U3", checked: "2026-12-30" },
  { id: "knZe8ENNqCQ", title: "The Value of Electron Microscopy in Renal Pathology", channel: "GlomCon Foundation", module: 1, unit: "M1U5", checked: "2026-12-30" },
  { id: "5uyFIbtOh0k", title: "Transmission Electron Microscopy renal pathology", channel: "Biomedical Imaging Unit - Southampton", module: 1, unit: "M1U5", checked: "2026-12-30" },
  { id: "faCDZMg3zOQ", title: "Histology of the kidney", channel: "Sam Webster", module: 1, unit: null, checked: "2026-12-30" },
  { id: "7Z7aeBCQwTQ", title: "Renal | Kidney Anatomy Model", channel: "Ninja Nerd", module: 1, unit: null, checked: "2026-12-30" },
  { id: "JvcRbf0zD_Q", title: "Minimal Change Disease - Pathology mini tutorial", channel: "Pathology Mini Tutorials", module: 2, unit: "M2U1", checked: "2026-12-30" },
  { id: "va1dZW9OFtw", title: "Basics of Renal pathology : Minimal change disease and focal segmental glomerulosclerosis", channel: "Vivek Jha", module: 2, unit: "M2U1", checked: "2026-12-30" },
  { id: "1_AoUC2y_GA", title: "MCD vs. FSGS: Breakdown of Diagnostics and Clinical Course", channel: "NephCure", module: 2, unit: "M2U2", checked: "2026-12-30" },
  { id: "e0sTtMtH2tI", title: "Episode 3 - IgAN & FSGS Webinar Series: Pathophysiology & Diagnosis of FSGS", channel: "KDIGO", module: 2, unit: "M2U2", checked: "2026-12-30" },
  { id: "MPis6qMUJPM", title: "Basics of Renal Pathology : Membranous Nephropathy", channel: "Vivek Jha", module: 2, unit: "M2U3", checked: "2026-12-30" },
  { id: "NuUV-tEUgtw", title: "Membranous Glomerulonephritis | Renal Pathology | Osmosis", channel: "Being Medico", module: 2, unit: "M2U3", checked: "2026-12-30" },
  { id: "oTQof0j4bmY", title: "Detection of PLA2R and Other Antigens in Renal Biopsies as a cause of Primary Membranous Nephropathy", channel: "Euroimmun US", module: 2, unit: "M2U3", checked: "2026-12-30" },
  { id: "dAZOdt42LU4", title: "Membranous Nephropathy: Antibody-based diagnosis, prognosis, and disease monitoring", channel: "Euroimmun US", module: 2, unit: "M2U3", checked: "2026-12-30" },
  { id: "PeV3YcBigB0", title: "Membranous Nephropathy: Yesterday, Today, Tomorrow ft. Yonatan Peleg, MD", channel: "NUGoKidney", module: 2, unit: "M2U4", checked: "2026-12-30" },
  { id: "I1hoGGWx_Hk", title: "Nephrotic Syndrome", channel: "Ninja Nerd", module: 2, unit: null, checked: "2026-12-30" },
  { id: "CTg3IV89dK8", title: "Nephrotic Syndrome Explained Clearly", channel: "Rhesus Medicine", module: 2, unit: null, checked: "2026-12-30" },
  { id: "1nuSSsAnRVM", title: "Nephrotic Syndrome vs Nephritic Syndrome Explained (Nephritic vs Nephrotic)", channel: "MedCram - Medical Lectures Explained CLEARLY", module: 2, unit: null, checked: "2026-12-30" },
  { id: "CpQIcK-zetg", title: "Web Episode #015 - Renal Pathology Series - Diabetic Nephropathy (Dr. Gaut and Dr. Venkatachalam)", channel: "Washington University in St. Louis Nephrology Web Series", module: 3, unit: "M3U1", checked: "2026-12-30" },
  { id: "GDo05bYVzBI", title: "Diabetic Nephropathy: Pathogenesis", channel: "Dr. Yan Yu", module: 3, unit: "M3U1", checked: "2026-12-30" },
  { id: "sGt-Wxde_6Q", title: "Diabetic Nephropathy - Nephrotic Syndrome - Kidney Pathology", channel: "Medicosis Perfectionalis", module: 3, unit: "M3U1", checked: "2026-12-30" },
  { id: "F4Lt0AjMxEY", title: "Diabetic nephropathy - Mechanisms | Endocrine system diseases | NCLEX-RN | Khan Academy", channel: "khanacademymedicine", module: 3, unit: "M3U2", checked: "2026-12-30" },
  { id: "IfZppmI1rLs", title: "Diagnosis and Management of Thrombotic Microangiopathies – Jai Radhakrishnan, MD", channel: "NUGoKidney", module: 3, unit: "M3U3", checked: "2026-12-30" },
  { id: "zrFm0hAZk2A", title: "Thrombotic Microangiopathy (TMA) in Adults and Acute Kidney Injury - English Language - Dr. Gawad", channel: "NephroTube - Dr. Gawad", module: 3, unit: "M3U3", checked: "2026-12-30" },
  { id: "CGr8xYzRLo0", title: "Urinalysis | Clinical Medicine", channel: "Ninja Nerd", module: 3, unit: "M3U4", checked: "2026-12-30" },
  { id: "rBSkVgFABFo", title: "Interpretation of the Urinalysis (Part 3) - Microscopy and Summary", channel: "Strong Medicine", module: 3, unit: "M3U4", checked: "2026-12-30" },
  { id: "AULxC_hIt2s", title: "Episode 1 - IgAN & FSGS Series: Pathophysiology & Diagnosis of IgAN", channel: "KDIGO", module: 4, unit: "M4U1", checked: "2026-12-30" },
  { id: "V17f4sjRPFg", title: "MEST-C SCORING FOR IGA NEPHROPATHY SUMMARY", channel: "Dr Manoj Prabhakaran MD DM", module: 4, unit: "M4U1", checked: "2026-12-30" },
  { id: "zzQ_PZG1yBA", title: "Basics of Renal Pathology : IgA Nephropathy", channel: "Vivek Jha", module: 4, unit: "M4U1", checked: "2026-12-30" },
  { id: "LV3PCkEgjFU", title: "The Pathogenesis of IgA Nephropathy and Future Treatment Options. ft Dana Rizk, MD", channel: "NUGoKidney", module: 4, unit: "M4U1", checked: "2026-12-30" },
  { id: "yTmH87sS9D8", title: "KDIGO-ISN Webinar on Dissecting the Role of Complement in Glomerulonephritis", channel: "KDIGO", module: 4, unit: "M4U2", checked: "2026-12-30" },
  { id: "yNFyG5DWNJE", title: "C3 Glomerulopathy (C3G): Complement Pathways and Disease Pathophysiology", channel: "USTMA Consortium", module: 4, unit: "M4U2", checked: "2026-12-30" },
  { id: "6IZ_V4Ah298", title: "C3G (Complement 3 Glomerulopathy): What You Should Know", channel: "National Kidney Foundation", module: 4, unit: "M4U2", checked: "2026-12-30" },
  { id: "Fo6J__RgWA0", title: "C3 Glomerulopathy: The Promise of a targeted therapy with Prof. Carla Nester", channel: "Ottawa Nephrology", module: 4, unit: "M4U2", checked: "2026-12-30" },
  { id: "50-97mgqCtw", title: "Let’s Blow Glomerulopathy C3 Wide Open", channel: "GlomCon Foundation", module: 4, unit: "M4U3", checked: "2026-12-30" },
  { id: "2ZSjUi2GMrI", title: "VPGR: Renal Pathology Made Easy", channel: "ASCP", module: 4, unit: "M4U3", checked: "2026-12-30" },
  { id: "0hAn5I5p92I", title: "Acute Glomerulonephritis", channel: "Ninja Nerd Nursing", module: 4, unit: "M4U4", checked: "2026-12-30" },
  { id: "yKBOBR6Ly00", title: "Glomerular Diseases | Clinical Medicine", channel: "Ninja Nerd", module: 4, unit: null, checked: "2026-12-30" },
  { id: "wytTRDz8syo", title: "Nephritic Syndrome - classification, pathophysiology, treatment (RPGN, ANCA, Immune complex)", channel: "Armando Hasudungan", module: 4, unit: null, checked: "2026-12-30" },
  { id: "gkZXHxualZM", title: "Lupus Nephritis and Idiopathic Full House Glomerulonephritis", channel: "GlomCon Foundation", module: 5, unit: "M5U1", checked: "2026-12-30" },
  { id: "zo6OayQRSRQ", title: "The pathology of lupus nephritis (5 Mar 2021)", channel: "Renal Pathology Society RPS", module: 5, unit: "M5U1", checked: "2026-12-30" },
  { id: "fwgIsv5OL3o", title: "Lupus Nephritis Classification", channel: "Tutorials by Kristeen Barker", module: 5, unit: "M5U1", checked: "2026-12-30" },
  { id: "lJeiGEugjqc", title: "Basics of Renal Pathology : Lupus Nephritis", channel: "Vivek Jha", module: 5, unit: "M5U1", checked: "2026-12-30" },
  { id: "aVfDIwWEp6Q", title: "ANCA-Associated Vasculitis | MPA, GPA & EGPA | Pathology Made Simple", channel: "ilovepathology", module: 5, unit: "M5U2", checked: "2026-12-30" },
  { id: "N9nKVxe_rAU", title: "Renal vasculitis", channel: "Filière de santé FAI²R", module: 5, unit: "M5U2", checked: "2026-12-30" },
  { id: "XSS377g7kTE", title: "Rapidly Progressive Glomerulonephritis (RPGN) | Cresenteric | Nephritic Syndrome Subtypes", channel: "Medicosis Perfectionalis", module: 5, unit: "M5U2", checked: "2026-12-30" },
  { id: "CqSyj4cVZPE", title: "Histopathology Kidney--Rapidly progressive glomerulonephriti", channel: "WashingtonDeceit", module: 5, unit: "M5U2", checked: "2026-12-30" },
  { id: "JIALuNNwT34", title: "Anti-Glomerular Basement Membrane Glomerulonephritis - PWR (April 2019)", channel: "BC Renal", module: 5, unit: "M5U3", checked: "2026-12-30" },
  { id: "OIvYi7mqn6g", title: "Goodpasture Syndrome | Anti-Glomerular Basement Membrane (Anti-GBM) Antibody Disease | Nephrology", channel: "Medicosis Perfectionalis", module: 5, unit: "M5U3", checked: "2026-12-30" },
  { id: "NtdANBI1OMw", title: "Web Episode #010 - Renal Pathology Teaching Series, Introducing Lupus Nephritis", channel: "Washington University in St. Louis Nephrology Web Series", module: 5, unit: null, checked: "2026-12-30" },
  { id: "Fw8ajEkEhw4", title: "Understanding Acute Tubular Necrosis", channel: "Zero To Finals", module: 6, unit: "M6U1", checked: "2026-12-30" },
  { id: "1tTlEQlJ-NY", title: "Acute Interstitial Nephritis (AIN) | Causes, Pathophysiology, Symptoms, Diagnosis, Treatment", channel: "JJ Medicine", module: 6, unit: "M6U2", checked: "2026-12-30" },
  { id: "UH3rGvCEKrM", title: "Acute Interstitial Nephritis | AKI | Nephrology", channel: "Lecturio Medical", module: 6, unit: "M6U2", checked: "2026-12-30" },
  { id: "M5e5jGzQMHg", title: "Tubulointerstitial Nephritis & AKI (Part 1) | Sketchy Medical | USMLE Step 1", channel: "Sketchy Learning", module: 6, unit: "M6U2", checked: "2026-12-30" },
  { id: "i0HsPb6MjFk", title: "Urine casts (WBCs, RBCs, Waxy, Hyaline, Granular, Epithelial, Fatty)", channel: "Medicosis Perfectionalis", module: 6, unit: "M6U3", checked: "2026-12-30" },
  { id: "rBSkVgFABFo", title: "Interpretation of the Urinalysis (Part 3) - Microscopy and Summary", channel: "Strong Medicine", module: 6, unit: "M6U3", checked: "2026-12-30" },
  { id: "T4DTTCq6cqM", title: "Renal Amyloidosis with Q&A", channel: "Amyloidosis Support Groups", module: 6, unit: "M6U4", checked: "2026-12-30" },
  { id: "c8U32N9VtIc", title: "ARC TALKS Webinar: Kidney Disease Presentation in Amyloidosis", channel: "Amyloidosis Research Consortium (ARC)", module: 6, unit: "M6U4", checked: "2026-12-30" },
  { id: "nnt3WwLr-CQ", title: "Management of Kidney Failure in AL Amyloidosis", channel: "Amyloidosis Support Groups", module: 6, unit: "M6U5", checked: "2026-12-30" },
  { id: "4j_KfOdAvZY", title: "Tubulointerstitial Disease | Clinical Medicine", channel: "Ninja Nerd", module: 6, unit: null, checked: "2026-12-30" },
  { id: "cIUN8DI_CCQ", title: "A Diagnostic Approach to the many Subtypes of Renal Cell Carcinoma by Michelle S. Hirsch, M.D., Ph.D", channel: "Educational Symposia", module: 7, unit: "M7U2", checked: "2026-12-30" },
  { id: "Pc6apunjhL0", title: "A Dummies Guide to Diagnosis of 'Clear' Renal Tumors", channel: "Rajal B Shah, MD, Expert Urologic Pathology", module: 7, unit: "M7U2", checked: "2026-12-30" },
  { id: "3BRryDi21Ko", title: "A Dummies Guide to Diagnosis of Renal Tumors Using Pattern-Based Approach", channel: "Rajal B Shah, MD, Expert Urologic Pathology", module: 7, unit: "M7U2", checked: "2026-12-30" },
  { id: "Y5a0G-hH5-s", title: "Papillary Renal Cell Carcinoma - Pathology mini tutorial", channel: "Pathology Mini Tutorials", module: 7, unit: "M7U2", checked: "2026-12-30" },
  { id: "7GsD-dOikks", title: "CAP education session Kidney cancer Dr Trpkov 2018", channel: "Canadian Partnership Against Cancer", module: 7, unit: "M7U3", checked: "2026-12-30" },
  { id: "mokdxvFlPek", title: "Medical School Pathology: Pathophysiology of Renal Neoplasia", channel: "PathologyCentral", module: 7, unit: "M7U4", checked: "2026-12-30" },
  { id: "M0HR85VDiVA", title: "From VHL to SDHB: Inside Hereditary Kidney Cancer Syndromes", channel: "GU Oncology Now", module: 7, unit: "M7U5", checked: "2026-12-30" },
  { id: "Tvgx2xgasus", title: "Unmasking HLRCC: The Most Aggressive Hereditary Kidney Cancer", channel: "GU Oncology Now", module: 7, unit: "M7U5", checked: "2026-12-30" },
  { id: "QEdxZ9Tim4c", title: "Hereditary Kidney Cancer", channel: "Inherited Cancer Registry (ICARE)", module: 7, unit: "M7U5", checked: "2026-12-30" },
  { id: "Ncp8wMPRNuA", title: "Chromophobe RCC", channel: "CTisus", module: 7, unit: null, checked: "2026-12-30" },
  { id: "gmg1p2whtto", title: "Renal cell carcinoma - an Osmosis Preview", channel: "Osmosis from Elsevier", module: 7, unit: null, checked: "2026-12-30" },
  { id: "XpUijCAYIuQ", title: "EKITA video series: Reclassification of kidney transplant rejection", channel: "ESOTtransplant", module: 8, unit: "M8U1", checked: "2026-12-30" },
  { id: "R34JbJB4hlg", title: "Acute T-Cell Mediated Rejection | Banff & Beyond", channel: "Arkana Laboratories", module: 8, unit: "M8U2", checked: "2026-12-30" },
  { id: "_OuD83cQWLs", title: "2022 Banff Meeting:An Up-date on Allograft pathology and Transplant Diagnostic", channel: "Alberta Transplant Institute", module: 8, unit: "M8U3", checked: "2026-12-30" },
  { id: "xKUVjZw0MHs", title: "BK Polyomavirus-Associated Nephropathy", channel: "Project ECHO at Penn State", module: 8, unit: "M8U4", checked: "2026-12-30" },
  { id: "YRl8hi8bu0k", title: "Daniel Watford, MD, MPH - BK Polyoma Virus Nephropathy: Current Approaches and Future Directions", channel: "University of Washington Division of Nephrology", module: 8, unit: "M8U4", checked: "2026-12-30" },
  { id: "KlyfuemSNR4", title: "2. BK Virus 🦠 Polyomavirus, Nephropathy & Transplant Complications | USMLE & NEET-PG", channel: "Medsimplified AI", module: 8, unit: "M8U4", checked: "2026-12-30" },
  { id: "wkQtrmGSMKw", title: "Implementing the Second International Guidelines for BK Polyomavirus in Kidney Transplantation", channel: "ESOTtransplant", module: 8, unit: "M8U4", checked: "2026-12-30" },
  { id: "kFj5Sf-C-pI", title: "2/22/19: Chronic rejection after kidney transplantation: Is there hope?", channel: "UW Department of Medicine", module: 8, unit: "M8U5", checked: "2026-12-30" },
  { id: "EaaEYSH8VqA", title: "Renal Pathology Biopsy Conference - June 17, 2022", channel: "University of Washington Division of Nephrology", module: 9, unit: "M9U1", checked: "2026-12-30" },
  { id: "2ZSjUi2GMrI", title: "VPGR: Renal Pathology Made Easy", channel: "ASCP", module: 9, unit: "M9U1", checked: "2026-12-30" },
  { id: "2Cy6NH41SC4", title: "Renal Oncocytoma - Pathology mini tutorial", channel: "Pathology Mini Tutorials", module: 9, unit: "M9U2", checked: "2026-12-30" },
  { id: "Ncp8wMPRNuA", title: "Chromophobe RCC", channel: "CTisus", module: 9, unit: "M9U2", checked: "2026-12-30" },
  { id: "0BOkuR-xFYM", title: "Pathology Insights: Medical Kidney Pathology with Leal Herlitz, MD", channel: "Cleveland Clinic", module: 9, unit: "M9U4", checked: "2026-12-30" },
  { id: "VbvUtJ49HXc", title: "#PATHBOARDS Basic Kidney Pathology for Pathology Boards - Part 1", channel: "pathCast", module: 10, unit: "M10U1", checked: "2026-12-30" },
  { id: "EaaEYSH8VqA", title: "Renal Pathology Biopsy Conference - June 17, 2022", channel: "University of Washington Division of Nephrology", module: 10, unit: null, checked: "2026-12-30" },
  { id: "dhMm5uGLzG4", title: "Machine Learning for Pathology - Lecture 19 - MIT Deep Learning in the Life Sciences (Spring 2021)", channel: "Manolis Kellis", module: 11, unit: "M11U2", checked: "2026-12-30" },
  { id: "a6trHAknTBU", title: "The Evolution of Digital Pathology with Lee Cooper, PhD", channel: "Northwestern Univ. Feinberg School of Medicine", module: 11, unit: "M11U2", checked: "2026-12-30" },
  { id: "6NtuRwXqLVw", title: "Artificial Intelligence for Pathology | Andrew H. Beck || Harvard Radcliffe Institute", channel: "Harvard Radcliffe Institute", module: 11, unit: "M11U2", checked: "2026-12-30" },
  { id: "fVQIGU52K5k", title: "Computational Pathology in Practice: AI, Biomarkers and Molecular Insight - Miniseries Episode 5", channel: "Royal College of Pathologists of Australasia", module: 11, unit: null, checked: "2026-12-30" },
  { id: "0GtI28IDH_4", title: "#DIGITALPATH Agentic AI + Open Data: Democratizing Computational Pathology Research", channel: "pathCast", module: 11, unit: null, checked: "2026-12-30" },
  { id: "EaaEYSH8VqA", title: "Renal Pathology Biopsy Conference - June 17, 2022", channel: "University of Washington Division of Nephrology", module: 12, unit: "M12U1", checked: "2026-12-30" },
  { id: "e6KztuQXcDg", title: "Onconephrology Update", channel: "GlomCon Foundation", module: 12, unit: null, checked: "2026-12-30" },
  { id: "dhMm5uGLzG4", title: "Machine Learning for Pathology - Lecture 19 - MIT Deep Learning in the Life Sciences (Spring 2021)", channel: "Manolis Kellis", module: 12, unit: null, checked: "2026-12-30" },
];

export function lecturesForUnit(unitId: string, module: number): Lecture[] {
  const own = lectures.filter((l) => l.unit === unitId);
  if (own.length >= 2) return own;
  const wide = lectures.filter((l) => l.module === module && l.unit === null);
  const out = [...own];
  for (const w of wide) {
    if (out.length >= 4) break;
    if (!out.some((l) => l.id === w.id)) out.push(w);
  }
  return out;
}

export function lecturesForModule(module: number, cap = 6): Lecture[] {
  const own = lectures.filter((l) => l.module === module && l.unit !== null);
  const wide = lectures.filter((l) => l.module === module && l.unit === null);
  return [...wide, ...own].slice(0, cap);
}
