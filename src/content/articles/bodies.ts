import { AI_AGENTS_OPERATIONS, CHOOSING_DEV_COMPANY, CUSTOM_VS_READY_MADE, SAAS_COST, SAAS_MVP } from "./bodies-a";
import { CUSTOM_CRM, LEGACY_MODERNIZATION, MULTI_TENANT, SUBSCRIPTION_SAAS, TIMELINES } from "./bodies-b";

/** Markdown bodies for the built-in articles, keyed by slug. */
export const BODIES: Record<string, string> = {
  "saas-development-cost": SAAS_COST,
  "saas-idea-to-mvp": SAAS_MVP,
  "custom-vs-ready-made-software": CUSTOM_VS_READY_MADE,
  "ai-agents-business-operations": AI_AGENTS_OPERATIONS,
  "choosing-a-software-development-company": CHOOSING_DEV_COMPANY,
  "building-a-subscription-saas-platform": SUBSCRIPTION_SAAS,
  "multi-tenant-saas-architecture": MULTI_TENANT,
  "custom-crm-development-guide": CUSTOM_CRM,
  "software-development-timelines": TIMELINES,
  "legacy-software-modernization": LEGACY_MODERNIZATION,
};
