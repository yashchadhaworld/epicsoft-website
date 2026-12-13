import "server-only";
import type { Metadata } from "next";
import type { PostalAddress } from "@/config/business";
import { absoluteUrl, officeList, siteConfig, type ContactDetails } from "@/config/site";

/** Per-page metadata: unique title and description, canonical URL, Open Graph and Twitter cards. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  noindex = false,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  noindex?: boolean;
  publishedTime?: string;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.companyName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description,
      siteName: siteConfig.companyName,
      locale: "en_US",
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    ...(noindex || siteConfig.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

export function organizationId(): string {
  return siteConfig.url ? `${siteConfig.url}/#organization` : "#organization";
}

/** Organization structured data built only from configured, visible business details. */
function postalAddressJsonLd(a: PostalAddress) {
  return {
    "@type": "PostalAddress",
    streetAddress: a.street,
    addressLocality: a.city,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: a.country,
  };
}

export function organizationJsonLd(contact: ContactDetails) {
  const offices = officeList(contact);
  const social = Object.values(siteConfig.social).filter(Boolean);
  // One sales contact point per office phone (the email is shared); just the email if no phone is set.
  const contactPoints = offices
    .filter((office) => office.phone)
    .map((office) => ({
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: office.phone,
      areaServed: office.address.country,
      ...(contact.email ? { email: contact.email } : {}),
      availableLanguage: ["English"],
    }));
  if (!contactPoints.length && contact.email) {
    contactPoints.push({ "@type": "ContactPoint", contactType: "sales", email: contact.email, availableLanguage: ["English"] } as (typeof contactPoints)[number]);
  }
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(),
    name: siteConfig.companyName,
    ...(siteConfig.legalName ? { legalName: siteConfig.legalName } : {}),
    ...(siteConfig.url ? { url: absoluteUrl("/"), logo: absoluteUrl("/logo.png") } : {}),
    // Google accepts several addresses for an organisation with offices in different countries.
    address: offices.length > 1 ? offices.map((office) => postalAddressJsonLd(office.address)) : postalAddressJsonLd(siteConfig.address),
    areaServed: siteConfig.areasServed,
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(contactPoints.length ? { contactPoint: contactPoints } : {}),
    ...(social.length ? { sameAs: social } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.companyName,
    ...(siteConfig.url ? { url: absoluteUrl("/") } : {}),
    publisher: { "@id": organizationId() },
  };
}

export function serviceJsonLd({ name, description, path, serviceType }: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    provider: { "@id": organizationId(), "@type": "Organization", name: siteConfig.companyName },
    areaServed: siteConfig.areasServed,
    ...(siteConfig.url ? { url: absoluteUrl(path) } : {}),
  };
}

/** FAQPage markup, only for FAQs that are visible on the same page. */
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  publishedAt,
  updatedAt,
  author,
}: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: publishedAt,
    dateModified: updatedAt ?? publishedAt,
    author: { "@type": "Organization", name: author },
    publisher: { "@id": organizationId(), "@type": "Organization", name: siteConfig.companyName },
    ...(siteConfig.url ? { mainEntityOfPage: absoluteUrl(path) } : {}),
  };
}
