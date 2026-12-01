import { Resend } from "resend";
import { render } from "@react-email/render";
import Acknowledgement from "@/emails/Acknowledgement";
import InternalNotification from "@/emails/InternalNotification";
import { env } from "@/lib/env";
import type { EnquiryRecord } from "@/lib/monday";

let client: Resend | null = null;
const resend = () => (client ??= new Resend(env.resendKey));

async function send(to: string, subject: string, html: string, text: string, replyTo?: string) {
  const { error } = await resend().emails.send({ from: env.emailFrom, to, subject, html, text, replyTo });
  if (error) {
    console.error("[email] send failed", error.name);
    throw new Error("email_failed");
  }
}

export async function sendAcknowledgement(record: EnquiryRecord, firstName: string) {
  const el = Acknowledgement({ firstName, reference: record.reference });
  const [html, text] = await Promise.all([render(el), render(el, { plainText: true })]);
  await send(record.email, `We've received your enquiry · ${record.reference}`, html, text);
}

export async function sendInternalNotification(record: EnquiryRecord) {
  const el = InternalNotification({ record });
  const [html, text] = await Promise.all([render(el), render(el, { plainText: true })]);
  await send(env.notifyEmail, `[${record.status}] ${record.reference} · ${record.company}`, html, text, record.email);
}

export async function sendSimpleNotification(subject: string, lines: [string, string][], replyTo?: string) {
  const text = lines.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.5"><h2 style="font-family:Arial Black,Arial;text-transform:uppercase">${escapeHtml(subject)}</h2><table>${lines
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555;vertical-align:top">${escapeHtml(k)}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
    .join("")}</table></div>`;
  await send(env.notifyEmail, subject, html, text, replyTo);
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
