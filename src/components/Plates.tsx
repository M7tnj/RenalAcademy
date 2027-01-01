"use client";

import React from "react";

type Props = { id: string; caption?: string };

const palette = {
  ink: "#14202a",
  teal: "#0f4c4c",
  tealLt: "#cfe0de",
  red: "#8c2f2f",
  redLt: "#e8c9c9",
  gold: "#a8801f",
  goldLt: "#efe2bd",
  paper: "#fbf9f4",
  blue: "#3b5f7a",
  blueLt: "#cfdce6",
  violet: "#5b4a73",
  violetLt: "#d9d0e4"
};

function Label({ x, y, children, anchor = "start", color = palette.ink, size = 10 }: { x: number; y: number; children: React.ReactNode; anchor?: "start" | "middle" | "end"; color?: string; size?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontFamily="ui-monospace, Menlo, monospace">
      {children}
    </text>
  );
}

function GlomerulusBase({ children, label = true }: { children?: React.ReactNode; label?: boolean }) {
  return (
    <>
      <ellipse cx={320} cy={200} rx={150} ry={128} fill="#fdfcf8" stroke={palette.ink} strokeWidth={1.4} />
      <ellipse cx={320} cy={200} rx={118} ry={98} fill="#f6efe2" stroke={palette.ink} strokeWidth={1} />
      {/* capillary loops */}
      <path d="M250 190 C 270 150, 320 150, 340 178 C 355 200, 330 215, 310 205" fill="none" stroke={palette.teal} strokeWidth={7} strokeLinecap="round" opacity={0.55} />
      <path d="M300 235 C 330 210, 385 215, 395 190 C 402 168, 380 150, 355 158" fill="none" stroke={palette.teal} strokeWidth={7} strokeLinecap="round" opacity={0.55} />
      <path d="M255 215 C 275 235, 305 240, 320 225" fill="none" stroke={palette.teal} strokeWidth={6} strokeLinecap="round" opacity={0.45} />
      <path d="M345 220 C 370 240, 400 225, 400 205" fill="none" stroke={palette.teal} strokeWidth={6} strokeLinecap="round" opacity={0.45} />
      {children}
      {label && (
        <>
          <Label x={320} y={356} anchor="middle" color={palette.ink}>Bowman's space</Label>
          <Label x={470} y={132} anchor="end" color={palette.teal}>capillary tuft</Label>
          <line x1={466} y1={136} x2={430} y2={156} stroke={palette.teal} strokeWidth={1} />
        </>
      )}
    </>
  );
}

function Glomerulus({ variant }: { variant: string }) {
  switch (variant) {
    case "mn":
      return (
        <GlomerulusBase>
          {Array.from({ length: 26 }).map((_, i) => {
            const a = (i / 26) * Math.PI * 2;
            const x = 320 + Math.cos(a) * 122;
            const y = 200 + Math.sin(a) * 102;
            return <circle key={i} cx={x} cy={y} r={4.2} fill={palette.red} opacity={0.85} />;
          })}
          {Array.from({ length: 26 }).map((_, i) => {
            const a = (i / 26) * Math.PI * 2 + 0.12;
            const x1 = 320 + Math.cos(a) * 128;
            const y1 = 200 + Math.sin(a) * 108;
            const x2 = 320 + Math.cos(a) * 138;
            const y2 = 200 + Math.sin(a) * 118;
            return <line key={`s${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={palette.ink} strokeWidth={1.6} />;
          })}
        </GlomerulusBase>
      );
    case "dkd":
      return (
        <GlomerulusBase>
          <ellipse cx={290} cy={185} rx={34} ry={28} fill="#e8dcc0" stroke={palette.ink} strokeWidth={1} />
          <ellipse cx={355} cy={215} rx={30} ry={25} fill="#e8dcc0" stroke={palette.ink} strokeWidth={1} />
          <ellipse cx={320} cy={160} rx={20} ry={16} fill="#e8dcc0" stroke={palette.ink} strokeWidth={1} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2;
            return <circle key={i} cx={290 + Math.cos(a) * 28} cy={185 + Math.sin(a) * 22} r={2.6} fill={palette.ink} opacity={0.5} />;
          })}
        </GlomerulusBase>
      );
    case "fsgs":
      return (
        <GlomerulusBase>
          <path d="M210 175 C 240 150, 280 165, 292 190 C 300 210, 270 228, 240 218 C 212 208, 196 190, 210 175 Z" fill="#cbb9a0" opacity={0.85} stroke={palette.ink} strokeWidth={1} />
          <circle cx={248} cy={192} r={6} fill={palette.red} opacity={0.6} />
          <circle cx={262} cy={200} r={4} fill={palette.gold} opacity={0.7} />
          <path d="M205 172 L 200 168" stroke={palette.ink} strokeWidth={1} />
        </GlomerulusBase>
      );
    case "crescent":
      return (
        <GlomerulusBase>
          <path d="M190 165 C 210 120, 300 108, 355 140 C 330 128, 250 130, 225 160 C 210 178, 200 172, 190 165 Z" fill="#d9d0e4" stroke={palette.violet} strokeWidth={1.2} />
          <path d="M205 170 C 235 138, 300 132, 345 152" fill="none" stroke={palette.violet} strokeWidth={1} strokeDasharray="3 3" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <circle key={i} cx={225 + i * 16} cy={158 - Math.sin(i / 6) * 12} r={3.4} fill={palette.violet} opacity={0.7} />
          ))}
          <Label x={210} y={112} color={palette.violet}>crescent (fibrin + macrophages)</Label>
        </GlomerulusBase>
      );
    case "lupus":
      return (
        <GlomerulusBase>
          {Array.from({ length: 22 }).map((_, i) => {
            const a = (i / 22) * Math.PI * 2;
            const x = 320 + Math.cos(a) * 118;
            const y = 200 + Math.sin(a) * 98;
            return <circle key={i} cx={x} cy={y} r={4} fill={i % 3 === 0 ? palette.red : i % 3 === 1 ? palette.gold : palette.blue} opacity={0.8} />;
          })}
          <path d="M250 200 C 265 180, 300 175, 320 190" fill="none" stroke={palette.red} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
          <path d="M340 220 C 360 205, 390 208, 398 190" fill="none" stroke={palette.red} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        </GlomerulusBase>
      );
    case "igan":
      return (
        <GlomerulusBase>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={305 + (i % 3) * 14} cy={205 + Math.floor(i / 3) * 12} r={5} fill={palette.teal} opacity={0.7} />
          ))}
          <circle cx={318} cy={214} r={4} fill={palette.gold} opacity={0.8} />
        </GlomerulusBase>
      );
    case "mpgn":
      return (
        <GlomerulusBase>
          <path d="M245 205 C 275 175, 320 168, 360 190" fill="none" stroke={palette.ink} strokeWidth={2} />
          <path d="M245 215 C 275 188, 320 182, 360 202" fill="none" stroke={palette.ink} strokeWidth={2} />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={270 + i * 24} cy={198 + (i % 2) * 8} r={3.6} fill={palette.blue} opacity={0.7} />
          ))}
        </GlomerulusBase>
      );
    case "tma":
      return (
        <GlomerulusBase>
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={i} cx={262 + i * 30} cy={196 + (i % 2) * 22} rx={16} ry={7} fill="#e8dcc0" stroke={palette.ink} strokeWidth={0.8} />
          ))}
          <circle cx={300} cy={205} r={9} fill={palette.red} opacity={0.65} />
          <circle cx={350} cy={218} r={7} fill={palette.red} opacity={0.55} />
          <Label x={300} y={248} color={palette.red} anchor="middle">fibrin thrombi</Label>
        </GlomerulusBase>
      );
    case "antigbm":
      return (
        <GlomerulusBase>
          {Array.from({ length: 24 }).map((_, i) => {
            const a0 = (i / 24) * Math.PI * 2;
            const a1 = ((i + 0.9) / 24) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={320 + Math.cos(a0) * 118}
                y1={200 + Math.sin(a0) * 98}
                x2={320 + Math.cos(a1) * 118}
                y2={200 + Math.sin(a1) * 98}
                stroke={palette.red}
                strokeWidth={4}
                opacity={0.75}
              />
            );
          })}
        </GlomerulusBase>
      );
    case "amyloid":
      return (
        <GlomerulusBase>
          <path d="M240 190 C 265 165, 310 168, 330 195 C 350 220, 320 238, 285 230 C 255 222, 225 208, 240 190 Z" fill="#d9d0c8" opacity={0.9} stroke={palette.ink} strokeWidth={0.8} />
          <path d="M280 175 C 305 165, 340 180, 345 205" fill="none" stroke="#c3b9ad" strokeWidth={2} />
        </GlomerulusBase>
      );
    case "vascular": return (
      <svg viewBox="0 0 640 400" width={640} height={400} role="img" aria-label="Vascular lesions">
        <rect width={640} height={400} fill="#fff" />
        <Label x={30} y={34} size={11}>ARTERIOLAR LESIONS</Label>
        <rect x={60} y={80} width={520} height={90} fill="#f6efe2" stroke={palette.ink} strokeWidth={1} />
        <ellipse cx={320} cy={125} rx={210} ry={22} fill="#f6e2e2" stroke={palette.ink} strokeWidth={1} />
        <text x={80} y={112} fontSize={9} fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">lumen</text>
        <path d="M110 125 a 24 22 0 0 1 48 0" fill="none" stroke={palette.red} strokeWidth={6} opacity={0.5} />
        <path d="M330 125 a 24 22 0 0 1 48 0" fill="none" stroke={palette.red} strokeWidth={6} opacity={0.5} />
        <text x={120} y={196} fontSize={9} fill={palette.red} fontFamily="ui-monospace, Menlo, monospace">hyalinosis</text>
        <rect x={60} y={225} width={520} height={110} fill="#f6efe2" stroke={palette.ink} strokeWidth={1} />
        <ellipse cx={320} cy={280} rx={200} ry={16} fill="#f6e2e2" stroke={palette.ink} strokeWidth={1} />
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={320} cy={280} rx={205 + i * 9} ry={22 + i * 9} fill="none" stroke={palette.teal} strokeWidth={1.6} opacity={0.6 - i * 0.12} />
        ))}
        <text x={120} y={364} fontSize={9} fill={palette.teal} fontFamily="ui-monospace, Menlo, monospace">onion-skin (malignant hypertension, scleroderma crisis)</text>
      </svg>
    );
    case "normal":
    default:
      return (
        <GlomerulusBase>
          <Label x={320} y={200} anchor="middle" color={palette.teal} size={9}>capillary loops</Label>
        </GlomerulusBase>
      );
  }
}

function Podocyte() {
  return (
    <svg viewBox="0 0 640 400" width={640} height={400} role="img" aria-label="Podocyte foot processes">
      <rect width={640} height={400} fill="#fff" />
      <Label x={40} y={40} size={11} color={palette.ink}>NORMAL</Label>
      <Label x={340} y={40} size={11} color={palette.red}>EFFACEMENT</Label>
      {/* GBM */}
      <line x1={40} y1={250} x2={300} y2={250} stroke={palette.ink} strokeWidth={7} />
      <line x1={340} y1={250} x2={600} y2={250} stroke={palette.ink} strokeWidth={7} />
      <Label x={40} y={272} size={9} color={palette.ink}>GBM</Label>
      <Label x={340} y={272} size={9} color={palette.ink}>GBM</Label>
      {/* normal foot processes */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${60 + i * 34} 250 L ${60 + i * 34} 210 L ${82 + i * 34} 210 L ${82 + i * 34} 250`} fill="none" stroke={palette.teal} strokeWidth={4} />
      ))}
      <path d="M55 210 L 300 210" stroke={palette.teal} strokeWidth={3} />
      <Label x={150} y={196} size={9} color={palette.teal}>interdigitating processes</Label>
      {/* effaced */}
      <path d="M345 210 L 595 210" stroke={palette.red} strokeWidth={9} strokeLinecap="round" />
      <Label x={455} y={196} size={9} color={palette.red}>fused, flattened</Label>
      <text x={320} y={370} fontSize={11} fill={palette.ink} textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace">
        Slit diaphragm integrity is the size-selective barrier
      </text>
    </svg>
  );
}

function GBM() {
  return (
    <svg viewBox="0 0 640 400" width={640} height={400} role="img" aria-label="GBM layers and deposit locations">
      <rect width={640} height={400} fill="#fff" />
      <Label x={40} y={40} size={11}>CAPILLARY WALL — ULTRASTRUCTURE</Label>
      <rect x={60} y={70} width={520} height={230} fill="#fdfcf8" stroke={palette.ink} strokeWidth={1} />
      {/* blood */}
      <rect x={60} y={70} width={520} height={40} fill="#f6e2e2" />
      <Label x={70} y={95} size={9} color={palette.red}>capillary lumen (blood)</Label>
      {/* endothelium */}
      <rect x={60} y={110} width={520} height={22} fill="#dbe8e6" />
      <Label x={70} y={126} size={9} color={palette.teal}>endothelium (fenestrated)</Label>
      {/* lamina rara interna */}
      <rect x={60} y={132} width={520} height={18} fill="#f3f6f5" />
      {/* lamina densa */}
      <rect x={60} y={150} width={520} height={34} fill="#c9d6d4" />
      <Label x={70} y={172} size={9} color={palette.teal}>lamina densa (GBM)</Label>
      {/* lamina rara externa */}
      <rect x={60} y={184} width={520} height={18} fill="#f3f6f5" />
      {/* podocyte */}
      <rect x={60} y={202} width={520} height={44} fill="#efe2bd" />
      <Label x={70} y={228} size={9} color={palette.gold}>podocyte foot process</Label>
      {/* deposits */}
      <circle cx={150} cy={195} r={9} fill={palette.red} />
      <Label x={166} y={199} size={9} color={palette.red}>subepithelial</Label>
      <circle cx={360} cy={140} r={9} fill={palette.blue} />
      <Label x={376} y={144} size={9} color={palette.blue}>subendothelial</Label>
      <circle cx={500} cy={167} r={9} fill={palette.violet} />
      <Label x={516} y={171} size={9} color={palette.violet}>intramembranous</Label>
      <text x={320} y={340} fontSize={10.5} fill={palette.ink} textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace">
        Deposit location is the diagnosis: subepithelial (MN, post-infectious), subendothelial (lupus, MPGN), intramembranous (DDD)
      </text>
    </svg>
  );
}

function Matrix({ title, rows, cols, colors }: { title: string; rows: string[]; cols: string[]; colors: string[][] }) {
  return (
    <svg viewBox="0 0 640 420" role="img" aria-label={title}>
      <rect width={640} height={420} fill="#fff" />
      <Label x={30} y={30} size={11}>{title}</Label>
      {cols.map((c, j) => (
        <g key={c}>
          <rect x={150 + j * 92} y={50} width={88} height={28} fill="#efeade" stroke={palette.ink} strokeWidth={0.6} />
          <text x={194 + j * 92} y={69} fontSize={8.5} textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">{c}</text>
        </g>
      ))}
      {rows.map((r, i) => (
        <g key={r}>
          <rect x={20} y={78 + i * 44} width={130} height={44} fill="#efeade" stroke={palette.ink} strokeWidth={0.6} />
          <text x={28} y={98 + i * 44} fontSize={8.5} fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">{r}</text>
          <text x={28} y={112 + i * 44} fontSize={7.5} fill={palette.ink} opacity={0.55} fontFamily="ui-monospace, Menlo, monospace">{i + 1}</text>
          {cols.map((_, j) => (
            <rect
              key={j}
              x={150 + j * 92}
              y={78 + i * 44}
              width={88}
              height={44}
              fill={colors[i][j]}
              stroke={palette.ink}
              strokeWidth={0.6}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Complement() {
  const nodes = [
    { x: 90, y: 90, l: "C3(H₂O)", c: palette.blueLt },
    { x: 90, y: 170, l: "C3bBb", c: palette.blueLt },
    { x: 250, y: 130, l: "C3b", c: palette.goldLt },
    { x: 410, y: 80, l: "C5b–9", c: palette.redLt },
    { x: 410, y: 180, l: "MAC", c: palette.redLt }
  ];
  return (
    <svg viewBox="0 0 640 400" width={640} height={400} role="img" aria-label="Complement alternative pathway">
      <rect width={640} height={400} fill="#fff" />
      <Label x={30} y={30} size={11}>ALTERNATIVE PATHWAY — ALWAYS ON</Label>
      <path d="M130 90 L 220 120" stroke={palette.ink} strokeWidth={1.4} markerEnd="url(#ar)" />
      <path d="M130 170 L 220 145" stroke={palette.ink} strokeWidth={1.4} markerEnd="url(#ar)" />
      <path d="M285 130 L 375 90" stroke={palette.ink} strokeWidth={1.4} markerEnd="url(#ar)" />
      <path d="M285 135 L 375 175" stroke={palette.ink} strokeWidth={1.4} markerEnd="url(#ar)" />
      <defs>
        <marker id="ar" markerWidth={8} markerHeight={8} refX={7} refY={4} orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={palette.ink} />
        </marker>
      </defs>
      {nodes.map((n) => (
        <g key={n.l}>
          <rect x={n.x} y={n.y - 18} width={76} height={36} rx={18} fill={n.c} stroke={palette.ink} strokeWidth={1} />
          <text x={n.x + 38} y={n.y + 4} fontSize={9} textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">{n.l}</text>
        </g>
      ))}
      <rect x={150} y={250} width={330} height={92} fill="#f7f4ec" stroke={palette.ink} strokeWidth={0.8} />
      <Label x={166} y={272} size={9} color={palette.teal}>REGULATORS (the brake)</Label>
      <text x={166} y={292} fontSize={9.5} fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">factor H · factor I · CD46 · thrombomodulin</text>
      <text x={166} y={312} fontSize={9} fill={palette.red} fontFamily="ui-monospace, Menlo, monospace">loss → uncontrolled amplification</text>
      <text x={166} y={330} fontSize={9} fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">C3G on GBM · aHUS on endothelium</text>
    </svg>
  );
}

function Tumors() {
  const cells = [
    { x: 70, y: 70, fill: "#f6efe2", label: "clear cell", note: "CA9+" },
    { x: 245, y: 70, fill: "#e8dcc0", label: "papillary", note: "AMACR+" },
    { x: 420, y: 70, fill: "#efe2bd", label: "chromophobe", note: "CK7++ CD117+" },
    { x: 70, y: 215, fill: "#d9d0c8", label: "oncocytoma", note: "CD117+ CK7 patchy" },
    { x: 245, y: 215, fill: "#dbe8e6", label: "collecting duct", note: "PAX8+ high grade" },
    { x: 420, y: 215, fill: "#e8c9c9", label: "medullary", note: "sickle trait" }
  ];
  return (
    <svg viewBox="0 0 640 400" width={640} height={400} role="img" aria-label="Renal tumour entities">
      <rect width={640} height={400} fill="#fff" />
      <Label x={30} y={30} size={11}>FIVE ENTITIES + ONE BENIGN MIMIC</Label>
      {cells.map((c) => (
        <g key={c.label}>
          <rect x={c.x} y={c.y} width={150} height={110} rx={8} fill={c.fill} stroke={palette.ink} strokeWidth={1} />
          <text x={c.x + 12} y={c.y + 26} fontSize={10} fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">{c.label}</text>
          <text x={c.x + 12} y={c.y + 46} fontSize={8.5} fill={palette.ink} opacity={0.7} fontFamily="ui-monospace, Menlo, monospace">{c.note}</text>
        </g>
      ))}
      <text x={320} y={360} fontSize={9.5} fill={palette.ink} textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace">
        morphology narrows, IHC confirms, molecular classifies
      </text>
    </svg>
  );
}

function Cystic() {
  return (
    <svg viewBox="0 0 640 400" width={640} height={400} role="img" aria-label="Cystic kidney patterns">
      <rect width={640} height={400} fill="#fff" />
      <Label x={30} y={30} size={11}>CYSTIC PATTERNS</Label>
      <g>
        <ellipse cx={130} cy={190} rx={95} ry={120} fill="#f6efe2" stroke={palette.ink} strokeWidth={1.2} />
        <circle cx={105} cy={150} r={16} fill="#fff" stroke={palette.teal} />
        <circle cx={160} cy={200} r={20} fill="#fff" stroke={palette.teal} />
        <circle cx={110} cy={240} r={13} fill="#fff" stroke={palette.teal} />
        <text x={130} y={330} fontSize={9} textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">simple cysts</text>
      </g>
      <g>
        <ellipse cx={320} cy={190} rx={95} ry={125} fill="#efe2bd" stroke={palette.ink} strokeWidth={1.2} />
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          const r = 30 + (i % 3) * 22;
          return <circle key={i} cx={320 + Math.cos(a) * r * 0.9} cy={190 + Math.sin(a) * r * 1.15} r={7 + (i % 3) * 2} fill="#fff" stroke={palette.gold} strokeWidth={0.8} />;
        })}
        <text x={320} y={340} fontSize={9} textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">ADPKD</text>
      </g>
      <g>
        <ellipse cx={510} cy={190} rx={95} ry={120} fill="#dbe8e6" stroke={palette.ink} strokeWidth={1.2} />
        <circle cx={510} cy={150} r={26} fill="#fff" stroke={palette.teal} />
        <circle cx={510} cy={225} r={26} fill="#fff" stroke={palette.teal} />
        <circle cx={455} cy={190} r={14} fill="#fff" stroke={palette.teal} />
        <circle cx={565} cy={190} r={14} fill="#fff" stroke={palette.teal} />
        <text x={510} y={330} fontSize={9} textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">ARPKD / nephronophthisis</text>
      </g>
    </svg>
  );
}

function Banff() {
  return (
    <svg viewBox="0 0 640 400" width={640} height={400} role="img" aria-label="Banff lesions">
      <rect width={640} height={400} fill="#fff" />
      <Label x={30} y={30} size={11}>BANFF LESION SET</Label>
      {/* tubule */}
      <rect x={70} y={70} width={200} height={70} fill="#f6efe2" stroke={palette.ink} strokeWidth={1} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={84 + i * 46} y={80} width={38} height={50} fill="#fff" stroke={palette.teal} strokeWidth={1} />
      ))}
      <circle cx={140} cy={120} r={5} fill={palette.red} />
      <circle cx={190} cy={110} r={5} fill={palette.red} />
      <text x={80} y={160} fontSize={8.5} fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">tubulitis (t)</text>
      {/* artery */}
      <rect x={300} y={70} width={220} height={60} fill="#f6efe2" stroke={palette.ink} strokeWidth={1} />
      <ellipse cx={410} cy={100} rx={90} ry={16} fill="#dbe8e6" stroke={palette.ink} strokeWidth={1} />
      <circle cx={370} cy={100} r={4} fill={palette.red} />
      <circle cx={450} cy={100} r={4} fill={palette.red} />
      <text x={300} y={160} fontSize={8.5} fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">intimal arteritis (v)</text>
      {/* glomerulus */}
      <circle cx={140} cy={250} r={52} fill="#fdfcf8" stroke={palette.ink} strokeWidth={1} />
      <path d="M100 250 C 120 225, 165 228, 178 252" fill="none" stroke={palette.teal} strokeWidth={5} opacity={0.5} />
      <circle cx={150} cy={238} r={3.6} fill={palette.red} />
      <text x={100} y={320} fontSize={8.5} fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">glomerulitis (g)</text>
      {/* ptc */}
      <rect x={300} y={210} width={220} height={70} fill="#f6efe2" stroke={palette.ink} strokeWidth={1} />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={345 + i * 65} cy={245} rx={26} ry={12} fill="#dbe8e6" stroke={palette.ink} strokeWidth={0.8} />
      ))}
      <circle cx={345} cy={245} r={3.4} fill={palette.red} />
      <circle cx={410} cy={245} r={3.4} fill={palette.red} />
      <text x={300} y={305} fontSize={8.5} fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">peritubular capillaritis (ptc)</text>
      <text x={320} y={370} fontSize={9.5} fill={palette.ink} textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace">
        scores 0–3 combine into Banff categories
      </text>
    </svg>
  );
}

export default function Plate({ id, caption }: Props) {
  const body = (() => {
    switch (id) {
      case "glomerulus": return <Glomerulus variant="normal" />;
      case "mn": return <Glomerulus variant="mn" />;
      case "dkd": return <Glomerulus variant="dkd" />;
      case "fsgs": return <Glomerulus variant="fsgs" />;
      case "crescent": return <Glomerulus variant="crescent" />;
      case "lupus": return <Glomerulus variant="lupus" />;
      case "igan": return <Glomerulus variant="igan" />;
      case "mpgn": return <Glomerulus variant="mpgn" />;
      case "tma": return <Glomerulus variant="tma" />;
      case "antigbm": return <Glomerulus variant="antigbm" />;
      case "amyloid": return <Glomerulus variant="amyloid" />;
      case "vascular": return <Glomerulus variant="vascular" />;
      case "podocyte": return <Podocyte />;
      case "gbm": return <GBM />;
      case "ifgrid": return (
        <Matrix
          title="IF MATRIX — REACTANT × COMPARTMENT"
          rows={["IgG + C3", "IgA + C3", "IgM + C3", "Full house", "C3 only", "Linear IgG", "Negative"]}
          cols={["Mesangial", "Cap wall", "TBM", "Vessel"]}
          colors={[
            ["#efeade", "#e8c9c9", "#f3f6f5", "#f3f6f5"],
            ["#e8c9c9", "#efeade", "#f3f6f5", "#f3f6f5"],
            ["#efe2bd", "#efeade", "#f3f6f5", "#f3f6f5"],
            ["#e8c9c9", "#e8c9c9", "#e8c9c9", "#e8c9c9"],
            ["#efe2bd", "#efe2bd", "#f3f6f5", "#f3f6f5"],
            ["#f3f6f5", "#e8c9c9", "#f3f6f5", "#f3f6f5"],
            ["#f3f6f5", "#f3f6f5", "#f3f6f5", "#f3f6f5"]
          ]}
        />
      );
      case "ihc": return (
        <Matrix
          title="IHC MATRIX — ENTITY × MARKER"
          rows={["Clear cell", "Papillary", "Chromophobe", "Oncocytoma", "SDH-deficient"]}
          cols={["PAX8", "CA9", "CK7", "CD117", "SDHB"]}
          colors={[
            ["#e8c9c9", "#e8c9c9", "#f3f6f5", "#f3f6f5", "#efeade"],
            ["#e8c9c9", "#f3f6f5", "#efe2bd", "#f3f6f5", "#efeade"],
            ["#e8c9c9", "#f3f6f5", "#e8c9c9", "#e8c9c9", "#efeade"],
            ["#e8c9c9", "#f3f6f5", "#efe2bd", "#e8c9c9", "#efeade"],
            ["#e8c9c9", "#efe2bd", "#f3f6f5", "#f3f6f5", "#f3f6f5"]
          ]}
        />
      );
      case "complement": return <Complement />;
      case "tumors": return <Tumors />;
      case "cystic": return <Cystic />;
      case "banff": return <Banff />;
      case "amr": return (
        <Matrix
          title="AMR TRIAD"
          rows={["Microvascular inflammation (g + ptc ≥ 2)", "Donor-specific antibody", "C4d in peritubular capillaries"]}
          cols={["Present", "Absent"]}
          colors={[
            ["#e8c9c9", "#f3f6f5"],
            ["#e8c9c9", "#f3f6f5"],
            ["#efe2bd", "#f3f6f5"]
          ]}
        />
      );
      case "stains": return (
        <svg viewBox="0 0 640 400" width={640} height={400} role="img" aria-label="Four stains">
          <rect width={640} height={400} fill="#fff" />
          <Label x={30} y={30} size={11}>THE SAME GLOMERULUS, FOUR STAINS</Label>
          {[
            { x: 40, label: "H&E", bg: "#fdf6f6", loop: "#d9a8a8" },
            { x: 195, label: "PAS", bg: "#fdf0f4", loop: "#c9a0b4" },
            { x: 350, label: "Silver", bg: "#f4f4f4", loop: "#8a8a8a" },
            { x: 505, label: "Trichrome", bg: "#f2f6fa", loop: "#9db4c9" }
          ].map((p) => (
            <g key={p.label}>
              <rect x={p.x} y={70} width={140} height={150} fill={p.bg} stroke={palette.ink} strokeWidth={0.8} />
              <ellipse cx={p.x + 70} cy={145} rx={50} ry={44} fill="#fff" stroke={p.loop} strokeWidth={3} />
              <path d={`M${p.x + 40} 140 C ${p.x + 55} 120, ${p.x + 85} 120, ${p.x + 95} 142`} fill="none" stroke={p.loop} strokeWidth={4} opacity={0.8} />
              <text x={p.x + 70} y={240} fontSize={9.5} textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">{p.label}</text>
            </g>
          ))}
          <text x={320} y={300} fontSize={9.5} fill={palette.ink} textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace">
            H&E surveys · PAS outlines matrix · silver defines membranes · trichrome separates collagen
          </text>
        </svg>
      );
      case "casts": return (
        <svg viewBox="0 0 640 400" width={640} height={400} role="img" aria-label="Tubular casts">
          <rect width={640} height={400} fill="#fff" />
          <Label x={30} y={30} size={11}>CAST AND CRYSTAL TYPES</Label>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={60 + i * 140} y={80} width={110} height={180} fill="#f6efe2" stroke={palette.ink} strokeWidth={1} />
              <rect x={78 + i * 140} y={100} width={74} height={140} fill="#fff" stroke={palette.teal} strokeWidth={1} />
              {i === 0 && <rect x={88 + i * 140} y={140} width={54} height={50} fill="#d9d0c8" stroke={palette.ink} />}
              {i === 1 && <rect x={88 + i * 140} y={150} width={54} height={40} fill="#c9a0b4" stroke={palette.ink} />}
              {i === 2 && (
                <>
                  <polygon points={`${100 + i * 140},150 ${128 + i * 140},135 ${136 + i * 140},165 ${108 + i * 140},178`} fill="#e8dcc0" stroke={palette.ink} />
                  <polygon points={`${118 + i * 140},175 ${140 + i * 140},162 ${146 + i * 140},188 ${124 + i * 140},196`} fill="#e8dcc0" stroke={palette.ink} />
                </>
              )}
              {i === 3 && (
                <>
                  <rect x={88 + i * 140} y={140} width={54} height={16} fill="#b9ae9f" stroke={palette.ink} />
                  <rect x={92 + i * 140} y={170} width={46} height={12} fill="#b9ae9f" stroke={palette.ink} />
                </>
              )}
              <text x={115 + i * 140} y={290} fontSize={8.5} textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace, Menlo, monospace">
                {["granular", "pigment", "crystal", "myeloma"][i]}
              </text>
            </g>
          ))}
        </svg>
      );
      default:
        return <Glomerulus variant="normal" />;
    }
  })();

  return (
    <figure className="plate">
      <svg viewBox="0 0 640 400" width={640} height={400} role="img">
        {body}
      </svg>
      {caption && (
        <figcaption>
          <b>Figure. </b>
          {caption} <span className="muted">Schematic; compare with the open-access atlases in the Library.</span>
        </figcaption>
      )}
    </figure>
  );
}
