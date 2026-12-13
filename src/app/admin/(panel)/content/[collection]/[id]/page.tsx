import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteCmsItemAction, saveCmsItemAction } from "@/app/admin/actions";
import { ActionForm, type FieldSpec } from "@/components/admin/action-form";
import { AdminHeader, Card } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { getItem } from "@/lib/cms";
import { collectionByKey } from "@/lib/cms-collections";

export const metadata = { title: "Edit content" };

export default async function EditItemPage({ params }: { params: Promise<{ collection: string; id: string }> }) {
  await requireUser("manageContent");
  const { collection, id } = await params;
  const def = collectionByKey(collection);
  if (!def) notFound();
  const item = id === "new" ? null : await getItem(id);
  if (id !== "new" && !item) notFound();

  const fields: FieldSpec[] = [
    { name: "collection", label: "", type: "hidden", value: collection },
    { name: "id", label: "", type: "hidden", value: item?.id ?? "" },
    ...def.fields.map(
      (field): FieldSpec => ({
        name: `field_${field.name}`,
        label: field.label,
        type: field.type === "markdown" ? "markdown" : field.type,
        value: item?.data[field.name] ?? "",
        required: field.required,
        max: field.max,
        help: field.type === "markdown" ? "Markdown: ## headings, **bold**, - lists, [links](https://…)." : field.help,
        wide: field.type === "textarea" || field.type === "markdown",
      }),
    ),
    ...(def.hasSlug
      ? [{ name: "slug", label: "URL slug", value: item?.slug ?? "", help: "Lowercase words separated by hyphens. Leave empty to generate from the title.", max: 80 } as FieldSpec]
      : []),
    {
      name: "status",
      label: "Status",
      type: "select",
      value: item?.status ?? "draft",
      options: [
        { value: "draft", label: "Draft (not shown)" },
        { value: "published", label: "Published" },
      ],
      required: true,
    },
    { name: "sortOrder", label: "Display order", type: "number", value: String(item?.sortOrder ?? 0), help: "Lower numbers appear first." },
    ...(def.requiresVerification
      ? [
          {
            name: "verified",
            label: "I confirm this is genuine and we have permission to publish it",
            type: "checkbox",
            value: item?.verified ? "on" : "",
            help: "Required before this item can appear on the live site. Never publish invented or unapproved testimonials, logos, figures or credentials.",
          } as FieldSpec,
        ]
      : []),
  ];

  return (
    <>
      <AdminHeader
        title={item ? `Edit ${def.singular}` : `Add ${def.singular}`}
        actions={
          <Link href={`/admin/content/${collection}`} className="text-sm text-steel-600 hover:underline">
            Back to {def.label.toLowerCase()}
          </Link>
        }
      />
      <Card className="max-w-3xl">
        <ActionForm action={saveCmsItemAction} fields={fields} submitLabel={item ? "Save changes" : `Add ${def.singular}`} columns={2} />
      </Card>
      {item ? (
        <form action={deleteCmsItemAction} className="mt-6">
          <input type="hidden" name="id" value={item.id} />
          <input type="hidden" name="collection" value={collection} />
          <button type="submit" className="text-sm font-medium text-[#B4313E] hover:underline">
            Delete this {def.singular}
          </button>
        </form>
      ) : null}
    </>
  );
}
