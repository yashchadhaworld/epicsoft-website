/**
 * Campaign attribution (client-side).
 * Captures UTM parameters and Google click IDs from the landing URL so they can
 * travel with an enquiry. Stored in sessionStorage for the visit; kept for 90
 * days in localStorage only if the visitor allowed advertising measurement.
 * The referrer is reduced to its origin (no search terms or paths).
 */

import { readConsent } from "./consent";

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];

export type Attribution = Partial<Record<AttributionKey, string>> & {
  landingPage?: string;
  referrer?: string;
  capturedAt?: number;
};

const STORAGE_KEY = "epicsoft_attribution";
const PERSIST_MS = 90 * 24 * 60 * 60 * 1000;

function safeOrigin(url: string): string {
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
}

export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Attribution = {};
    for (const key of ATTRIBUTION_KEYS) {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 200);
    }
    const hasNew = Object.keys(found).length > 0;
    const existing = readAttribution();
    if (!hasNew && existing) return;

    const referrer = document.referrer ? safeOrigin(document.referrer) : "";
    const record: Attribution = {
      ...found,
      landingPage: window.location.pathname.slice(0, 200),
      referrer: referrer && referrer !== window.location.origin ? referrer : "",
      capturedAt: Date.now(),
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    if (readConsent()?.marketing) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...record, expiresAt: Date.now() + PERSIST_MS }));
    }
  } catch {
    // Storage can be unavailable (private mode); attribution is optional.
  }
}

export function readAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  try {
    const session = sessionStorage.getItem(STORAGE_KEY);
    if (session) return JSON.parse(session) as Attribution;
    if (readConsent()?.marketing) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Attribution & { expiresAt?: number };
        if (parsed.expiresAt && parsed.expiresAt > Date.now()) return parsed;
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  } catch {
    // ignore
  }
  return null;
}
