"use client";

import React, { useMemo, useState } from "react";

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 12, alignItems: "center", padding: "9px 0", borderBottom: "1px dotted var(--rule-soft)" }}>
      <span className="small">{label}</span>
      <span className="mono" style={{ color: "var(--teal)" }}>{value}</span>
    </div>
  );
}

function Seg<T extends string>({ options, value, onChange }: { options: { v: T; l: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
      {options.map((o) => (
        <button
          key={o.v}
          className={`btn small ${o.v === value ? "" : "ghost"}`}
          onClick={() => onChange(o.v)}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

/* ---------- MEST-C ---------- */
function MestC() {
  const [m, setM] = useState<"M0" | "M1">("M0");
  const [e, setE] = useState<"E0" | "E1">("E0");
  const [s, setS] = useState<"S0" | "S1">("S0");
  const [t, setT] = useState<"T0" | "T1" | "T2">("T0");
  const [c, setC] = useState<"C0" | "C1" | "C2">("C0");

  const lesions = [m, e, s, t, c].filter((x) => !x.endsWith("0")).length;
  const risk = lesions >= 3 ? "Higher-risk profile — the lesions that carry the worst prognosis are present; discuss risk-adapted therapy."
    : lesions >= 1 ? "Intermediate profile — risk-adapted therapy and close follow-up."
    : "Low-lesion profile — supportive care and monitoring, with the clinical context deciding treatment.";

  return (
    <div>
      <div style={{ display: "grid", gap: 16 }}>
        <div>
          <p className="small" style={{ marginBottom: 6 }}><b>M</b> — mesangial hypercellularity (more than 4 mesangial cells per mesangial area)</p>
          <Seg options={[{ v: "M0", l: "M0" }, { v: "M1", l: "M1" }]} value={m} onChange={setM} />
        </div>
        <div>
          <p className="small" style={{ marginBottom: 6 }}><b>E</b> — endocapillary hypercellularity</p>
          <Seg options={[{ v: "E0", l: "E0" }, { v: "E1", l: "E1" }]} value={e} onChange={setE} />
        </div>
        <div>
          <p className="small" style={{ marginBottom: 6 }}><b>S</b> — segmental glomerulosclerosis</p>
          <Seg options={[{ v: "S0", l: "S0" }, { v: "S1", l: "S1" }]} value={s} onChange={setS} />
        </div>
        <div>
          <p className="small" style={{ marginBottom: 6 }}><b>T</b> — tubular atrophy / interstitial fibrosis</p>
          <Seg options={[{ v: "T0", l: "T0 (0–25%)" }, { v: "T1", l: "T1 (26–50%)" }, { v: "T2", l: "T2 (over 50%)" }]} value={t} onChange={setT} />
        </div>
        <div>
          <p className="small" style={{ marginBottom: 6 }}><b>C</b> — crescents (fraction of glomeruli)</p>
          <Seg options={[{ v: "C0", l: "C0 (none)" }, { v: "C1", l: "C1 (under 25%)" }, { v: "C2", l: "C2 (≥25%)" }]} value={c} onChange={setC} />
        </div>
      </div>
      <div className="callout mt-2">
        <b>Composite score</b>
        <span className="mono" style={{ fontSize: 15 }}>{m}-{e}-{s}-{t}-{c}</span>
        <div style={{ marginTop: 6 }}>{risk}</div>
        <div className="small muted" style={{ marginTop: 6 }}>
          Score as written in the Oxford classification. MEST-C predicts outcome; it does not by itself choose therapy.
        </div>
      </div>
    </div>
  );
}

/* ---------- Banff ---------- */
type Score = "0" | "1" | "2" | "3";

function Banff() {
  const [i, setI] = useState<"0" | "1" | "2" | "3">("0");
  const [t, setT] = useState<"0" | "1" | "2" | "3">("0");
  const [v, setV] = useState<"0" | "1" | "2" | "3">("0");
  const [g, setG] = useState<"0" | "1" | "2" | "3">("0");
  const [ptc, setPtc] = useState<"0" | "1" | "2" | "3">("0");
  const [c4d, setC4d] = useState<"neg" | "pos">("neg");
  const [dsa, setDsa] = useState<"neg" | "pos">("neg");

  const mvi = Number(g) + Number(ptc);
  const dx = useMemo(() => {
    if (Number(v) === 3) return "Banff III — severe intimal arteritis (transmural)";
    if (Number(v) === 2) return "Banff IIB — severe intimal arteritis";
    if (Number(v) === 1) return "Banff IIA — mild intimal arteritis";
    if (Number(i) >= 2 && Number(t) >= 3) return "Banff IB — severe tubulitis";
    if (Number(i) >= 2 && Number(t) === 2) return "Banff IA — moderate tubulitis";
    if (Number(i) >= 1 && Number(t) >= 1) return "Borderline — inflammation present, tubulitis insufficient for Banff IA";
    if (mvi >= 2 && (c4d === "pos" || dsa === "pos")) return "Antibody-mediated rejection — microvascular inflammation with complement or DSA evidence";
    if (mvi >= 2) return "Microvascular inflammation — C4d/DSA negative; consider C4d-negative AMR";
    return "No rejection pattern in the selected lesions";
  }, [i, t, v, mvi, c4d, dsa]);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14 }}>
        {([
          { l: "i — interstitial inflammation", s: i, set: setI },
          { l: "t — tubulitis", s: t, set: setT },
          { l: "v — intimal arteritis", s: v, set: setV },
          { l: "g — glomerulitis", s: g, set: setG },
          { l: "ptc — peritubular capillaritis", s: ptc, set: setPtc }
        ] as { l: string; s: Score; set: (v: Score) => void }[]).map((row) => (
          <div key={row.l}>
            <p className="small" style={{ marginBottom: 5 }}>{row.l}</p>
            <Seg<Score>
              options={[{ v: "0", l: "0" }, { v: "1", l: "1" }, { v: "2", l: "2" }, { v: "3", l: "3" }]}
              value={row.s}
              onChange={row.set}
            />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 18, marginTop: 18, flexWrap: "wrap" }}>
        <div>
          <p className="small" style={{ marginBottom: 5 }}>C4d (peritubular capillaries)</p>
          <Seg options={[{ v: "neg", l: "negative" }, { v: "pos", l: "positive" }]} value={c4d} onChange={setC4d} />
        </div>
        <div>
          <p className="small" style={{ marginBottom: 5 }}>Donor-specific antibody</p>
          <Seg options={[{ v: "neg", l: "negative" }, { v: "pos", l: "positive" }]} value={dsa} onChange={setDsa} />
        </div>
      </div>
      <div className="callout mt-2">
        <b>Suggested category</b>
        <div style={{ fontSize: 15 }}>{dx}</div>
        <div className="small muted" style={{ marginTop: 6 }}>
          Microvascular inflammation = g + ptc ≥ 2. AMR requires MVI plus DSA or C4d evidence. This is a teaching aid, not a diagnosis.
        </div>
      </div>
    </div>
  );
}

/* ---------- IHC ---------- */
const ihcEntities = [
  { name: "Clear cell RCC", PAX8: 1, CA9: 1, CK7: 0, CD117: 0, AMACR: 0, SDHB: 1, note: "CA9 box-like, CD10/MME positive" },
  { name: "Papillary RCC", PAX8: 1, CA9: 0, CK7: 1, CD117: 0, AMACR: 1, SDHB: 1, note: "AMACR positive, CK7 focal" },
  { name: "Chromophobe RCC", PAX8: 1, CA9: 0, CK7: 1, CD117: 1, AMACR: 0, SDHB: 1, note: "Diffuse CK7, perinuclear halo" },
  { name: "Oncocytoma", PAX8: 1, CA9: 0, CK7: 0.5, CD117: 1, AMACR: 0, SDHB: 1, note: "Patchy CK7, central scar" },
  { name: "SDH-deficient RCC", PAX8: 1, CA9: 0, CK7: 0, CD117: 0, AMACR: 0, SDHB: 0, note: "SDHB lost with internal control" }
];

function IHC() {
  const [sel, setSel] = useState<Record<string, boolean>>({ PAX8: true, CA9: false, CK7: false, CD117: false, AMACR: false, SDHB: true });
  const markers = ["PAX8", "CA9", "CK7", "CD117", "AMACR", "SDHB"];

  const ranked = useMemo(() => {
    return ihcEntities
      .map((e) => {
        let score = 0;
        for (const m of markers) {
          const want = e[m as keyof typeof e] as number;
          const got = sel[m] ? 1 : 0;
          if (want === 0 && got === 0) score += 1;
          if (want === 1 && got === 1) score += 1;
          if (want === 0.5) score += 0.5;
        }
        return { ...e, score };
      })
      .sort((a, b) => b.score - a.score);
  }, [sel]);

  return (
    <div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {markers.map((m) => (
          <button
            key={m}
            className={`btn small ${sel[m] ? "" : "ghost"}`}
            onClick={() => setSel((s) => ({ ...s, [m]: !s[m] }))}
          >
            {m} {sel[m] ? "＋" : "－"}
          </button>
        ))}
      </div>
      <p className="small muted" style={{ marginBottom: 12 }}>Toggle the markers you would order. The panel below is re-ranked as you toggle.</p>
      <table className="tbl">
        <thead>
          <tr><th>Entity</th><th>Match</th><th>Key</th></tr>
        </thead>
        <tbody>
          {ranked.map((e) => (
            <tr key={e.name}>
              <td>{e.name}</td>
              <td className="mono">{e.score.toFixed(1)} / 6</td>
              <td className="small muted">{e.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted mt-2">
        Interpretation rule: a panel is read as a row, never as a single cell. SDHB loss requires a positive internal control.
      </p>
    </div>
  );
}

/* ---------- CKD / FENa ---------- */
function Clinical() {
  const [creat, setCreat] = useState("1.6");
  const [age, setAge] = useState("58");
  const [female, setFemale] = useState(false);
  const [ucreat, setUcreat] = useState("120");
  const [ucr, setUcr] = useState("40");
  const [pcr, setPcr] = useState("1.6");
  const [alb, setAlb] = useState("320");

  const eGFR = useMemo(() => {
    const c = parseFloat(creat);
    const a = parseFloat(age);
    if (!c || !a) return null;
    const k = female ? 0.7 : 0.9;
    const a1 = female ? -0.241 : -0.302;
    const scr = c / k;
    return Math.round(142 * Math.pow(Math.min(scr, 1), a1) * Math.pow(Math.max(scr, 1), -1.2) * Math.pow(0.9938, a) * (female ? 1.012 : 1));
  }, [creat, age, female]);

  const fena = useMemo(() => {
    const u = parseFloat(ucreat);
    const p = parseFloat(pcr);
    const un = parseFloat(ucr);
    const pn = parseFloat(creat);
    if (!u || !p || !un || !pn) return null;
    return ((un * p) / (u * pn)) * 100;
  }, [ucreat, pcr, ucr, creat]);

  const stage = eGFR === null ? null
    : eGFR >= 90 ? "G1" : eGFR >= 60 ? "G2" : eGFR >= 45 ? "G3a" : eGFR >= 30 ? "G3b" : eGFR >= 15 ? "G4" : "G5";

  const albCat = parseFloat(alb) >= 300 ? "A3" : parseFloat(alb) >= 30 ? "A2" : "A1";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
      <div>
        <p className="small"><b>eGFR (CKD-EPI 2021, teaching approximation)</b></p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <label className="small">Creatinine (mg/dL)
            <input className="inp" value={creat} onChange={(e) => setCreat(e.target.value)} />
          </label>
          <label className="small">Age
            <input className="inp" value={age} onChange={(e) => setAge(e.target.value)} />
          </label>
        </div>
        <div style={{ marginTop: 8 }}>
          <Seg options={[{ v: "m", l: "male" }, { v: "f", l: "female" }]} value={female ? "f" : "m"} onChange={(v) => setFemale(v === "f")} />
        </div>
        <Row label="eGFR" value={eGFR === null ? "—" : `${eGFR} mL/min/1.73 m²`} />
        <Row label="KDIGO G category" value={stage ?? "—"} />
        <div className="callout mt-2">
          <b>Risk table</b>
          <div className="small">G and A categories are combined: G1–G2 with A2–A3 is not low risk. The combination, not the eGFR alone, drives referral and monitoring.</div>
        </div>
      </div>
      <div>
        <p className="small"><b>FENa — fractional excretion of sodium</b></p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <label className="small">Urine Na (mmol/L)
            <input className="inp" value={ucr} onChange={(e) => setUcr(e.target.value)} />
          </label>
          <label className="small">Plasma Na
            <input className="inp" value={pcr} onChange={(e) => setPcr(e.target.value)} />
          </label>
          <label className="small">Urine creatinine (mg/dL)
            <input className="inp" value={ucreat} onChange={(e) => setUcreat(e.target.value)} />
          </label>
          <label className="small">Plasma creatinine
            <input className="inp" value={creat} onChange={(e) => setCreat(e.target.value)} />
          </label>
        </div>
        <Row label="FENa" value={fena === null ? "—" : `${fena.toFixed(2)}%`} />
        <p className="small muted">
          FENa below 1% suggests a prerenal picture in most settings; above 2% suggests a tubular cause. Diuretics, contrast, and
          chronic kidney disease break the rule — interpret with the urine microscopy.
        </p>
        <div className="mt-2">
          <p className="small"><b>Albuminuria category</b></p>
          <label className="small">Urine ACR (mg/g)
            <input className="inp" value={alb} onChange={(e) => setAlb(e.target.value)} />
          </label>
          <Row label="KDIGO A category" value={albCat} />
        </div>
      </div>
    </div>
  );
}

/* ---------- IF explorer ---------- */
function IFExplorer() {
  const [reactant, setReactant] = useState("IgG");
  const [compartment, setCompartment] = useState("Capillary wall");
  const map: Record<string, Record<string, string[]>> = {
    "IgG": {
      "Capillary wall": ["Membranous nephropathy", "Post-infectious GN", "Lupus nephritis (class V)"],
      "Mesangial": ["Lupus nephritis", "Diabetic nephropathy (linear, non-specific)", "Post-infectious GN"],
      "Tubular basement membrane": ["Lupus nephritis", "Light-chain deposition disease", "Diabetic nephropathy"],
      "Vessel": ["Cryoglobulinemia", "Amyloidosis", "Light-chain deposition disease"]
    },
    "IgA": {
      "Mesangial": ["IgA nephropathy", "IgA vasculitis", "Lupus nephritis (with IgG/IgM/C1q)"],
      "Capillary wall": ["IgA vasculitis", "Post-infectious GN (rare)"],
      "Tubular basement membrane": ["Uncommon — reconsider the diagnosis"],
      "Vessel": ["IgA vasculitis"]
    },
    "C3": {
      "Capillary wall": ["C3 glomerulopathy", "Post-infectious GN", "Membranous nephropathy"],
      "Mesangial": ["C3 glomerulonephritis", "Post-infectious GN", "IgA nephropathy (with IgA)"],
      "Tubular basement membrane": ["C3 glomerulopathy (rare)"],
      "Vessel": ["Cryoglobulinemia"]
    },
    "C1q": {
      "Capillary wall": ["Lupus nephritis", "Post-infectious GN (low C3, normal C4 pattern)"],
      "Mesangial": ["Lupus nephritis"],
      "Tubular basement membrane": ["Lupus nephritis"],
      "Vessel": ["Lupus vasculopathy"]
    },
    "Negative": {
      "Mesangial": ["Minimal change disease", "FSGS", "Thin basement membrane disease", "Alport syndrome"],
      "Capillary wall": ["Pauci-immune crescentic GN", "Minimal change disease"],
      "Tubular basement membrane": ["Diabetic nephropathy (linear IgG only)", "Light-chain disease"],
      "Vessel": ["TMA", "Hypertensive nephrosclerosis"]
    }
  };
  const list = map[reactant]?.[compartment] ?? [];
  return (
    <div>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", marginBottom: 14 }}>
        <div>
          <p className="small" style={{ marginBottom: 5 }}>Reactant</p>
          <Seg options={["IgG", "IgA", "C3", "C1q", "Negative"].map((v) => ({ v, l: v }))} value={reactant} onChange={setReactant} />
        </div>
        <div>
          <p className="small" style={{ marginBottom: 5 }}>Compartment</p>
          <Seg options={["Mesangial", "Capillary wall", "Tubular basement membrane", "Vessel"].map((v) => ({ v, l: v }))} value={compartment} onChange={setCompartment} />
        </div>
      </div>
      <div className="callout">
        <b>{reactant} · {compartment}</b>
        <ul className="keylist" style={{ marginBottom: 0 }}>
          {list.map((x) => <li key={x}>{x}</li>)}
        </ul>
        <div className="small muted" style={{ marginTop: 8 }}>
          A diagnosis is never made from a single IF cell: the pattern, the EM deposit location, and the clinical context must agree.
        </div>
      </div>
    </div>
  );
}

export default function Lab() {
  const [tab, setTab] = useState<"mestc" | "banff" | "ihc" | "if" | "clinical">("mestc");
  const tabs = [
    { id: "mestc", l: "MEST-C" },
    { id: "banff", l: "Banff builder" },
    { id: "ihc", l: "IHC panel" },
    { id: "if", l: "IF explorer" },
    { id: "clinical", l: "Clinical maths" }
  ] as const;
  return (
    <div>
      <div className="tabs" style={{ marginBottom: 22 }}>
        {tabs.map((t) => (
          <button key={t.id} className={`tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>{t.l}</button>
        ))}
      </div>
      {tab === "mestc" && <MestC />}
      {tab === "banff" && <Banff />}
      {tab === "ihc" && <IHC />}
      {tab === "if" && <IFExplorer />}
      {tab === "clinical" && <Clinical />}
    </div>
  );
}
