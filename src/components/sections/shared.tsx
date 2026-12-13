import Link from "next/link";
import { TrackedAnchor } from "@/components/analytics/tracked-anchor";
import { ProductPreview } from "@/components/previews/concepts";
import { Icon, type IconName } from "@/components/ui/icon";
import { ButtonLink, Container, Section, SectionHeading, Tag } from "@/components/ui/primitives";
import { ctaLinks, siteConfig } from "@/config/site";
import { ENGAGEMENT_MODELS, PRICING_MESSAGE, type EngagementKey } from "@/content/engagement";
import type { ConceptProject } from "@/content/projects";
import { TECH_DISCLAIMER, TECH_GROUPS, type TechGroupKey } from "@/content/technologies";
import { listPublicItems } from "@/lib/cms";
import { getContact } from "@/lib/settings";
import { cn, mailtoHref, telHref, whatsappHref } from "@/lib/utils";

/* ── Short promises and the three-step process (simple pages) ──────────── */

/** The switched-on commitments, each in a few words. */
export function trustPoints(): { icon: IconName; label: string }[] {
  const c = siteConfig.commitments;
  const items: ({ icon: IconName; label: string } | false)[] = [
    c.FREE_CONSULTATION && { icon: "phone", label: "Free first call" },
    c.WRITTEN_PROPOSAL && { icon: "file-text", label: "Written price before we start" },
    c.CLIENT_OWNS_IP && { icon: "key", label: "You own the code after payment" },
    c.NDA_ON_REQUEST && { icon: "lock", label: "NDA on request" },
    c.REPO_AND_STAGING_ACCESS && { icon: "eye", label: "See progress as we build" },
    !!c.RESPONSE_TIME && { icon: "clock", label: `We reply ${c.RESPONSE_TIME}` },
  ];
  return items.filter((item): item is { icon: IconName; label: string } => Boolean(item));
}

export function TrustPoints({ dark = false, className, limit }: { dark?: boolean; className?: string; limit?: number }) {
  const items = trustPoints().slice(0, limit);
  if (!items.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-x-6 gap-y-3", className)}>
      {items.map((item) => (
        <li key={item.label} className={cn("inline-flex items-center gap-2 text-[0.9375rem] font-medium", dark ? "text-steel-200" : "text-steel-700")}>
          <span className={cn("grid size-6 place-items-center rounded-full", dark ? "bg-signal-500/20 text-signal-300" : "bg-signal-50 text-signal-700")}>
            <Icon name="check" className="size-3.5" strokeWidth={2.6} />
          </span>
          {item.label}
        </li>
      ))}
    </ul>
  );
}

export function HowItWorks({ className }: { className?: string }) {
  const c = siteConfig.commitments;
  const steps: { icon: IconName; title: string; body: string }[] = [
    {
      icon: "phone",
      title: "Tell us your idea",
      body: c.FREE_CONSULTATION ? "A free call to understand what you need." : "A short call to understand what you need.",
    },
    {
      icon: "file-text",
      title: "Get a clear plan",
      body: c.WRITTEN_PROPOSAL ? "Price and timeline in writing before work starts." : "We agree the plan, price and timeline with you.",
    },
    { icon: "rocket", title: "We build it with you", body: "See working software as we go, not just at the end." },
  ];
  return (
    <ol className={cn("relative grid gap-10 md:grid-cols-3 md:gap-8", className)}>
      <span aria-hidden="true" className="absolute left-7 right-7 top-7 hidden border-t-2 border-dashed border-signal-200 md:block" />
      {steps.map((step, index) => (
        <li key={step.title} className="relative">
          <span className="relative grid size-14 place-items-center rounded-2xl bg-signal-600 text-white shadow-[0_12px_24px_-12px_rgb(42_91_255/0.9)]">
            <Icon name={step.icon} className="size-6" />
            <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-midnight-900 text-xs font-semibold text-white ring-4 ring-white">
              {index + 1}
            </span>
          </span>
          <h3 className="mt-6 text-h3 text-steel-900">{step.title}</h3>
          <p className="mt-2 max-w-xs leading-relaxed text-steel-600">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* ── Technology stack ──────────────────────────────────────────────────── */

export function TechStack({ groups, descriptions = false }: { groups?: TechGroupKey[]; descriptions?: boolean }) {
  const list = groups ? TECH_GROUPS.filter((group) => groups.includes(group.key)) : TECH_GROUPS;
  return (
    <div>
      <dl className="divide-y divide-steel-200 border-y border-steel-200">
        {list.map((group) => (
          <div key={group.key} className="grid gap-3 py-5 md:grid-cols-[13rem_1fr] md:gap-8">
            <dt>
              <span className="font-semibold text-steel-900">{group.label}</span>
              {descriptions ? <p className="mt-1.5 text-sm leading-relaxed text-steel-500">{group.description}</p> : null}
            </dt>
            <dd className="flex flex-wrap gap-2 md:items-start">
              {group.items.map((item) => (
                <span key={item} className="rounded-lg bg-white px-3 py-1.5 text-[0.9375rem] text-steel-800 ring-1 ring-inset ring-steel-200">
                  {item}
                </span>
              ))}
              {group.key === "payments" ? (
                <span className="px-1 py-1.5 text-[0.9375rem] text-steel-500">and other supported payment providers</span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-[0.8125rem] text-steel-500">{TECH_DISCLAIMER}</p>
    </div>
  );
}

/* ── Engagement models and pricing ─────────────────────────────────────── */

export function EngagementModels({ keys, compact = false }: { keys?: EngagementKey[]; compact?: boolean }) {
  const models = keys ? ENGAGEMENT_MODELS.filter((model) => keys.includes(model.key)) : ENGAGEMENT_MODELS;
  return (
    <div>
      <div className="grid gap-px overflow-hidden rounded-2xl bg-steel-200 ring-1 ring-steel-200 md:grid-cols-2 lg:grid-cols-3">
        {models.map((model) => (
          <div key={model.key} className="flex flex-col bg-white p-6">
            <h3 className="text-h3 text-steel-900">{model.name}</h3>
            <p className="mt-2 leading-relaxed text-steel-600">{model.bestFor}</p>
            <p className="mt-4 text-sm font-medium text-steel-900">How it&apos;s billed</p>
            <p className="mt-1 text-sm leading-relaxed text-steel-600">{model.billing}</p>
            {!compact ? (
              <ul className="mt-4 space-y-1.5 text-sm text-steel-600">
                {model.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Icon name="check" className="mt-0.5 size-4 text-signal-600" strokeWidth={2.2} />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
      <PricingNote />
    </div>
  );
}

export function PricingNote({ className }: { className?: string }) {
  return (
    <div className={cn("mt-6 flex flex-col gap-4 rounded-2xl bg-signal-50 p-6 ring-1 ring-inset ring-signal-100 sm:flex-row sm:items-center sm:justify-between", className)}>
      <p className="max-w-2xl leading-relaxed text-steel-800">{PRICING_MESSAGE}</p>
      <ButtonLink href="/get-a-quote" className="shrink-0">
        Request a quote
      </ButtonLink>
    </div>
  );
}

/* ── Concept project tile ──────────────────────────────────────────────── */

export function ProjectTile({
  project,
  large = false,
  compact = false,
  headingLevel = "h3",
}: {
  project: ConceptProject;
  large?: boolean;
  /** Title only, no summary. */
  compact?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#E9F0FF_0%,#F6F8FB_60%)] px-4 pt-4 ring-1 ring-inset ring-steel-200 transition-shadow group-hover:ring-signal-200 sm:px-5 sm:pt-5",
          large ? "h-[22rem] sm:h-[26rem]" : "h-[17rem]",
        )}
      >
        <ProductPreview name={project.preview} className="shadow-none" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F6F8FB] to-transparent" />
      </div>
      <div className="mt-4">
        <div className="flex items-center gap-2">
          <Tag tone="blue">Concept project</Tag>
          <span className="text-sm text-steel-500">{project.category}</span>
        </div>
        <Heading className="mt-2.5 text-h3 text-steel-900 group-hover:text-signal-700">{project.title}</Heading>
        {compact ? null : <p className="mt-1.5 leading-relaxed text-steel-600">{project.summary}</p>}
      </div>
    </Link>
  );
}

/* ── Verified trust content from the CMS ───────────────────────────────── */

const showPlaceholders = process.env.NODE_ENV !== "production";

function Placeholder({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/60 p-6 text-sm text-amber-900">
      <p className="font-semibold">Placeholder, visible in development only</p>
      <p className="mt-1 leading-relaxed">{label}</p>
    </div>
  );
}

export async function TestimonialsSection() {
  const [testimonials, logos] = await Promise.all([listPublicItems("testimonials", 6), listPublicItems("client-logos", 12)]);
  if (!testimonials.length && !logos.length && !showPlaceholders) return null;

  return (
    <Section tone="white" labelledBy="testimonials-heading">
      <Container>
        <SectionHeading id="testimonials-heading" title="What clients say" />
        {logos.length ? (
          <ul className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            {logos.map((logo) => (
              <li key={logo.id}>
                {/* eslint-disable-next-line @next/next/no-img-element -- remote logos set in admin */}
                <img src={logo.data.logoUrl} alt={logo.data.name} className="h-8 w-auto opacity-80 grayscale" loading="lazy" />
              </li>
            ))}
          </ul>
        ) : showPlaceholders ? (
          <div className="mt-10">
            <Placeholder label="Client logos appear here once added and verified in Admin → Client logos." />
          </div>
        ) : null}
        {testimonials.length ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.id} className="flex flex-col justify-between rounded-2xl bg-steel-50 p-7 ring-1 ring-inset ring-steel-200">
                <blockquote className="text-[1.0625rem] leading-relaxed text-steel-800">&ldquo;{item.data.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 text-sm">
                  <p className="font-semibold text-steel-900">{item.data.personName}</p>
                  <p className="text-steel-500">{[item.data.personRole, item.data.company].filter(Boolean).join(", ")}</p>
                  {item.data.sourceUrl ? (
                    <a href={item.data.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-signal-700 hover:underline">
                      View original review
                    </a>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : showPlaceholders ? (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <Placeholder key={n} label="Add a real client testimonial in Admin → Testimonials and mark it verified. Nothing is shown in production until then." />
            ))}
          </div>
        ) : null}
      </Container>
    </Section>
  );
}

/* ── Call-to-action band ───────────────────────────────────────────────── */

export async function CtaBand({
  title = "Have an idea? Let's build it.",
  body = "Tell us what you need. We'll get back to you with a clear plan.",
  location = "cta_band",
}: {
  title?: string;
  body?: string;
  location?: string;
}) {
  const contact = await getContact();
  const cta = ctaLinks();
  return (
    <section className="on-dark relative overflow-hidden bg-midnight-900 py-20 text-white sm:py-24" aria-label="Contact us">
      <div aria-hidden="true" className="bg-tiles absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(42_91_255/0.32),transparent)]"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="text-h2 text-white">{title}</h2>
            <p className="text-lead mt-5 max-w-2xl text-steel-300">{body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <ButtonLink href={cta.quote.href} size="lg">
              {cta.quote.label}
            </ButtonLink>
            <ButtonLink href={cta.call.href} variant="outline-dark" size="lg">
              {cta.call.label}
            </ButtonLink>
          </div>
        </div>
        {contact.phone || contact.whatsapp || contact.email ? (
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-[0.9375rem] text-steel-300">
            {contact.phone ? (
              <TrackedAnchor href={telHref(contact.phone)} event="phone_click" location={location} className="inline-flex items-center gap-2 hover:text-white">
                <Icon name="phone" className="size-[1.1rem] text-signal-300" />
                {contact.phone}
              </TrackedAnchor>
            ) : null}
            {contact.whatsapp ? (
              <TrackedAnchor
                href={whatsappHref(contact.whatsapp)}
                event="whatsapp_click"
                location={location}
                external
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Icon name="whatsapp" className="size-[1.1rem] text-signal-300" />
                WhatsApp us
              </TrackedAnchor>
            ) : null}
            {contact.email ? (
              <TrackedAnchor href={mailtoHref(contact.email)} event="email_click" location={location} className="inline-flex items-center gap-2 hover:text-white">
                <Icon name="mail" className="size-[1.1rem] text-signal-300" />
                {contact.email}
              </TrackedAnchor>
            ) : null}
            {contact.hours ? (
              <span className="inline-flex items-center gap-2">
                <Icon name="clock" className="size-[1.1rem] text-signal-300" />
                {contact.hours}
              </span>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
