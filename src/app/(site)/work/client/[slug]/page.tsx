import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/shared";
import { Container, Section, Tag } from "@/components/ui/primitives";
import { getPublicItemBySlug } from "@/lib/cms";
import { renderMarkdown } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

/** Real client case studies, managed in Admin and shown only when published and verified. */
export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const item = await getPublicItemBySlug("case-studies", slug);
  if (!item) return {};
  return pageMetadata({
    title: `${item.data.title} (Case Study)`,
    description: item.data.summary?.slice(0, 160) ?? "",
    path: `/work/client/${slug}`,
  });
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const item = await getPublicItemBySlug("case-studies", slug);
  if (!item) notFound();
  const d = item.data;
  const sections = [
    { title: "The challenge", body: d.challenge },
    { title: "What we built", body: d.solution },
    { title: "Results", body: d.results },
  ].filter((s) => s.body);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Work", href: "/work" }, { label: d.title }]}
        eyebrow={
          <div className="flex items-center gap-2">
            <Tag tone="blue">Client project</Tag>
            <span className="text-sm text-steel-500">{[d.client, d.industry].filter(Boolean).join(", ")}</span>
          </div>
        }
        title={d.title}
        intro={d.summary}
      />
      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
            <div className="prose-epic min-w-0">
              {sections.map((section) => (
                <div key={section.title}>
                  <h2>{section.title}</h2>
                  {renderMarkdown(section.body).content}
                </div>
              ))}
            </div>
            <aside className="space-y-6 lg:pt-10">
              {d.services ? (
                <div>
                  <p className="text-sm font-semibold text-steel-900">Services</p>
                  <p className="mt-1 text-steel-600">{d.services}</p>
                </div>
              ) : null}
              {d.technologies ? (
                <div>
                  <p className="text-sm font-semibold text-steel-900">Technology</p>
                  <p className="mt-1 text-steel-600">{d.technologies}</p>
                </div>
              ) : null}
            </aside>
          </div>
        </Container>
      </Section>
      <CtaBand location="case_study_cta" />
    </>
  );
}
