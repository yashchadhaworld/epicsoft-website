import { PageHero } from "@/components/sections/page-hero";
import { ResourceCards, type ResourceCardData } from "@/components/sections/resources";
import { CtaBand } from "@/components/sections/shared";
import { Container, Section } from "@/components/ui/primitives";
import { ARTICLES } from "@/content/articles";
import { listPublicItems } from "@/lib/cms";
import { markdownToText } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";
import { readingMinutes } from "@/lib/utils";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Resources: Guides to Planning Software Projects",
  description:
    "Practical guides on SaaS development cost, MVPs, AI agents, multi-tenant architecture, custom CRMs, timelines, legacy modernization and choosing a development partner.",
  path: "/resources",
});

export default async function ResourcesPage() {
  const posts = await listPublicItems("blog-posts", 100);
  const staticSlugs = new Set(ARTICLES.map((a) => a.slug));
  const cmsCards: (ResourceCardData & { date: string })[] = posts
    .filter((post) => post.slug && !staticSlugs.has(post.slug))
    .map((post) => ({
      slug: post.slug as string,
      title: post.data.title,
      excerpt: post.data.excerpt,
      category: post.data.category || "Article",
      readingMinutes: readingMinutes(markdownToText(post.data.body ?? "")),
      date: post.data.publishedAt || post.createdAt,
    }));
  const all = [...ARTICLES.map((a) => ({ ...a, date: a.publishedAt })), ...cmsCards].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Resources" }]}
        title="Guides"
        intro="Simple answers on cost, timelines and planning your software."
      />
      <Section tone="paper">
        <Container>
          <h2 className="sr-only">All guides</h2>
          <ResourceCards articles={all} />
        </Container>
      </Section>
      <CtaBand title="Have a question these guides don't answer?" location="resources_cta" />
    </>
  );
}
