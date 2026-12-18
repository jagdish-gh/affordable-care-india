/**
 * Server-only lead delivery: Google Sheets webhook + Resend email notification.
 * Both channels are optional, but at least one must be configured in production.
 */
import { siteConfig } from "@/config/site";
import { getBestTimeLabel, getContactMethodLabel } from "@/data/form-options";
import { getTreatmentName } from "@/data/treatments";
import type { Lead } from "@/lib/lead-validation";

export type DeliveryChannel = "sheets" | "email";

export interface DeliveryResult {
  channel: DeliveryChannel;
  ok: boolean;
  error?: string;
}

interface DeliveryConfig {
  sheetsUrl: string;
  sheetsSecret: string;
  resendKey: string;
  resendFrom: string;
  notifyEmails: string[];
}

function readConfig(): DeliveryConfig {
  const notifyEmails = (process.env.LEAD_NOTIFY_EMAIL ?? "")
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean);

  return {
    sheetsUrl: (process.env.GOOGLE_SHEETS_WEBHOOK_URL ?? "").trim(),
    sheetsSecret: (process.env.GOOGLE_SHEETS_WEBHOOK_SECRET ?? "").trim(),
    resendKey: (process.env.RESEND_API_KEY ?? "").trim(),
    resendFrom: (process.env.RESEND_FROM ?? "").trim(),
    notifyEmails,
  };
}

/** True only when every value needed for email delivery is present. */
function emailReady(config: DeliveryConfig): boolean {
  return Boolean(config.resendKey && config.resendFrom && config.notifyEmails.length > 0);
}

/** Adds the new enquiry to the Google Sheet through the Apps Script webhook. */
async function sendToSheets(
  lead: Lead,
  id: string,
  submittedAt: string,
  config: DeliveryConfig,
): Promise<void> {
  const response = await fetch(config.sheetsUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      secret: config.sheetsSecret,
      lead: {
        id,
        submittedAt,
        fullName: lead.fullName,
        country: lead.country,
        email: lead.email,
        phone: lead.phone,
        whatsapp: lead.whatsapp,
        treatment: getTreatmentName(lead.treatment),
        description: lead.description,
        preferredContact: getContactMethodLabel(lead.contactMethod),
        bestTime: getBestTimeLabel(lead.bestTime),
        source: "website",
      },
    }),
    redirect: "follow",
    cache: "no-store",
    signal: AbortSignal.timeout(9000),
  });

  const text = await response.text();
  if (!response.ok) {
    throw new Error(`Google Sheets webhook returned HTTP ${response.status}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    // Apps Script returns an HTML login page when the deployment is not public.
    throw new Error(
      "Google Sheets webhook did not return JSON. Check that the web app is deployed with access set to 'Anyone'.",
    );
  }

  if (!data || typeof data !== "object" || (data as { ok?: unknown }).ok !== true) {
    const reason = (data as { error?: unknown })?.error;
    throw new Error(
      `Google Sheets webhook rejected the lead${typeof reason === "string" ? `: ${reason}` : ""}`,
    );
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Plain-text version of the internal notification email. */
function buildEmailText(lead: Lead, id: string): string {
  return [
    "New enquiry from the website",
    "",
    `Lead ID: ${id}`,
    `Full name: ${lead.fullName}`,
    `Country: ${lead.country}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `WhatsApp: ${lead.whatsapp || "Not provided"}`,
    `Treatment needed: ${getTreatmentName(lead.treatment)}`,
    `Preferred contact: ${getContactMethodLabel(lead.contactMethod)}`,
    `Best time to contact: ${getBestTimeLabel(lead.bestTime)} (patient's local time)`,
    "",
    "Condition description:",
    lead.description,
    "",
    `Consent given: Yes`,
    "",
    "Reply to this email to contact the patient directly.",
  ].join("\n");
}

/** HTML version of the internal notification email. */
function buildEmailHtml(lead: Lead, id: string): string {
  const rows: Array<[string, string]> = [
    ["Lead ID", id],
    ["Full name", lead.fullName],
    ["Country", lead.country],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["WhatsApp", lead.whatsapp || "Not provided"],
    ["Treatment needed", getTreatmentName(lead.treatment)],
    ["Preferred contact", getContactMethodLabel(lead.contactMethod)],
    ["Best time to contact", `${getBestTimeLabel(lead.bestTime)} (patient's local time)`],
  ];

  const tableRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5eeee;color:#527078;font-size:14px;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5eeee;color:#0c2430;font-size:14px;font-weight:600;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  const descriptionHtml = escapeHtml(lead.description).replace(/\r?\n/g, "<br />");

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f4f8f8;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #dfeaea;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;background:#0e6f72;color:#ffffff;">
          <div style="font-size:13px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.85;">${escapeHtml(siteConfig.name)}</div>
          <div style="font-size:22px;font-weight:700;margin-top:6px;">New website enquiry</div>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 14px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${tableRows}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px 4px;">
          <div style="font-size:13px;color:#527078;margin-bottom:6px;">Condition description</div>
          <div style="font-size:15px;line-height:1.6;color:#0c2430;background:#f4f8f8;padding:14px 16px;border-radius:10px;">${descriptionHtml}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:18px 28px 26px;color:#527078;font-size:13px;line-height:1.6;">
          Consent to contact: Yes.<br />
          Reply to this email to contact the patient directly.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/** Sends the internal notification email through Resend's HTTP API. */
async function sendEmailNotification(
  lead: Lead,
  id: string,
  config: DeliveryConfig,
): Promise<void> {
  const treatmentName = getTreatmentName(lead.treatment);
  const subject = `New enquiry: ${treatmentName} - ${lead.fullName} (${lead.country})`;

  // RESEND_API_URL is optional and only needed for local mock tests.
  const resendUrl = (process.env.RESEND_API_URL || "https://api.resend.com/emails").trim();

  const response = await fetch(resendUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.resendFrom,
      to: config.notifyEmails,
      reply_to: lead.email,
      subject,
      html: buildEmailHtml(lead, id),
      text: buildEmailText(lead, id),
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(9000),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Resend API returned HTTP ${response.status}: ${body.slice(0, 300)}`);
  }
}

export interface DeliveryOutcome {
  configured: boolean;
  results: DeliveryResult[];
}

/**
 * Sends the lead to every configured channel at the same time.
 * One failing channel does not stop the other one from saving the lead.
 */
export async function deliverLead(lead: Lead): Promise<DeliveryOutcome> {
  const config = readConfig();
  const id = crypto.randomUUID();
  const submittedAt = new Date().toISOString();
  const tasks: Promise<DeliveryResult>[] = [];

  if (config.sheetsUrl) {
    tasks.push(
      sendToSheets(lead, id, submittedAt, config)
        .then<DeliveryResult>(() => ({ channel: "sheets", ok: true }))
        .catch<DeliveryResult>((error: unknown) => ({
          channel: "sheets",
          ok: false,
          error: error instanceof Error ? error.message : "Unknown error",
        })),
    );
  }

  if (emailReady(config)) {
    tasks.push(
      sendEmailNotification(lead, id, config)
        .then<DeliveryResult>(() => ({ channel: "email", ok: true }))
        .catch<DeliveryResult>((error: unknown) => ({
          channel: "email",
          ok: false,
          error: error instanceof Error ? error.message : "Unknown error",
        })),
    );
  }

  if (tasks.length === 0) {
    return { configured: false, results: [] };
  }

  return { configured: true, results: await Promise.all(tasks) };
}
