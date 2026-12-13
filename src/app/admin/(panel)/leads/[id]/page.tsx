import Link from "next/link";
import { notFound } from "next/navigation";
import { addNoteAction, assignLeadAction, updateLeadStatusAction } from "@/app/admin/actions";
import { adminInput, AdminHeader, Card, Notice, StatusBadge } from "@/components/admin/ui";
import { serviceLabel } from "@/content/catalog";
import { requireUser } from "@/lib/auth";
import { query, toStr } from "@/lib/db";
import { BUDGETS, CONSULTATION_METHODS, labelFor, LEAD_CHANNELS, LEAD_STATUSES, PROJECT_TYPES, TIMELINES } from "@/lib/lead-options";
import { getLead, getLeadEvents } from "@/lib/leads";
import { can } from "@/lib/permissions";
import { formatDateTime, mailtoHref, telHref, whatsappHref } from "@/lib/utils";

export const metadata = { title: "Lead" };

const SAVED: Record<string, string> = {
  status: "Status updated.",
  assigned: "Assignment updated.",
  note: "Note added.",
  created: "Lead added.",
};

function Row({ label, value }: { label: string; value?: React.ReactNode }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-3 py-2 text-sm">
      <dt className="text-steel-500">{label}</dt>
      <dd className="min-w-0 break-words text-steel-900">{value}</dd>
    </div>
  );
}

function describeEvent(type: string, data: Record<string, unknown>): string {
  switch (type) {
    case "created":
      return `Lead created (${String(data.channel ?? "web form").replace("_", " ")})`;
    case "status_changed":
      return `Status: ${labelFor(LEAD_STATUSES, String(data.from ?? ""))} → ${labelFor(LEAD_STATUSES, String(data.to ?? ""))}${data.note ? `. ${String(data.note)}` : ""}`;
    case "assigned":
      return `Assigned to ${String(data.to ?? "")}`;
    case "note":
      return String(data.text ?? "");
    case "details_added":
      return "Visitor added qualification details";
    case "email_failed":
      return "Notification email could not be sent";
    case "webhook_failed":
      return "CRM webhook delivery failed";
    default:
      return type;
  }
}

export default async function LeadPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const user = await requireUser("viewLeads");
  const { id } = await params;
  const sp = await searchParams;
  const lead = await getLead(id);
  if (!lead) notFound();
  const [events, users] = await Promise.all([
    getLeadEvents(id),
    query("select id, name from admin_users where is_active and role in ('admin', 'sales') order by name"),
  ]);

  const signals = [
    lead.budget && !["under-2500", "need-estimate"].includes(lead.budget) ? `Budget ${labelFor(BUDGETS, lead.budget)}` : null,
    lead.timeline && lead.timeline !== "exploring" ? labelFor(TIMELINES, lead.timeline) : null,
    lead.company ? "Company provided" : null,
    lead.description.length > 200 ? "Detailed description" : null,
    lead.detailsAddedAt ? "Added details after enquiring" : null,
    lead.gclid ? "From a Google Ads click" : null,
  ].filter(Boolean) as string[];

  return (
    <>
      <AdminHeader
        title={lead.fullName}
        description={
          <span className="flex flex-wrap items-center gap-2">
            <StatusBadge status={lead.status} />
            <span>{lead.reference}</span>
            <span>Received {formatDateTime(lead.createdAt)}</span>
          </span>
        }
        actions={
          <Link href="/admin/leads" className="text-sm text-steel-600 hover:underline">
            Back to leads
          </Link>
        }
      />
      {sp.saved && SAVED[sp.saved] ? <Notice tone="success">{SAVED[sp.saved]}</Notice> : null}

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Card title="Contact">
            <dl className="divide-y divide-steel-100">
              <Row label="Email" value={lead.email ? <a className="text-signal-700 hover:underline" href={mailtoHref(lead.email, `Re: your enquiry ${lead.reference}`)}>{lead.email}</a> : null} />
              <Row
                label="Phone"
                value={
                  lead.phone ? (
                    <span className="flex flex-wrap gap-3">
                      <a className="text-signal-700 hover:underline" href={telHref(lead.phone)}>
                        {lead.phone}
                      </a>
                      <a className="text-signal-700 hover:underline" href={whatsappHref(lead.phone, `Hi ${lead.fullName.split(" ")[0]}, thanks for your enquiry (${lead.reference}).`)} target="_blank" rel="noopener noreferrer">
                        WhatsApp
                      </a>
                    </span>
                  ) : null
                }
              />
              <Row label="Company" value={lead.company} />
              <Row label="Channel" value={labelFor(LEAD_CHANNELS, lead.channel)} />
            </dl>
          </Card>
          <Card title="Project">
            <dl className="divide-y divide-steel-100">
              <Row label="Service" value={serviceLabel(lead.service)} />
              <Row label="Budget" value={labelFor(BUDGETS, lead.budget)} />
              <Row label="Timeline" value={labelFor(TIMELINES, lead.timeline)} />
              <Row label="Project type" value={labelFor(PROJECT_TYPES, lead.projectType)} />
              <Row label="Consultation" value={labelFor(CONSULTATION_METHODS, lead.consultationMethod)} />
              <Row label="Form" value={lead.formType} />
            </dl>
            {lead.description ? <p className="mt-4 whitespace-pre-wrap rounded-lg bg-steel-50 p-4 text-sm leading-relaxed text-steel-800">{lead.description}</p> : null}
            {signals.length ? (
              <div className="mt-4">
                <p className="text-xs font-semibold text-steel-500">Qualification signals</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {signals.map((signal) => (
                    <li key={signal} className="rounded-full bg-signal-50 px-2.5 py-1 text-xs font-medium text-signal-800 ring-1 ring-inset ring-signal-100">
                      {signal}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Card>
          <Card title="Attribution">
            <dl className="divide-y divide-steel-100">
              <Row label="Form page" value={lead.pagePath} />
              <Row label="Landing page" value={lead.landingPage} />
              <Row label="Referrer" value={lead.referrer} />
              <Row label="Source / medium" value={[lead.utmSource, lead.utmMedium].filter(Boolean).join(" / ")} />
              <Row label="Campaign" value={lead.utmCampaign} />
              <Row label="Term / content" value={[lead.utmTerm, lead.utmContent].filter(Boolean).join(" / ")} />
              <Row label="Google click ID" value={lead.gclid ?? lead.gbraid ?? lead.wbraid} />
              <Row label="Consent" value={`Analytics ${lead.consentAnalytics ? "yes" : "no"}, advertising ${lead.consentMarketing ? "yes" : "no"}`} />
            </dl>
          </Card>
        </div>

        <div className="space-y-6">
          {can(user.role, "manageLeads") ? (
            <Card title="Update status">
              <form action={updateLeadStatusAction} className="space-y-3">
                <input type="hidden" name="id" value={lead.id} />
                <select name="status" defaultValue={lead.status} aria-label="Status" className={`${adminInput} h-10`}>
                  {LEAD_STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <input name="dealValue" defaultValue={lead.dealValue ?? ""} inputMode="decimal" placeholder={`Deal value in ${lead.currency} (optional)`} aria-label="Deal value" className={`${adminInput} h-10`} />
                <textarea name="note" rows={2} placeholder="Note about this change (optional)" aria-label="Note" className={`${adminInput} py-2`} />
                <button type="submit" className="h-10 rounded-lg bg-signal-600 px-4 text-sm font-semibold text-white hover:bg-signal-700">
                  Save status
                </button>
                <p className="text-xs leading-relaxed text-steel-500">
                  Marking a lead as qualified or converted feeds the offline conversion export for Google Ads, so bidding can optimise for real opportunities.
                </p>
              </form>
            </Card>
          ) : null}

          {can(user.role, "assignLeads") ? (
            <Card title="Assign">
              <form action={assignLeadAction} className="flex gap-2">
                <input type="hidden" name="id" value={lead.id} />
                <select name="assignee" defaultValue={lead.assignedTo ?? ""} aria-label="Assign to" className={`${adminInput} h-10`}>
                  <option value="">Unassigned</option>
                  {users.map((u) => (
                    <option key={toStr(u.id)} value={toStr(u.id)}>
                      {toStr(u.name)}
                    </option>
                  ))}
                </select>
                <button type="submit" className="h-10 shrink-0 rounded-lg bg-steel-900 px-4 text-sm font-semibold text-white">
                  Assign
                </button>
              </form>
            </Card>
          ) : lead.assignedName ? (
            <Card title="Assigned to">
              <p className="text-sm">{lead.assignedName}</p>
            </Card>
          ) : null}

          {can(user.role, "manageLeads") ? (
            <Card title="Add a note">
              <form action={addNoteAction} className="space-y-3">
                <input type="hidden" name="id" value={lead.id} />
                <textarea name="note" rows={3} required placeholder="Call summary, next steps…" aria-label="Note" className={`${adminInput} py-2`} />
                <button type="submit" className="h-10 rounded-lg bg-steel-900 px-4 text-sm font-semibold text-white">
                  Add note
                </button>
              </form>
            </Card>
          ) : null}

          <Card title="Timeline">
            <ol className="space-y-4">
              {events.map((event) => (
                <li key={event.id} className="border-l-2 border-steel-200 pl-3 text-sm">
                  <p className="whitespace-pre-wrap text-steel-900">{describeEvent(event.type, event.data)}</p>
                  <p className="mt-0.5 text-xs text-steel-500">
                    {formatDateTime(event.createdAt)}
                    {event.actorName ? `, ${event.actorName}` : ""}
                  </p>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </>
  );
}
