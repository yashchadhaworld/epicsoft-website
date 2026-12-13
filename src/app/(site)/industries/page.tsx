import { IndustriesGrid } from "@/components/sections/home";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/shared";
import { Container, Section } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";
import { visibleIndustries } from "@/lib/visibility";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Industries We Serve",
  description:
    "Custom software for healthcare, retail, logistics, real estate, finance, education, travel, manufacturing, insurance and more, with practical use cases for each.",
  path: "/industries",
});

export default async function IndustriesPage() {
  const industries = await visibleIndustries();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries" }]}
        title="Industries we serve"
        intro="Pick your industry to see what we can build for you."
      />
      <Section tone="white" className="py-16 sm:py-20 lg:py-24">
        <Container>
          <h2 className="sr-only">All industries</h2>
          <IndustriesGrid industries={industries} compact />
          <p className="mt-8 max-w-3xl text-steel-600">
            Don&apos;t see your sector? Most of our work is defined by the process to improve rather than the industry,
            so tell us how your business runs and we&apos;ll tell you honestly whether we can help.
          </p>
        </Container>
      </Section>
      <CtaBand location="industries_cta" />
    </>
  );
}
