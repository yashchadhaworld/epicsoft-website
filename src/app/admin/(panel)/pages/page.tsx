import Link from "next/link";
import { AdminHeader, Card } from "@/components/admin/ui";
import { INDUSTRIES } from "@/content/catalog";
import { requireUser } from "@/lib/auth";
import { getHiddenPageKeys, getPageOverride } from "@/lib/settings";
import { publishedServices } from "@/lib/visibility";

export const metadata = { title: "Pages" };

export default async function PagesPage() {
  await requireUser("managePages");
  const hidden = await getHiddenPageKeys();
  const groups = [
    { title: "Homepage", items: [{ key: "home", label: "Homepage", path: "/" }] },
    { title: "Service pages", items: publishedServices().map((s) => ({ key: `service:${s.slug}`, label: s.title, path: `/${s.slug}` })) },
    { title: "Industry pages", items: INDUSTRIES.map((i) => ({ key: `industry:${i.slug}`, label: i.name, path: `/industries/${i.slug}` })) },
  ];
  const overrides = new Map(
    await Promise.all(groups.flatMap((g) => g.items).map(async (item) => [item.key, await getPageOverride(item.key)] as const)),
  );

  return (
    <>
      <AdminHeader
        title="Pages"
        description="Adjust the SEO title, meta description and hero text of key pages, or hide a service or industry page. Page body copy lives in the codebase (src/content) so it stays reviewed and versioned."
      />
      <div className="space-y-6">
        {groups.map((group) => (
          <Card key={group.title} title={group.title} className="p-0 [&>div]:px-5 [&>div]:pt-5">
            <ul className="divide-y divide-steel-100 border-t border-steel-100">
              {group.items.map((item) => {
                const override = overrides.get(item.key) ?? {};
                const edited = Boolean(override.seoTitle || override.metaDescription || override.heroHeadline || override.heroSubheadline);
                return (
                  <li key={item.key} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm">
                    <Link href={`/admin/pages/${encodeURIComponent(item.key)}`} className="font-medium text-steel-900 hover:underline">
                      {item.label}
                    </Link>
                    <span className="flex items-center gap-3 text-xs text-steel-500">
                      {hidden.has(item.key) ? <span className="rounded-full bg-amber-50 px-2 py-0.5 font-medium text-amber-800 ring-1 ring-amber-200">Hidden</span> : null}
                      {edited ? <span className="rounded-full bg-signal-50 px-2 py-0.5 font-medium text-signal-700 ring-1 ring-signal-100">Customised</span> : null}
                      <span>{item.path}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>
    </>
  );
}
