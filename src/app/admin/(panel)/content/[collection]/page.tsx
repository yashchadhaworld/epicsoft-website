import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminButtonLink, AdminHeader, Card, Notice } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { listItems } from "@/lib/cms";
import { collectionByKey } from "@/lib/cms-collections";
import { formatDateTime } from "@/lib/utils";

export const metadata = { title: "Content" };

export default async function CollectionPage({ params, searchParams }: { params: Promise<{ collection: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  await requireUser("manageContent");
  const { collection } = await params;
  const sp = await searchParams;
  const def = collectionByKey(collection);
  if (!def) notFound();
  const items = await listItems(collection);

  return (
    <>
      <AdminHeader title={def.label} description={def.description} actions={<AdminButtonLink href={`/admin/content/${collection}/new`}>Add {def.singular}</AdminButtonLink>} />
      {sp.saved ? <Notice tone="success">Saved. The website updates within a few minutes.</Notice> : null}
      {sp.deleted ? <Notice tone="success">Deleted.</Notice> : null}
      {def.requiresVerification ? (
        <Notice tone="info">
          Only items that are <strong>published</strong> and marked <strong>verified</strong> appear on the live site. Verify only genuine items you have permission to publish.
        </Notice>
      ) : null}
      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="border-b border-steel-200 bg-steel-50 text-xs text-steel-500">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Status</th>
              {def.requiresVerification ? <th className="px-4 py-3 font-medium">Verified</th> : null}
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-steel-100">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3">
                  <Link href={`/admin/content/${collection}/${item.id}`} className="font-medium text-steel-900 hover:underline">
                    {item.data[def.titleField] || "(untitled)"}
                  </Link>
                  {item.slug ? <div className="text-xs text-steel-500">/{item.slug}</div> : null}
                </td>
                <td className="px-4 py-3 capitalize">{item.status}</td>
                {def.requiresVerification ? <td className="px-4 py-3">{item.verified ? "Yes" : "No"}</td> : null}
                <td className="px-4 py-3 tabular-nums">{item.sortOrder}</td>
                <td className="px-4 py-3 text-steel-500">{formatDateTime(item.updatedAt)}</td>
              </tr>
            ))}
            {!items.length ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-steel-500">
                  Nothing here yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </Card>
    </>
  );
}
