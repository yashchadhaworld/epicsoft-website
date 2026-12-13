import "server-only";
import { getStaticContact, type ContactDetails } from "@/config/site";
import { isDatabaseConfigured, query, toObject } from "./db";

/**
 * Runtime settings stored in the site_settings table:
 *   "contact"      → phone, WhatsApp, email, hours, booking link, response time
 *   "page:<key>"   → per-page overrides (hidden, SEO title, meta description, hero text)
 * Values set in Admin win over business.ts / environment values.
 */

export interface PageOverride {
  hidden?: boolean;
  seoTitle?: string;
  metaDescription?: string;
  heroHeadline?: string;
  heroSubheadline?: string;
}

const TTL_MS = 60_000;
let cache: { at: number; values: Map<string, unknown> } | null = null;

async function loadSettings(): Promise<Map<string, unknown>> {
  if (!isDatabaseConfigured()) return new Map();
  if (cache && Date.now() - cache.at < TTL_MS) return cache.values;
  try {
    const rows = await query("select key, value from site_settings");
    const values = new Map<string, unknown>(rows.map((row) => [String(row.key), toObject(row.value, {})]));
    cache = { at: Date.now(), values };
    return values;
  } catch (error) {
    console.error("[settings] Could not load site settings:", (error as Error).message);
    return cache?.values ?? new Map();
  }
}

export function clearSettingsCache() {
  cache = null;
}

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function getContact(): Promise<ContactDetails> {
  const base = getStaticContact();
  const settings = await loadSettings();
  const saved = (settings.get("contact") ?? {}) as Partial<ContactDetails>;
  return {
    phone: clean(saved.phone) || base.phone,
    whatsapp: clean(saved.whatsapp) || base.whatsapp,
    email: clean(saved.email) || base.email,
    hours: clean(saved.hours) || base.hours,
    bookingUrl: clean(saved.bookingUrl) || base.bookingUrl,
    responseTime: clean(saved.responseTime) || base.responseTime,
  };
}

export async function getPageOverride(key: string): Promise<PageOverride> {
  const settings = await loadSettings();
  return (settings.get(`page:${key}`) ?? {}) as PageOverride;
}

export async function getHiddenPageKeys(): Promise<Set<string>> {
  const settings = await loadSettings();
  const hidden = new Set<string>();
  for (const [key, value] of settings) {
    if (key.startsWith("page:") && (value as PageOverride)?.hidden) hidden.add(key.slice(5));
  }
  return hidden;
}

export async function saveSetting(key: string, value: unknown, userId: string | null) {
  await query(
    `insert into site_settings (key, value, updated_at, updated_by)
     values ($1::text, $2::jsonb, now(), $3::uuid)
     on conflict (key) do update set value = excluded.value, updated_at = now(), updated_by = excluded.updated_by`,
    [key, JSON.stringify(value), userId],
  );
  clearSettingsCache();
}
