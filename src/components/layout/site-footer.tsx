import Link from "next/link";
import { TrackedAnchor } from "@/components/analytics/tracked-anchor";
import { ConsentSettingsButton } from "@/components/analytics/consent-settings-button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/primitives";
import { areasServedPhrase, formatAddressLines, legalEntityName, officeList, siteConfig } from "@/config/site";
import { getContact } from "@/lib/settings";
import { mailtoHref, telHref, whatsappHref } from "@/lib/utils";
import { visibleServices } from "@/lib/visibility";

const COMPANY_LINKS = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Our work" },
  { href: "/industries", label: "Industries" },
  { href: "/pricing", label: "Pricing" },
  { href: "/resources", label: "Guides" },
  { href: "/contact", label: "Contact" },
];

const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms-and-conditions", label: "Terms" },
  { href: "/cookie-policy", label: "Cookie policy" },
  { href: "/cancellation-refund-policy", label: "Refund policy" },
  { href: "/service-payment-terms", label: "Payment terms" },
];

/** The services listed in the footer, in this order, when they are published. */
const FOOTER_SERVICES = [
  "saas-development",
  "mvp-development",
  "ai-development",
  "mobile-app-development",
  "web-application-development",
  "ecommerce-development",
  "custom-software-development",
];

function Column({ title, links, children }: { title: string; links: { href: string; label: string }[]; children?: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-steel-400 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
        {children}
      </ul>
    </div>
  );
}

export async function SiteFooter() {
  const [contact, services] = await Promise.all([getContact(), visibleServices()]);
  const serviceLinks = FOOTER_SERVICES.map((slug) => services.find((service) => service.slug === slug))
    .filter((service) => service !== undefined)
    .map((service) => ({ href: `/${service.slug}`, label: service.navLabel }));
  const year = new Date().getFullYear();
  const social = Object.entries(siteConfig.social).filter(([, url]) => Boolean(url));

  return (
    <footer className="on-dark bg-midnight-950 text-steel-300">
      <Container className="py-16 lg:py-20">
        <div className="border-b border-white/10 pb-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div>
            <Logo name={siteConfig.companyName} dark />
            <p className="mt-5 max-w-md leading-relaxed text-steel-400">
              {siteConfig.companyName} builds apps and software for businesses in {areasServedPhrase()}.
            </p>
            </div>
            <div className="grid gap-8 text-[0.9375rem] sm:grid-cols-2 lg:justify-self-end">
            {officeList(contact).map((office) => (
              <div key={office.label}>
                <p className="font-semibold text-white">{office.label}</p>
                <p className="mt-1 text-steel-400">{office.legalName}</p>
                <ul className="mt-3 space-y-3">
                  <li className="flex gap-3">
                    <Icon name="map-pin" className="mt-0.5 size-[1.1rem] shrink-0 text-signal-300" />
                    <address className="not-italic text-steel-300">
                      {formatAddressLines(office.address).map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </li>
                  {office.phone ? (
                    <li>
                      <TrackedAnchor href={telHref(office.phone)} event="phone_click" location="footer" className="flex gap-3 hover:text-white">
                        <Icon name="phone" className="mt-0.5 size-[1.1rem] shrink-0 text-signal-300" />
                        {office.phone}
                      </TrackedAnchor>
                    </li>
                  ) : null}
                </ul>
              </div>
            ))}
            <ul className="space-y-3 sm:col-span-2">
              {contact.whatsapp ? (
                <li>
                  <TrackedAnchor
                    href={whatsappHref(contact.whatsapp)}
                    event="whatsapp_click"
                    location="footer"
                    external
                    className="flex gap-3 hover:text-white"
                  >
                    <Icon name="whatsapp" className="mt-0.5 size-[1.1rem] text-signal-300" />
                    WhatsApp {contact.whatsapp}
                  </TrackedAnchor>
                </li>
              ) : null}
              {contact.email ? (
                <li>
                  <TrackedAnchor href={mailtoHref(contact.email)} event="email_click" location="footer" className="flex gap-3 hover:text-white">
                    <Icon name="mail" className="mt-0.5 size-[1.1rem] text-signal-300" />
                    {contact.email}
                  </TrackedAnchor>
                </li>
              ) : null}
              {contact.hours ? (
                <li className="flex gap-3">
                  <Icon name="clock" className="mt-0.5 size-[1.1rem] text-signal-300" />
                  {contact.hours}
                </li>
              ) : null}
            </ul>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-14 md:grid-cols-3">
          <Column title="Services" links={serviceLinks}>
            <li>
              <Link href="/services" className="font-medium text-signal-300 hover:text-white">
                All services
              </Link>
            </li>
          </Column>
          <Column title="Company" links={COMPANY_LINKS} />
          <Column title="Legal" links={LEGAL_LINKS}>
            <li>
              <ConsentSettingsButton className="text-steel-400 transition-colors hover:text-white" />
            </li>
          </Column>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-steel-500 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p>
              © {year} {legalEntityName()}. All rights reserved.
              {siteConfig.registrationNumber ? ` Registration no. ${siteConfig.registrationNumber}.` : ""}
              {siteConfig.legalName && siteConfig.legalName !== siteConfig.companyName
                ? ` ${siteConfig.companyName} is operated by ${officeList(contact)
                    .map((office) => `${office.legalName} (${office.label})`)
                    .join(" and ")}.`
                : ""}
            </p>
            <p>Product interfaces shown on this site are concept demonstrations unless labelled as client work.</p>
          </div>
          {social.length ? (
            <ul className="flex gap-5">
              {social.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-white">
                    {name === "x" ? "X" : name}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
