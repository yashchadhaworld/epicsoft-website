import Link from "next/link";
import { notFound } from "next/navigation";
import { savePageOverrideAction } from "@/app/admin/actions";
import { ActionForm } from "@/components/admin/action-form";
import { AdminHeader, Card } from "@/components/admin/ui";
import { industryBySlug, serviceBySlug } from "@/content/catalog";
import { industryContent } from "@/content/industries";
import { serviceContent } from "@/content/services";
import { requireUser } from "@/lib/auth";
import { getPageOverride } from "@/lib/settings";

export const metadata = { title: "Edit page" };

export default async function EditPageOverride({ params }: { params: Promise<{ key: string }> }) {
  await requireUser("managePages");
  const key = decodeURIComponent((await params).key);
  let label = "";
  let defaults = { seoTitle: "", metaDescription: "", heroHeadline: "", heroSubheadline: "" };

  if (key === "home") {
    label = "Homepage";
    defaults = {
      seoTitle: "Custom Software, SaaS & AI Development Company",
      metaDescription: "",
      heroHeadline: "We Build Software That Moves Your Business Forward.",
      heroSubheadline: "",
    };
  } else if (key.startsWith("service:")) {
    const slug = key.slice(8);
    const summary = serviceBySlug(slug);
    const content = serviceContent(slug);
    if (!summary || !content) notFound();
    label = summary.title;
    defaults = { seoTitle: content.seo.title, metaDescription: content.seo.description, heroHeadline: content.hero.headline, heroSubheadline: content.hero.subheadline };
  } else if (key.startsWith("industry:")) {
    const slug = key.slice(9);
    const summary = industryBySlug(slug);
    const content = industryContent(slug);
    if (!summary || !content) notFound();
    label = summary.name;
    defaults = { seoTitle: content.seo.title, metaDescription: content.seo.description, heroHeadline: content.headline, heroSubheadline: content.intro };
  } else {
    notFound();
  }

  const override = await getPageOverride(key);
  const isHome = key === "home";

  return (
    <>
      <AdminHeader
        title={label}
        description="Leave a field empty to use the default text shown as its placeholder."
        actions={
          <Link href="/admin/pages" className="text-sm text-steel-600 hover:underline">
            Back to pages
          </Link>
        }
      />
      <Card className="max-w-3xl">
        <ActionForm
          action={savePageOverrideAction}
          submitLabel="Save page"
          fields={[
            { name: "key", label: "", type: "hidden", value: key },
            { name: "seoTitle", label: "SEO title", value: override.seoTitle ?? "", placeholder: defaults.seoTitle, max: 70, help: "Shown in search results and browser tabs. Aim for under 60 characters." },
            { name: "metaDescription", label: "Meta description", type: "textarea", value: override.metaDescription ?? "", placeholder: defaults.metaDescription, max: 170, help: "Shown under the title in search results. Aim for 140–160 characters." },
            ...(isHome
              ? []
              : [
                  { name: "heroHeadline", label: "Hero headline", value: override.heroHeadline ?? "", placeholder: defaults.heroHeadline, max: 140 },
                  { name: "heroSubheadline", label: "Hero introduction", type: "textarea" as const, value: override.heroSubheadline ?? "", placeholder: defaults.heroSubheadline, max: 400 },
                  {
                    name: "hidden",
                    label: "Hide this page",
                    type: "checkbox" as const,
                    value: override.hidden ? "on" : "",
                    help: "Removes it from menus and the sitemap and returns a 404. Use this if you stop offering a service.",
                  },
                ]),
          ]}
        />
      </Card>
    </>
  );
}
