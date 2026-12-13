import Link from "next/link";
import { TrackedAnchor } from "@/components/analytics/tracked-anchor";
import { HeroShowcase } from "@/components/previews/hero-showcase";
import { MiniScene, type SceneKey } from "@/components/previews/mini-scenes";
import { ProjectTile, TrustPoints } from "@/components/sections/shared";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";
import { ctaLinks, type ContactDetails } from "@/config/site";
import type { IndustrySummary, ServiceSummary } from "@/content/catalog";
import type { ConceptProject } from "@/content/projects";
import { telHref, whatsappHref } from "@/lib/utils";

export function HomeHero({ contact }: { contact: ContactDetails }) {
  const cta = ctaLinks();
  return (
    <section className="on-dark relative overflow-hidden bg-midnight-900 text-white" aria-labelledby="hero-heading">
      <div aria-hidden="true" className="bg-tiles absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black,transparent)]" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[46%] h-[40rem] w-[76rem] max-w-[160%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(42_91_255/0.42),transparent)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[13%] bg-white sm:h-[18%] lg:h-[26%]" />

      <Container className="relative pb-8 pt-16 sm:pt-20 lg:pb-12 lg:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 id="hero-heading" className="text-display text-white">
            We build apps and software for your business.
          </h1>
          <p className="text-lead mx-auto mt-6 max-w-xl text-steel-300">Tell us your idea. We&apos;ll design it, build it and look after it.</p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={cta.quote.href} size="lg">
              {cta.quote.label}
            </ButtonLink>
            <ButtonLink href={cta.call.href} variant="outline-dark" size="lg">
              {cta.call.label}
            </ButtonLink>
          </div>
          {contact.phone || contact.whatsapp ? (
            <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.9375rem] text-steel-300">
              {contact.phone ? (
                <TrackedAnchor href={telHref(contact.phone)} event="phone_click" location="hero" className="inline-flex items-center gap-2 hover:text-white">
                  <Icon name="phone" className="size-4 text-signal-300" />
                  Call {contact.phone}
                </TrackedAnchor>
              ) : null}
              {contact.whatsapp ? (
                <TrackedAnchor
                  href={whatsappHref(contact.whatsapp)}
                  event="whatsapp_click"
                  location="hero"
                  external
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Icon name="whatsapp" className="size-4 text-signal-300" />
                  WhatsApp us
                </TrackedAnchor>
              ) : null}
            </p>
          ) : null}
        </div>
        <div className="relative mt-14 sm:mt-16">
          <HeroShowcase />
        </div>
      </Container>
    </section>
  );
}

/** A short row of promises under the hero. */
export function HomeTrust() {
  return (
    <div className="bg-white pt-10 sm:pt-12">
      <Container>
        <TrustPoints className="justify-center gap-x-8" />
      </Container>
    </div>
  );
}

/* ── What we build: six tiles with small pictures ─────────────────────── */

const TILES: { slug: string; title: string; scene: SceneKey }[] = [
  { slug: "web-application-development", title: "Web apps", scene: "website" },
  { slug: "mobile-app-development", title: "Mobile apps", scene: "mobile" },
  { slug: "saas-development", title: "SaaS products", scene: "saas" },
  { slug: "ai-development", title: "AI tools", scene: "ai" },
  { slug: "custom-software-development", title: "Business software", scene: "business" },
  { slug: "ecommerce-development", title: "Online stores", scene: "store" },
];

export function WhatWeBuild({ services }: { services: ServiceSummary[] }) {
  const tiles = TILES.map((tile) => ({ ...tile, service: services.find((service) => service.slug === tile.slug) })).filter(
    (tile): tile is (typeof TILES)[number] & { service: ServiceSummary } => Boolean(tile.service),
  );
  if (!tiles.length) return null;

  return (
    <Section tone="white" labelledBy="build-heading" className="pt-16 sm:pt-20 lg:pt-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading id="build-heading" title="What we build" intro="Pick what you need. We'll handle the rest." />
          <TextLink href="/services" className="shrink-0">
            All services
          </TextLink>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((tile) => (
            <li key={tile.slug}>
              <Link
                href={`/${tile.slug}`}
                className="group block h-full rounded-3xl bg-steel-50 p-3 ring-1 ring-inset ring-steel-200 transition-[box-shadow,background-color] hover:bg-white hover:shadow-[0_24px_48px_-28px_rgb(7_21_48/0.45)] hover:ring-signal-200"
              >
                <div className="h-44 rounded-2xl bg-[linear-gradient(160deg,#E4ECFF_0%,#F3F6FC_70%)] p-5 ring-1 ring-inset ring-signal-100/70">
                  <MiniScene name={tile.scene} />
                </div>
                <div className="flex items-end justify-between gap-4 px-3 pb-3 pt-5">
                  <span>
                    <span className="block text-h3 text-steel-900 group-hover:text-signal-700">{tile.title}</span>
                    <span className="mt-1 block text-steel-600">{tile.service.plain}</span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-steel-700 ring-1 ring-inset ring-steel-200 transition-colors group-hover:bg-signal-600 group-hover:text-white group-hover:ring-signal-600">
                    <Icon name="arrow-right" className="size-[1.1rem]" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/* ── Example designs ─────────────────────────────────────────────────── */

export function ExampleWork({ projects }: { projects: ConceptProject[] }) {
  if (!projects.length) return null;
  return (
    <Section tone="paper" labelledBy="work-heading">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading id="work-heading" title="Ideas we can build for you" intro="Example designs to show what's possible. Not client projects." />
          <TextLink href="/work" className="shrink-0">
            See more examples
          </TextLink>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectTile key={project.slug} project={project} compact />
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ── Industries (used on the industries page) ────────────────────────── */

export function IndustriesGrid({ industries, compact = false }: { industries: IndustrySummary[]; compact?: boolean }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl bg-steel-200 ring-1 ring-steel-200 sm:grid-cols-2 lg:grid-cols-4">
      {industries.map((industry) => (
        <li key={industry.slug} className="bg-white">
          <Link href={`/industries/${industry.slug}`} className="group flex h-full items-start gap-3.5 p-5 transition-colors hover:bg-steel-50">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-signal-50 text-signal-700 ring-1 ring-inset ring-signal-100 group-hover:bg-signal-600 group-hover:text-white">
              <Icon name={industry.icon} className="size-5" />
            </span>
            <span className="self-center">
              <span className="block font-medium text-steel-900 group-hover:text-signal-700">{industry.name}</span>
              {compact ? null : <span className="mt-1 block text-sm leading-snug text-steel-500">{industry.summary}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function HomeCta() {
  const cta = ctaLinks();
  return (
    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
      <ButtonLink href={cta.quote.href}>{cta.quote.label}</ButtonLink>
      <ButtonLink href={cta.call.href} variant="secondary">
        {cta.call.label}
      </ButtonLink>
    </div>
  );
}
