import { PageHero } from "@/components/sections/page-hero";
import { CtaBand, TechStack } from "@/components/sections/shared";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technologies We Use",
  description:
    "The frameworks, languages, databases, AI tools and cloud platforms we build with: React, Next.js, Node.js, Python, Flutter, PostgreSQL, AWS, Stripe and more.",
  path: "/technologies",
});

const PRINCIPLES = [
  { title: "Proven over fashionable", body: "We choose tools with mature ecosystems, long-term support and a deep pool of developers, so your product isn't tied to us." },
  { title: "Fit your team", body: "If your engineers already work in a stack, we usually build in it. Handover is easier and you keep control." },
  { title: "Managed where it helps", body: "Managed databases, authentication and hosting save time early. We avoid lock-in where switching later would be costly." },
  { title: "Security by default", body: "Maintained libraries, dependency scanning, least-privilege access and encryption are part of every stack." },
];

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Technologies" }]}
        title="Technologies we use"
        intro="Proven tools, chosen to fit your project and budget."
      />
      <Section tone="white" labelledBy="stack-heading">
        <Container>
          <h2 id="stack-heading" className="sr-only">
            Technology stack
          </h2>
          <TechStack descriptions />
        </Container>
      </Section>
      <Section tone="paper" labelledBy="principles-heading">
        <Container>
          <SectionHeading id="principles-heading" title="How we choose a stack" />
          <dl className="mt-10 grid gap-6 md:grid-cols-2">
            {PRINCIPLES.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-6 ring-1 ring-inset ring-steel-200">
                <dt className="font-semibold text-steel-900">{item.title}</dt>
                <dd className="mt-2 leading-relaxed text-steel-600">{item.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
      <CtaBand title="Have a stack in mind, or need advice?" location="tech_cta" />
    </>
  );
}
