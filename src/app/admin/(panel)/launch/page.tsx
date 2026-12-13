import { AdminHeader, Card } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { runLaunchChecks, type CheckStatus } from "@/lib/launch-checks";
import { cn } from "@/lib/utils";

export const metadata = { title: "Launch checklist" };

const BADGE: Record<CheckStatus, string> = {
  pass: "bg-[#E6F6F0] text-[#0B7A5F] ring-[#BFE8D9]",
  warn: "bg-amber-50 text-amber-800 ring-amber-200",
  fail: "bg-[#FCEAEC] text-[#8F2632] ring-[#F3C2C8]",
};
const LABEL: Record<CheckStatus, string> = { pass: "Ready", warn: "Recommended", fail: "Required" };

export default async function LaunchPage() {
  await requireUser("viewLaunch");
  const checks = await runLaunchChecks();
  const groups = [...new Set(checks.map((c) => c.group))];
  const failing = checks.filter((c) => c.status === "fail").length;

  return (
    <>
      <AdminHeader
        title="Launch checklist"
        description={
          failing
            ? `${failing} required ${failing === 1 ? "item needs" : "items need"} attention before you start Google Ads campaigns.`
            : "All required items are in place. Review the recommendations before launch."
        }
      />
      <div className="space-y-6">
        {groups.map((group) => (
          <Card key={group} title={group}>
            <ul className="divide-y divide-steel-100">
              {checks
                .filter((c) => c.group === group)
                .map((check) => (
                  <li key={check.label} className="flex flex-wrap items-start justify-between gap-3 py-3 text-sm">
                    <div className="max-w-2xl">
                      <p className="font-medium text-steel-900">{check.label}</p>
                      <p className="mt-0.5 text-steel-600">{check.detail}</p>
                    </div>
                    <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset", BADGE[check.status])}>{LABEL[check.status]}</span>
                  </li>
                ))}
            </ul>
          </Card>
        ))}
      </div>
    </>
  );
}
