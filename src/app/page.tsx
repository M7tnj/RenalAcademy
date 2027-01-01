"use client";

import React, { useEffect, useMemo, useState } from "react";
import { q1 } from "@/data/q1";
import { q2 } from "@/data/q2";
import { q3 } from "@/data/q3";
import { q4 } from "@/data/q4";
import { library, videoSearches } from "@/data/resources";
import type { Module, Unit } from "@/data/types";
import { useProgress, syncFromServer, setServerSync } from "@/lib/progress";
import { withBase } from "@/lib/base";
import { fetchMe, apiLogout, firstNameOf, type AccountUser } from "@/lib/session";
import { lectures, lecturesForUnit, lecturesForModule, type Lecture } from "@/data/videos";
import { imagesForUnit, realImages } from "@/data/realimages";
import { guidelineTables, tablesForModule, notesForModule, archiveIndex, archiveFolderUrl } from "@/data/advanced";
import { AdvancedBlock, GuidelineTableView } from "@/components/Advanced";
import { LectureCard, RealFigure } from "@/components/Media";
import Plate from "@/components/Plates";
import Motion from "@/components/Motion";
import Lab from "@/components/Lab";
import Assessment from "@/components/Assessment";
import SignOut from "@/components/SignOut";

const modules: Module[] = [...q1, ...q2, ...q3, ...q4];
const allUnits: Unit[] = modules.flatMap((m) => m.units);

type View = "home" | "plan" | "curriculum" | "unit" | "lab" | "signout" | "assess" | "library" | "guidelines" | "progress";

const quarters = [
  { n: 1, months: "Months 1–3", title: "Biopsy fundamentals and glomerular core I" },
  { n: 2, months: "Months 4–6", title: "Glomerular core II and tubulointerstitial disease" },
  { n: 3, months: "Months 7–9", title: "Tumours, transplant, paediatric pathology" },
  { n: 4, months: "Months 10–12", title: "Differential mastery, professional craft, capstone" }
];

function Ring({ pct }: { pct: number }) {
  const r = 17;
  const c = 2 * Math.PI * r;
  return (
    <svg width="46" height="46" viewBox="0 0 46 46">
      <circle cx="23" cy="23" r={r} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="3" />
      <circle
        cx="23" cy="23" r={r} fill="none" stroke="#d4af37" strokeWidth="3"
        strokeDasharray={c} strokeDashoffset={c * (1 - pct)} strokeLinecap="round"
        transform="rotate(-90 23 23)"
      />
    </svg>
  );
}

export default function Page() {
  const [view, setView] = useState<View>("home");
  const [unitId, setUnitId] = useState<string | null>(null);
  const [openModule, setOpenModule] = useState<number | null>(null);
  const [libFilter, setLibFilter] = useState<string>("All");
  const [user, setUser] = useState<AccountUser | null>(null);
  const [checked, setChecked] = useState(false);
  const { progress, toggleUnit, reset } = useProgress();

  useEffect(() => {
    let cancelled = false;
    fetchMe().then((me) => {
      if (cancelled) return;
      if (!me) {
        window.location.replace(withBase("/login"));
        return;
      }
      setUser(me);
      setChecked(true);
      setServerSync(true);
      syncFromServer().catch(() => {});
    });
    return () => { cancelled = true; };
  }, []);

  const signOut = () => {
    setServerSync(false);
    apiLogout().finally(() => { window.location.href = withBase("/login"); });
  };

  const unit = useMemo(() => allUnits.find((u) => u.id === unitId) || null, [unitId]);
  const unitLectures: Lecture[] = useMemo(() => (unit ? lecturesForUnit(unit.id, unit.module) : []), [unit]);
  const unitImages = useMemo(() => (unit ? imagesForUnit(unit.id, unit.module) : []), [unit]);
  const unitTables = useMemo(() => (unit ? tablesForModule(unit.module) : []), [unit]);
  const unitNotes = useMemo(() => (unit ? notesForModule(unit.module) : undefined), [unit]);
  const lecturesCount = lectures.length;
  const imagesCount = realImages.length;
  const pct = allUnits.length ? progress.units.length / allUnits.length : 0;

  const goUnit = (id: string) => {
    setUnitId(id);
    setView("unit");
  };

  const nextUnit = allUnits[allUnits.findIndex((u) => u.id === unitId) + 1];
  const prevUnit = allUnits[allUnits.findIndex((u) => u.id === unitId) - 1];

  const nav = [
    { id: "home" as View, label: "Overview", num: "00" },
    { id: "plan" as View, label: "Study plan", num: "01" },
    { id: "curriculum" as View, label: "Curriculum", num: "02" },
    { id: "lab" as View, label: "Visual lab", num: "03" },
    { id: "signout" as View, label: "Sign-out room", num: "04" },
    { id: "assess" as View, label: "Assessments", num: "05" },
    { id: "library" as View, label: "Library", num: "06" },
    { id: "guidelines" as View, label: "Guidelines", num: "07" },
    { id: "progress" as View, label: "Progress", num: "08" }
  ];

  const title = view === "unit" && unit ? `${unit.id} — ${unit.title}` : nav.find((n) => n.id === view)?.label || "";

  if (!checked) {
    return (
      <div className="splash">
        <div style={{ textAlign: "center" }}>
          <div className="brand-ring">R</div>
          <p>Opening your record…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">R</div>
          <h1>Renal Academy</h1>
          <p>Professor-track curriculum</p>
        </div>

        {nav.map((n) => (
          <button
            key={n.id}
            className={`nav-item ${view === n.id ? "active" : ""}`}
            onClick={() => setView(n.id)}
          >
            <span className="num">{n.num}</span>
            <span>{n.label}</span>
          </button>
        ))}

        <div className="nav-section">Quarters</div>
        {quarters.map((q) => (
          <button
            key={q.n}
            className="nav-item"
            onClick={() => { setOpenModule(q.n * 3 - 2); setView("curriculum"); }}
          >
            <span className="num">Q{q.n}</span>
            <span style={{ fontSize: 12.5 }}>{q.months}</span>
          </button>
        ))}

        <div className="side-progress">
          <div className="ring">
            <Ring pct={pct} />
            <div className="ring-label">
              <strong>{Math.round(pct * 100)}% read</strong>
              {progress.units.length} of {allUnits.length} units
            </div>
          </div>
          <div className="ring" style={{ marginTop: 12 }}>
            <div className="ring-label" style={{ width: "100%" }}>
              <strong>{Object.keys(progress.exams).length}/4 gates attempted</strong>
              {Object.values(progress.exams).filter((e) => e.passed).length} passed · {progress.cases.length}/6 sign-outs
            </div>
          </div>

          <div className="profile-chip">
            <div className="who">
              <b>{firstNameOf(user)}</b>
              <span>{user?.role || "Member"} · server-synced</span>
            </div>
            <button className="profile-out" onClick={signOut}>Sign out</button>
          </div>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div className="crumb">Renal Academy <span style={{ margin: "0 8px", color: "var(--rule)" }}>/</span> <b>{title}</b></div>
          <div className="top-actions">
            <span className="pill">{allUnits.length} units</span>
            <span className="pill teal">12 modules</span>
            <span className="pill gold">4 gates</span>
          </div>
        </div>

        <div className="wrap" style={{ paddingTop: 40 }}>
          {view === "home" && (
            <div>
              <div className="eyebrow">A complete curriculum · basics to board-level</div>
              {checked && user && (
                <p className="mono" style={{ color: "var(--gold)", marginTop: -6, marginBottom: 14, fontSize: 12.5 }}>
                  Welcome back, {firstNameOf(user)}{user.role && user.role !== "Guest" ? ` — ${user.role.toLowerCase()}` : ""}
                </p>
              )}
              <h1 className="display" style={{ maxWidth: "16ch" }}>
                Renal pathology, taught the way it is practised.
              </h1>
              <p className="lede">
                Twelve modules, fifty-one units of textbook-depth content, interactive plates and motion graphics, a virtual
                sign-out room, and four gated examinations. Built from the resources and documented method of a completed
                12-month professor-track program — 288 sessions, four gates, 564 cards.
              </p>

              <div className="grid grid-4 mt-4">
                <div className="stat"><div className="n">51</div><div className="l">Teaching units</div></div>
                <div className="stat"><div className="n">{lecturesCount}</div><div className="l">Verified lectures</div></div>
                <div className="stat"><div className="n">{imagesCount}</div><div className="l">Licensed micrographs</div></div>
                <div className="stat"><div className="n">{archiveIndex.length}</div><div className="l">Archived resources</div></div>
              </div>

              <div className="callout" style={{ marginTop: 16 }}>
                <b>The library is archived, not just linked</b>
                Every book, article and guideline named in the Library section is stored in the Renal Academy archive on
                Google Drive — full text where it is open access, an abstract or a bibliographic dossier where it is paywalled.
                The operative tables from those documents now form the advanced layer inside each module.
                <div style={{ marginTop: 8 }}>
                  <a href={archiveFolderUrl} target="_blank" rel="noreferrer">Open the Drive archive ↗</a>
                </div>
              </div>

              <div className="divider" />

              <h2 className="section">What is inside</h2>
              <div className="grid grid-3 mt-2">
                {[
                  { t: "Watch, then read", d: "Every unit opens with verified lecture videos from pathology courses and a set of licensed micrographs — the text is the summary, not the main event.", icon: "▸" },
                  { t: "Visual lab", d: "Interactive MEST-C and Banff builders, an IHC panel matcher, an IF matrix explorer, and clinical calculators.", icon: "◧" },
                  { t: "Real micrographs", d: "Licensed histology from open-access journals and Wikimedia Commons, stored locally and credited — plus the original schematic plates for mechanisms, kept one click away.", icon: "◫" },
                  { t: "Sign-out room", d: "Six cases with decision steps, a ranked five-item differential, and a synthesis written as a report comment.", icon: "◈" },
                  { t: "Gates", d: "Practice by module, then four closed-book gates at an 80% bar with a full review of every question.", icon: "✓" },
                  { t: "Synced record", d: "A real account with a hashed password on the server: your units, gate scores, and sign-outs follow you across devices.", icon: "◎" }
                ].map((f) => (
                  <div key={f.t} className="card">
                    <div style={{ fontFamily: "var(--serif)", fontSize: 26, color: "var(--teal)", lineHeight: 1 }}>{f.icon}</div>
                    <h4 className="mt-1">{f.t}</h4>
                    <p>{f.d}</p>
                  </div>
                ))}
              </div>

              <div className="divider" />

              <h2 className="section">The twelve modules</h2>
              <div className="grid mt-2" style={{ gap: 10 }}>
                {modules.map((m) => {
                  const done = m.units.filter((u) => progress.units.includes(u.id)).length;
                  return (
                    <div key={m.number} className="module-row" onClick={() => { setOpenModule(m.number); setView("curriculum"); }}>
                      <div className="module-num">{String(m.number).padStart(2, "0")}</div>
                      <div>
                        <h3 className="module-title">{m.title}</h3>
                        <p className="module-blurb">{m.blurb}</p>
                      </div>
                      <div>
                        <div className="bar"><i style={{ width: `${(done / m.units.length) * 100}%` }} /></div>
                        <div className="small muted" style={{ textAlign: "right", marginTop: 4 }}>{done}/{m.units.length}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="divider" />
              <div className="callout">
                <b>Honest limits, stated up front</b>
                The curriculum this app is based on was self-assessed: every score was produced by the learner and flagged for
                supervisor sampling that never happened. It is not a credential. Lecture videos are embedded from their
                original channels and were link-verified at the date shown; the micrographs are real, licensed images from
                Wikimedia Commons with author and license attached — they are teaching material, not your multi-headed scope.
                External validation — a pathologist sampling your work — is the one thing this app cannot give you, and the
                one thing you should arrange.
              </div>
            </div>
          )}

          {view === "plan" && (
            <div>
              <div className="eyebrow">Study plan</div>
              <h1 className="display" style={{ fontSize: 40 }}>Twelve months, six sessions a week</h1>
              <p className="lede" style={{ fontSize: 16 }}>
                The plan assumes 8–10 hours a week. Half load doubles the calendar to 24 months; the order matters more than the
                speed. Each month carries a focus, a deliverable, and — at the end of each quarter — a gate.
              </p>

              <div className="mt-3">
                <table className="tbl">
                  <thead>
                    <tr><th>Month</th><th>Focus</th><th>Deliverable</th><th>Gate</th></tr>
                  </thead>
                  <tbody>
                    {[
                      ["1", "The biopsy itself: anatomy, triage, adequacy, LM, IF, EM", "Sign-out template v1", ""],
                      ["2", "The nephrotic core: MCD, FSGS, membranous, inherited podocytopathies", "Nephrotic differential table", ""],
                      ["3", "Diabetes, vessels, TMA, clinical correlation", "Biopsy report set (5 cases)", "Q1"],
                      ["4", "IgA nephropathy, the complement family, MPGN", "Alternative-pathway diagram", ""],
                      ["5", "Lupus nephritis, crescentic GN, ANCA, anti-GBM, vascular mimics", "Activity/chronicity worksheet", ""],
                      ["6", "Tubulointerstitial, crystals, amyloid, MGRS", "CARE-format case report", "Q2"],
                      ["7", "Cystic disease and adult renal tumours", "WHO/ISUP entity table with IHC panels", ""],
                      ["8", "Transplant pathology and the Banff schema", "Allograft biopsy manuscript v1", ""],
                      ["9", "Paediatric renal tumours and pattern-based mastery", "One structured peer review", "Q3"],
                      ["10", "The differential engine: matrix, pair rules, traps", "Differential matrix v2, Top-25 traps", ""],
                      ["11", "Professional, research, and teaching craft", "Specific aims, rubric, mentorship plan", ""],
                      ["12", "Capstone, board simulation, maintenance calendar", "Portfolio v2 and readiness statement", "Q4"]
                    ].map((r) => (
                      <tr key={r[0]}>
                        <td className="mono">M{r[0]}</td>
                        <td>{r[1]}</td>
                        <td className="small">{r[2]}</td>
                        <td>{r[3] ? <span className="pill red">{r[3]}</span> : <span className="muted small">—</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="sub mt-4" style={{ marginTop: 34 }}>The weekly rhythm</h3>
              <div className="grid grid-3">
                {[
                  ["S1 · Content", "Skim the structure, then a second pass with notes — the two-pass loop."],
                  ["S2 · Content", "Continue, then build the diagram from memory: deposit maps, cascades, Banff trees."],
                  ["S3 · Apply", "Image-based unknowns, algorithm drills, written differentials. Log every error."],
                  ["S4 · Sources", "Bank next week's sources, verify links, maintain the reading ledger."],
                  ["S5 · Project", "Advance the quarter's deliverable: template, matrix, manuscript, review, rubric."],
                  ["S6 · Recall", "Card review and a weekly close: covered, weak, next."]
                ].map(([t, d]) => (
                  <div key={t} className="card flat">
                    <h4>{t}</h4>
                    <p>{d}</p>
                  </div>
                ))}
              </div>

              <h3 className="sub mt-4">How the plan is paced</h3>
              <div className="grid grid-2">
                <div className="callout">
                  <b>Batch, then review</b>
                  Run windows of about 20 sessions, then stop and compare depth against coverage. Longer windows produced
                  leaner work per session.
                </div>
                <div className="callout">
                  <b>Cards are an outcome, not a goal</b>
                  4–6 new cards a week plus a monthly target, with deficits closed in the following month. The deck finished at
                  564 cards because the habit held, not because the number was chased.
                </div>
                <div className="callout">
                  <b>Decide the paywall question in Month 1</b>
                  Choose up front which paywalled anchors you will buy and which you will replace with open-access consensus,
                  and disclose the gap in your portfolio.
                </div>
                <div className="callout">
                  <b>Verify the image sources in Week 1</b>
                  Biopsy interpretation is a visual craft. Confirm that the atlases load and are licensed for you before the
                  first apply session.
                </div>
              </div>
            </div>
          )}

          {view === "curriculum" && (
            <div>
              <div className="eyebrow">Curriculum</div>
              <h1 className="display" style={{ fontSize: 40 }}>Twelve modules, four quarters</h1>
              <p className="lede" style={{ fontSize: 16 }}>
                Read in order the first time. The order is the argument: biopsy fundamentals before glomerular disease, glomerular
                disease before tubulointerstitial, tumours and transplant after the patterns are secure, and differential mastery last.
              </p>

              <div className="mt-4">
                {quarters.map((q) => {
                  const mods = modules.filter((m) => m.quarter === q.n);
                  return (
                    <div key={q.n} className="mb-3">
                      <h3 className="sub" style={{ fontSize: 17, letterSpacing: "0.04em", color: "var(--oxblood)" }}>
                        Quarter {q.n} · {q.months} — {q.title}
                      </h3>
                      {mods.map((m) => (
                        <div key={m.number} className="card flat" style={{ marginBottom: 10, padding: 0 }}>
                          <button
                            className="nav-item"
                            style={{ color: "var(--ink)", width: "100%", borderRadius: "9px", padding: "14px 18px" }}
                            onClick={() => setOpenModule(openModule === m.number ? null : m.number)}
                          >
                            <span className="num" style={{ color: "var(--ink-faint)" }}>{String(m.number).padStart(2, "0")}</span>
                            <span style={{ fontFamily: "var(--serif)", fontSize: 17 }}>{m.title}</span>
                            <span style={{ marginLeft: "auto", color: "var(--ink-faint)" }}>{openModule === m.number ? "−" : "+"}</span>
                          </button>
                          {openModule === m.number && (
                            <div style={{ padding: "4px 18px 16px" }}>
                              <p className="small muted" style={{ margin: "6px 0 12px" }}>{m.blurb}</p>
                              {lecturesForModule(m.number).length > 0 && (
                                <div style={{ marginBottom: 14 }}>
                                  <div className="small muted" style={{ marginBottom: 6 }}>
                                    Verified lectures for this module
                                  </div>
                                  <div className="res-list">
                                    {lecturesForModule(m.number).map((l) => (
                                      <div key={l.id + (l.unit || "")} className="res-row">
                                        <span className="res-kind">Video</span>
                                        <a href={`https://www.youtube.com/watch?v=${l.id}`} target="_blank" rel="noreferrer" style={{ flex: 1 }}>
                                          {l.title}
                                        </a>
                                        <span className="pill">{l.channel}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                              {m.units.map((u) => {
                                const done = progress.units.includes(u.id);
                                return (
                                  <div
                                    key={u.id}
                                    className="res-row"
                                    style={{ cursor: "pointer", alignItems: "center" }}
                                    onClick={() => goUnit(u.id)}
                                  >
                                    <span className="res-kind">{u.id}</span>
                                    <span style={{ flex: 1 }}>{u.title}</span>
                                    <span className="pill">{u.minutes} min</span>
                                    <span className={`dot ${done ? "done" : ""}`} />
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {view === "unit" && unit && (
            <div className="unit-body">
              <button className="btn ghost small mb-2" onClick={() => setView("curriculum")}>← Curriculum</button>
              <div className="unit-head">
                <div className="eyebrow">Module {unit.module} · {unit.minutes} minutes</div>
                <h1 className="display" style={{ fontSize: 38, maxWidth: "26ch" }}>{unit.title}</h1>
              </div>

              {unitLectures.length > 0 && (
                <>
                  <div className="sec-label">
                    <h3>Watch · lecture videos</h3>
                    <span className="badge">{unitLectures.length} link-verified</span>
                  </div>
                  <div className="vid-grid">
                    {unitLectures.map((l) => <LectureCard key={l.id + (l.unit || "")} lecture={l} />)}
                  </div>
                </>
              )}

              {unitImages.length > 0 && (
                <>
                  <div className="sec-label">
                    <h3>See · real micrographs</h3>
                    <span className="badge">licensed · attributed</span>
                  </div>
                  <div className="img-grid">
                    {unitImages.map((im) => <RealFigure key={im.key} image={im} />)}
                  </div>
                </>
              )}

              <div className="sec-label"><h3>Read · the unit in brief</h3></div>
              <div className="prose">
                <p>{unit.body[0]}</p>
              </div>

              <h3>Key points</h3>
              <ul className="keylist">
                {unit.keyPoints.map((k) => <li key={k}>{k}</li>)}
              </ul>

              <AdvancedBlock tables={unitTables} notes={unitNotes} />

              {unit.body.length > 1 && (
                <details className="deepnotes">
                  <summary>Extended notes — full text ({unit.body.length - 1} more {unit.body.length - 1 === 1 ? "paragraph" : "paragraphs"})</summary>
                  <div className="deepnotes-body">
                    <div className="prose">
                      {unit.body.slice(1).map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                  </div>
                </details>
              )}

              <h3>Traps</h3>
              <div className="callout trap">
                <b>Where this unit is usually misread</b>
                <ul className="keylist" style={{ marginBottom: 0 }}>
                  {unit.traps.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>

              {unit.figures && unit.figures.length > 0 && (
                <details className="deepnotes">
                  <summary>Schematic plates ({unit.figures.length}) — original diagrams, not micrographs</summary>
                  <div className="deepnotes-body">
                    {unit.figures.map((f) => <Plate key={f.id} id={f.id} caption={f.caption} />)}
                  </div>
                </details>
              )}

              <h3>Resources for this unit</h3>
              <div className="res-list">
                {unit.resources.map((r) => (
                  <div key={r.label} className="res-row">
                    <span className="res-kind">{r.kind}</span>
                    <span style={{ flex: 1 }}>
                      {r.url ? <a href={r.url} target="_blank" rel="noreferrer">{r.label}</a> : <span>{r.label}</span>}
                      {r.note && <span className="muted" style={{ display: "block", fontSize: 12.5 }}>{r.note}</span>}
                    </span>
                    {r.verified && <span className="pill">{r.verified === "V" ? "verified" : r.verified === "P" ? "banked" : "domain"}</span>}
                  </div>
                ))}
              </div>

              <div className="divider" />
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                <button className={progress.units.includes(unit.id) ? "btn ghost" : "btn"} onClick={() => toggleUnit(unit.id)}>
                  {progress.units.includes(unit.id) ? "✓ Read — mark unread" : "Mark as read"}
                </button>
                {prevUnit && <button className="btn ghost small" onClick={() => goUnit(prevUnit.id)}>← {prevUnit.id}</button>}
                {nextUnit && <button className="btn ghost small" onClick={() => goUnit(nextUnit.id)}>{nextUnit.id} →</button>}
              </div>
            </div>
          )}

          {view === "lab" && (
            <div>
              <div className="eyebrow">Interactive</div>
              <h1 className="display" style={{ fontSize: 40 }}>The visual lab</h1>
              <p className="lede" style={{ fontSize: 16 }}>
                Scoring systems and marker panels are learned by doing. Every tool here is a teaching approximation: it reproduces
                the structure of the real score, not the clinical judgement that surrounds it.
              </p>

              <div className="grid grid-2 mt-3">
                <div className="card">
                  <h4>MEST-C score</h4>
                  <p className="mt-1">The Oxford classification for IgA nephropathy, built from the five lesions.</p>
                </div>
                <div className="card">
                  <h4>Banff category builder</h4>
                  <p className="mt-1">Select the lesion scores and the serology; the category is re-derived.</p>
                </div>
                <div className="card">
                  <h4>IHC panel matcher</h4>
                  <p className="mt-1">Toggle the markers and watch the tumour differential re-rank.</p>
                </div>
                <div className="card">
                  <h4>IF matrix explorer</h4>
                  <p className="mt-1">Reactant × compartment: the fastest way to a shortlist in medical kidney disease.</p>
                </div>
              </div>

              <div className="card mt-3">
                <Lab />
              </div>

              <div className="divider" />
              <h2 className="section">Motion graphics</h2>
              <p className="lede" style={{ fontSize: 15, maxWidth: "70ch" }}>
                Mechanisms that are hard to hold in the head: a barrier that fails, a cascade that amplifies, a crescent that
                fills a space, a complex that forms in situ, a kidney that fills with cysts.
              </p>
              <div className="mt-3">
                <Motion />
              </div>
            </div>
          )}

          {view === "signout" && (
            <div>
              <div className="eyebrow">Live experience</div>
              <h1 className="display" style={{ fontSize: 40 }}>The sign-out room</h1>
              <p className="lede" style={{ fontSize: 16 }}>
                Six cases, each with a requisition question, a set of findings, two decision steps, and a ranked differential.
                This is the closest substitute for standing at a multi-headed scope.
              </p>
              <div className="mt-3">
                <SignOut />
              </div>
            </div>
          )}

          {view === "assess" && (
            <div>
              <div className="eyebrow">Assessment</div>
              <h1 className="display" style={{ fontSize: 40 }}>Practice and gates</h1>
              <p className="lede" style={{ fontSize: 16 }}>
                Practice shows the explanation as you go. The gates do not: answer everything, submit, then read the review.
                The bar is 80%.
              </p>
              <div className="mt-3">
                <Assessment onExit={() => {}} />
              </div>
            </div>
          )}

          {view === "library" && (
            <div>
              <div className="eyebrow">Library</div>
              <h1 className="display" style={{ fontSize: 40 }}>Sources, atlases, and further reading</h1>
              <p className="lede" style={{ fontSize: 16 }}>
                Every link carries a status tag. <b>V</b> means the URL was surfaced and captured during the build; <b>P</b> means
                the identifier was banked in the completed program's own source library; <b>D</b> means a stable domain-level link
                — navigate from the index page. Verify each one in Week 1 before you depend on it.
              </p>

              <div className="callout" style={{ marginTop: 18 }}>
                <b>Archive on Google Drive</b>
                Every book, article and guideline named below is stored in the Renal Academy library archive —
                full text where open access, an abstract or bibliographic dossier where paywalled. Open-access figures are
                reproduced inside the units; the archive itself never stores pirated copies.
                <div style={{ marginTop: 8 }}>
                  <a href={archiveFolderUrl} target="_blank" rel="noreferrer">Open the Drive archive ↗</a>
                </div>
              </div>

              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "24px 0 18px" }}>
                {["All", "Guideline", "Paper", "Book", "Atlas", "Course", "Video", "Tool", "Standard"].map((k) => (
                  <button key={k} className={`btn small ${libFilter === k ? "" : "ghost"}`} onClick={() => setLibFilter(k)}>{k}</button>
                ))}
              </div>

              <div className="res-list">
                {library
                  .filter((l) => libFilter === "All" || l.kind === libFilter)
                  .map((l) => (
                    <div key={l.title} className="res-row" style={{ alignItems: "baseline" }}>
                      <span className="res-kind">{l.kind}</span>
                      <span style={{ flex: 1 }}>
                        {l.url ? <a href={l.url} target="_blank" rel="noreferrer">{l.title}</a> : <span>{l.title}</span>}
                        <span className="muted" style={{ display: "block", fontSize: 12.5 }}>{l.note}</span>
                        {archiveIndex.find((a) => a.title === l.title) && (
                          <span className="muted" style={{ display: "block", fontSize: 12 }}>
                            Archive: {archiveIndex.find((a) => a.title === l.title)?.status}
                          </span>
                        )}
                      </span>
                      <span className="pill">{l.tier}</span>
                      {l.verified && <span className="pill">{l.verified}</span>}
                    </div>
                  ))}
              </div>

              <div className="divider" />
              <h2 className="section">Video, by search</h2>
              <p className="lede" style={{ fontSize: 15, maxWidth: "72ch" }}>
                Lecture videos are now embedded directly inside each unit — {lectures.length} of them,
                each link-verified at the date shown. These search links complement them: they keep working
                when a channel reorganizes and let you sweep a whole topic across channels. Verify the
                channel before you cite it.
              </p>
              <div className="grid grid-2 mt-2">
                {videoSearches.map((v) => (
                  <div key={v.topic} className="res-row">
                    <span className="res-kind">Video</span>
                    <a href={v.url} target="_blank" rel="noreferrer" style={{ flex: 1 }}>{v.topic}</a>
                  </div>
                ))}
              </div>

              <div className="divider" />
              <h2 className="section">The weekly rhythm</h2>
              <table className="tbl">
                <thead>
                  <tr><th>Session</th><th>Type</th><th>What happens</th></tr>
                </thead>
                <tbody>
                  {[
                    ["S1", "Content", "First pass skim, then a second pass with notes — the two-pass loop"],
                    ["S2", "Content", "Continue, then build the diagram from memory (deposit maps, cascades, Banff trees)"],
                    ["S3", "Apply", "Image-based unknowns, algorithm drills, written differentials; log every error"],
                    ["S4", "Sources", "Bank next week's sources, verify links, maintain the reading ledger"],
                    ["S5", "Project", "Advance the quarter's deliverable (template, matrix, manuscript, review, rubric)"],
                    ["S6", "Recall", "Card review and a weekly close: covered, weak, next"]
                  ].map((r) => (
                    <tr key={r[0]}>
                      <td className="mono">{r[0]}</td>
                      <td><span className="pill teal">{r[1]}</span></td>
                      <td>{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {view === "guidelines" && (
            <div>
              <div className="eyebrow">Advanced layer</div>
              <h1 className="display" style={{ fontSize: 40 }}>Guideline tables</h1>
              <p className="lede" style={{ fontSize: 16 }}>
                The operative tables from the archived guidelines, reproduced with their source. These are the numbers a
                sign-out is argued from: MEST-C, the ISN/RPS classes, the Banff lesion scores, the tolvaptan threshold and
                the WHO 2022 renamings. Each table is also embedded in the module that uses it.
              </p>

              <div className="grid grid-3 mt-3">
                <div className="stat"><div className="n">{guidelineTables.length}</div><div className="l">Tables</div></div>
                <div className="stat"><div className="n">{new Set(guidelineTables.map((t) => t.module)).size}</div><div className="l">Modules covered</div></div>
                <div className="stat"><div className="n">{archiveIndex.filter((a) => a.status.toLowerCase().includes("archived")).length}</div><div className="l">Archived documents</div></div>
              </div>

              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
                const tables = tablesForModule(m);
                const notes = notesForModule(m);
                if (tables.length === 0 && !notes) return null;
                const mod = modules.find((x) => x.number === m);
                return (
                  <div key={m} className="mt-4">
                    <h2 className="section">Module {String(m).padStart(2, "0")} · {mod?.title}</h2>
                    {notes && (
                      <div className="callout" style={{ marginBottom: 12 }}>
                        <b>{notes.title}</b>
                        <ul className="keylist" style={{ marginBottom: 0 }}>
                          {notes.points.map((p) => (
                            <li key={p.text}>
                              {p.text}
                              <span className="muted" style={{ display: "block", fontSize: 12 }}>— {p.source}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {tables.map((t) => <GuidelineTableView key={t.id} table={t} />)}
                  </div>
                );
              })}
            </div>
          )}

          {view === "progress" && (
            <div>
              <div className="eyebrow">Record</div>
              <h1 className="display" style={{ fontSize: 40 }}>{firstNameOf(user)}&apos;s progress</h1>
              <p className="lede" style={{ fontSize: 16 }}>
                Synced to your account on the server, and mirrored in this browser — it follows you
                across devices. The record is for you, not for a credential.
              </p>

              <div className="grid grid-4 mt-3">
                <div className="stat"><div className="n">{Math.round(pct * 100)}%</div><div className="l">Units read</div></div>
                <div className="stat"><div className="n">{progress.cases.length}/6</div><div className="l">Sign-outs</div></div>
                <div className="stat"><div className="n">{Object.keys(progress.exams).length}/4</div><div className="l">Gates attempted</div></div>
                <div className="stat"><div className="n">{Object.values(progress.exams).filter((e) => e.passed).length}</div><div className="l">Gates passed</div></div>
              </div>

              <h3 className="sub mt-4">Gate record</h3>
              {Object.keys(progress.exams).length === 0 ? (
                <p className="muted">No gate attempted yet.</p>
              ) : (
                <table className="tbl">
                  <thead><tr><th>Gate</th><th>Score</th><th>Result</th><th>Date</th></tr></thead>
                  <tbody>
                    {Object.entries(progress.exams).map(([id, e]) => (
                      <tr key={id}>
                        <td className="mono">{id}</td>
                        <td className="mono">{e.score}/{e.total} ({Math.round((e.score / e.total) * 100)}%)</td>
                        <td><span className={`pill ${e.passed ? "teal" : "red"}`}>{e.passed ? "Passed" : "Below bar"}</span></td>
                        <td className="small muted">{new Date(e.at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              <h3 className="sub mt-4">Units read</h3>
              {progress.units.length === 0 ? (
                <p className="muted">No units marked as read yet.</p>
              ) : (
                <div className="grid grid-4">
                  {progress.units.map((id) => (
                    <div key={id} className="pill teal" style={{ justifyContent: "center" }}>{id}</div>
                  ))}
                </div>
              )}

              <div className="divider" />
              <button className="btn ghost" onClick={() => { if (confirm("Clear all progress (local and synced)?")) reset(); }}>Reset record</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
