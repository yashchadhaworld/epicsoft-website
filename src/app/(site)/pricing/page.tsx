import { PageHero } from "@/components/sections/page-hero";
import { CtaBand, EngagementModels, HowItWorks } from "@/components/sections/shared";
import { ButtonLink, Container, FaqList, JsonLd, Section, SectionHeading } from "@/components/ui/primitives";
import { ctaLinks } from "@/config/site";
import { PRICING_MESSAGE } from "@/content/engagement";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing and Engagement Models",
  description:
    "How software development is priced: fixed-price, dedicated teams, hourly, monthly maintenance, MVP and enterprise engagements. Request a customised estimate.",
  path: "/pricing",
});

const FACTORS = [
  { title: "Features and workflows", body: "How many things the software must do, for how many types of user." },
  { title: "Complexity", body: "Business rules, calculations, approvals and edge cases." },
  { title: "Integrations", body: "Connections to payment providers, accounting, CRMs and other systems." },
  { title: "Technical requirements", body: "Performance, security, compliance, offline use and accessibility." },
  { title: "Design depth", body: "From functional internal tools to polished consumer experiences." },
  { title: "Timeline", body: "Faster delivery can mean a larger team working in parallel." },
];


const FAQS = [
  { q: "Can you give me a price without a consultation?", a: "Only a very rough range. Software cost depends on details that a short conversation uncovers, so we'd rather give you a useful estimate than a misleading number." },
  { q: "Are the budget ranges in your forms your prices?", a: "No. They help us understand what you have in mind so we can suggest a suitable approach. They are not advertised prices or packages." },
  { q: "Do you charge for estimates?", a: "No. Requesting a quote is free and carries no obligation. Larger projects may start with a paid discovery phase, which we'd agree with you in advance." },
  { q: "What payment terms do you use?", a: "Fixed-price projects are invoiced against milestones; dedicated teams and maintenance are invoiced monthly; hourly work is billed from timesheets. Full terms are set out in our Service and Payment Terms and in each proposal." },
];

export default function PricingPage() {
  const cta = ctaLinks();
  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />
      <PageHero crumbs={[{ label: "Pricing" }]} title="Pricing" intro={PRICING_MESSAGE}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={cta.quote.href} size="lg">
            {cta.quote.label}
          </ButtonLink>
          <ButtonLink href={cta.call.href} variant="secondary" size="lg">
            {cta.call.label}
          </ButtonLink>
        </div>
      </PageHero>
      <Section tone="white" labelledBy="models-heading">
        <Container>
          <SectionHeading id="models-heading" title="Ways to work with us" />
          <div className="mt-12">
            <EngagementModels compact />
          </div>
        </Container>
      </Section>
      <Section tone="paper" labelledBy="factors-heading">
        <Container>
          <SectionHeading id="factors-heading" title="What affects the price" />
          <ul className="mt-10 flex flex-wrap gap-3">
            {FACTORS.map((item) => (
              <li key={item.title} className="rounded-full bg-white px-5 py-2.5 font-medium text-steel-800 ring-1 ring-inset ring-steel-200">
                {item.title}
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section tone="white" labelledBy="steps-heading">
        <Container>
          <SectionHeading id="steps-heading" title="How it works" intro="Three simple steps." />
          <HowItWorks className="mt-14" />
        </Container>
      </Section>

      <Section tone="paper" labelledBy="faq-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_2fr] lg:gap-16">
            <SectionHeading id="faq-heading" title="Pricing questions" />
            <FaqList faqs={FAQS} />
          </div>
        </Container>
      </Section>
      <CtaBand location="pricing_cta" />
    </>
  );
}
