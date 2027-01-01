export interface LibraryItem {
  title: string;
  kind: "Guideline" | "Paper" | "Book" | "Atlas" | "Video" | "Course" | "Tool" | "Standard" | "Journal";
  tier: "Core" | "Depth" | "Research" | "Reference";
  url?: string;
  note: string;
  verified?: "V" | "P" | "D";
}

export const library: LibraryItem[] = [
  // --- Guidelines ---
  { title: "KDIGO guidelines index", kind: "Guideline", tier: "Core", url: "https://kdigo.org/guidelines/", note: "The hub for every operative nephrology guideline. Start here each quarter.", verified: "V" },
  { title: "KDIGO 2021 Glomerular Diseases", kind: "Guideline", tier: "Core", url: "https://kdigo.org/guidelines/gd", note: "The working standard for GN: definitions, workup, risk stratification, treatment.", verified: "V" },
  { title: "KDIGO 2024 Lupus Nephritis", kind: "Guideline", tier: "Core", url: "https://kdigo.org/guidelines/lupus-nephritis", note: "Current LN standard; multi-target therapy and new agents.", verified: "V" },
  { title: "KDIGO 2025 IgA Nephropathy / IgA Vasculitis", kind: "Guideline", tier: "Core", url: "https://kdigo.org/guidelines/iga-nephropathy", note: "MEST-C scoring and the current IgAN treatment algorithm.", verified: "V" },
  { title: "KDIGO 2025 ADPKD", kind: "Guideline", tier: "Core", url: "https://kdigo.org/guidelines/autosomal-dominant-polycystic-kidney-disease-adpkd", note: "Cystic disease standard.", verified: "V" },
  { title: "Banff Foundation — central repository", kind: "Guideline", tier: "Core", url: "https://banfffoundation.org/central-repository-for-banff-classification-resources-3", note: "Reference guide, tables, and images for transplant pathology.", verified: "V" },
  { title: "WHO Classification of Tumours Online", kind: "Atlas", tier: "Core", url: "https://tumourclassification.iarc.who.int", note: "Browse the WHO 2022 urinary and male genital tumour classification.", verified: "V" },

  // --- Anchor papers ---
  { title: "Beck et al. 2009 — M-type phospholipase A2 receptor as target antigen in membranous nephropathy (NEJM)", kind: "Paper", tier: "Core", url: "https://pubmed.ncbi.nlm.nih.gov/19571279/", note: "The paper that began the antigen era in membranous nephropathy.", verified: "V" },
  { title: "Ronco et al. 2021 — Membranous nephropathy review", kind: "Paper", tier: "Depth", url: "https://pubmed.ncbi.nlm.nih.gov/34593809/", note: "Antigen-era map of MN, with clinical correlations.", verified: "V" },
  { title: "van de Logt et al. 2019 — Anti-PLA2R antibodies and clinical outcome", kind: "Paper", tier: "Depth", url: "https://pubmed.ncbi.nlm.nih.gov/31611068/", note: "What anti-PLA2R titres do and do not predict.", verified: "V" },
  { title: "Pickering et al. 2013 — C3 glomerulopathy consensus report", kind: "Paper", tier: "Core", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3842953/", note: "The definition that replaced MPGN type II with C3G.", verified: "V" },
  { title: "Jennette et al. 2013 — Chapel Hill Consensus Conference nomenclature of vasculitides", kind: "Paper", tier: "Core", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4029362/", note: "Naming standard for ANCA-associated vasculitis.", verified: "P" },
  { title: "Roufosse et al. 2018 — Banff 2018 Reference Guide", kind: "Paper", tier: "Core", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7597974/", note: "The practical summary of the Banff 2017 classification.", verified: "V" },
  { title: "Naesens et al. — Banff 2022 Kidney Meeting Report", kind: "Paper", tier: "Core", url: "https://pubmed.ncbi.nlm.nih.gov/38032300/", note: "The classification-changing Banff 2022 report.", verified: "V" },
  { title: "Roufosse et al. — Banff 2022 Work Plan", kind: "Paper", tier: "Depth", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11135910/", note: "Companion paper: what the 2022 meeting did not change and why.", verified: "V" },
  { title: "TCGA — Molecular characterization of clear cell renal cell carcinoma (2013)", kind: "Paper", tier: "Depth", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3771322/", note: "The molecular anchor for ccRCC.", verified: "P" },
  { title: "Mohanty et al. 2023 — 2022 WHO urinary tract revision review", kind: "Paper", tier: "Depth", url: "https://pubmed.ncbi.nlm.nih.gov/36084769/", note: "Orientation to what changed in the 5th edition.", verified: "V" },
  { title: "TRIPOD+AI statement (BMJ 2024;385:e078378)", kind: "Standard", tier: "Research", url: "https://www.bmj.com/content/385/bmj-2023-078378", note: "Reporting standard for prediction models, including AI.", verified: "V" },

  // --- Books ---
  { title: "Heptinstall's Pathology of the Kidney", kind: "Book", tier: "Core", note: "The reference text of medical renal pathology. Any recent edition; preview before purchase." },
  { title: "Diagnostic Pathology: Kidney Diseases (Colvin)", kind: "Book", tier: "Core", note: "Pattern-first quick reference with excellent image plates." },
  { title: "Robbins & Cotran Pathologic Basis of Disease", kind: "Book", tier: "Core", note: "General pathology backbone; read the renal chapter first." },
  { title: "Brenner & Rector's The Kidney", kind: "Book", tier: "Depth", note: "Nephrology depth. Choose either this or Comprehensive Clinical Nephrology, not both." },
  { title: "Comprehensive Clinical Nephrology (Feehally, Floege et al.)", kind: "Book", tier: "Depth", note: "Clinically oriented nephrology; the alternative to Brenner." },
  { title: "WHO Urinary and Male Genital Tumours, 5th ed. (2022)", kind: "Book", tier: "Core", url: "https://publications.iarc.who.int/Book-And-Report-Series/Who-Classification-Of-Tumours/Urinary-And-Male-Genital-Tumours-2022", note: "The operative tumour standard. Paywalled; open-access reviews substitute with the gap disclosed.", verified: "V" },
  { title: "How to Read a Paper (Greenhalgh)", kind: "Book", tier: "Research", note: "The appraisal method used weekly from Month 10." },
  { title: "The Craft of Research (Booth, Colomb, Williams)", kind: "Book", tier: "Research", note: "Argument and writing for the specific-aims and manuscript deliverables." },
  { title: "Intuitive Biostatistics (Motulsky)", kind: "Book", tier: "Research", note: "Statistics without pain; supports the biostatistics units." },

  // --- Atlases and tools ---
  { title: "Human Protein Atlas — pathology", kind: "Atlas", tier: "Core", url: "https://www.proteinatlas.org/pathology", note: "IHC patterns and expression data for CA9, CK7, AMACR, CD10, GATA3, KIT, SDHB.", verified: "D" },
  { title: "GDC Data Portal — TCGA-KIRC", kind: "Tool", tier: "Depth", url: "https://portal.gdc.cancer.gov/projects/TCGA-KIRC", note: "Clinical and molecular data for clear cell RCC.", verified: "D" },
  { title: "UniProt", kind: "Tool", tier: "Reference", url: "https://www.uniprot.org", note: "Gene and protein pages: FH, SDHB, TSC2, DICER1, WT1, COL4A3–5, NPHS1/2.", verified: "D" },
  { title: "WebPathology", kind: "Atlas", tier: "Core", url: "https://www.webpathology.com", note: "Image galleries by diagnosis. Link was intermittently dead during the program — verify in Week 1.", verified: "D" },
  { title: "PathologyOutlines", kind: "Atlas", tier: "Core", url: "https://www.pathologyoutlines.com", note: "Structured topic pages. Returned 403 to automated checks during the program; works in a browser.", verified: "D" },
  { title: "PathPresenter", kind: "Atlas", tier: "Depth", url: "https://pathpresenter.net", note: "Whole-slide teaching sets and unknown conferences.", verified: "D" },

  // --- Video and courses ---
  { title: "Khan Academy — biology and physiology", kind: "Video", tier: "Core", url: "https://www.khanacademy.org/science/biology", note: "First-contact renal physiology before Month 1.", verified: "D" },
  { title: "Pathoma (Dr. Sattar)", kind: "Course", tier: "Core", url: "https://www.pathoma.com", note: "General pathology bridge; the renal chapter is the relevant one.", verified: "D" },
  { title: "USCAP — meetings and on-demand courses", kind: "Course", tier: "Depth", url: "https://www.uscap.org", note: "Annual meeting lectures and renal evening sessions.", verified: "D" },
  { title: "ASN Kidney Week", kind: "Course", tier: "Depth", url: "https://www.asn-online.org", note: "Nephrology-side lectures; useful for the clinical correlation half.", verified: "D" },
  { title: "ERA — European Renal Association", kind: "Course", tier: "Depth", url: "https://www.era-online.org", note: "European counterpart to ASN; congress material.", verified: "V" },
  { title: "Arkana Laboratories — education", kind: "Course", tier: "Core", url: "https://www.arkanalabs.com/education", note: "Renal teaching library plus board-style quizzes — the closest free substitute for a slide set.", verified: "V" },
  { title: "Arkana Laboratories — quizzes", kind: "Course", tier: "Core", url: "https://www.arkanalabs.com/education/quizzes", note: "Case-based drills; use for the weekly S3 apply session.", verified: "V" },
  { title: "iBiology", kind: "Video", tier: "Depth", url: "https://www.ibiology.org", note: "Research talks and technique videos.", verified: "D" },
  { title: "MIT OpenCourseWare 7.016", kind: "Course", tier: "Reference", url: "https://ocw.mit.edu", note: "Only for biology gaps, not for the core curriculum.", verified: "D" },
  { title: "edX 7.00x — Introduction to Biology", kind: "Course", tier: "Reference", url: "https://www.edx.org", note: "The same gap-filling role as OCW.", verified: "D" },

  // --- Research standards ---
  { title: "CARE statement — case reports", kind: "Standard", tier: "Research", url: "https://www.care-statement.org", note: "Checklist for the Month 6 case report deliverable.", verified: "D" },
  { title: "STROBE — observational studies", kind: "Standard", tier: "Research", url: "https://www.strobe-statement.org", note: "Reporting checklist for cohort and case-control work.", verified: "D" },
  { title: "PRISMA — systematic reviews", kind: "Standard", tier: "Research", url: "https://www.prisma-statement.org", note: "For the next-12-months review plan.", verified: "D" },
  { title: "TRIPOD — checklists", kind: "Standard", tier: "Research", url: "https://www.tripod-statement.org", note: "Downloadable checklists for prediction-model reports.", verified: "V" },
  { title: "EQUATOR Network", kind: "Standard", tier: "Research", url: "https://www.equator-network.org", note: "Index of every reporting guideline.", verified: "V" },
  { title: "ICMJE recommendations", kind: "Standard", tier: "Research", url: "https://www.icmje.org", note: "Authorship, conflicts, and peer review. Returned intermittent 403s to automation during the program.", verified: "D" },

  // --- Literature engines ---
  { title: "PubMed", kind: "Tool", tier: "Core", url: "https://pubmed.ncbi.nlm.nih.gov/", note: "Search and record retrieval; the reading ledger starts here.", verified: "D" },
  { title: "PMC — free full text", kind: "Tool", tier: "Core", url: "https://pmc.ncbi.nlm.nih.gov/", note: "Free full text for most open-access papers.", verified: "D" },
  { title: "Europe PMC", kind: "Tool", tier: "Core", url: "https://europepmc.org", note: "Search plus full text; useful when PubMed has only the record.", verified: "D" },
  { title: "NCBI Bookshelf / StatPearls", kind: "Book", tier: "Reference", url: "https://www.ncbi.nlm.nih.gov/books/", note: "Free clinical summaries; good for rapid orientation.", verified: "D" }
];

export const videoSearches = [
  { topic: "Renal physiology — Khan Academy", url: "https://www.youtube.com/results?search_query=khan+academy+renal+physiology" },
  { topic: "Glomerular filtration barrier", url: "https://www.youtube.com/results?search_query=glomerular+filtration+barrier+animation" },
  { topic: "Minimal change disease vs FSGS", url: "https://www.youtube.com/results?search_query=minimal+change+disease+FSGS+pathology" },
  { topic: "Membranous nephropathy and PLA2R", url: "https://www.youtube.com/results?search_query=membranous+nephropathy+PLA2R" },
  { topic: "IgA nephropathy pathogenesis", url: "https://www.youtube.com/results?search_query=IgA+nephropathy+pathogenesis" },
  { topic: "Complement alternative pathway", url: "https://www.youtube.com/results?search_query=complement+alternative+pathway+animation" },
  { topic: "Lupus nephritis classes", url: "https://www.youtube.com/results?search_query=lupus+nephritis+classification+pathology" },
  { topic: "ANCA vasculitis", url: "https://www.youtube.com/results?search_query=ANCA+vasculitis+renal" },
  { topic: "Thrombotic microangiopathy", url: "https://www.youtube.com/results?search_query=thrombotic+microangiopathy+pathology" },
  { topic: "Banff classification", url: "https://www.youtube.com/results?search_query=Banff+classification+kidney+transplant" },
  { topic: "Renal tumour pathology", url: "https://www.youtube.com/results?search_query=renal+cell+carcinoma+pathology+classification" },
  { topic: "Kidney biopsy interpretation", url: "https://www.youtube.com/results?search_query=kidney+biopsy+interpretation+pathology" },
  { topic: "Electron microscopy of the glomerulus", url: "https://www.youtube.com/results?search_query=glomerulus+electron+microscopy" },
  { topic: "Immunofluorescence patterns", url: "https://www.youtube.com/results?search_query=immunofluorescence+renal+biopsy+patterns" }
];
