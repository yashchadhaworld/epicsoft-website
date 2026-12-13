import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/shared";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, Section } from "@/components/ui/primitives";
import { ctaLinks } from "@/config/site";
import { SERVICE_CATEGORIES } from "@/content/catalog";
import { pageMetadata } from "@/lib/seo";
import { visibleServices } from "@/lib/visibility";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Software Development Services",
  description:
    "SaaS development, AI agents and automation, custom software, CRM and ERP, web and mobile apps, dedicated developers, UI/UX, cloud, QA and support. Explore our services.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await visibleServices();
  const cta = ctaLinks();
  const groups = SERVICE_CATEGORIES.map((category) => ({
    ...category,
    items: services.filter((service) => service.category === category.key),
  })).filter((group) => group.items.length);

  return (
    <>
      <PageHero crumbs={[{ label: "Services" }]} title="Our services" intro="Everything we build. Not sure what you need? Just ask us.">
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={cta.quote.href} size="lg">
            {cta.quote.label}
          </ButtonLink>
          <ButtonLink href={cta.call.href} variant="secondary" size="lg">
            {cta.call.label}
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="white">
        <Container className="space-y-16">
          {groups.map((group) => (
            <div key={group.key}>
              <h2 id={`group-${group.key}`} className="text-h3 text-steel-900">
                {group.label}
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-labelledby={`group-${group.key}`}>
                {group.items.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/${service.slug}`}
                      className="group flex h-full items-center gap-4 rounded-2xl bg-steel-50 p-5 ring-1 ring-inset ring-steel-200 transition-colors hover:bg-white hover:ring-signal-200"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-signal-700 ring-1 ring-inset ring-signal-100 group-hover:bg-signal-600 group-hover:text-white">
                        <Icon name={service.icon} className="size-5" />
                      </span>
                      <span>
                        <span className="block font-semibold text-steel-900 group-hover:text-signal-700">{service.title}</span>
                        <span className="mt-0.5 block text-[0.9375rem] text-steel-600">{service.plain}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </Section>

      <CtaBand location="services_cta" />
    </>
  );
}
