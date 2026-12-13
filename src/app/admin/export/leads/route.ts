import { serviceLabel } from "@/content/catalog";
import { getCurrentUser } from "@/lib/auth";
import { toCsv } from "@/lib/csv";
import { BUDGETS, CONSULTATION_METHODS, labelFor, LEAD_STATUSES, PROJECT_TYPES, TIMELINES } from "@/lib/lead-options";
import { exportLeads } from "@/lib/leads";
import { can } from "@/lib/permissions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** CSV export of leads (admins only), honouring the filters from the leads page. */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user || !can(user.role, "exportLeads")) return new Response("Not allowed", { status: 403 });

  const p = new URL(request.url).searchParams;
  const leads = await exportLeads({
    status: p.get("status") ?? undefined,
    service: p.get("service") ?? undefined,
    source: p.get("source") ?? undefined,
    campaign: p.get("campaign") ?? undefined,
    budget: p.get("budget") ?? undefined,
    assigned: p.get("assigned") ?? undefined,
    q: p.get("q") ?? undefined,
    from: p.get("from") ?? undefined,
    to: p.get("to") ?? undefined,
  });

  const header = [
    "Reference", "Received (UTC)", "Status", "Assigned to", "Channel", "Form", "Name", "Email", "Phone", "Company", "Service",
    "Budget", "Timeline", "Project type", "Consultation", "Description", "Landing page", "Form page", "Referrer",
    "UTM source", "UTM medium", "UTM campaign", "UTM term", "UTM content", "GCLID", "Qualified at", "Converted at", "Deal value", "Currency",
  ];
  const rows = leads.map((l) => [
    l.reference, l.createdAt, labelFor(LEAD_STATUSES, l.status), l.assignedName, l.channel, l.formType, l.fullName, l.email, l.phone, l.company,
    serviceLabel(l.service), labelFor(BUDGETS, l.budget), labelFor(TIMELINES, l.timeline), labelFor(PROJECT_TYPES, l.projectType),
    labelFor(CONSULTATION_METHODS, l.consultationMethod), l.description, l.landingPage, l.pagePath, l.referrer,
    l.utmSource, l.utmMedium, l.utmCampaign, l.utmTerm, l.utmContent, l.gclid, l.qualifiedAt, l.convertedAt, l.dealValue, l.currency,
  ]);
  const date = new Date().toISOString().slice(0, 10);
  return new Response(toCsv([header, ...rows]), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
