import Link from "next/link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MobileAppPreview, ProductPreview } from "@/components/previews/concepts";
import { Icon } from "@/components/ui/icon";
import { Container, FaqList, JsonLd, Section, SectionHeading, TextLink } from "@/components/ui/primitives";
import { ctaLinks, siteConfig } from "@/config/site";
import { serviceBySlug, type ServiceSummary } from "@/content/catalog";
import { PROJECTS } from "@/content/projects";
import type { ServiceContent } from "@/content/service-types";
import type { PageOverride } from "@/lib/settings";
import { getContact } from "@/lib/settings";
import { faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { serviceOptions, visibleServices } from "@/lib/visibility";
import { ContactOptions } from "./contact-options";
import { CtaBand, HowItWorks, ProjectTile, TrustPoints } from "./shared";

function commitmentEnabled(key?: string): boolean {
  if (!key) return true;
  return Boolean((siteConfig.commitments as Record<string, unknown>)[key]);
}

/**
 * Template for every service page, including the Google Ads landing URLs.
 * Each page has its own copy (see src/content/services-*.ts); the structure
 * keeps an enquiry form above the fold and several ways to get in touch.
 */
export async function ServicePageView({
  summary,
  content,
  override,
}: {
  summary: ServiceSummary;
  content: ServiceContent;
  override: PageOverride;
}) {
  const [contact, options, visible] = await Promise.all([getContact(), serviceOptions(), visibleServices()]);
  const visibleSlugs = new Set(visible.map((s) => s.slug));
  const headline = override.heroHeadline || content.hero.headline;
  const subheadline = override.heroSubheadline || summary.plain;
  // A short list keeps the page light; the same questions feed the FAQ structured data.
  const faqs = content.faqs.filter((faq) => commitmentEnabled(faq.requires)).slice(0, 6);
  const related = content.related.filter((slug) => visibleSlugs.has(slug)).map(serviceBySlug).filter(Boolean) as ServiceSummary[];
  const projects = PROJECTS.filter((project) => project.services.includes(summary.slug)).slice(0, 3);
  const path = `/${summary.slug}`;
  const c = siteConfig.commitments;

  return (
    <>
      <JsonLd data={serviceJsonLd({ name: summary.title, description: content.seo.description, path, serviceType: summary.title })} />
      {faqs.length ? <JsonLd data={faqJsonLd(faqs)} /> : null}

      {/* Hero with the enquiry form above the fold */}
      <section className="relative overflow-hidden border-b border-steel-200 bg-steel-50" aria-labelledby="page-heading">
        <div aria-hidden="true" className="bg-tiles absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <Container className="relative grid gap-12 py-10 sm:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:py-16">
          <div className="lg:pt-4">
            <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: summary.title }]} />
            <h1 id="page-heading" className="text-h1 mt-6 text-steel-900">
              {headline}
            </h1>
            <p className="text-lead mt-5 max-w-2xl text-steel-600">{subheadline}</p>
            <TrustPoints limit={3} className="mt-8 flex-col gap-y-3.5 sm:flex-col" />
            <ContactOptions contact={contact} location="service_hero" className="mt-9" />
          </div>
          <div id="enquiry" className="scroll-mt-24 self-start rounded-2xl bg-white p-6 shadow-card ring-1 ring-steel-200 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-steel-900">{ctaLinks().quote.label}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-steel-600">
              Two short steps.{c.FREE_CONSULTATION ? " No obligation." : ""}
            </p>
            <div className="mt-6">
              <EnquiryForm
                services={options}
                defaultService={summary.slug}
                pageType="service"
                contact={{ phone: contact.phone, email: contact.email, responseTime: contact.responseTime }}
                turnstileSiteKey={siteConfig.turnstileSiteKey}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Example screen */}
      <section className="bg-white pt-16 sm:pt-20" aria-label="Example design">
        <Container>
          <figure>
            {content.preview === "mobile" ? (
              <div className="grid items-center gap-8 md:grid-cols-[1fr_15rem]">
                <ProductPreview name="crm" />
                <MobileAppPreview className="mx-auto w-[15rem]" />
              </div>
            ) : (
              <ProductPreview name={content.preview} />
            )}
            <figcaption className="mt-5 text-center text-[0.8125rem] text-steel-500">Example design for illustration. Not a client project.</figcaption>
          </figure>
        </Container>
      </section>

      {/* What we build: titles only */}
      <Section tone="white" labelledBy="build-heading">
        <Container>
          <SectionHeading id="build-heading" title={content.capabilities.heading} />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.capabilities.items.map((item) => (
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

      {/* How it works */}
      <Section tone="paper" labelledBy="steps-heading">
        <Container>
          <SectionHeading id="steps-heading" title="How it works" intro="Three simple steps." />
          <HowItWorks className="mt-14" />
        </Container>
      </Section>

      {projects.length ? (
        <Section tone="white" labelledBy="examples-heading">
          <Container>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading id="examples-heading" title="Examples" intro="Example designs to show what's possible. Not client projects." />
              <TextLink href="/work" className="shrink-0">
                See more examples
              </TextLink>
            </div>
            <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectTile key={project.slug} project={project} compact />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Questions */}
      {faqs.length ? (
        <Section tone="paper" labelledBy="faq-heading">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.85fr_2fr] lg:gap-16">
              <SectionHeading id="faq-heading" title="Questions" />
              <FaqList faqs={faqs} />
            </div>
          </Container>
        </Section>
      ) : null}

      {related.length ? (
        <Section tone="white" labelledBy="related-heading" className="py-16 sm:py-20 lg:py-20">
          <Container>
            <h2 id="related-heading" className="text-h3 text-steel-900">
              Other services
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {related.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/${service.slug}`}
                    className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 font-medium text-steel-800 ring-1 ring-inset ring-steel-200 transition-colors hover:bg-steel-50 hover:text-signal-700"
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

      <CtaBand location="service_cta" />
    </>
  );
}
