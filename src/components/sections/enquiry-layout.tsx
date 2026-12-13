import Link from "next/link";
import type { ReactNode } from "react";
import { TrackedAnchor } from "@/components/analytics/tracked-anchor";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Icon, type IconName } from "@/components/ui/icon";
import { Container } from "@/components/ui/primitives";
import { ctaLinks, formatAddressLines, officeList, siteConfig } from "@/config/site";
import type { FormType } from "@/lib/lead-validation";
import { getContact } from "@/lib/settings";
import { cn, mailtoHref, telHref, whatsappHref } from "@/lib/utils";
import { serviceOptions } from "@/lib/visibility";
import { TrustPoints } from "./shared";

const GRID_COLUMNS: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

function ReachCard({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 rounded-2xl bg-steel-50 p-5 ring-1 ring-inset ring-steel-200">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-signal-600 ring-1 ring-steel-200">
        <Icon name={icon} className="size-5" />
      </span>
      <div className="min-w-0 text-[0.9375rem] leading-relaxed">
        <p className="font-semibold text-steel-900">{title}</p>
        <div className="mt-0.5 text-steel-600">{children}</div>
      </div>
    </li>
  );
}

/**
 * Contact, quote and consultation pages. On a dark band: the heading, then the
 * two-step form in a white card (first on phones, beside the heading on wide
 * screens), then what happens next and our commitments. Other ways to reach us follow.
 */
export async function EnquiryLayout({
  crumb,
  title,
  intro,
  formTitle,
  formNote,
  formType,
  submitLabel,
  defaultService = "",
  location,
  aside,
}: {
  crumb: string;
  title: string;
  intro: string;
  formTitle: string;
  formNote?: string;
  formType: FormType;
  submitLabel?: string;
  defaultService?: string;
  location: string;
  aside?: ReactNode;
}) {
  const [contact, options] = await Promise.all([getContact(), serviceOptions()]);
  const c = siteConfig.commitments;
  const note =
    formNote ??
    ["Two short steps.", c.FREE_CONSULTATION && "No obligation."]
      .filter(Boolean)
      .join(" ");
  const linkClass = "font-medium text-signal-700 underline-offset-4 hover:underline";

  const offices = officeList(contact);
  const phones = offices.filter((office) => office.phone);

  const cards = [
    phones.length ? (
      <ReachCard key="phone" icon="phone" title="Call us">
        {phones.length === 1 ? (
          <TrackedAnchor href={telHref(phones[0].phone)} event="phone_click" location={location} className={linkClass}>
            {phones[0].phone}
          </TrackedAnchor>
        ) : (
          <dl className="space-y-0.5">
            {phones.map((office) => (
              <div key={office.label} className="flex flex-wrap gap-x-2">
                <dt>{office.label}</dt>
                <dd>
                  <TrackedAnchor href={telHref(office.phone)} event="phone_click" location={location} className={linkClass}>
                    {office.phone}
                  </TrackedAnchor>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {contact.hours ? <p className="text-sm">{contact.hours}</p> : null}
      </ReachCard>
    ) : null,
    contact.whatsapp ? (
      <ReachCard key="whatsapp" icon="whatsapp" title="WhatsApp">
        <TrackedAnchor href={whatsappHref(contact.whatsapp)} event="whatsapp_click" location={location} external className={linkClass}>
          Message us on WhatsApp
        </TrackedAnchor>
      </ReachCard>
    ) : null,
    contact.email ? (
      <ReachCard key="email" icon="mail" title="Email">
        <TrackedAnchor href={mailtoHref(contact.email, "Project enquiry")} event="email_click" location={location} className={cn(linkClass, "break-all")}>
          {contact.email}
        </TrackedAnchor>
      </ReachCard>
    ) : null,
    formType !== "consultation" ? (
      <ReachCard key="book" icon="calendar" title="Prefer to talk first?">
        <Link href={ctaLinks().call.href} className={linkClass}>
          {ctaLinks().call.label}
        </Link>
      </ReachCard>
    ) : null,
  ].filter(Boolean);

  const officeCards = offices.map((office) => (
      <ReachCard key={office.label} icon="map-pin" title={`${office.label} office`}>
        <p className="font-medium text-steel-800">{office.legalName}</p>
        <address className="not-italic">
          {formatAddressLines(office.address).map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(formatAddressLines(office.address).join(", "))}`}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(linkClass, "text-sm")}
        >
          Open in Google Maps
        </a>
      </ReachCard>
  ));

  return (
    <>
      <section className="on-dark relative overflow-hidden bg-midnight-900 text-white" aria-labelledby="page-heading">
        <div aria-hidden="true" className="bg-tiles absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div aria-hidden="true" className="absolute -left-40 top-0 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(42_91_255/0.3),transparent)]" />
        <Container className="relative grid gap-10 pb-14 pt-10 sm:pb-16 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-12 lg:pb-20 lg:pt-16">
          <div className="lg:col-start-1 lg:row-start-1">
            <Breadcrumbs items={[{ label: crumb }]} dark />
            <h1 id="page-heading" className="text-h1 mt-6 max-w-2xl text-white">
              {title}
            </h1>
            <p className="text-lead mt-5 max-w-xl text-steel-300">{intro}</p>
          </div>

          <div id="enquiry" className="on-light scroll-mt-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <div className="rounded-3xl bg-white p-6 text-steel-900 shadow-frame ring-1 ring-white/10 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight text-steel-900">{formTitle}</h2>
              {note ? <p className="mt-1.5 text-sm leading-relaxed text-steel-600">{note}</p> : null}
              <div className="mt-6">
                <EnquiryForm
                  formType={formType}
                  services={options}
                  defaultService={defaultService}
                  pageType={location}
                  submitLabel={submitLabel}
                  contact={{ phone: contact.phone, email: contact.email, responseTime: contact.responseTime }}
                  turnstileSiteKey={siteConfig.turnstileSiteKey}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-start-1 lg:row-start-2">
            <TrustPoints dark className="flex-col gap-y-4" />
            {aside}
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-16" aria-labelledby="reach-heading">
        <Container>
          <h2 id="reach-heading" className="text-h3 text-steel-900">
            Other ways to reach us
          </h2>
          <ul className={cn("mt-6 grid gap-4 sm:grid-cols-2", GRID_COLUMNS[cards.length])}>{cards}</ul>
          <h3 className="mt-10 text-lg font-semibold text-steel-900">{offices.length > 1 ? "Our offices" : "Our office"}</h3>
          <ul className={cn("mt-4 grid gap-4", offices.length > 1 && "sm:grid-cols-2")}>{officeCards}</ul>
        </Container>
      </section>
    </>
  );
}
