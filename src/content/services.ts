import { AI_AND_BUSINESS_SERVICES } from "./services-ai";
import { APP_AND_TEAM_SERVICES } from "./services-apps";
import { ENGINEERING_SERVICES } from "./services-engineering";
import { SAAS_SERVICES } from "./services-saas";
import type { ServiceContent } from "./service-types";

export type { ServiceContent } from "./service-types";

export const SERVICE_CONTENT: Record<string, ServiceContent> = Object.fromEntries(
  [...SAAS_SERVICES, ...AI_AND_BUSINESS_SERVICES, ...APP_AND_TEAM_SERVICES, ...ENGINEERING_SERVICES].map((service) => [service.slug, service]),
);

export function serviceContent(slug: string): ServiceContent | undefined {
  return SERVICE_CONTENT[slug];
}
