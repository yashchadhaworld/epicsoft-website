import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand, ProjectTile } from "@/components/sections/shared";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, FaqList, JsonLd, Section, SectionHeading } from "@/components/ui/primitives";
import { ctaLinks } from "@/config/site";
import { industryBySlug, serviceBySlug, type ServiceSummary } from "@/content/catalog";
import { industryContent, INDUSTRY_CONTENT } from "@/content/industries";
import { projectBySlug, type ConceptProject } from "@/content/projects";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { getPageOverride } from "@/lib/settings";
import { visibleServices } from "@/lib/visibility";

export const dynamicParams = false;
export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INDUSTRY_CONTENT.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const content = industryContent(slug);
  if (!content) return {};
  const override = await getPageOverride(`industry:${slug}`);
  return pageMetadata({
    title: override.seoTitle || content.seo.title,
    description: override.metaDescription || content.seo.description,
    path: `/industries/${slug}`,
    noindex: override.hidden,
  });
}

export default async function IndustryPage({ params }: Params) {
  const { slug } = await params;
  const summary = industryBySlug(slug);
  const content = industryContent(slug);
  const override = await getPageOverride(`industry:${slug}`);
  if (!summary || !content || override.hidden) notFound();

  const visible = new Set((await visibleServices()).map((s) => s.slug));
  const services = content.services.filter((s) => visible.has(s)).map(serviceBySlug).filter(Boolean) as ServiceSummary[];
  const projects = content.projects.map(projectBySlug).filter(Boolean) as ConceptProject[];
  const cta = ctaLinks();

  return (
    <>
      <JsonLd data={faqJsonLd(content.faqs)} />
      <PageHero
        crumbs={[{ label: "Industries", href: "/industries" }, { label: summary.name }]}
        eyebrow={
          <span className="inline-flex items-center gap-2 text-sm font-medium text-signal-700">
            <Icon name={summary.icon} className="size-[1.1rem]" />
            {summary.name}
          </span>
        }
        title={override.heroHeadline || content.headline}
        intro={override.heroSubheadline || content.intro}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={cta.quote.href} size="lg">
            {cta.quote.label}
          </ButtonLink>
          <ButtonLink href={cta.call.href} variant="secondary" size="lg">
            {cta.call.label}
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="white" labelledBy="usecases-heading">
        <Container>
          <SectionHeading id="usecases-heading" title="What we can build for you" />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.useCases.map((item) => (
              <li key={item.title} className="flex items-center gap-3.5 rounded-2xl bg-steel-50 p-4 ring-1 ring-inset ring-steel-200">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-signal-700 ring-1 ring-inset ring-signal-100">
                  <Icon name="check" className="size-[1.1rem]" strokeWidth={2.4} />
                </span>
                <span className="font-medium text-steel-900">{item.title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {content.note ? (
        <Section tone="white" labelledBy="note-heading" className="py-16 sm:py-20 lg:py-20">
          <Container>
            <div className="flex gap-4 rounded-2xl bg-signal-50 p-6 ring-1 ring-inset ring-signal-100 sm:p-8">
              <Icon name="shield-check" className="mt-1 size-6 text-signal-700" />
              <div>
                <h2 id="note-heading" className="text-h3 text-steel-900">
                  {content.note.heading}
                </h2>
                <p className="mt-2 max-w-3xl leading-relaxed text-steel-700">{content.note.body}</p>
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      {services.length ? (
        <Section tone="paper" labelledBy="services-heading" className="py-16 sm:py-20 lg:py-20">
          <Container>
            <h2 id="services-heading" className="text-h3 text-steel-900">
              Related services
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/${service.slug}`}
                    className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 font-medium text-steel-800 ring-1 ring-inset ring-steel-200 transition-colors hover:text-signal-700"
                  >
                    <Icon name={service.icon} className="size-[1.1rem] text-signal-600" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {projects.length ? (
        <Section tone="white" labelledBy="projects-heading">
          <Container>
            <SectionHeading id="projects-heading" title="Examples" intro="Example designs to show what's possible. Not client projects." />
            <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectTile key={project.slug} project={project} compact />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section tone="paper" labelledBy="faq-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_2fr] lg:gap-16">
            <SectionHeading id="faq-heading" title="Questions" />
            <FaqList faqs={content.faqs} />
          </div>
        </Container>
      </Section>

      <CtaBand location="industry_cta" />
    </>
  );
}
