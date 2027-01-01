"use client";

import React, { useEffect, useState } from "react";
import { withBase } from "@/lib/base";
import { apiLogin, apiRegister } from "@/lib/session";

const ROLES = [
  "Student (biomedical sciences)",
  "Medical student",
  "Resident — pathology",
  "Fellow — renal pathology",
  "Pathologist",
  "Nephrologist",
  "Researcher",
  "Educator",
  "Other"
];

function Emblem() {
  return (
    <svg viewBox="0 0 520 520" className="login-glm" aria-hidden="true">
      <defs>
        <radialGradient id="lg1" cx="42%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#1d3a46" />
          <stop offset="70%" stopColor="#101c26" />
          <stop offset="100%" stopColor="#0b141b" />
        </radialGradient>
      </defs>
      <circle cx="260" cy="260" r="238" fill="url(#lg1)" stroke="rgba(212,175,55,0.28)" strokeWidth="1.4" />
      <circle cx="260" cy="260" r="196" fill="none" stroke="rgba(212,175,55,0.22)" strokeWidth="1" strokeDasharray="3 7" />
      <circle cx="260" cy="260" r="156" fill="#14242e" stroke="rgba(212,175,55,0.35)" strokeWidth="1.2" />
      <path d="M200 240 C 235 190, 320 190, 352 235" fill="none" stroke="#4d8a86" strokeWidth="14" strokeLinecap="round" opacity="0.75" />
      <path d="M212 292 C 258 322, 340 306, 356 258" fill="none" stroke="#4d8a86" strokeWidth="12" strokeLinecap="round" opacity="0.6" />
      <path d="M226 268 C 268 246, 322 252, 338 282" fill="none" stroke="#3f7a76" strokeWidth="10" strokeLinecap="round" opacity="0.5" />
      {[
        [238, 216], [286, 200], [330, 226], [352, 264], [312, 300], [258, 306], [224, 282]
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={7} fill="#c9a24a" opacity={0.85}>
          <animate attributeName="opacity" values="0.35;0.9;0.35" dur={`${2.6 + i * 0.35}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <circle cx="260" cy="260" r="10" fill="#d4af37" opacity="0.9" />
    </svg>
  );
}

type Mode = "signin" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(ROLES[0]);
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // Already signed in? Go straight in.
    fetch("/api/auth/me", { credentials: "same-origin", cache: "no-store" })
      .then((r) => { if (r.ok) window.location.replace(withBase("/")); })
      .catch(() => {});
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (mode === "register" && name.trim().length < 2) { setErr("Enter your full name."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setErr("Enter a valid email address."); return; }
    if (password.length < (mode === "register" ? 8 : 1)) {
      setErr(mode === "register" ? "Password must be at least 8 characters." : "Enter your password.");
      return;
    }
    setBusy(true);
    try {
      const res = mode === "signin"
        ? await apiLogin(email.trim(), password)
        : await apiRegister(name.trim(), email.trim(), password, role);
      if (!res.ok) {
        const msg = typeof res.data.error === "string" ? res.data.error : "Something went wrong. Try again.";
        setErr(msg);
        setBusy(false);
        return;
      }
      window.location.href = withBase("/");
    } catch {
      setErr("Network error — is the server reachable?");
      setBusy(false);
    }
  };

  return (
    <div className="login-shell">
      <aside className="login-brand">
        <div className="login-emblem">
          <div className="brand-ring">R</div>
          <div>
            <h1>Renal Academy</h1>
            <p>A professor-track curriculum in renal pathology</p>
          </div>
        </div>

        <div className="login-art">
          <Emblem />
        </div>

        <div className="login-quarters">
          <span>Q1 · Biopsy fundamentals</span>
          <span>Q2 · Glomerular &amp; tubulointerstitial</span>
          <span>Q3 · Tumours &amp; transplant</span>
          <span>Q4 · Differential mastery &amp; capstone</span>
        </div>

        <div className="login-footnote">
          12 modules · 51 units · 6 sign-out cases · 4 gated examinations.
          Real lecture videos and licensed micrographs throughout.
        </div>
      </aside>

      <main className="login-main">
        <div className="login-card">
          <div className="eyebrow">Account access</div>
          <h2 className="login-title">
            {mode === "signin" ? "Sign in to your study record" : "Create your study account"}
          </h2>
          <p className="login-lede">
            One account keeps your progress — units read, gate scores, sign-outs — on the server,
            so it follows you across devices and survives a cleared browser.
          </p>

          <div className="login-tabs" role="tablist">
            <button
              role="tab"
              aria-selected={mode === "signin"}
              className={mode === "signin" ? "active" : ""}
              onClick={() => { setMode("signin"); setErr(""); }}
              type="button"
            >
              Sign in
            </button>
            <button
              role="tab"
              aria-selected={mode === "register"}
              className={mode === "register" ? "active" : ""}
              onClick={() => { setMode("register"); setErr(""); }}
              type="button"
            >
              Create account
            </button>
          </div>

          <form onSubmit={submit} noValidate>
            {mode === "register" && (
              <label className="field">
                <span>Full name <em>*</em></span>
                <input
                  type="text"
                  value={name}
                  placeholder="e.g. Ada Lovelace"
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </label>
            )}

            <label className="field">
              <span>Email <em>*</em></span>
              <input
                type="email"
                value={email}
                placeholder="you@institution.edu"
                autoComplete="email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="field">
              <span>Password <em>*</em></span>
              <div className="pw-wrap">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  placeholder={mode === "register" ? "At least 8 characters" : "Your password"}
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button type="button" className="pw-eye" onClick={() => setShowPw((v) => !v)} aria-label="Toggle password visibility">
                  {showPw ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            {mode === "register" && (
              <label className="field">
                <span>Role</span>
                <div className="select-wrap">
                  <select value={role} onChange={(e) => setRole(e.target.value)}>
                    {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </label>
            )}

            {mode === "signin" && (
              <button
                type="button"
                className={`switch ${remember ? "on" : ""}`}
                onClick={() => setRemember((v) => !v)}
                aria-pressed={remember}
              >
                <span className="knob" />
                <span className="switch-label">
                  {remember ? "Keep me signed in for 30 days" : "This session only"}
                </span>
              </button>
            )}

            {err && <div className="login-error" role="alert">{err}</div>}

            <button className="btn login-cta" type="submit" disabled={busy}>
              {busy
                ? (mode === "signin" ? "Signing in…" : "Creating account…")
                : (mode === "signin" ? "Sign in" : "Create account & enter")}
            </button>
          </form>

          <div className="login-note">
            <b>How the backend works.</b> Passwords are salted and hashed with scrypt on the server —
            the password itself is never stored or logged. Sessions are opaque tokens in an httpOnly
            cookie. Your study progress syncs to the server under your account. This deployment is a
            teaching environment: do not reuse an important password from anywhere else, and the
            medical content remains for study, never for clinical decisions on real patients.
          </div>
        </div>
      </main>
    </div>
  );
}
