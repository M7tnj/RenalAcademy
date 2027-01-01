"use client";

import React, { useState } from "react";

interface Account {
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

interface OutboxItem {
  at: string;
  to: string;
  name: string;
  subject: string;
}

interface AdminData {
  users: Account[];
  total: number;
  mailMode: "smtp" | "outbox" | "disabled";
  outbox: OutboxItem[];
}

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [data, setData] = useState<AdminData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    setError("");
    setData(null);
    try {
      const res = await fetch("/api/admin/users", { headers: { "x-admin-key": key }, cache: "no-store" });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(body.error || `Request failed (${res.status}).`);
        return;
      }
      setData(body as AdminData);
    } catch {
      setError("Could not reach the admin endpoint. On a static GitHub Pages build there is no server, so accounts live only in each browser's localStorage.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "48px 24px" }}>
      <div className="eyebrow">Owner view</div>
      <h1 className="display" style={{ fontSize: 34 }}>Accounts</h1>
      <p className="lede" style={{ fontSize: 15 }}>
        Enter the admin key set as <span className="mono">ADMIN_KEY</span> on the server. Password hashes are never
        shown, and this page works only on the server deployment — the static GitHub Pages build keeps accounts in the
        browser only.
      </p>

      <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
        <input
          className="inp"
          type="password"
          placeholder="Admin key"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          style={{ flex: 1, minWidth: 220 }}
        />
        <button className="btn" onClick={load} disabled={loading || !key}>
          {loading ? "Loading…" : "Load accounts"}
        </button>
      </div>

      {error && <div className="callout trap" style={{ marginTop: 16 }}><b>Not available</b>{error}</div>}

      {data && (
        <div style={{ marginTop: 24 }}>
          <div className="grid grid-3">
            <div className="stat"><div className="n">{data.total}</div><div className="l">Accounts</div></div>
            <div className="stat"><div className="n">{data.mailMode === "smtp" ? "On" : "Queued"}</div><div className="l">Welcome email</div></div>
            <div className="stat"><div className="n">{data.outbox.length}</div><div className="l">Queued messages</div></div>
          </div>

          {data.mailMode !== "smtp" && (
            <div className="callout" style={{ marginTop: 14 }}>
              <b>Email is queued, not sent</b>
              SMTP is not configured on this server, so welcome messages are stored in <span className="mono">outbox.json</span>.
              Set <span className="mono">SMTP_HOST</span>, <span className="mono">SMTP_PORT</span>,{" "}
              <span className="mono">SMTP_USER</span> and <span className="mono">SMTP_PASS</span> to send them from
              tamiminezhad.m7@gmail.com.
            </div>
          )}

          <h3 className="sub mt-4">Accounts</h3>
          <table className="tbl">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {data.users.map((u) => (
                <tr key={u.email}>
                  <td>{u.name}</td>
                  <td className="mono">{u.email}</td>
                  <td>{u.role}</td>
                  <td className="small muted">{new Date(u.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="sub mt-4">Recent queued messages</h3>
          {data.outbox.length === 0 ? (
            <p className="muted">No queued messages.</p>
          ) : (
            <table className="tbl">
              <thead><tr><th>To</th><th>Name</th><th>Subject</th><th>At</th></tr></thead>
              <tbody>
                {data.outbox.map((m, i) => (
                  <tr key={i}>
                    <td className="mono">{m.to}</td>
                    <td>{m.name}</td>
                    <td>{m.subject}</td>
                    <td className="small muted">{new Date(m.at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      <div className="divider" />
      <a className="btn ghost small" href="/">← Back to Renal Academy</a>
    </div>
  );
}
