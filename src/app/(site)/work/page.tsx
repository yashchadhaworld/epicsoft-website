import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand, ProjectTile } from "@/components/sections/shared";
import { Container, Section, SectionHeading, Tag } from "@/components/ui/primitives";
import { PROJECTS } from "@/content/projects";
import { listPublicItems } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Our Work: Software Concepts and Case Studies",
  description:
    "Concept products designed by EpicSoft, from AI-powered CRM and logistics dashboards to SaaS billing and document AI, showing the software we build for clients.",
  path: "/work",
});

export default async function WorkPage() {
  const caseStudies = await listPublicItems("case-studies", 24);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Our work" }]}
        title="Ideas we can build for you"
        intro={
          <p>
            Example designs made by our team to show what&apos;s possible. They are{" "}
            <strong className="font-semibold text-steel-800">not client projects</strong>, and the numbers in them are made up.
          </p>
        }
      />

      {caseStudies.length ? (
        <Section tone="white" labelledBy="clients-heading">
          <Container>
            <SectionHeading id="clients-heading" title="Client case studies" />
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/work/client/${item.slug}`}
                    className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-inset ring-steel-200 hover:ring-signal-200"
                  >
                    <div className="flex items-center gap-2">
                      <Tag tone="blue">Client project</Tag>
                      {item.data.industry ? <span className="text-sm text-steel-500">{item.data.industry}</span> : null}
                    </div>
                    <h3 className="mt-3 text-h3 text-steel-900 group-hover:text-signal-700">{item.data.title}</h3>
                    <p className="mt-1 text-sm font-medium text-steel-500">{item.data.client}</p>
                    <p className="mt-2.5 leading-relaxed text-steel-600">{item.data.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <Section tone={caseStudies.length ? "paper" : "white"} labelledBy="concepts-heading">
        <Container>
          <SectionHeading id="concepts-heading" title="Example designs" />
          <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <ProjectTile key={project.slug} project={project} compact />
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand title="Want something like this?" location="work_cta" />
    </>
  );
}
