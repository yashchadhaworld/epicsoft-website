import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand, HowItWorks, TestimonialsSection, TrustPoints } from "@/components/sections/shared";
import { Icon, type IconName } from "@/components/ui/icon";
import { ButtonLink, Container, JsonLd, Section, SectionHeading } from "@/components/ui/primitives";
import { areasServedPhrase, ctaLinks, formatAddressLines, joinAnd, officeList, siteConfig } from "@/config/site";
import { listPublicItems } from "@/lib/cms";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";
import { getContact } from "@/lib/settings";
import { initials, mailtoHref } from "@/lib/utils";

export const revalidate = 300;

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "EpicSoft is a software engineering company building custom software, SaaS platforms and AI applications. How we work, our development methodology and company details.",
  path: "/about",
});

const showPlaceholders = process.env.NODE_ENV !== "production";

export default async function AboutPage() {
  const [contact, team, facts, certifications, partnerships] = await Promise.all([
    getContact(),
    listPublicItems("team-members", 24),
    listPublicItems("company-facts", 8),
    listPublicItems("certifications", 12),
    listPublicItems("partnerships", 12),
  ]);
  const markets = areasServedPhrase();

  const principles: { icon: IconName; title: string; body: string }[] = [
    { icon: "eye", title: "Real progress, early", body: "You see working software, not just reports." },
    { icon: "contact", title: "Plain language", body: "Clear choices on cost and time. No jargon." },
    { icon: "handshake", title: "Honest advice", body: "If ready-made software suits you better, we'll say so." },
    ...(siteConfig.commitments.CLIENT_OWNS_IP
      ? [{ icon: "key" as IconName, title: "You stay in control", body: "Your code and your accounts. No lock-in." }]
      : []),
    { icon: "shield-check", title: "Security built in", body: "Safe practices are part of every project." },
    { icon: "bot", title: "Careful with AI", body: "AI is tested on real examples, and people stay in charge." },
  ];
  const cta = ctaLinks();

  return (
    <>
      <JsonLd data={organizationJsonLd(contact)} />
      <PageHero
        crumbs={[{ label: "About" }]}
        title={`About ${siteConfig.companyName}`}
        intro={`We build apps and software for businesses in ${markets}.`}
      >
        <TrustPoints className="mt-8" />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={cta.quote.href} size="lg">
            {cta.quote.label}
          </ButtonLink>
          <ButtonLink href="/work" variant="secondary" size="lg">
            See our work
          </ButtonLink>
        </div>
      </PageHero>

      {facts.length ? (
        <section className="border-b border-steel-200 bg-white" aria-label="Company facts">
          <Container className="py-10">
            <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.id}>
                  <dd className="text-3xl font-semibold tracking-tight text-steel-900">{fact.data.value}</dd>
                  <dt className="mt-1 text-sm text-steel-500">{fact.data.label}</dt>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      ) : null}

      <Section tone="white" labelledBy="principles-heading">
        <Container>
          <SectionHeading id="principles-heading" title="How we work" />
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-signal-50 text-signal-700 ring-1 ring-inset ring-signal-100">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold text-steel-900">{item.title}</span>
                  <span className="mt-1 block leading-relaxed text-steel-600">{item.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="paper" labelledBy="steps-heading">
        <Container>
          <SectionHeading id="steps-heading" title="How a project works" intro="Three simple steps." />
          <HowItWorks className="mt-14" />
        </Container>
      </Section>

      {team.length || showPlaceholders ? (
        <Section tone="white" labelledBy="team-heading">
          <Container>
            <SectionHeading id="team-heading" title="The team" />
            {team.length ? (
              <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {team.map((person) => (
                  <li key={person.id}>
                    {person.data.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element -- photos are managed in admin
                      <img src={person.data.photoUrl} alt={person.data.name} className="aspect-square w-full rounded-2xl object-cover" loading="lazy" />
                    ) : (
                      <div className="grid aspect-square w-full place-items-center rounded-2xl bg-steel-100 text-3xl font-semibold text-steel-500">
                        {initials(person.data.name)}
                      </div>
                    )}
                    <p className="mt-4 font-semibold text-steel-900">{person.data.name}</p>
                    <p className="text-sm text-steel-500">{person.data.role}</p>
                    {person.data.bio ? <p className="mt-2 text-sm leading-relaxed text-steel-600">{person.data.bio}</p> : null}
                    {person.data.linkedinUrl ? (
                      <a href={person.data.linkedinUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-medium text-signal-700 hover:underline">
                        LinkedIn
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-8 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/60 p-6 text-sm text-amber-900">
                <p className="font-semibold">Placeholder, visible in development only</p>
                <p className="mt-1">Add real team members in Admin → Team members and mark them verified. This section stays hidden in production until then.</p>
              </div>
            )}
          </Container>
        </Section>
      ) : null}

      {certifications.length || partnerships.length ? (
        <Section tone="paper" labelledBy="credentials-heading">
          <Container>
            <SectionHeading id="credentials-heading" title="Certifications and partnerships" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((item) => (
                <li key={item.id} className="rounded-2xl bg-white p-5 ring-1 ring-inset ring-steel-200">
                  <p className="font-semibold text-steel-900">{item.data.name}</p>
                  <p className="text-sm text-steel-500">
                    {item.data.issuer}
                    {item.data.year ? `, ${item.data.year}` : ""}
                  </p>
                  {item.data.credentialUrl ? (
                    <a href={item.data.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-medium text-signal-700 hover:underline">
                      Verify credential
                    </a>
                  ) : null}
                </li>
              ))}
              {partnerships.map((item) => (
                <li key={item.id} className="rounded-2xl bg-white p-5 ring-1 ring-inset ring-steel-200">
                  <p className="font-semibold text-steel-900">{item.data.partner}</p>
                  <p className="text-sm text-steel-500">{item.data.program}</p>
                  {item.data.verificationUrl ? (
                    <a href={item.data.verificationUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-medium text-signal-700 hover:underline">
                      View in partner directory
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <TestimonialsSection />

      <Section tone="paper" labelledBy="company-heading" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_2fr] lg:gap-16">
            <SectionHeading id="company-heading" title="Company information" />
            <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-steel-500">Business name</dt>
                <dd className="mt-1 font-medium text-steel-900">{siteConfig.companyName}</dd>
                {siteConfig.legalName && siteConfig.legalName !== siteConfig.companyName ? (
                  <dd className="text-sm text-steel-600">
                    Operated by{" "}
                    {joinAnd(
                      officeList(contact).map((office, _, all) => (all.length > 1 ? `${office.legalName} (${office.label})` : office.legalName)),
                    )}
                  </dd>
                ) : null}
              </div>
              {siteConfig.registrationNumber ? (
                <div>
                  <dt className="text-sm text-steel-500">Registration number</dt>
                  <dd className="mt-1 font-medium text-steel-900">{siteConfig.registrationNumber}</dd>
                </div>
              ) : null}
              {officeList(contact).map((office) => (
                <div key={office.label}>
                  <dt className="text-sm text-steel-500">{office.label} office</dt>
                  <dd className="mt-1 font-medium text-steel-900">{office.legalName}</dd>
                  <dd className="mt-1 text-steel-900">
                    <address className="not-italic">
                      {formatAddressLines(office.address).map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </dd>
                  {office.phone ? <dd className="mt-1 text-steel-900">{office.phone}</dd> : null}
                </div>
              ))}
              <div>
                <dt className="text-sm text-steel-500">Contact</dt>
                <dd className="mt-1 space-y-1 text-steel-900">
                  {contact.email ? (
                    <a href={mailtoHref(contact.email)} className="block text-signal-700 hover:underline">
                      {contact.email}
                    </a>
                  ) : null}
                  <Link href="/contact" className="block text-signal-700 hover:underline">
                    Contact form
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </Section>

      <CtaBand location="about_cta" />
    </>
  );
}
