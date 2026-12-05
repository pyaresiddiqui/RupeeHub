import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Server-side submission handling for the Contact & Partner forms.
 *
 * Delivery strategy (in priority order):
 *   1. If RESEND_API_KEY is set, send a notification email via Resend's HTTP API.
 *   2. Otherwise, append the submission to ./data/submissions.json so nothing
 *      is silently lost during local development.
 *
 * This keeps the forms genuinely functional: a successful response is only
 * returned after the submission has actually been handled (emailed or stored).
 */

type SubmissionKind = "contact" | "partner";

type DeliveryResult = {
  ok: boolean;
  via: "email" | "file";
  error?: string;
};

function formatBody(kind: SubmissionKind, data: Record<string, string>): string {
  const lines = Object.entries(data)
    .filter(([key]) => key !== "website") // drop honeypot
    .map(([key, value]) => `${labelFor(key)}: ${value}`);
  return [
    `New ${kind === "partner" ? "partnership enquiry" : "contact message"} from the PayConnect website`,
    "",
    ...lines,
    "",
    `Received: ${new Date().toISOString()}`,
  ].join("\n");
}

function labelFor(key: string): string {
  const map: Record<string, string> = {
    fullName: "Full Name",
    email: "Email",
    phone: "Phone",
    company: "Company",
    subject: "Subject",
    message: "Message",
    businessType: "Business Type",
    partnershipInterest: "Partnership Interest",
  };
  return map[key] ?? key;
}

async function sendViaResend(
  kind: SubmissionKind,
  data: Record<string, string>
): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_INBOX ?? "payconnect48@gmail.com";
  const from = process.env.CONTACT_FROM ?? "PayConnect <onboarding@resend.dev>";

  if (!apiKey) return { ok: false, via: "email", error: "not_configured" };

  const subject =
    kind === "partner"
      ? `Partnership enquiry — ${data.company ?? data.fullName}`
      : `Contact: ${data.subject ?? "New message"} — ${data.fullName}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject,
      text: formatBody(kind, data),
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    return { ok: false, via: "email", error: `resend_${res.status}:${detail.slice(0, 200)}` };
  }
  return { ok: true, via: "email" };
}

async function appendToFile(
  kind: SubmissionKind,
  data: Record<string, string>
): Promise<DeliveryResult> {
  try {
    const dir = path.join(process.cwd(), "data");
    const file = path.join(dir, "submissions.json");
    await fs.mkdir(dir, { recursive: true });

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(file, "utf8");
      existing = JSON.parse(raw);
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }

    existing.push({ kind, receivedAt: new Date().toISOString(), ...data, website: undefined });
    await fs.writeFile(file, JSON.stringify(existing, null, 2), "utf8");
    return { ok: true, via: "file" };
  } catch (err) {
    return {
      ok: false,
      via: "file",
      error: err instanceof Error ? err.message : "file_write_failed",
    };
  }
}

export async function deliverSubmission(
  kind: SubmissionKind,
  data: Record<string, string>
): Promise<DeliveryResult> {
  // Try email first when configured.
  if (process.env.RESEND_API_KEY) {
    const emailResult = await sendViaResend(kind, data);
    if (emailResult.ok) return emailResult;
    // Fall through to file storage if email delivery fails.
    const fileResult = await appendToFile(kind, data);
    return fileResult.ok
      ? { ...fileResult, error: `email_failed:${emailResult.error}` }
      : fileResult;
  }
  // No email provider configured → persist locally.
  return appendToFile(kind, data);
}
