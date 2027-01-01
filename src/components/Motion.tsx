"use client";

import React, { useEffect, useRef, useState } from "react";

type Scene = "filtration" | "complement" | "crescent" | "mn" | "adpkd";

const sceneMeta: Record<Scene, { title: string; caption: string }> = {
  filtration: {
    title: "The filtration barrier in motion",
    caption: "Albumin is filtered at the glomerulus, then reabsorbed by the proximal tubule. When the slit diaphragm fails, albumin escapes into the urine."
  },
  complement: {
    title: "The alternative pathway amplifying",
    caption: "C3 tick-over generates C3b, which binds factor B to form the C3 convertase. Regulators break the loop; loss of a regulator lets it run."
  },
  crescent: {
    title: "Crescent formation",
    caption: "GBM rupture releases fibrin and plasma proteins into Bowman's space; macrophages and proliferating epithelial cells fill it and compress the tuft."
  },
  mn: {
    title: "In-situ immune complex formation",
    caption: "Antibodies bind PLA2R on the podocyte; the complex forms on the outside of the GBM, where complement is activated and the membrane responds with spikes."
  },
  adpkd: {
    title: "Cyst growth in ADPKD",
    caption: "Cysts arise from every nephron segment, expand, and compress the surrounding parenchyma. The kidney enlarges while functional tissue falls."
  }
};

function Filtration() {
  return (
    <svg viewBox="0 0 760 320" width={760} height={320} role="img" aria-label="Filtration animation">
      <rect width={760} height={320} fill="#fff" />
      {/* capillary */}
      <rect x={40} y={60} width={680} height={70} rx={35} fill="#f6e2e2" stroke="#8c2f2f" strokeWidth={1} />
      <text x={60} y={100} fontSize={11} fill="#8c2f2f" fontFamily="ui-monospace, Menlo, monospace">capillary lumen</text>
      {/* GBM */}
      <rect x={40} y={140} width={680} height={18} fill="#c9d6d4" stroke="#14202a" strokeWidth={0.8} />
      {/* podocytes */}
      {Array.from({ length: 22 }).map((_, i) => (
        <rect key={i} x={50 + i * 31} y={158} width={14} height={26} fill="#efe2bd" stroke="#a8801f" strokeWidth={0.6} rx={3} />
      ))}
      {/* urinary space */}
      <rect x={40} y={184} width={680} height={100} fill="#f7fbfa" stroke="#d9d2c4" strokeWidth={0.6} />
      <text x={60} y={270} fontSize={11} fill="#0f4c4c" fontFamily="ui-monospace, Menlo, monospace">urinary space</text>
      {/* moving particles */}
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={90 + i * 72} cy={105} r={4.5} fill="#3b5f7a" opacity={0.85}>
          <animateMotion dur={`${3.2 + (i % 3) * 0.7}s`} repeatCount="indefinite" path={`M0,0 L0,90`} />
        </circle>
      ))}
      <text x={380} y={306} fontSize={10} fill="#6b7a86" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace">
        particles cross the GBM and slit diaphragm into the urinary space
      </text>
    </svg>
  );
}

function ComplementMotion() {
  return (
    <svg viewBox="0 0 760 320" width={760} height={320} role="img" aria-label="Complement animation">
      <rect width={760} height={320} fill="#fff" />
      <defs>
        <marker id="mAr" markerWidth={8} markerHeight={8} refX={7} refY={4} orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#14202a" />
        </marker>
      </defs>
      {[
        { x: 70, y: 90, label: "C3(H₂O)", c: "#cfdce6" },
        { x: 70, y: 210, label: "C3bBb", c: "#cfdce6" },
        { x: 300, y: 150, label: "C3b", c: "#efe2bd" },
        { x: 520, y: 90, label: "C5b–9", c: "#e8c9c9" },
        { x: 520, y: 210, label: "MAC", c: "#e8c9c9" }
      ].map((n, i) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y - 20} width={96} height={40} rx={20} fill={n.c} stroke="#14202a" strokeWidth={1}>
            <animate attributeName="opacity" values="0.55;1;0.55" dur={`${2 + i * 0.4}s`} repeatCount="indefinite" />
          </rect>
          <text x={n.x + 48} y={n.y + 4} fontSize={10} textAnchor="middle" fill="#14202a" fontFamily="ui-monospace, Menlo, monospace">{n.label}</text>
        </g>
      ))}
      <path d="M170 100 L 290 140" stroke="#14202a" strokeWidth={1.4} markerEnd="url(#mAr)" strokeDasharray="6 5" />
      <path d="M170 200 L 290 162" stroke="#14202a" strokeWidth={1.4} markerEnd="url(#mAr)" strokeDasharray="6 5" />
      <path d="M400 140 L 510 100" stroke="#14202a" strokeWidth={1.4} markerEnd="url(#mAr)" strokeDasharray="6 5" />
      <path d="M400 160 L 510 200" stroke="#14202a" strokeWidth={1.4} markerEnd="url(#mAr)" strokeDasharray="6 5" />
      <rect x={60} y={252} width={300} height={48} rx={6} fill="#e4efee" stroke="#0f4c4c" strokeWidth={0.8} />
      <text x={76} y={272} fontSize={10} fill="#0f4c4c" fontFamily="ui-monospace, Menlo, monospace">Regulators: factor H, factor I, CD46</text>
      <text x={76} y={290} fontSize={10} fill="#0f4c4c" fontFamily="ui-monospace, Menlo, monospace">Loss → amplification on GBM or endothelium</text>
      <rect x={400} y={252} width={300} height={48} rx={6} fill="#f8eaea" stroke="#8c2f2f" strokeWidth={0.8} />
      <text x={416} y={272} fontSize={10} fill="#8c2f2f" fontFamily="ui-monospace, Menlo, monospace">C3G — deposits on the GBM</text>
      <text x={416} y={290} fontSize={10} fill="#8c2f2f" fontFamily="ui-monospace, Menlo, monospace">aHUS — endothelial injury</text>
    </svg>
  );
}

function Crescent({ step }: { step: number }) {
  const steps = [
    "1. GBM rupture — fibrin leaks into Bowman's space",
    "2. Macrophages and T cells accumulate",
    "3. Parietal epithelial cells proliferate",
    "4. Cellular crescent compresses the tuft",
    "5. Fibrous crescent — irreversible scar"
  ];
  return (
    <div>
      <svg viewBox="0 0 760 320" width={760} height={320} role="img" aria-label="Crescent animation">
        <rect width={760} height={320} fill="#fff" />
        <ellipse cx={380} cy={170} rx={180} ry={140} fill="#fdfcf8" stroke="#14202a" strokeWidth={1.4} />
        <path d="M300 190 C 320 140, 390 135, 420 175 C 440 205, 400 225, 360 215" fill="none" stroke="#0f4c4c" strokeWidth={7} opacity={0.5} strokeLinecap="round" />
        {step >= 0 && (
          <path d="M300 190 C 320 140, 390 135, 420 175" fill="none" stroke="#8c2f2f" strokeWidth={3} strokeDasharray="4 4" />
        )}
        {step >= 1 && (
          <>
            <circle cx={300} cy={120} r={6} fill="#5b4a73" />
            <circle cx={340} cy={108} r={6} fill="#5b4a73" />
            <circle cx={385} cy={112} r={6} fill="#5b4a73" />
          </>
        )}
        {step >= 2 && (
          <>
            <circle cx={262} cy={150} r={7} fill="#5b4a73" />
            <circle cx={430} cy={140} r={7} fill="#5b4a73" />
            <circle cx={300} cy={95} r={7} fill="#5b4a73" />
          </>
        )}
        {step >= 3 && (
          <path d="M215 150 C 240 85, 400 70, 470 135 C 430 105, 300 105, 255 155 C 238 172, 222 165, 215 150 Z" fill="#d9d0e4" stroke="#5b4a73" strokeWidth={1.2} />
        )}
        {step >= 4 && (
          <path d="M215 150 C 240 85, 400 70, 470 135 C 430 105, 300 105, 255 155 C 238 172, 222 165, 215 150 Z" fill="#c3ccd6" stroke="#5b4a73" strokeWidth={1.2} />
        )}
        <text x={380} y={300} fontSize={11} textAnchor="middle" fill="#14202a" fontFamily="ui-monospace, Menlo, monospace">
          {steps[step]}
        </text>
      </svg>
    </div>
  );
}

function MN() {
  return (
    <svg viewBox="0 0 760 320" width={760} height={320} role="img" aria-label="In-situ immune complex animation">
      <rect width={760} height={320} fill="#fff" />
      <rect x={40} y={210} width={680} height={16} fill="#c9d6d4" stroke="#14202a" strokeWidth={0.8} />
      <text x={40} y={250} fontSize={10} fill="#14202a" fontFamily="ui-monospace, Menlo, monospace">GBM</text>
      {/* podocyte with PLA2R */}
      <path d="M120 210 C 130 160, 250 150, 300 190 C 330 210, 280 225, 240 218" fill="none" stroke="#a8801f" strokeWidth={5} strokeLinecap="round" />
      <text x={140} y={140} fontSize={10} fill="#a8801f" fontFamily="ui-monospace, Menlo, monospace">podocyte</text>
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i}>
          <circle cx={170 + i * 30} cy={196} r={6} fill="#0f4c4c" />
          <text x={162 + i * 30} y={182} fontSize={7.5} fill="#0f4c4c" fontFamily="ui-monospace, Menlo, monospace">PLA2R</text>
        </g>
      ))}
      {/* antibodies binding */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path d={`M${170 + i * 30} 196 L ${170 + i * 30} 168`} stroke="#8c2f2f" strokeWidth={2.4}>
            <animate attributeName="opacity" values="0;1;1" dur="4s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
          </path>
          <circle cx={170 + i * 30} cy={164} r={5} fill="#8c2f2f">
            <animate attributeName="opacity" values="0;1;1" dur="4s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      {/* complement */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={188 + i * 30} cy={204} r={3.4} fill="#3b5f7a">
          <animate attributeName="r" values="2.5;4.5;2.5" dur="2.2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* spikes */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${180 + i * 26} 210 L ${186 + i * 26} 198 L ${192 + i * 26} 210`} fill="none" stroke="#14202a" strokeWidth={1.4} />
      ))}
      <text x={380} y={290} fontSize={11} textAnchor="middle" fill="#14202a" fontFamily="ui-monospace, Menlo, monospace">
        antibody binds the podocyte antigen; the complex forms in situ; spikes are the membrane's response
      </text>
    </svg>
  );
}

function ADPKD() {
  return (
    <svg viewBox="0 0 760 320" width={760} height={320} role="img" aria-label="ADPKD cyst growth animation">
      <rect width={760} height={320} fill="#fff" />
      <ellipse cx={380} cy={160} rx={250} ry={130} fill="#f6efe2" stroke="#14202a" strokeWidth={1.2} />
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const r = 60 + (i % 4) * 38;
        const x = 380 + Math.cos(a) * r * 1.7;
        const y = 160 + Math.sin(a) * r * 0.85;
        return (
          <circle key={i} cx={x} cy={y} r={8 + (i % 3) * 4} fill="#fff" stroke="#a8801f" strokeWidth={1}>
            <animate attributeName="r" values={`${6 + (i % 3) * 3};${14 + (i % 3) * 5};${6 + (i % 3) * 3}`} dur={`${5 + (i % 4)}s`} repeatCount="indefinite" />
          </circle>
        );
      })}
      <text x={380} y={300} fontSize={11} textAnchor="middle" fill="#14202a" fontFamily="ui-monospace, Menlo, monospace">
        cysts expand from every nephron segment and compress the parenchyma
      </text>
    </svg>
  );
}

export default function Motion({ initial = "filtration" }: { initial?: Scene }) {
  const [scene, setScene] = useState<Scene>(initial);
  const [step, setStep] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (timer.current) clearInterval(timer.current);
    setStep(0);
    if (scene === "crescent") {
      timer.current = setInterval(() => setStep((s) => (s >= 4 ? 0 : s + 1)), 1600);
    }
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [scene]);

  const meta = sceneMeta[scene];

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
        {(Object.keys(sceneMeta) as Scene[]).map((s) => (
          <button
            key={s}
            className={`btn small ${s === scene ? "" : "ghost"}`}
            onClick={() => setScene(s)}
          >
            {sceneMeta[s].title}
          </button>
        ))}
      </div>
      <div className="motion-stage">
        {scene === "filtration" && <Filtration />}
        {scene === "complement" && <ComplementMotion />}
        {scene === "crescent" && <Crescent step={step} />}
        {scene === "mn" && <MN />}
        {scene === "adpkd" && <ADPKD />}
      </div>
      <div className="motion-controls">
        {scene === "crescent" && (
          <>
            <button className="btn small ghost" onClick={() => setStep((s) => (s + 4) % 5)}>Back</button>
            <button className="btn small" onClick={() => setStep((s) => (s + 1) % 5)}>Next</button>
          </>
        )}
        <span className="motion-note">{meta.caption}</span>
      </div>
    </div>
  );
}
