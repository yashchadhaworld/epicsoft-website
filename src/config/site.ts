import "server-only";
import { AREAS_SERVED, BUSINESS, COMMITMENTS, SERVICE_AVAILABILITY, SOCIAL_LINKS, type PostalAddress, ADDITIONAL_OFFICES, type Office } from "./business";

/** Read an environment variable as a trimmed string ("" when missing). */
export function env(key: string): string {
  return (process.env[key] ?? "").trim();
}

function pick(envKey: string, fallback: string): string {
  return env(envKey) || fallback;
}

function normalizeOrigin(value: string): string {
  if (!value) return "";
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return "";
  }
}

export interface ContactDetails {
  phone: string;
  whatsapp: string;
  email: string;
  hours: string;
  bookingUrl: string;
  responseTime: string;
}

export const isProduction = process.env.NODE_ENV === "production";

export const siteConfig = {
  companyName: pick("COMPANY_NAME", BUSINESS.COMPANY_NAME),
  legalName: pick("LEGAL_COMPANY_NAME", BUSINESS.LEGAL_COMPANY_NAME),
  /** Public origin without trailing slash, e.g. https://www.epicsoft.com ("" if unknown). */
  // On Vercel, fall back to the project's production domain (the custom domain once one is connected).
  url: normalizeOrigin(pick("SITE_URL", BUSINESS.DOMAIN) || env("VERCEL_PROJECT_PRODUCTION_URL")),
  address: BUSINESS.OFFICE_ADDRESS as PostalAddress,
  areasServed: AREAS_SERVED,
  registrationNumber: pick("REGISTRATION_NUMBER", BUSINESS.REGISTRATION_NUMBER),
  jurisdiction: pick("LEGAL_JURISDICTION", BUSINESS.JURISDICTION),
  social: SOCIAL_LINKS,
  commitments: {
    ...COMMITMENTS,
    RESPONSE_TIME: pick("RESPONSE_TIME", COMMITMENTS.RESPONSE_TIME),
  },
  serviceAvailability: SERVICE_AVAILABILITY,
  /** SITE_NOINDEX=true keeps a staging deployment out of search engines. */
  noindex: env("SITE_NOINDEX") === "true",
  legalReviewComplete: env("LEGAL_REVIEW_COMPLETE") === "true",
  tracking: {
    gtmId: pick("GTM_ID", BUSINESS.GOOGLE_TAG_MANAGER_ID),
    adsConversionId: pick("GOOGLE_ADS_CONVERSION_ID", BUSINESS.GOOGLE_ADS_CONVERSION_ID),
    adsLabels: {
      generate_lead: env("GOOGLE_ADS_LABEL_LEAD"),
      quote_requested: env("GOOGLE_ADS_LABEL_QUOTE"),
      consultation_booked: env("GOOGLE_ADS_LABEL_BOOKING"),
      phone_click: env("GOOGLE_ADS_LABEL_PHONE"),
      whatsapp_click: env("GOOGLE_ADS_LABEL_WHATSAPP"),
    },
    ga4Id: env("GA4_MEASUREMENT_ID"),
    /** Digits only, so the ID can be placed in a script safely. */
    metaPixelId: pick("META_PIXEL_ID", BUSINESS.META_PIXEL_ID).replace(/\D/g, ""),
    consentDefault: env("CONSENT_DEFAULT") === "granted" ? "granted" : "denied",
    searchConsoleVerification: env("GOOGLE_SITE_VERIFICATION"),
  },
  liveChat: {
    provider: env("LIVE_CHAT_PROVIDER").toLowerCase() as "" | "crisp" | "tawk" | "hubspot",
    id: env("LIVE_CHAT_ID"),
  },
  turnstileSiteKey: env("TURNSTILE_SITE_KEY"),
} as const;

/** Contact details from this file and the environment (before admin overrides). */
export function getStaticContact(): ContactDetails {
  return {
    phone: pick("PHONE_NUMBER", BUSINESS.PHONE_NUMBER),
    whatsapp: pick("WHATSAPP_NUMBER", BUSINESS.WHATSAPP_NUMBER),
    email: pick("EMAIL_ADDRESS", BUSINESS.EMAIL_ADDRESS),
    hours: pick("OPERATING_HOURS", BUSINESS.OPERATING_HOURS),
    bookingUrl: pick("CONSULTATION_BOOKING_URL", BUSINESS.CONSULTATION_BOOKING_URL),
    responseTime: pick("RESPONSE_TIME", COMMITMENTS.RESPONSE_TIME),
  };
}

/** Absolute URL for a path when the domain is known; otherwise the path itself. */
export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (!siteConfig.url) return clean;
  return clean === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${clean}`;
}

/** "Hamilton, NJ 08619" in the US; "New Delhi 110027" elsewhere. */
function cityLine(address: PostalAddress): string {
  return address.country === "US" ? `${address.city}, ${address.region} ${address.postalCode}` : `${address.city} ${address.postalCode}`;
}

export function formatAddressLines(address: PostalAddress = siteConfig.address): string[] {
  return [address.street, cityLine(address), address.countryName];
}

export function formatAddressInline(address: PostalAddress = siteConfig.address): string {
  return `${address.street}, ${cityLine(address)}, ${address.countryName}`;
}

/** Every office, main office first. The main office uses the live contact phone (admin settings can change it). */
export function officeList(contact: { phone: string } = { phone: "" }): Office[] {
  return [
    { label: siteConfig.address.countryName, legalName: legalEntityName(), phone: contact.phone, address: siteConfig.address },
    ...ADDITIONAL_OFFICES,
  ];
}

/** "Hamilton, New Jersey, United States" or "New Delhi, India". */
export function officePlace(address: PostalAddress): string {
  return address.country === "US" ? `${address.city}, ${address.regionName}, ${address.countryName}` : `${address.city}, ${address.countryName}`;
}

/** The regions served, for running copy: "the United States, India and worldwide". */
export function areasServedPhrase(): string {
  const needsThe = ["United States", "United Kingdom", "United Arab Emirates", "Netherlands", "Philippines"];
  return joinAnd(siteConfig.areasServed.map((area) => (area === "Worldwide" ? "worldwide" : needsThe.includes(area) ? `the ${area}` : area)));
}

/** The two main calls to action, worded to match the commitments that are switched on. */
export function ctaLinks() {
  return {
    quote: { href: "/get-a-quote", label: "Get a free quote" },
    call: { href: "/book-consultation", label: siteConfig.commitments.FREE_CONSULTATION ? "Book a free call" : "Book a call" },
  };
}

/** "a", "a and b", "a, b and c". */
export function joinAnd(items: string[]): string {
  return items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : (items[0] ?? "");
}

/** The name used for legal statements: the registered name when known, otherwise the trading name. */
export function legalEntityName(): string {
  return siteConfig.legalName || siteConfig.companyName;
}
