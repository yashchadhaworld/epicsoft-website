/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EpicSoft: business information (single source of truth)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Edit the values below, or set the matching environment variable (an
 *  environment variable always wins over the value in this file). Contact
 *  details (phone, WhatsApp, email, hours, booking link) can also be changed
 *  later from Admin → Settings without redeploying.
 *
 *  Leave a value as "" until you have the real information. Empty values are
 *  hidden on the website. Never enter placeholder or invented details here:
 *  everything in this file is published.
 */

export interface PostalAddress {
  street: string;
  city: string;
  region: string;
  regionName: string;
  postalCode: string;
  country: string;
  countryName: string;
}

export interface BusinessInfo {
  COMPANY_NAME: string;
  LEGAL_COMPANY_NAME: string;
  DOMAIN: string;
  PHONE_NUMBER: string;
  WHATSAPP_NUMBER: string;
  EMAIL_ADDRESS: string;
  OFFICE_ADDRESS: PostalAddress;
  TARGET_MARKETS: string;
  GOOGLE_TAG_MANAGER_ID: string;
  GOOGLE_ADS_CONVERSION_ID: string;
  META_PIXEL_ID: string;
  CONSULTATION_BOOKING_URL: string;
  OPERATING_HOURS: string;
  REGISTRATION_NUMBER: string;
  JURISDICTION: string;
}

export const BUSINESS: BusinessInfo = {
  /** Env: COMPANY_NAME */
  COMPANY_NAME: "EpicSoft",

  /** Env: LEGAL_COMPANY_NAME. The registered company that operates the website. Must match your Google Ads verification documents exactly. */
  LEGAL_COMPANY_NAME: "Epicfash Global LLC",

  /** Env: SITE_URL. [ENTER DOMAIN], full origin, e.g. "https://www.epicsoft.com". Used for canonical URLs and the sitemap. */
  DOMAIN: "",

  /** Env: PHONE_NUMBER. Main business phone in international format. Used for Call buttons, the header and the mobile bar. */
  PHONE_NUMBER: "+1 607 213 1444",

  /** Env: WHATSAPP_NUMBER. [ENTER WHATSAPP NUMBER] in international format. WhatsApp buttons stay hidden until set. */
  WHATSAPP_NUMBER: "",

  /** Env: EMAIL_ADDRESS. Shown on the contact page and in legal pages; also receives new enquiries by default. */
  EMAIL_ADDRESS: "contact@epicsoft.in",

  /** Main office (Epicfash Global LLC), supplied by the owner. */
  OFFICE_ADDRESS: {
    street: "295 Whitehead Road",
    city: "Hamilton",
    region: "NJ",
    regionName: "New Jersey",
    postalCode: "08619",
    country: "US",
    countryName: "United States",
  },

  /** Not published as-is. Copy that mentions markets reads AREAS_SERVED below. */
  TARGET_MARKETS: "United States, India and international businesses.",

  /** Env: GTM_ID. [ENTER GTM ID], e.g. "GTM-ABC1234". */
  GOOGLE_TAG_MANAGER_ID: "",

  /** Env: GOOGLE_ADS_CONVERSION_ID. [ENTER CONVERSION ID], e.g. "AW-123456789". */
  GOOGLE_ADS_CONVERSION_ID: "",

  /** Env: META_PIXEL_ID. The Meta (Facebook/Instagram) pixel, the "Epicsoft" dataset in Events Manager. Public, not a secret. Loads only after advertising consent. */
  META_PIXEL_ID: "2371921176929805",

  /** Env: CONSULTATION_BOOKING_URL. [ENTER BOOKING LINK], e.g. a Calendly or Cal.com scheduling page. */
  CONSULTATION_BOOKING_URL: "",

  /** Env: OPERATING_HOURS. e.g. "Monday–Friday, 9:00 AM–6:00 PM ET". Hidden until set. */
  OPERATING_HOURS: "",

  /** Env: REGISTRATION_NUMBER. Company registration / EIN-style identifier if you choose to publish one. */
  REGISTRATION_NUMBER: "",

  /** Env: LEGAL_JURISDICTION. Governing law for the Terms, e.g. "the State of New Jersey, United States". Confirm with your lawyer. */
  JURISDICTION: "",
};

export interface Office {
  /** Shown as the office heading, e.g. "India". */
  label: string;
  /** The company registered in that country. */
  legalName: string;
  /** International format. */
  phone: string;
  address: PostalAddress;
}

/**
 * Other offices of the same business, listed after the main office in the footer,
 * on the contact and About pages, in the legal pages and in structured data.
 */
export const ADDITIONAL_OFFICES: Office[] = [
  {
    label: "India",
    legalName: "Epicfash Pvt Ltd",
    phone: "+91 92054 48487",
    address: {
      street: "3/146 TF, Subhash Nagar",
      city: "New Delhi",
      region: "DL",
      regionName: "Delhi",
      postalCode: "110027",
      country: "IN",
      countryName: "India",
    },
  },
];

/**
 * Regions you serve. Used in copy ("businesses in …") and in structured data.
 * Offices in the United States (New Jersey) and India (New Delhi).
 */
export const AREAS_SERVED: string[] = ["United States", "India", "Worldwide"];

/**
 * Promises shown next to enquiry forms and on service pages. They are
 * commitments to customers, so confirm each one matches how you actually work
 * and what your contracts say. Set a value to false or "" to hide it.
 */
export const COMMITMENTS = {
  /** e.g. "within one business day". Empty = no response-time promise is shown. */
  RESPONSE_TIME: "",
  /** "We're happy to sign an NDA before you share details." */
  NDA_ON_REQUEST: true,
  /** "You own the source code and IP once invoices are paid." Must match your contract. */
  CLIENT_OWNS_IP: true,
  /** "Written proposal with scope, milestones and cost before work starts." */
  WRITTEN_PROPOSAL: true,
  /** "Free initial consultation, with no obligation to buy." */
  FREE_CONSULTATION: true,
  /** "Access to the code repository and a staging environment while we build." The process page describes the same practice. */
  REPO_AND_STAGING_ACCESS: true,
};

/**
 * Which services appear on the website. The brief asks to publish the
 * "additional services" only where they are confirmed as available.
 * Core services are on. Specialist services are off until you confirm
 * you can deliver them; set to true to publish the page and menu link.
 */
export const SERVICE_AVAILABILITY: Record<string, boolean> = {
  "saas-development": true,
  "custom-software-development": true,
  "ai-agent-development": true,
  "crm-development": true,
  "erp-development": true,
  "mvp-development": true,
  "ai-development": true,
  "business-automation": true,
  "mobile-app-development": true,
  "web-application-development": true,
  "hire-software-developers": true,
  "digital-transformation": true,
  "cloud-devops": true,
  "ui-ux-design": true,
  "software-testing-qa": true,
  "software-maintenance-support": true,
  "ecommerce-development": true,
  // Not yet confirmed: publish only after you confirm delivery capability.
  "big-data-analytics": false,
  "iot-development": false,
  "blockchain-development": false,
  "digital-marketing": false,
};

/** Public social profiles. Leave "" to hide. */
export const SOCIAL_LINKS = {
  linkedin: "",
  x: "",
  github: "",
  clutch: "",
};
