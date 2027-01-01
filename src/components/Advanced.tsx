"use client";

import React from "react";
import type { GuidelineTable, AdvancedNote } from "@/data/advanced";

export function GuidelineTableView({ table }: { table: GuidelineTable }) {
  return (
    <div className="card flat" style={{ marginBottom: 14, padding: 0 }}>
      <div style={{ padding: "14px 18px 0" }}>
        <h4 style={{ margin: 0, fontFamily: "var(--serif)", fontSize: 17 }}>{table.title}</h4>
        <p className="small muted" style={{ margin: "4px 0 12px" }}>{table.source}</p>
      </div>
      <div style={{ padding: "0 18px 6px", overflowX: "auto" }}>
        <table className="tbl">
          <thead>
            <tr>{table.columns.map((c) => <th key={c}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {table.rows.map((r, i) => (
              <tr key={i}>
                {r.map((cell, j) => (
                  <td key={j} className={j === 0 ? "mono" : ""}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && (
        <p className="small muted" style={{ padding: "8px 18px 14px", marginBottom: 0 }}>{table.note}</p>
      )}
    </div>
  );
}

export function AdvancedBlock({ tables, notes }: { tables: GuidelineTable[]; notes?: AdvancedNote }) {
  if (tables.length === 0 && !notes) return null;
  return (
    <details className="deepnotes" open>
      <summary>Advanced layer — guideline tables and board-level notes</summary>
      <div className="deepnotes-body">
        {notes && (
          <div className="callout" style={{ marginBottom: 14 }}>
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
    </details>
  );
}
