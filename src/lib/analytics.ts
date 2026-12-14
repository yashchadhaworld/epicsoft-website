/**
 * Client-side measurement helpers.
 *
 * Events go to the GTM dataLayer (and to gtag directly when GTM is not used).
 * Only an allow-list of non-personal parameters is ever sent: never names,
 * emails, phone numbers or project descriptions.
 */

export type TrackedEvent =
  | "generate_lead"
  | "quote_requested"
  | "consultation_booked"
  | "phone_click"
  | "whatsapp_click"
  | "email_click"
  | "booking_link_click"
  | "lead_details_added";

type Params = Record<string, string | number | boolean | undefined>;

const ALLOWED_KEYS = new Set(["form_type", "service", "location", "page_type", "method", "provider", "budget_band"]);
// Anything that looks like an email address or a phone number is dropped.
const LOOKS_PERSONAL = /@|\d[\d\s().-]{6,}\d/;

export function sanitizeParams(params: Params): Record<string, string | number | boolean> {
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (!ALLOWED_KEYS.has(key) || value === undefined || value === "") continue;
    if (typeof value === "string") {
      if (LOOKS_PERSONAL.test(value)) continue;
      clean[key] = value.slice(0, 80);
    } else {
      clean[key] = value;
    }
  }
  return clean;
}

/**
 * The Meta Pixel standard event for one of our events, with only non-personal
 * details. Returns null for events Meta doesn't need (they would double-count).
 */
export function metaEventFor(
  event: TrackedEvent,
  clean: Record<string, string | number | boolean>,
): [name: "Lead" | "Contact" | "Schedule", data: Record<string, string>] | null {
  const text = (value: unknown) => (typeof value === "string" ? value : "");
  switch (event) {
    case "generate_lead": {
      const data: Record<string, string> = {};
      if (text(clean.form_type)) data.content_category = text(clean.form_type);
      if (text(clean.service)) data.content_name = text(clean.service);
      return ["Lead", data];
    }
    case "phone_click":
      return ["Contact", { content_name: "phone" }];
    case "whatsapp_click":
      return ["Contact", { content_name: "whatsapp" }];
    case "email_click":
      return ["Contact", { content_name: "email" }];
    case "consultation_booked":
      return ["Schedule", {}];
    default:
      return null;
  }
}

interface TrackingWindow {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  /** Present only after the visitor allows advertising cookies (see MetaPixel). */
  fbq?: (...args: unknown[]) => void;
  __epicsoftTracking?: { mode: "gtm" | "gtag" | "none"; adsId?: string; labels?: Record<string, string> };
}

export function track(event: TrackedEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as TrackingWindow;
  const clean = sanitizeParams(params);
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...clean });

  const meta = metaEventFor(event, clean);
  if (meta && typeof w.fbq === "function") w.fbq("track", meta[0], meta[1]);

  const config = w.__epicsoftTracking;
  if (config?.mode === "gtag" && typeof w.gtag === "function") {
    w.gtag("event", event, clean);
    const label = config.labels?.[event];
    if (config.adsId && label) w.gtag("event", "conversion", { send_to: `${config.adsId}/${label}` });
  }
}

/** GA client ID from the _ga cookie (only read after analytics consent). */
export function readGaClientId(): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(/(?:^|;\s*)_ga=GA\d\.\d\.(\d+\.\d+)/);
  return match ? match[1] : "";
}
