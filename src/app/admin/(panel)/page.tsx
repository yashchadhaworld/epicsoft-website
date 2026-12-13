import Link from "next/link";
import { AdminButtonLink, AdminHeader, Card, Notice, StatusBadge } from "@/components/admin/ui";
import { serviceLabel } from "@/content/catalog";
import { requireUser } from "@/lib/auth";
import { LEAD_STATUSES } from "@/lib/lead-options";
import { leadStats } from "@/lib/leads";
import { can } from "@/lib/permissions";
import { formatDateTime } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const user = await requireUser();
  const canLeads = can(user.role, "viewLeads");
  const stats = canLeads ? await leadStats() : null;

  return (
    <>
      <AdminHeader
        title={`Welcome, ${user.name.split(" ")[0]}`}
        description="Enquiries, content and settings for the website."
        actions={canLeads ? <AdminButtonLink href="/admin/leads">View all leads</AdminButtonLink> : null}
      />
      {params.denied ? <Notice tone="warning">Your role doesn&apos;t have access to that page.</Notice> : null}
      {user.mustChangePassword ? (
        <Notice tone="warning">
          You&apos;re using a temporary password. <Link href="/admin/account" className="font-semibold underline">Change it now</Link>.
        </Notice>
      ) : null}

      {stats ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {[
              ["New, not yet handled", stats.unhandled],
              ["Leads, last 7 days", stats.last7],
              ["Leads, last 30 days", stats.last30],
              ["Qualified, last 30 days", stats.qualified30],
              ["Converted, last 90 days", stats.converted90],
            ].map(([label, value]) => (
              <Card key={String(label)}>
                <p className="text-sm text-steel-500">{label}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">{value}</p>
              </Card>
            ))}
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            <Card title="Pipeline by status">
              <ul className="space-y-2 text-sm">
                {LEAD_STATUSES.map((status) => (
                  <li key={status.value} className="flex items-center justify-between">
                    <Link href={`/admin/leads?status=${status.value}`} className="hover:underline">
                      <StatusBadge status={status.value} />
                    </Link>
                    <span className="tabular-nums text-steel-700">{stats.byStatus[status.value] ?? 0}</span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card title="Top services, last 90 days">
              {stats.byService.length ? (
                <ul className="space-y-2 text-sm">
                  {stats.byService.map((row) => (
                    <li key={row.key} className="flex justify-between gap-3">
                      <span className="truncate">{serviceLabel(row.key)}</span>
                      <span className="tabular-nums text-steel-700">{row.count}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-steel-500">No leads yet.</p>
              )}
            </Card>
            <Card title="Top sources, last 90 days">
              {stats.bySource.length ? (
                <ul className="space-y-2 text-sm">
                  {stats.bySource.map((row) => (
                    <li key={row.key} className="flex justify-between gap-3">
                      <span className="truncate">{row.key === "web_form" ? "Website (direct or organic)" : row.key}</span>
                      <span className="tabular-nums text-steel-700">{row.count}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-steel-500">No leads yet.</p>
              )}
            </Card>
          </div>

          <Card title="Latest enquiries" className="mt-6">
            {stats.recent.length ? (
              <ul className="divide-y divide-steel-100">
                {stats.recent.map((lead) => (
                  <li key={lead.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                    <Link href={`/admin/leads/${lead.id}`} className="font-medium text-steel-900 hover:underline">
                      {lead.fullName}
                      {lead.company ? <span className="font-normal text-steel-500">, {lead.company}</span> : null}
                    </Link>
                    <span className="text-steel-500">{serviceLabel(lead.service)}</span>
                    <StatusBadge status={lead.status} />
                    <span className="text-steel-500">{formatDateTime(lead.createdAt)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-steel-500">No enquiries yet. They appear here as soon as someone submits a form.</p>
            )}
          </Card>
        </>
      ) : (
        <Card>
          <p className="text-sm text-steel-600">Use the menu to manage website content and pages.</p>
        </Card>
      )}
    </>
  );
}
