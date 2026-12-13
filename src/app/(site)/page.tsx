import { ExampleWork, HomeCta, HomeHero, HomeTrust, WhatWeBuild } from "@/components/sections/home";
import { CtaBand, HowItWorks, TestimonialsSection } from "@/components/sections/shared";
import { Container, FaqList, JsonLd, Section, SectionHeading } from "@/components/ui/primitives";
import { joinAnd, officeList, siteConfig } from "@/config/site";
import { projectBySlug, type ConceptProject } from "@/content/projects";
import { faqJsonLd, organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";
import { getContact, getPageOverride } from "@/lib/settings";
import { visibleServices } from "@/lib/visibility";

export const revalidate = 300;

const DEFAULT_TITLE = "Custom Software, SaaS & AI Development Company | EpicSoft";
const DEFAULT_DESCRIPTION =
  "EpicSoft builds custom software, SaaS platforms, AI agents, CRM and ERP systems and mobile apps for growing businesses. Get a free quote.";

export async function generateMetadata() {
  const override = await getPageOverride("home");
  return pageMetadata({
    title: override.seoTitle || DEFAULT_TITLE.replace("EpicSoft", siteConfig.companyName),
    description: override.metaDescription || DEFAULT_DESCRIPTION.replace("EpicSoft", siteConfig.companyName),
    path: "/",
    absoluteTitle: true,
  });
}

const SHOWCASE = ["subscription-saas-platform", "ai-customer-support-platform", "workflow-automation-platform"];

/** "Hamilton, New Jersey (USA) and New Delhi (India)" */
function officeCities(): string {
  return joinAnd(officeList().map((office) => `${office.address.city}${office.address.country === "US" ? `, ${office.address.regionName}` : ""} (${office.address.country === "US" ? "USA" : office.address.countryName})`));
}

export default async function HomePage() {
  const [contact, services] = await Promise.all([getContact(), visibleServices()]);
  const showcase = SHOWCASE.map(projectBySlug).filter(Boolean) as ConceptProject[];
  const c = siteConfig.commitments;

  const faqs = [
    {
      q: "What can you build for me?",
      a: "Web apps, mobile apps, SaaS products, AI tools, online stores and business software such as CRM and ERP systems.",
    },
    {
      q: "I'm not technical. Can you still help?",
      a: "Yes. You don't need to know anything technical. Tell us your idea and we'll explain each step in plain words.",
    },
    {
      q: "How much does it cost?",
      a: c.WRITTEN_PROPOSAL
        ? "It depends on what you need. Tell us your idea and you'll get a written price before any work starts."
        : "It depends on what you need. Tell us your idea and we'll give you an estimate.",
    },
    ...(c.CLIENT_OWNS_IP ? [{ q: "Who owns the code?", a: "You do, once the invoices are paid." }] : []),
    {
      q: "Where are you based?",
      a: `${officeList().length > 1 ? "Our offices are" : "Our office is"} in ${officeCities()}. We work with clients everywhere by video call.`,
    },
  ];

  return (
    <>
      <JsonLd data={organizationJsonLd(contact)} />
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={faqJsonLd(faqs)} />

      <HomeHero contact={contact} />
      <HomeTrust />
      <WhatWeBuild services={services} />
      <ExampleWork projects={showcase} />

      <Section tone="white" labelledBy="steps-heading">
        <Container>
          <SectionHeading id="steps-heading" title="How it works" intro="Three simple steps." />
          <HowItWorks className="mt-14" />
          <HomeCta />
        </Container>
      </Section>

      <TestimonialsSection />

      <Section tone="paper" labelledBy="faq-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <SectionHeading id="faq-heading" title="Questions" />
            <FaqList faqs={faqs} />
          </div>
        </Container>
      </Section>

      <CtaBand location="home_cta" />
    </>
  );
}
