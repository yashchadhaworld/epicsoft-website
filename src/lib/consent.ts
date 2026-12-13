/** Cookie consent state shared by the banner, analytics bootstrap and live chat loader (client-side). */

export const CONSENT_COOKIE = "epicsoft_consent";
export const CONSENT_OPEN_EVENT = "epicsoft:consent-open";
export const CONSENT_CHANGE_EVENT = "epicsoft:consent-change";

export interface ConsentState {
  /** Analytics measurement (GA4). */
  analytics: boolean;
  /** Advertising measurement and remarketing (Google Ads). */
  marketing: boolean;
  /** Optional features such as live chat. */
  functional: boolean;
}

interface StoredConsent {
  v: 1;
  a: boolean;
  m: boolean;
  f: boolean;
  t: number;
}

export function readConsent(): ConsentState | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]+)`));
  if (!match) return null;
  try {
    const stored = JSON.parse(decodeURIComponent(match[1])) as StoredConsent;
    return { analytics: Boolean(stored.a), marketing: Boolean(stored.m), functional: Boolean(stored.f) };
  } catch {
    return null;
  }
}

export function writeConsent(state: ConsentState) {
  const stored: StoredConsent = { v: 1, a: state.analytics, m: state.marketing, f: state.functional, t: Date.now() };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  const maxAge = 60 * 60 * 24 * 180; // 180 days
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(stored))}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;

  const w = window as unknown as { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
  const g = (value: boolean) => (value ? "granted" : "denied");
  w.gtag?.("consent", "update", {
    analytics_storage: g(state.analytics),
    ad_storage: g(state.marketing),
    ad_user_data: g(state.marketing),
    ad_personalization: g(state.marketing),
    functionality_storage: g(state.functional),
    personalization_storage: g(state.functional),
  });
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "consent_update" });
  window.dispatchEvent(new CustomEvent<ConsentState>(CONSENT_CHANGE_EVENT, { detail: state }));
}
