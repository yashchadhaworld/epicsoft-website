import { after } from "next/server";
import { SERVICES } from "@/content/catalog";
import { isDatabaseConfigured } from "@/lib/db";
import { addLeadEvent, createLead, type LeadMeta } from "@/lib/leads";
import { validateLead, type FormType, type NormalizedLead } from "@/lib/lead-validation";
import { isEmailConfigured, notifyNewLead, postWebhook, sendAutoReply, type LeadSummary } from "@/lib/notify";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, hashIp, isSameOrigin, leadReference } from "@/lib/security";
import { checkSubmission, verifyTurnstile } from "@/lib/spam";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 20_000;
const ALLOWED_SERVICES = [...SERVICES.map((s) => s.slug), "not-sure"];
const FORM_TYPES: FormType[] = ["enquiry", "quote", "consultation"];

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function clip(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

function buildMeta(body: Record<string, unknown>, headers: Headers, ipHash: string): LeadMeta {
  const attribution = (body.attribution && typeof body.attribution === "object" ? body.attribution : {}) as Record<string, unknown>;
  const consent = (body.consent && typeof body.consent === "object" ? body.consent : {}) as Record<string, unknown>;
  const consentAnalytics = consent.analytics === true;
  const consentMarketing = consent.marketing === true;
  const gaClientId = consentAnalytics ? clip(body.gaClientId, 64) : null;
  return {
    channel: "web_form",
    pagePath: clip(body.pagePath, 300),
    landingPage: clip(attribution.landingPage, 300),
    referrer: clip(attribution.referrer, 300),
    utmSource: clip(attribution.utm_source, 200),
    utmMedium: clip(attribution.utm_medium, 200),
    utmCampaign: clip(attribution.utm_campaign, 200),
    utmTerm: clip(attribution.utm_term, 200),
    utmContent: clip(attribution.utm_content, 200),
    gclid: clip(attribution.gclid, 200),
    gbraid: clip(attribution.gbraid, 200),
    wbraid: clip(attribution.wbraid, 200),
    gaClientId: gaClientId && /^\d+\.\d+$/.test(gaClientId) ? gaClientId : null,
    consentAnalytics,
    consentMarketing,
    ipHash,
    userAgent: clip(headers.get("user-agent"), 300),
  };
}

function summary(lead: NormalizedLead, meta: LeadMeta, reference: string, id?: string): LeadSummary {
  return {
    id,
    reference,
    formType: lead.formType,
    channel: meta.channel,
    fullName: lead.fullName,
    email: lead.email,
    phone: lead.phone,
    service: lead.service,
    description: lead.description,
    company: lead.company,
    budget: lead.budget,
    timeline: lead.timeline,
    projectType: lead.projectType,
    consultationMethod: lead.consultationMethod,
    pagePath: meta.pagePath,
    landingPage: meta.landingPage,
    utmSource: meta.utmSource,
    utmMedium: meta.utmMedium,
    utmCampaign: meta.utmCampaign,
    hasAdClick: Boolean(meta.gclid || meta.gbraid || meta.wbraid),
    createdAt: new Date().toISOString(),
  };
}

/**
 * Receives project enquiries.
 * Success is returned only after the enquiry is stored in the database, or,
 * when no database is configured, after the notification email is accepted
 * by the email provider. Nothing personal is ever written to analytics.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request.headers)) {
    return json({ ok: false, message: "This form can only be sent from our website." }, 403);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, message: "The enquiry is too long. Please shorten the description." }, 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return json({ ok: false, message: "We couldn't read the form. Please refresh the page and try again." }, 400);
  }

  const spam = checkSubmission(body);
  if (!spam.ok && spam.reason === "honeypot") {
    // Bots get an ordinary-looking response; nothing is stored or sent.
    return json({ ok: true, reference: leadReference() }, 201);
  }
  if (!spam.ok) return json({ ok: false, message: spam.message }, 400);

  const ip = clientIp(request.headers);
  const ipHash = hashIp(ip);
  const limit = await rateLimit(`lead:${ipHash}`, 5, 600);
  if (!limit.allowed) {
    return json({ ok: false, message: "You've sent several enquiries in a short time. Please wait a few minutes and try again." }, 429);
  }

  if (!(await verifyTurnstile(body.turnstileToken, ip))) {
    return json({ ok: false, message: "We couldn't verify the spam check. Please complete it and send the form again." }, 400);
  }

  const formType = FORM_TYPES.includes(body.formType as FormType) ? (body.formType as FormType) : "enquiry";
  const result = validateLead(body, { formType, services: ALLOWED_SERVICES });
  if (!result.ok) return json({ ok: false, errors: result.errors }, 400);
  const lead = result.value;
  const meta = buildMeta(body, request.headers, ipHash);

  const databaseReady = isDatabaseConfigured();
  const emailReady = isEmailConfigured();

  if (!databaseReady && !emailReady) {
    if (process.env.NODE_ENV !== "production") {
      const reference = leadReference();
      console.info(`[leads] Development mode: ${reference} received${lead.service ? ` for "${lead.service}"` : ""} (no database or email configured; not stored).`);
      return json({ ok: true, reference, devMode: true }, 201);
    }
    console.error("[leads] No DATABASE_URL and no email provider configured: enquiry rejected.");
    return json(
      { ok: false, message: "Online enquiries are temporarily unavailable. Please contact us using the details on our Contact page." },
      503,
    );
  }

  let stored: { id: string; reference: string; detailsToken: string | null } | null = null;
  if (databaseReady) {
    try {
      stored = await createLead(lead, meta);
    } catch (error) {
      console.error("[leads] Could not store enquiry:", (error as Error).message);
    }
  }

  if (stored) {
    const saved = stored;
    const details = summary(lead, meta, saved.reference, saved.id);
    after(async () => {
      const emailed = await notifyNewLead(details);
      if (emailed === "failed") await addLeadEvent(saved.id, "email_failed").catch(() => {});
      const hook = await postWebhook("lead.created", { ...details, id: saved.id });
      if (hook === "failed") await addLeadEvent(saved.id, "webhook_failed").catch(() => {});
      await sendAutoReply(details);
    });
    return json({ ok: true, reference: saved.reference, detailsToken: saved.detailsToken }, 201);
  }

  // The database is unavailable or not configured: email is the delivery channel, so it must succeed.
  const reference = leadReference();
  const details = summary(lead, meta, reference);
  const emailed = emailReady ? await notifyNewLead(details) : "skipped";
  if (emailed !== "sent") {
    return json(
      { ok: false, message: "We couldn't send your enquiry just now. Please try again in a few minutes, or contact us directly." },
      502,
    );
  }
  after(async () => {
    await postWebhook("lead.created", { ...details });
    await sendAutoReply(details);
  });
  return json({ ok: true, reference }, 201);
}
