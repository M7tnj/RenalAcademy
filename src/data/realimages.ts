/** Real micrographs embedded inside teaching units.
 *  Sources: Wikimedia Commons (API-verified: existence, thumb URL, license, author),
 *  PubMed Central open-access figures, and one Flickr CC image.
 *  Every entry was checked (source page + content inspected) at the "checked" date, and is
 *  stored locally so the page does not depend on a hotlink; author, license and the source
 *  page are printed under each figure. No generated artwork here. */

export interface RealImage {
  key: string;
  topic: string;    // m{module}-{slug}
  title: string;
  page: string;     // source page for attribution
  thumb: string;    // local copy under public/images
  license: string;
  artist: string;
  checked: string;  // YYYY-MM-DD
  caption: string;
  units: string[];  // empty = module-wide
}

export const realImages: RealImage[] = [
  { key: "uthman-glomerulus-pas", topic: "m1-normal", title: "Normal glomerulus, periodic acid–Schiff stain", page: "https://www.flickr.com/photos/euthman/3423439397", thumb: "/images/uthman-glomerulus-pas.jpg", license: "CC BY 2.0", artist: "Ed Uthman (euthman), pathologist", checked: "2026-12-30", caption: "Normal glomerulus on PAS: open capillary loops, thin GBM, delicate mesangium — the reference for 'within normal limits'.", units: ["M1U1"] },
  { key: "mn-if-em", topic: "m2-membranous", title: "Membranous nephropathy: immunofluorescence and electron microscopy", page: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4421397/", thumb: "/images/mn-if-em.jpg", license: "Open access (PubMed Central)", artist: "Case report authors, PMC4421397", checked: "2026-12-30", caption: "(A) Granular capillary-wall Ig/lambda on IF; (B) EM with subepithelial electron-dense deposits (arrows) — the defining lesion of membranous nephropathy.", units: ["M2U3"] },
  { key: "igan-pas-silver-if-em", topic: "m4-igan", title: "IgA nephropathy: PAS, silver, immunofluorescence, EM", page: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7449059/", thumb: "/images/igan-pas-silver-if-em.jpg", license: "Open access (PubMed Central)", artist: "Case report authors, PMC7449059", checked: "2026-12-30", caption: "Segmental mesangial hypercellularity (PAS), silver-stained segmental sclerosis, mesangial IgA on IF, and mesangial deposits on EM.", units: ["M4U1"] },
  { key: "mpgn-light-if-em", topic: "m4-mpgn", title: "Membranoproliferative pattern: silver, IF, EM", page: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4687465/", thumb: "/images/mpgn-light-if-em.jpg", license: "Open access (PubMed Central)", artist: "Article authors, PMC4687465", checked: "2026-12-30", caption: "Lobulated MPGN glomerulus on silver with double contours; granular capillary-wall and mesangial staining on IF; deposits on EM.", units: ["M4U3", "M4U2"] },
  { key: "ddd-multimodal", topic: "m4-c3g", title: "Dense deposit disease: trichrome, PAS, IF, EM", page: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5934801/", thumb: "/images/ddd-multimodal.jpg", license: "Open access (PubMed Central)", artist: "Article authors, PMC5934801", checked: "2026-12-30", caption: "Ribbony intramembranous positivity on trichrome/PAS; strong C3 on IF with absent immunoglobulin; ribbon-like intramembranous deposits on EM.", units: ["M4U2"] },
  { key: "crescent-mechanisms", topic: "m5-crescent", title: "Crescentic GN: mechanism chart with real immunostain panels", page: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7170443/", thumb: "/images/crescent-mechanisms.jpg", license: "Open access (PubMed Central)", artist: "Article authors, PMC7170443", checked: "2026-12-30", caption: "Pauci-immune, immune-complex, anti-GBM and C3-GN crescents compared by their real IgG/C3 immunostain pattern; trichrome panels show fibrous crescents.", units: ["M5U2"] },
  { key: "alport-model-histology", topic: "m2-alport", title: "Alport phenotype on histology (Coll4a4 mouse model)", page: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4040157/", thumb: "/images/alport-model-histology.jpg", license: "Open access (PubMed Central)", artist: "Article authors, PMC4040157", checked: "2026-12-30", caption: "H&E/PAS comparing normal (left) with progressive glomerulosclerosis, tubular injury and interstitial fibrosis (asterisks) in the Alport model.", units: ["M2U4", "M1U5"] },
  { key: "ccrcc-histology", topic: "m7-ccrcc", title: "Clear cell renal cell carcinoma on H&E", page: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4556533/", thumb: "/images/ccrcc-histology.jpg", license: "Open access (PubMed Central)", artist: "Article authors, PMC4556533", checked: "2026-12-30", caption: "Classic clear-cell epithelial component (optically clear cytoplasm, delicate 'chicken-wire' vasculature) beside a rhabdoid component — intra-tumoural heterogeneity.", units: ["M7U2"] },
  { key: "chromophobe-histology", topic: "m7-chrcc", title: "Chromophobe renal cell carcinoma on H&E", page: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6509966/", thumb: "/images/chromophobe-histology.jpg", license: "Open access (PubMed Central)", artist: "Case report authors, PMC6509966", checked: "2026-12-30", caption: "Solid nests and trabeculae of polygonal cells with distinct plant-like cell borders, perinuclear halos and wrinkled nuclei.", units: ["M9U2"] },
  { key: "bk-nephropathy-biopsies", topic: "m8-bkvirus", title: "BK polyomavirus nephropathy: staged allograft biopsies", page: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5442665/", thumb: "/images/bk-nephropathy-biopsies.jpg", license: "Open access (PubMed Central)", artist: "Case report authors, PMC5442665", checked: "2026-12-30", caption: "Stage B: viral nuclear change in tubular epithelium (SV40-positive) with interstitial inflammation; Stage C: scarring fibrosis with tubular atrophy.", units: ["M8U4"] },
];

export function imagesForUnit(unitId: string, module: number): RealImage[] {
  const own = realImages.filter((im) => im.units.includes(unitId));
  if (own.length >= 2) return own;
  const modWide = realImages.filter((im) => im.units.length === 0 && im.topic.startsWith(`m${module}-`));
  const out = [...own];
  for (const w of modWide) {
    if (out.length >= 4) break;
    if (!out.some((o) => o.key === w.key)) out.push(w);
  }
  return out;
}
