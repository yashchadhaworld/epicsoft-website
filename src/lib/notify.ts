import "server-only";
import { absoluteUrl, getStaticContact, siteConfig } from "@/config/site";
import { serviceBySlug, serviceLabel } from "@/content/catalog";
import { BUDGETS, CONSULTATION_METHODS, labelFor, PROJECT_TYPES, TIMELINES } from "./lead-options";
import { hmacSignature } from "./security";

/** Lead notification emails (Resend or SMTP), CRM webhooks and GA4 Measurement Protocol events. */

export interface LeadSummary {
  id?: string;
  reference: string;
  formType: string;
  channel: string;
  fullName: string;
  email: string;
  phone: string;
  service: string | null;
  description: string | null;
  company: string | null;
  budget: string | null;
  timeline: string | null;
  projectType: string | null;
  consultationMethod: string | null;
  pagePath: string | null;
  landingPage: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  hasAdClick: boolean;
  createdAt: string;
}

function recipients(): string[] {
  const configured = process.env.LEAD_NOTIFICATION_EMAIL || getStaticContact().email;
  return configured
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function emailProvider(): "resend" | "smtp" | null {
  if (process.env.RESEND_API_KEY) return "resend";
  if (process.env.SMTP_HOST) return "smtp";
  return null;
}

/** True when enquiries can be delivered by email (provider, sender and at least one recipient). */
export function isEmailConfigured(): boolean {
  return Boolean(emailProvider() && process.env.EMAIL_FROM && recipients().length);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

async function sendEmail(message: { to: string[]; subject: string; html: string; text: string; replyTo?: string }): Promise<boolean> {
  const from = process.env.EMAIL_FROM ?? "";
  const provider = emailProvider();
  if (!provider || !from || !message.to.length) return false;
  try {
    if (provider === "resend") {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: message.to,
          subject: message.subject,
          html: message.html,
          text: message.text,
          ...(message.replyTo ? { reply_to: message.replyTo } : {}),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) {
        console.error("[email] Resend rejected the message:", response.status, (await response.text()).slice(0, 300));
        return false;
      }
      return true;
    }
    const nodemailer = (await import("nodemailer")).default;
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD ?? "" } : undefined,
    });
    await transport.sendMail({ from, to: message.to.join(", "), subject: message.subject, html: message.html, text: message.text, replyTo: message.replyTo });
    return true;
  } catch (error) {
    console.error("[email] Sending failed:", (error as Error).message);
    return false;
  }
}

function leadRows(lead: LeadSummary): [string, string][] {
  const rows: [string, string][] = [
    ["Reference", lead.reference],
    ["Name", lead.fullName],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Service", lead.service ? serviceLabel(lead.service) : ""],
    ["Company", lead.company ?? ""],
    ["Budget", labelFor(BUDGETS, lead.budget)],
    ["Timeline", labelFor(TIMELINES, lead.timeline)],
    ["Project type", labelFor(PROJECT_TYPES, lead.projectType)],
    ["Preferred consultation", labelFor(CONSULTATION_METHODS, lead.consultationMethod)],
    ["Form", lead.formType],
    ["Page", lead.pagePath ?? ""],
    ["Landing page", lead.landingPage ?? ""],
    ["Source / medium", [lead.utmSource, lead.utmMedium].filter(Boolean).join(" / ")],
    ["Campaign", lead.utmCampaign ?? ""],
    ["Google Ads click", lead.hasAdClick ? "Yes" : ""],
  ];
  return rows.filter(([, value]) => value);
}

export async function notifyNewLead(lead: LeadSummary): Promise<"sent" | "skipped" | "failed"> {
  if (!isEmailConfigured()) return "skipped";
  const rows = leadRows(lead);
  const adminLink = lead.id && siteConfig.url ? absoluteUrl(`/admin/leads/${lead.id}`) : "";
  const html = `<div style="font-family:Arial,sans-serif;color:#0b1a33">
<h2 style="margin:0 0 12px">New ${escapeHtml(lead.formType)} from ${escapeHtml(lead.fullName)}</h2>
<table cellpadding="6" style="border-collapse:collapse;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#52617a;vertical-align:top">${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table>
<h3 style="margin:16px 0 6px">Project description</h3>
<p style="white-space:pre-wrap;font-size:14px">${escapeHtml(lead.description ?? NO_DESCRIPTION)}</p>
${adminLink ? `<p><a href="${escapeHtml(adminLink)}">Open in the admin dashboard</a></p>` : ""}
</div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject description:\n${lead.description ?? NO_DESCRIPTION}\n${adminLink ? `\n${adminLink}\n` : ""}`;
  const service = lead.service ? serviceBySlug(lead.service)?.title : undefined;
  const ok = await sendEmail({
    to: recipients(),
    subject: `New enquiry ${lead.reference}: ${service ? `${service}, ` : ""}${lead.fullName}`,
    html,
    text,
    replyTo: lead.email,
  });
  return ok ? "sent" : "failed";
}

const NO_DESCRIPTION =
  "Not given yet. The visitor was asked for project details in a second step; you'll get another email if they add them. Call them back on the number above.";

/** Follow-up email when a visitor completes the second step with their project details. */
export async function notifyLeadDetails(details: {
  id: string;
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  description: string | null;
  budget: string | null;
  company: string | null;
}): Promise<"sent" | "skipped" | "failed"> {
  if (!isEmailConfigured()) return "skipped";
  const rows = (
    [
      ["Reference", details.reference],
      ["Name", details.fullName],
      ["Email", details.email],
      ["Phone", details.phone],
      ["Company", details.company ?? ""],
      ["Budget", labelFor(BUDGETS, details.budget)],
    ] as [string, string][]
  ).filter(([, value]) => value);
  const adminLink = siteConfig.url ? absoluteUrl(`/admin/leads/${details.id}`) : "";
  const description = details.description ?? "No description given.";
  const html = `<div style="font-family:Arial,sans-serif;color:#0b1a33">
<h2 style="margin:0 0 12px">${escapeHtml(details.fullName)} added project details</h2>
<table cellpadding="6" style="border-collapse:collapse;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#52617a;vertical-align:top">${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table>
<h3 style="margin:16px 0 6px">Project description</h3>
<p style="white-space:pre-wrap;font-size:14px">${escapeHtml(description)}</p>
${adminLink ? `<p><a href="${escapeHtml(adminLink)}">Open in the admin dashboard</a></p>` : ""}
</div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject description:\n${description}\n${adminLink ? `\n${adminLink}\n` : ""}`;
  const ok = await sendEmail({ to: recipients(), subject: `Project details for ${details.reference}: ${details.fullName}`, html, text, replyTo: details.email });
  return ok ? "sent" : "failed";
}

/** Optional confirmation email to the person who enquired (LEAD_AUTOREPLY=true). */
export async function sendAutoReply(lead: LeadSummary): Promise<void> {
  if (process.env.LEAD_AUTOREPLY !== "true" || !isEmailConfigured() || !lead.email) return;
  const name = lead.fullName.split(" ")[0];
  const text = `Hi ${name},\n\nThanks for contacting ${siteConfig.companyName}. We've received your enquiry (reference ${lead.reference}) and a member of our team will review it and get in touch.\n\nIf you need to add anything, simply reply to this email.\n\n${siteConfig.companyName}`;
  await sendEmail({
    to: [lead.email],
    subject: `We've received your enquiry (${lead.reference})`,
    text,
    html: `<div style="font-family:Arial,sans-serif;color:#0b1a33;font-size:15px;line-height:1.6">${escapeHtml(text).replace(/\n/g, "<br>")}</div>`,
    replyTo: recipients()[0],
  });
}

/** Signed webhook for an external CRM or automation tool (CRM_WEBHOOK_URL). */
export async function postWebhook(event: string, payload: Record<string, unknown>): Promise<"sent" | "skipped" | "failed"> {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) return "skipped";
  const body = JSON.stringify({ event, sentAt: new Date().toISOString(), data: payload });
  const headers: Record<string, string> = { "Content-Type": "application/json", "User-Agent": `${siteConfig.companyName}-website` };
  const secret = process.env.CRM_WEBHOOK_SECRET;
  if (secret) headers["X-Signature-256"] = `sha256=${hmacSignature(body, secret)}`;
  try {
    const response = await fetch(url, { method: "POST", headers, body, signal: AbortSignal.timeout(6000) });
    if (!response.ok) {
      console.error("[webhook] CRM webhook returned", response.status);
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("[webhook] CRM webhook failed:", (error as Error).message);
    return "failed";
  }
}

/**
 * Server-side GA4 event (Measurement Protocol) for outcomes that happen after
 * the visit, such as a lead being qualified. Only sent when the visitor
 * consented to analytics (a GA client ID was captured). No personal data.
 */
export async function sendGa4Event(clientId: string | null, name: string, params: Record<string, string | number>) {
  const measurementId = process.env.GA4_MEASUREMENT_ID;
  const apiSecret = process.env.GA4_API_SECRET;
  if (!measurementId || !apiSecret || !clientId) return;
  try {
    await fetch(
      `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(apiSecret)}`,
      { method: "POST", body: JSON.stringify({ client_id: clientId, events: [{ name, params }] }), signal: AbortSignal.timeout(5000) },
    );
  } catch (error) {
    console.error("[ga4] Measurement Protocol event failed:", (error as Error).message);
  }
}
