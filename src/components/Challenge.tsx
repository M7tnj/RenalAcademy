"use client";

import React, { useMemo, useState } from "react";
import { imageQuestions, patternQuestions, externalPractice } from "@/data/challenges";
import { questions } from "@/data/assessments";
import { withBase } from "@/lib/base";

type Mode = "image" | "pattern" | "rapid" | "external";

function useDrill<T>(items: T[]) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const item = items[idx];
  const reset = () => { setIdx(0); setPicked(null); setScore(0); setDone(false); };
  const answer = (i: number, correct: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === correct) setScore((s) => s + 1);
  };
  const next = () => {
    if (idx + 1 >= items.length) { setDone(true); return; }
    setIdx((i) => i + 1);
    setPicked(null);
  };
  return { idx, picked, score, done, item, reset, answer, next };
}

function Result({ score, total, onRetry }: { score: number; total: number; onRetry: () => void }) {
  const pct = Math.round((score / total) * 100);
  return (
    <div className="score-hero">
      <div className={`big ${pct >= 70 ? "" : "fail"}`}>{pct}%</div>
      <div className="cap">{score} of {total} correct</div>
      <p className="mt-2" style={{ fontSize: 14 }}>
        {pct >= 70 ? "Solid pattern recognition. Write down the ones you missed and re-run the drill." : "Below 70%. Read the explanations, then re-run the same set before moving on."}
      </p>
      <button className="btn ghost" onClick={onRetry} style={{ marginTop: 14 }}>Run again</button>
    </div>
  );
}

export default function Challenge() {
  const [mode, setMode] = useState<Mode>("image");

  if (mode === "external") {
    return (
      <div className="card mt-3">
        <h3 className="sub">External practice platforms</h3>
        <p className="small muted">Registered and free-to-browse sources for image-based and board-style renal pathology practice. These are external sites; the portal does not control their content.</p>
        <div className="res-list">
          {externalPractice.map((p) => (
            <div key={p.title} className="res-row">
              <span className="res-kind">Practice</span>
              <span style={{ flex: 1 }}>
                <a href={p.url} target="_blank" rel="noreferrer">{p.title}</a>
                <span className="muted" style={{ display: "block", fontSize: 12.5 }}>{p.note}</span>
              </span>
            </div>
          ))}
        </div>
        <button className="btn ghost small mt-2" onClick={() => setMode("image")}>← Back to challenge modes</button>
      </div>
    );
  }

  return (
    <div className="card mt-3">
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {([["image", "Image challenge"], ["pattern", "IF pattern match"], ["rapid", "Rapid fire"], ["external", "External practice"]] as [Mode, string][]).map(([m, label]) => (
          <button key={m} className={`btn small ${mode === m ? "" : "ghost"}`} onClick={() => setMode(m)}>{label}</button>
        ))}
      </div>

      {mode === "image" && <ImageDrill />}
      {mode === "pattern" && <PatternDrill />}
      {mode === "rapid" && <RapidDrill />}
    </div>
  );
}

function ImageDrill() {
  const d = useDrill(imageQuestions);
  if (d.done) return <Result score={d.score} total={imageQuestions.length} onRetry={d.reset} />;
  const q = d.item;
  return (
    <div>
      <div className="sec-label">
        <h3>Image challenge — {d.idx + 1} of {imageQuestions.length}</h3>
        <span className="badge">real micrograph · licensed</span>
      </div>
      <div className="img-grid" style={{ marginBottom: 12 }}>
        <figure className="real-fig">
          <div className="img-box"><img src={withBase(q.image)} alt={q.alt} /></div>
          <figcaption>
            <b>{q.alt}</b>
            <span className="lic">Source: {q.source}</span>
          </figcaption>
        </figure>
      </div>
      <p className="prose" style={{ fontSize: 14.5 }}>{q.prompt}</p>
      <div className="opt-list">
        {q.options.map((o, i) => (
          <button
            key={o}
            className={`opt ${d.picked !== null ? (i === q.answer ? "correct" : i === d.picked ? "wrong" : "") : ""}`}
            onClick={() => d.answer(i, q.answer)}
          >
            {o}
          </button>
        ))}
      </div>
      {d.picked !== null && (
        <div className="callout" style={{ marginTop: 10 }}>
          <b>{d.picked === q.answer ? "Correct" : "Not quite"}</b>
          {q.explanation}
          <div style={{ marginTop: 10 }}>
            <button className="btn small" onClick={d.next}>{d.idx + 1 === imageQuestions.length ? "Finish" : "Next image"}</button>
          </div>
        </div>
      )}
    </div>
  );
}

function PatternDrill() {
  const d = useDrill(patternQuestions);
  if (d.done) return <Result score={d.score} total={patternQuestions.length} onRetry={d.reset} />;
  const q = d.item;
  return (
    <div>
      <div className="sec-label">
        <h3>IF pattern match — {d.idx + 1} of {patternQuestions.length}</h3>
        <span className="badge">reactant × compartment</span>
      </div>
      <div className="callout" style={{ marginBottom: 12 }}>
        <b>Immunofluorescence finding</b>
        {q.pattern}
      </div>
      <p className="small muted">Which diagnosis does this pattern indicate?</p>
      <div className="opt-list">
        {q.options.map((o, i) => (
          <button
            key={o}
            className={`opt ${d.picked !== null ? (i === q.answer ? "correct" : i === d.picked ? "wrong" : "") : ""}`}
            onClick={() => d.answer(i, q.answer)}
          >
            {o}
          </button>
        ))}
      </div>
      {d.picked !== null && (
        <div className="callout" style={{ marginTop: 10 }}>
          <b>{d.picked === q.answer ? "Correct" : "Not quite"}</b>
          {q.explanation}
          <span className="muted" style={{ display: "block", fontSize: 12, marginTop: 4 }}>— {q.source}</span>
          <div style={{ marginTop: 10 }}>
            <button className="btn small" onClick={d.next}>{d.idx + 1 === patternQuestions.length ? "Finish" : "Next pattern"}</button>
          </div>
        </div>
      )}
    </div>
  );
}

function RapidDrill() {
  const pool = useMemo(() => [...questions].sort(() => Math.random() - 0.5).slice(0, 10), []);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [seconds, setSeconds] = useState(20);
  const [done, setDone] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);

  React.useEffect(() => {
    if (done || picked !== null) return;
    if (seconds <= 0) { advance(null); return; }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds, picked, done]);

  function advance(choice: number | null) {
    if (choice !== null && choice === pool[idx].answer) setScore((s) => s + 1);
    if (idx + 1 >= pool.length) { setDone(true); return; }
    setIdx((i) => i + 1);
    setPicked(null);
    setSeconds(20);
  }

  if (done) {
    return (
      <div className="score-hero">
        <div className={`big ${score >= 7 ? "" : "fail"}`}>{score}/{pool.length}</div>
        <div className="cap">Rapid fire — 20 seconds per question</div>
        <p className="mt-2" style={{ fontSize: 14 }}>{score >= 7 ? "Fast and accurate. The clock is the point." : "Speed without accuracy is noise. Re-run the set and slow down."}</p>
        <button className="btn ghost" onClick={() => window.location.reload()} style={{ marginTop: 12 }}>Run again</button>
      </div>
    );
  }

  const q = pool[idx];
  return (
    <div>
      <div className="sec-label">
        <h3>Rapid fire — {idx + 1} of {pool.length}</h3>
        <span className="badge">{seconds}s</span>
      </div>
      <div className="q-card">
        <div className="small muted" style={{ marginBottom: 6 }}>{q.stem}</div>
        <div className="opt-list">
          {q.options.map((o, i) => (
            <button key={o} className="opt" onClick={() => { setPicked(i); advance(i); }}>{o}</button>
          ))}
        </div>
      </div>
      <p className="small muted mt-1">Score {score} · the timer resets on each question.</p>
    </div>
  );
}
