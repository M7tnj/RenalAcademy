"use client";

import React, { useMemo, useState } from "react";
import { questions, exams } from "@/data/assessments";
import type { QuizQuestion } from "@/data/types";
import { useProgress } from "@/lib/progress";
import Challenge from "@/components/Challenge";

function pick(questionsIn: QuizQuestion[], n: number): QuizQuestion[] {
  const pool = [...questionsIn].sort(() => Math.random() - 0.5);
  return pool.slice(0, Math.min(n, pool.length));
}

function QuestionCard({
  q,
  index,
  selected,
  locked,
  onSelect
}: {
  q: QuizQuestion;
  index: number;
  selected: number | null;
  locked: boolean;
  onSelect?: (i: number) => void;
}) {
  return (
    <div className="q-card">
      <div className="q-meta">
        <span className="pill teal">Question {index + 1}</span>
        <span className="pill">{q.level}</span>
        <span className="pill">Module {q.module}</span>
      </div>
      <p className="q-text">{q.stem}</p>
      {q.options.map((opt, i) => {
        let cls = "opt";
        if (selected === i) cls += " selected";
        if (locked) {
          cls += " locked";
          if (i === q.answer) cls += " correct";
          if (selected === i && i !== q.answer) cls += " wrong";
        }
        return (
          <div key={i} className={cls} onClick={() => !locked && onSelect?.(i)}>
            <span className="letter">{String.fromCharCode(65 + i)}</span>
            <span>{opt}</span>
          </div>
        );
      })}
      {locked && (
        <div className="explain">
          <b>{selected === q.answer ? "Correct. " : "Not quite. "}</b>
          {q.explanation}
          <div className="small muted" style={{ marginTop: 6 }}>Source: {q.source}</div>
        </div>
      )}
    </div>
  );
}

export default function Assessment({ onExit }: { onExit: () => void }) {
  const { recordQuiz, recordExam } = useProgress();
  const [mode, setMode] = useState<"menu" | "practice" | "exam" | "result">("menu");
  const [scope, setScope] = useState<number>(1);
  const [examId, setExamId] = useState("Q1");
  const [pool, setPool] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [result, setResult] = useState<{ score: number; total: number; passed: boolean; title: string } | null>(null);

  const startPractice = () => {
    const scoped = questions.filter((q) => q.module === scope);
    setPool(pick(scoped, Math.min(6, scoped.length)));
    setAnswers({});
    setRevealed({});
    setIdx(0);
    setMode("practice");
  };

  const startExam = () => {
    const exam = exams.find((e) => e.id === examId)!;
    const scoped = questions.filter((q) => exam.modules.includes(q.module));
    setPool(pick(scoped, Math.min(exam.questions, scoped.length)));
    setAnswers({});
    setRevealed({});
    setIdx(0);
    setMode("exam");
  };

  const score = () => {
    let s = 0;
    pool.forEach((q) => {
      if (answers[q.id] === q.answer) s += 1;
    });
    return s;
  };

  const submit = () => {
    const s = score();
    const exam = exams.find((e) => e.id === examId)!;
    const passed = s / pool.length >= 0.8;
    setResult({ score: s, total: pool.length, passed, title: exam.title });
    recordExam(examId, s, pool.length);
    const allRevealed: Record<string, boolean> = {};
    pool.forEach((q) => { allRevealed[q.id] = true; });
    setRevealed(allRevealed);
    setMode("result");
  };

  if (mode === "menu") {
    return (
      <div>
        <div className="grid grid-2 mt-2">
          <div className="card">
            <h4>Practice by module</h4>
            <p className="mt-1">Six questions from a single module, with the explanation shown after each answer.</p>
            <div style={{ marginTop: 14 }}>
              <select className="inp" value={scope} onChange={(e) => setScope(Number(e.target.value))} style={{ width: "100%" }}>
                {Array.from({ length: 12 }).map((_, i) => (
                  <option key={i} value={i + 1}>Module {i + 1}</option>
                ))}
              </select>
            </div>
            <button className="btn mt-2" onClick={startPractice}>Start practice</button>
          </div>
          <div className="card">
            <h4>Gate examinations</h4>
            <p className="mt-1">Closed-book style: answer every question, then submit. The pass mark is 80%.</p>
            <div style={{ marginTop: 14 }}>
              <select className="inp" value={examId} onChange={(e) => setExamId(e.target.value)} style={{ width: "100%" }}>
                {exams.map((e) => (
                  <option key={e.id} value={e.id}>{e.id} — {e.title.split("—")[1]?.trim() || e.title}</option>
                ))}
              </select>
            </div>
            <button className="btn mt-2" onClick={startExam}>Start gate</button>
            <p className="small muted mt-1">{exams.find((e) => e.id === examId)?.note}</p>
          </div>
        </div>

        <h3 className="sub mt-4">Challenge modes</h3>
        <p className="small muted" style={{ marginBottom: 8 }}>
          Three additional modalities: diagnose from a licensed micrograph, match an immunofluorescence pattern to its
          disease, and a 20-second rapid-fire drill. External image-quiz platforms are listed alongside them.
        </p>
        <Challenge />

        <div className="divider" />
        <h3 className="sub">What the gates test</h3>
        <p className="prose" style={{ maxWidth: "70ch" }}>
          The original program ran four gates at the end of months 3, 6, 9, and 12: six synthetic cases each, eight in the final gate,
          closed book, 80% to pass. The first gate was failed (74.6%), repaired with a written plan, and cleared on retest; the
          trajectory finished at 95.2%. This panel samples the same scope in multiple-choice form — it is a rehearsal, not a
          replacement for case-based assessment.
        </p>
        <div className="grid grid-4 mt-3">
          <div className="stat"><div className="n">4</div><div className="l">Gates</div></div>
          <div className="stat"><div className="n">80%</div><div className="l">Pass mark</div></div>
          <div className="stat"><div className="n">8</div><div className="l">Cases in Q4</div></div>
          <div className="stat"><div className="n">{questions.length}</div><div className="l">Questions in bank</div></div>
        </div>
      </div>
    );
  }

  if (mode === "result" && result) {
    return (
      <div>
        <div className="score-hero">
          <div className={`big ${result.passed ? "" : "fail"}`}>{Math.round((result.score / result.total) * 100)}%</div>
          <div className="cap">{result.title}</div>
          <p className="mt-2" style={{ fontSize: 15 }}>
            {result.passed
              ? `Passed — ${result.score} of ${result.total} correct. The bar is 80%; anything above it is a rehearsal passed, not a credential.`
              : `Below the bar — ${result.score} of ${result.total} correct. Write the one-page repair plan before you retest: name the root cause and the fix.`}
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 16 }}>
            <button className="btn ghost" onClick={() => setMode("menu")}>Back to assessments</button>
            <button className="btn" onClick={() => { setMode("menu"); startExam(); }}>Retake</button>
          </div>
        </div>
        <div className="divider" />
        <h3 className="sub">Review</h3>
        {pool.map((q, i) => (
          <div key={q.id} className="mt-2">
            <QuestionCard q={q} index={i} selected={answers[q.id] ?? null} locked />
          </div>
        ))}
      </div>
    );
  }

  const q = pool[idx];
  const answered = Object.keys(answers).length;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, gap: 12, flexWrap: "wrap" }}>
        <div>
          <span className="pill teal">{mode === "practice" ? "Practice" : "Gate"}</span>
          <span className="pill" style={{ marginLeft: 8 }}>Question {idx + 1} of {pool.length}</span>
          <span className="pill" style={{ marginLeft: 8 }}>{answered} answered</span>
        </div>
        <button className="btn ghost small" onClick={onExit}>Exit</button>
      </div>

      <QuestionCard
        q={q}
        index={idx}
        selected={answers[q.id] ?? null}
        locked={!!revealed[q.id]}
        onSelect={(i) => {
          setAnswers((a) => ({ ...a, [q.id]: i }));
          if (mode === "practice") setRevealed((r) => ({ ...r, [q.id]: true }));
        }}
      />

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18, gap: 10, flexWrap: "wrap" }}>
        <button className="btn ghost" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>Previous</button>
        {mode === "exam" && idx < pool.length - 1 ? (
          <button className="btn" onClick={() => setIdx((i) => i + 1)}>Next</button>
        ) : mode === "practice" && idx < pool.length - 1 ? (
          <button className="btn" onClick={() => setIdx((i) => i + 1)}>Next</button>
        ) : (
          <button className="btn" onClick={submit}>{mode === "exam" ? "Submit gate" : "Submit practice"}</button>
        )}
      </div>
    </div>
  );
}
