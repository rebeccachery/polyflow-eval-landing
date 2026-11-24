import { Resend } from "resend";
import { notifyEmail, resendApiKey, resendFromEmail } from "@/lib/env";
import type { FormSubmission } from "@/lib/forms-schema";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderSubmission(submission: FormSubmission): { subject: string; html: string } {
  if (submission.type === "contact") {
    const rows: Array<[string, string]> = [
      ["Name", submission.name],
      ["Work email", submission.email],
      ["Company or organization", submission.company],
      ["Evaluating", submission.evaluationTarget],
      ["Notes", submission.notes?.trim() || "(none)"],
    ];
    return {
      subject: `New evaluation request: ${submission.company}`,
      html: renderRows("New evaluation request", rows),
    };
  }

  const rows: Array<[string, string]> = [
    ["Name", submission.name],
    ["Email", submission.email],
    ["City or region", submission.location],
    ["Interested in", submission.interest],
    ["Notes", submission.notes?.trim() || "(none)"],
  ];
  return {
    subject: `New speaker/reviewer sign-up: ${submission.name}`,
    html: renderRows("New speaker or reviewer sign-up", rows),
  };
}

function renderRows(heading: string, rows: Array<[string, string]>) {
  const body = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px;color:#4A5260;font-weight:600;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:6px 12px">${escapeHtml(value)}</td></tr>`
    )
    .join("");
  return `<h2 style="font-family:sans-serif">${escapeHtml(heading)}</h2><table style="font-family:sans-serif;font-size:14px">${body}</table>`;
}

export async function sendFormNotification(submission: FormSubmission) {
  if (!resendApiKey || !notifyEmail) {
    throw new Error(
      "Email is not configured: set RESEND_API_KEY and NOTIFY_EMAIL in .env.local"
    );
  }

  const resend = new Resend(resendApiKey);
  const { subject, html } = renderSubmission(submission);

  const { error } = await resend.emails.send({
    from: resendFromEmail,
    to: notifyEmail,
    replyTo: submission.email,
    subject,
    html,
  });

  if (error) {
    throw new Error(`Resend failed: ${error.message}`);
  }
}
