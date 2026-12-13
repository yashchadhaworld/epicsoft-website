import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductPreview } from "@/components/previews/concepts";
import { CtaBand, ProjectTile } from "@/components/sections/shared";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, Section, SectionHeading, Tag } from "@/components/ui/primitives";
import { serviceBySlug, type ServiceSummary } from "@/content/catalog";
import { projectBySlug, PROJECTS } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { visibleServices } from "@/lib/visibility";

export const dynamicParams = false;
export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  return pageMetadata({ title: project.seo.title, description: project.seo.description, path: `/work/${slug}` });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const visible = new Set((await visibleServices()).map((s) => s.slug));
  const services = project.services.filter((s) => visible.has(s)).map(serviceBySlug).filter(Boolean) as ServiceSummary[];
  const others = PROJECTS.filter((p) => p.slug !== project.slug && p.services.some((s) => project.services.includes(s))).slice(0, 3);
  const primaryService = services[0]?.slug;

  return (
    <>
      <section className="relative overflow-hidden border-b border-steel-200 bg-steel-50" aria-labelledby="page-heading">
        <div aria-hidden="true" className="bg-tiles absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <Container className="relative pb-14 pt-12 sm:pt-16">
          <Breadcrumbs items={[{ label: "Our work", href: "/work" }, { label: project.title }]} />
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Tag tone="blue">Concept project</Tag>
            <span className="text-sm text-steel-500">{project.category}</span>
          </div>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <h1 id="page-heading" className="text-h1 text-steel-900">
                {project.title}
              </h1>
              <p className="text-lead mt-5 max-w-2xl text-steel-600">{project.summary}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink href={primaryService ? `/${primaryService}#enquiry` : "/contact"} size="lg">
                Build something like this
              </ButtonLink>
            </div>
          </div>
          <figure className="mt-12">
            <ProductPreview name={project.preview} />
            <figcaption className="mt-5 text-center text-[0.8125rem] text-steel-500">
              Example design by our team. Not a client project; names and numbers are made up.
            </figcaption>
          </figure>
        </Container>
      </section>

      <Section tone="white" labelledBy="features-heading">
        <Container>
          <SectionHeading id="features-heading" title="Main features" />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature) => (
              <li key={feature.title} className="flex items-center gap-3.5 rounded-2xl bg-steel-50 p-4 ring-1 ring-inset ring-steel-200">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-signal-700 ring-1 ring-inset ring-signal-100">
                  <Icon name="check" className="size-[1.1rem]" strokeWidth={2.4} />
                </span>
                <span className="font-medium text-steel-900">{feature.title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="paper" labelledBy="fit-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 id="fit-heading" className="text-h3 text-steel-900">
                Good for
              </h2>
              <ul className="mt-5 space-y-3 text-steel-700">
                {project.useCases.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Icon name="check" className="mt-1 size-4 shrink-0 text-signal-600" strokeWidth={2.4} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {services.length ? (
              <div>
                <h2 className="text-h3 text-steel-900">Related services</h2>
                <ul className="mt-5 flex flex-wrap gap-3">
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
              </div>
            ) : null}
          </div>
        </Container>
      </Section>

      {others.length ? (
        <Section tone="white" labelledBy="more-heading">
          <Container>
            <SectionHeading id="more-heading" title="More examples" />
            <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <ProjectTile key={other.slug} project={other} compact />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaBand title="Want something like this?" location="project_cta" />
    </>
  );
}
