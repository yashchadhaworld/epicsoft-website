import Link from "next/link";
import { adminInput, AdminButtonLink, AdminHeader, Card, Notice, StatusBadge } from "@/components/admin/ui";
import { serviceLabel, SERVICES } from "@/content/catalog";
import { requireUser } from "@/lib/auth";
import { query, toStr } from "@/lib/db";
import { BUDGETS, labelFor, LEAD_CHANNELS, LEAD_STATUSES } from "@/lib/lead-options";
import { listLeads, type LeadFilters } from "@/lib/leads";
import { can } from "@/lib/permissions";
import { formatDateTime } from "@/lib/utils";

export const metadata = { title: "Leads" };

const PAGE_SIZE = 50;

export default async function LeadsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const user = await requireUser("viewLeads");
  const params = await searchParams;
  const filters: LeadFilters = {
    status: params.status,
    service: params.service,
    source: params.source,
    campaign: params.campaign,
    budget: params.budget,
    assigned: params.assigned,
    q: params.q,
    from: params.from,
    to: params.to,
  };
  const page = Math.max(1, Number(params.page) || 1);
  const [{ leads, total }, users] = await Promise.all([
    listLeads(filters, page, PAGE_SIZE),
    query("select id, name from admin_users where is_active and role in ('admin', 'sales') order by name"),
  ]);
  const queryString = new URLSearchParams(Object.entries(filters).filter(([, v]) => v) as [string, string][]).toString();
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <>
      <AdminHeader
        title="Leads"
        description={`${total} ${total === 1 ? "lead" : "leads"} match the current filters.`}
        actions={
          <>
            {can(user.role, "createLeads") ? <AdminButtonLink href="/admin/leads/new">Add a lead</AdminButtonLink> : null}
            {can(user.role, "exportLeads") ? (
              <>
                <AdminButtonLink href={`/admin/export/leads${queryString ? `?${queryString}` : ""}`} variant="secondary">
                  Export CSV
                </AdminButtonLink>
                <AdminButtonLink href="/admin/export/conversions" variant="secondary">
                  Google Ads conversions (30 days)
                </AdminButtonLink>
              </>
            ) : null}
          </>
        }
      />
      {params.error ? <Notice tone="error">That lead couldn&apos;t be found or updated.</Notice> : null}

      <Card className="mb-6">
        <form method="get" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          <input name="q" defaultValue={params.q} placeholder="Search name, email, company, reference" aria-label="Search" className={`${adminInput} h-10 xl:col-span-2`} />
          <select name="status" defaultValue={params.status ?? ""} aria-label="Status" className={`${adminInput} h-10`}>
            <option value="">All statuses</option>
            {LEAD_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <select name="service" defaultValue={params.service ?? ""} aria-label="Service" className={`${adminInput} h-10`}>
            <option value="">All services</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="not-sure">Not sure yet</option>
          </select>
          <select name="budget" defaultValue={params.budget ?? ""} aria-label="Budget" className={`${adminInput} h-10`}>
            <option value="">All budgets</option>
            {BUDGETS.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
          <input name="source" defaultValue={params.source} placeholder="Source (e.g. google, phone)" aria-label="Source" className={`${adminInput} h-10`} />
          <input name="campaign" defaultValue={params.campaign} placeholder="Campaign contains" aria-label="Campaign" className={`${adminInput} h-10`} />
          <select name="assigned" defaultValue={params.assigned ?? ""} aria-label="Assigned to" className={`${adminInput} h-10`}>
            <option value="">Anyone</option>
            <option value="unassigned">Unassigned</option>
            {users.map((u) => (
              <option key={toStr(u.id)} value={toStr(u.id)}>
                {toStr(u.name)}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm text-steel-600">
            From
            <input type="date" name="from" defaultValue={params.from} className={`${adminInput} h-10`} />
          </label>
          <label className="flex items-center gap-2 text-sm text-steel-600">
            To
            <input type="date" name="to" defaultValue={params.to} className={`${adminInput} h-10`} />
          </label>
          <div className="flex gap-2">
            <button type="submit" className="h-10 rounded-lg bg-steel-900 px-4 text-sm font-semibold text-white">
              Filter
            </button>
            <Link href="/admin/leads" className="inline-flex h-10 items-center rounded-lg px-3 text-sm text-steel-600 hover:bg-steel-100">
              Reset
            </Link>
          </div>
        </form>
      </Card>

      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[56rem] text-left text-sm">
          <thead className="border-b border-steel-200 bg-steel-50 text-xs text-steel-500">
            <tr>
              {["Received", "Name", "Service", "Budget", "Source / campaign", "Status", "Assigned"].map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-steel-100">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-steel-50/60">
                <td className="whitespace-nowrap px-4 py-3 text-steel-500">{formatDateTime(lead.createdAt)}</td>
                <td className="px-4 py-3">
                  <Link href={`/admin/leads/${lead.id}`} className="font-medium text-steel-900 hover:underline">
                    {lead.fullName}
                  </Link>
                  <div className="text-xs text-steel-500">
                    {lead.company || lead.email} <span className="text-steel-400">{lead.reference}</span>
                  </div>
                </td>
                <td className="px-4 py-3">{lead.service ? serviceLabel(lead.service) : "-"}</td>
                <td className="px-4 py-3 whitespace-nowrap">{labelFor(BUDGETS, lead.budget) || "-"}</td>
                <td className="px-4 py-3">
                  {lead.utmSource || labelFor(LEAD_CHANNELS, lead.channel)}
                  {lead.utmCampaign ? <div className="text-xs text-steel-500">{lead.utmCampaign}</div> : null}
                  {lead.gclid ? <div className="text-xs text-signal-700">Google Ads click</div> : null}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="px-4 py-3 text-steel-600">{lead.assignedName ?? "-"}</td>
              </tr>
            ))}
            {!leads.length ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-steel-500">
                  No leads match these filters.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </Card>

      {pages > 1 ? (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-between text-sm">
          <span className="text-steel-500">
            Page {page} of {pages}
          </span>
          <div className="flex gap-2">
            {page > 1 ? (
              <AdminButtonLink href={`/admin/leads?${new URLSearchParams({ ...Object.fromEntries(new URLSearchParams(queryString)), page: String(page - 1) })}`} variant="secondary">
                Previous
              </AdminButtonLink>
            ) : null}
            {page < pages ? (
              <AdminButtonLink href={`/admin/leads?${new URLSearchParams({ ...Object.fromEntries(new URLSearchParams(queryString)), page: String(page + 1) })}`} variant="secondary">
                Next
              </AdminButtonLink>
            ) : null}
          </div>
        </nav>
      ) : null}
    </>
  );
}
