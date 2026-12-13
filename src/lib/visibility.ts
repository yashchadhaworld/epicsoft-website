import "server-only";
import { siteConfig } from "@/config/site";
import { INDUSTRIES, SERVICE_CATEGORIES, SERVICES, type ServiceSummary } from "@/content/catalog";
import type { IconName } from "@/components/ui/icon";
import { getHiddenPageKeys } from "./settings";

/** Services published in business.ts (SERVICE_AVAILABILITY). Static: decides which pages are generated. */
export function publishedServices(): ServiceSummary[] {
  return SERVICES.filter((service) => siteConfig.serviceAvailability[service.slug] === true);
}

/** Published services minus any an admin has hidden. */
export async function visibleServices(): Promise<ServiceSummary[]> {
  const hidden = await getHiddenPageKeys();
  return publishedServices().filter((service) => !hidden.has(`service:${service.slug}`));
}

export async function visibleIndustries() {
  const hidden = await getHiddenPageKeys();
  return INDUSTRIES.filter((industry) => !hidden.has(`industry:${industry.slug}`));
}

export interface NavLinkItem {
  href: string;
  label: string;
  summary?: string;
  icon: IconName;
}

export interface NavData {
  serviceGroups: { key: string; label: string; items: NavLinkItem[] }[];
  industries: NavLinkItem[];
}

export async function getNavData(): Promise<NavData> {
  const [services, industries] = await Promise.all([visibleServices(), visibleIndustries()]);
  const serviceGroups = SERVICE_CATEGORIES.map((category) => ({
    key: category.key,
    label: category.label,
    items: services
      .filter((service) => service.category === category.key)
      .map((service) => ({ href: `/${service.slug}`, label: service.navLabel, summary: service.summary, icon: service.icon })),
  })).filter((group) => group.items.length > 0);

  return {
    serviceGroups,
    industries: industries.map((industry) => ({
      href: `/industries/${industry.slug}`,
      label: industry.name,
      summary: industry.summary,
      icon: industry.icon,
    })),
  };
}

/** Options for the "Service required" field. */
export async function serviceOptions(): Promise<{ value: string; label: string }[]> {
  const services = await visibleServices();
  return [
    ...services.map((service) => ({ value: service.slug, label: service.title })),
    { value: "not-sure", label: "Not sure yet" },
  ];
}
