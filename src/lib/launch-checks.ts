import "server-only";
import { siteConfig } from "@/config/site";
import { isDatabaseConfigured, query } from "./db";
import { emailProvider, isEmailConfigured } from "./notify";
import { getContact } from "./settings";

export type CheckStatus = "pass" | "warn" | "fail";

export interface LaunchCheck {
  group: string;
  label: string;
  status: CheckStatus;
  detail: string;
}

/** Live launch-readiness checks shown in Admin → Launch checklist. */
export async function runLaunchChecks(): Promise<LaunchCheck[]> {
  const contact = await getContact();
  const checks: LaunchCheck[] = [];
  const add = (group: string, label: string, status: CheckStatus, detail: string) => checks.push({ group, label, status, detail });

  // Business identity
  add("Business details", "Company name", "pass", siteConfig.companyName);
  add("Business details", "Registered legal name", siteConfig.legalName ? "pass" : "fail", siteConfig.legalName || "Set LEGAL_COMPANY_NAME. Used in the footer and legal pages.");
  add("Business details", "Business address", "pass", `${siteConfig.address.street}, ${siteConfig.address.city}`);
  add("Business details", "Website domain", siteConfig.url.startsWith("https://") ? "pass" : "fail", siteConfig.url || "Set SITE_URL to your https:// domain for canonical URLs and the sitemap.");

  // Contact channels
  add("Contact", "Phone number", contact.phone ? "pass" : "fail", contact.phone || "Call buttons are hidden until a number is set (Admin → Settings or PHONE_NUMBER).");
  add("Contact", "WhatsApp number", contact.whatsapp ? "pass" : "warn", contact.whatsapp || "WhatsApp buttons are hidden until a number is set.");
  add("Contact", "Business email", contact.email ? "pass" : "fail", contact.email || "Set a business email so visitors and Google Ads reviewers see a direct contact.");
  add("Contact", "Operating hours", contact.hours ? "pass" : "warn", contact.hours || "Optional, but shows when calls will be answered.");
  add("Contact", "Consultation booking link", contact.bookingUrl ? "pass" : "warn", contact.bookingUrl || "Without a link, /book-consultation shows a request form instead.");

  // Lead delivery
  let dbStatus: CheckStatus = "fail";
  let dbDetail = "Set DATABASE_URL and run npm run db:migrate.";
  if (isDatabaseConfigured()) {
    try {
      await query("select 1 from leads limit 1");
      dbStatus = "pass";
      dbDetail = "Connected and schema present.";
    } catch (error) {
      dbDetail = `Connection or schema problem: ${(error as Error).message.slice(0, 120)}`;
    }
  }
  add("Lead delivery", "Database", dbStatus, dbDetail);
  add(
    "Lead delivery",
    "Email notifications",
    isEmailConfigured() ? "pass" : "fail",
    isEmailConfigured() ? `Sending with ${emailProvider()} to ${process.env.LEAD_NOTIFICATION_EMAIL || contact.email}.` : "Set RESEND_API_KEY (or SMTP_*), EMAIL_FROM and LEAD_NOTIFICATION_EMAIL.",
  );
  add("Lead delivery", "CRM webhook", process.env.CRM_WEBHOOK_URL ? "pass" : "warn", process.env.CRM_WEBHOOK_URL ? "Configured." : "Optional: set CRM_WEBHOOK_URL to push leads to another CRM.");
  add("Security", "APP_SECRET", (process.env.APP_SECRET ?? "").length >= 32 ? "pass" : "fail", "A random value of 32+ characters used to hash IP addresses.");
  add("Security", "Spam protection", process.env.TURNSTILE_SECRET_KEY && siteConfig.turnstileSiteKey ? "pass" : "warn", "Honeypot, timing and rate limits are active. Add Cloudflare Turnstile keys for stronger protection.");

  // Measurement
  const t = siteConfig.tracking;
  add("Measurement", "Google Tag Manager or Google tag", t.gtmId || t.ga4Id || t.adsConversionId ? "pass" : "fail", t.gtmId || t.ga4Id || t.adsConversionId || "Set GTM_ID (recommended) or GA4_MEASUREMENT_ID / GOOGLE_ADS_CONVERSION_ID.");
  add("Measurement", "Google Ads conversion ID", t.adsConversionId ? "pass" : "warn", t.adsConversionId || "Needed for offline conversion uploads and direct gtag mode.");
  add("Measurement", "Search Console verification", t.searchConsoleVerification ? "pass" : "warn", t.searchConsoleVerification ? "Meta tag set." : "Verify via DNS, or set GOOGLE_SITE_VERIFICATION.");
  add("Measurement", "GA4 Measurement Protocol", process.env.GA4_API_SECRET ? "pass" : "warn", "Optional: sends qualified_lead events to GA4 when you update a lead.");

  // Content and compliance
  add("Content", "Legal pages reviewed", siteConfig.legalReviewComplete ? "pass" : "fail", "Have the owner and a lawyer review all five legal pages, then set LEGAL_REVIEW_COMPLETE=true.");
  add("Content", "Search engine indexing", siteConfig.noindex ? "warn" : "pass", siteConfig.noindex ? "SITE_NOINDEX=true: the site is hidden from search engines." : "Indexing allowed.");
  add("Content", "Jurisdiction for legal terms", siteConfig.jurisdiction ? "pass" : "warn", siteConfig.jurisdiction || "Set LEGAL_JURISDICTION after legal advice.");
  add("Content", "Response-time promise", contact.responseTime ? "pass" : "warn", contact.responseTime || "Optional. Only set it if you can meet it consistently.");

  if (dbStatus === "pass") {
    const rows = await query(
      `select
         (select count(*)::int from cms_items where collection = 'testimonials' and status = 'published' and verified) as testimonials,
         (select count(*)::int from cms_items where collection = 'case-studies' and status = 'published' and verified) as cases,
         (select count(*)::int from admin_users where is_active) as users`,
    );
    const r = rows[0] ?? {};
    add("Trust", "Verified testimonials", Number(r.testimonials) > 0 ? "pass" : "warn", `${Number(r.testimonials ?? 0)} published. The section stays hidden until you add real ones.`);
    add("Trust", "Client case studies", Number(r.cases) > 0 ? "pass" : "warn", `${Number(r.cases ?? 0)} published. Concept projects are shown meanwhile, clearly labelled.`);
    add("Security", "Admin accounts", Number(r.users) > 0 ? "pass" : "fail", `${Number(r.users ?? 0)} active.`);
  }
  return checks;
}
