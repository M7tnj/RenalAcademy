"use client";

import React, { useState } from "react";
import { cases } from "@/data/cases";
import { useProgress } from "@/lib/progress";

export default function SignOut() {
  const { progress, recordCase } = useProgress();
  const [active, setActive] = useState<string | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [chosen, setChosen] = useState<Record<string, number>>({});

  const c = cases.find((x) => x.id === active);

  const open = (id: string) => {
    setActive(id);
    setStepIdx(0);
    setChosen({});
  };

  if (!c) {
    return (
      <div>
        <div className="grid grid-2">
          {cases.map((x) => {
            const done = progress.cases.includes(x.id);
            return (
              <div key={x.id} className="module-row" onClick={() => open(x.id)} style={{ cursor: "pointer" }}>
                <div className="module-num">{x.id}</div>
                <div>
                  <h3 className="module-title" style={{ fontSize: 17 }}>{x.title}</h3>
                  <p className="module-blurb">{x.subtitle}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span className={`pill ${done ? "teal" : ""}`}>{done ? "Completed" : x.difficulty}</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="divider" />
        <h3 className="sub">How to use the room</h3>
        <div className="grid grid-3">
          <div className="card flat">
            <h4>1. Read the question</h4>
            <p>Every requisition carries a clinical question. The biopsy is an answer to that question, not a description of tissue.</p>
          </div>
          <div className="card flat">
            <h4>2. Choose the study</h4>
            <p>Each step asks for the study that resolves the branch. Choosing a test that does not resolve the pair is the commonest error.</p>
          </div>
          <div className="card flat">
            <h4>3. Commit to a rank</h4>
            <p>Give five diagnoses in order, with the evidence for and against the first. A single answer is not a differential.</p>
          </div>
        </div>
      </div>
    );
  }

  const step = c.steps[stepIdx];
  const selected = chosen[`${c.id}-${stepIdx}`];
  const finished = stepIdx >= c.steps.length;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
        <div>
          <div className="eyebrow">Sign-out · {c.id} · {c.difficulty}</div>
          <h2 className="section" style={{ fontSize: 28 }}>{c.title}</h2>
          <p className="muted" style={{ margin: 0 }}>{c.subtitle}</p>
        </div>
        <button className="btn ghost small" onClick={() => setActive(null)}>All cases</button>
      </div>

      <div className="prose mt-3">
        {c.vignette.map((p, i) =>
          p.startsWith("The clinical question") ? (
            <p key={i} style={{ borderLeft: "3px solid var(--teal)", paddingLeft: 14, color: "var(--ink)", fontStyle: "italic" }}>{p}</p>
          ) : (
            <p key={i}>{p}</p>
          )
        )}
      </div>

      <h3 className="sub mt-3">The material</h3>
      <div className="grid grid-3">
        {c.initial.map((f) => (
          <div key={f.label} className="card flat" style={{ background: "#fff" }}>
            <div className="pill teal" style={{ marginBottom: 8 }}>{f.label}</div>
            <p style={{ fontSize: 13 }}>{f.findings}</p>
          </div>
        ))}
      </div>

      {!finished && (
        <div className="mt-3">
          <h3 className="sub">Step {stepIdx + 1} of {c.steps.length}</h3>
          <div className="q-card">
            <p className="q-text" style={{ fontSize: 17 }}>{step.prompt}</p>
            {step.options.map((o, i) => {
              let cls = "opt";
              if (selected === i) cls += " selected";
              if (selected !== undefined) {
                cls += " locked";
                if (i === step.answer) cls += " correct";
                if (selected === i && i !== step.answer) cls += " wrong";
              }
              return (
                <div key={i} className={cls} onClick={() => selected === undefined && setChosen((s) => ({ ...s, [`${c.id}-${stepIdx}`]: i }))}>
                  <span className="letter">{String.fromCharCode(65 + i)}</span>
                  <span>
                    <b>{o.label}</b>
                    <span className="muted" style={{ display: "block", fontSize: 12.5 }}>{o.detail}</span>
                  </span>
                </div>
              );
            })}
            {selected !== undefined && (
              <div className="explain">
                <b>{selected === step.answer ? "Correct. " : "Not the best test. "}</b>
                {step.teaching}
              </div>
            )}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
            <button
              className="btn"
              disabled={selected === undefined}
              onClick={() => {
                if (stepIdx + 1 < c.steps.length) setStepIdx((s) => s + 1);
                else {
                  setStepIdx(c.steps.length);
                  recordCase(c.id);
                }
              }}
            >
              {stepIdx + 1 < c.steps.length ? "Next step" : "Open the differential"}
            </button>
          </div>
        </div>
      )}

      {finished && (
        <div className="mt-3">
          <h3 className="sub">Ranked differential</h3>
          <ol className="keylist">
            {c.finalDifferential.map((d, i) => <li key={d}><b>{i + 1}.</b> {d}</li>)}
          </ol>

          <h3 className="sub mt-3">Synthesis</h3>
          <div className="prose">
            {c.synthesis.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <div className="callout mt-3">
            <b>Sign-out pearls</b>
            <ul className="keylist" style={{ marginBottom: 0 }}>
              {c.pearls.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <button className="btn ghost" onClick={() => setActive(null)}>Back to all cases</button>
            <button className="btn" onClick={() => { const i = cases.findIndex((x) => x.id === c.id); open(cases[(i + 1) % cases.length].id); }}>
              Next case
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
