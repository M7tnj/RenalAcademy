import fs from "fs";
import path from "path";
import { dataDir as storeDataDir, encryptString, decryptString } from "./crypto";

/**
 * Welcome email for new accounts.
 *
 * Sending email needs SMTP credentials. They are read from the environment and are
 * never stored in the repository or the deployed package:
 *
 *   SMTP_HOST=smtp.gmail.com
 *   SMTP_PORT=465
 *   SMTP_USER=tamiminezhad.m7@gmail.com
 *   SMTP_PASS=<Gmail app password>
 *   MAIL_FROM="Renal Academy <tamiminezhad.m7@gmail.com>"
 *   MAIL_REPLY_TO=tamiminezhad.m7@gmail.com
 *
 * When SMTP is not configured (for example on a static GitHub Pages build or a host
 * that cannot inject secrets), the message is written to DATA_DIR/outbox.json instead,
 * so nothing is lost and the behaviour can be inspected. No credential is ever baked in.
 */

export type MailMode = "smtp" | "outbox" | "disabled";

export interface MailResult {
  ok: boolean;
  mode: MailMode;
  detail?: string;
}

interface OutboxEntry {
  at: string;
  to: string;
  name: string;
  subject: string;
  text: string;
}

const REPLY_TO = process.env.MAIL_REPLY_TO || "tamiminezhad.m7@gmail.com";

function dataDir(): string {
  return storeDataDir();
}

function readJSON<T>(file: string, fallback: T): T {
  try {
    const raw = fs.readFileSync(file, "utf8");
    const dec = decryptString(raw);
    if (dec !== null) return JSON.parse(dec) as T;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJSON(file: string, data: unknown): void {
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, encryptString(JSON.stringify(data)), "utf8");
  fs.renameSync(tmp, file);
}

export function smtpConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

export function mailMode(): MailMode {
  return smtpConfigured() ? "smtp" : "outbox";
}

export function welcomeSubject(): string {
  return "Welcome to Renal Academy — thank you, and a request";
}

export function welcomeText(name: string, role: string): string {
  const first = (name || "").trim().split(/\s+/)[0] || "there";
  return `Dear ${first},

Thank you for creating an account at Renal Academy. You joined as ${role || "Student"}, and your record is now
saved on the server: the units you read, the gates you attempt and the sign-outs you complete follow you when you
sign in again.

Renal Academy is a shared effort. Its content is built from the operative guidelines — KDIGO, Banff, the WHO
classification — and from open-access papers and teaching sets, with every table and figure credited to its source.
That is also where you come in.

If you spot an error, find a passage that is unclear, or believe a table or a figure should be presented differently,
please reply to this email and tell me. If you have a case, a micrograph, a question or a teaching angle that would
help the next learner, I would be glad to hear about it and to credit you properly. Suggestions, corrections and
contributions are all welcome, and they are read.

A practical place to start: the Guidelines section holds the tables the curriculum is argued from, and the
Challenge modes let you test yourself against real micrographs and immunofluorescence patterns. If something there
does not match your experience, that is exactly the kind of feedback that improves the course.

Thank you again for signing up.

Mostafa Tamiminezhad
Renal Academy
${REPLY_TO}

You are receiving this message because an account was created with this email address. If that was not you, reply
to this email and the account will be removed.`;
}

export function welcomeHtml(name: string, role: string): string {
  const first = (name || "").trim().split(/\s+/)[0] || "there";
  const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return `<div style="font-family: Georgia, 'Times New Roman', serif; color:#14202a; max-width:600px; line-height:1.6;">
  <div style="border-left:4px solid #0f4c4c; padding-left:18px;">
    <h1 style="font-size:22px; margin:0 0 6px;">Welcome to Renal Academy</h1>
    <p style="margin:0 0 18px; color:#5c6b73; font-family: Arial, sans-serif; font-size:13px;">
      A professor-track renal pathology curriculum
    </p>
  </div>
  <p>Dear ${escape(first)},</p>
  <p>Thank you for creating an account at Renal Academy. You joined as <strong>${escape(role || "Student")}</strong>,
  and your record is now saved on the server: the units you read, the gates you attempt and the sign-outs you complete
  follow you when you sign in again.</p>
  <p>Renal Academy is a shared effort. Its content is built from the operative guidelines — KDIGO, Banff, the WHO
  classification — and from open-access papers and teaching sets, with every table and figure credited to its source.
  That is also where you come in.</p>
  <p>If you spot an error, find a passage that is unclear, or believe a table or a figure should be presented differently,
  please reply to this email and tell me. If you have a case, a micrograph, a question or a teaching angle that would
  help the next learner, I would be glad to hear about it and to credit you properly. Suggestions, corrections and
  contributions are all welcome, and they are read.</p>
  <p>A practical place to start: the <strong>Guidelines</strong> section holds the tables the curriculum is argued from,
  and the <strong>Challenge modes</strong> let you test yourself against real micrographs and immunofluorescence
  patterns. If something there does not match your experience, that is exactly the kind of feedback that improves the
  course.</p>
  <p>Thank you again for signing up.</p>
  <p style="margin-bottom:0;">Mostafa Tamiminezhad<br/>
  <span style="color:#5c6b73; font-size:13px;">Renal Academy · ${escape(REPLY_TO)}</span></p>
  <hr style="border:none; border-top:1px solid #ddd; margin:24px 0 12px;"/>
  <p style="font-family: Arial, sans-serif; font-size:11px; color:#7a8a91;">
    You are receiving this message because an account was created with this email address.
    If that was not you, reply to this email and the account will be removed.
  </p>
</div>`;
}

function outboxFile(): string {
  return path.join(dataDir(), "outbox.json");
}

export function readOutbox(): OutboxEntry[] {
  return readJSON<OutboxEntry[]>(outboxFile(), []);
}

function appendOutbox(entry: OutboxEntry): void {
  const entries = readOutbox();
  entries.push(entry);
  writeJSON(outboxFile(), entries.slice(-200));
}

export async function sendWelcomeEmail(user: { name: string; email: string; role: string }): Promise<MailResult> {
  const subject = welcomeSubject();
  const text = welcomeText(user.name, user.role);

  if (!smtpConfigured()) {
    appendOutbox({ at: new Date().toISOString(), to: user.email, name: user.name, subject, text });
    return { ok: true, mode: "outbox", detail: "SMTP is not configured; the message was queued in outbox.json." };
  }

  try {
    const nodemailer = await import("nodemailer");
    const port = Number(process.env.SMTP_PORT || 465);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({
      from: process.env.MAIL_FROM || `Renal Academy <${process.env.SMTP_USER}>`,
      to: user.email,
      replyTo: REPLY_TO,
      subject,
      text,
      html: welcomeHtml(user.name, user.role),
    });
    return { ok: true, mode: "smtp" };
  } catch (e) {
    const detail = e instanceof Error ? e.message : "unknown mail error";
    appendOutbox({ at: new Date().toISOString(), to: user.email, name: user.name, subject, text });
    return { ok: false, mode: "outbox", detail: `SMTP failed (${detail}); the message was queued in outbox.json.` };
  }
}
