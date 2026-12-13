import type { IconName } from "@/components/ui/icon";

/**
 * Lightweight catalog of services and industries, used for navigation,
 * footers, hub pages and form options. Full page content lives in
 * services.ts / industries.ts.
 */

export type ServiceCategoryKey = "saas" | "ai" | "business" | "apps" | "teams" | "engineering" | "more";

export const SERVICE_CATEGORIES: { key: ServiceCategoryKey; label: string; description: string }[] = [
  { key: "saas", label: "SaaS & MVP", description: "Subscription products from first release to scale" },
  { key: "ai", label: "AI & automation", description: "Agents, assistants and automated workflows" },
  { key: "business", label: "Business software", description: "CRM, ERP and custom internal systems" },
  { key: "apps", label: "Web & mobile", description: "Customer-facing apps, portals and stores" },
  { key: "teams", label: "Teams & transformation", description: "Extra engineering capacity and modernization" },
  { key: "engineering", label: "Design, cloud & quality", description: "The disciplines around every build" },
  { key: "more", label: "Additional services", description: "Specialist engagements" },
];

export interface ServiceSummary {
  slug: string;
  title: string;
  navLabel: string;
  category: ServiceCategoryKey;
  icon: IconName;
  summary: string;
  /** The same idea in plain words for people new to software, at most about seven words. */
  plain: string;
  /** Has a dedicated Google Ads landing URL at the site root. */
  campaign: boolean;
}

export const SERVICES: ServiceSummary[] = [
  {
    slug: "saas-development",
    title: "SaaS Development",
    navLabel: "SaaS development",
    category: "saas",
    icon: "layers",
    summary: "Multi-tenant platforms with subscriptions, billing, roles and admin dashboards.",
    plain: "Software you sell by subscription.",
    campaign: true,
  },
  {
    slug: "mvp-development",
    title: "MVP Development",
    navLabel: "MVP development",
    category: "saas",
    icon: "rocket",
    summary: "A focused first release that puts your idea in front of real users quickly.",
    plain: "A first version to test your idea.",
    campaign: true,
  },
  {
    slug: "ai-development",
    title: "AI Development",
    navLabel: "AI development",
    category: "ai",
    icon: "cpu",
    summary: "AI features and applications built on your data, documents and workflows.",
    plain: "AI features built on your own data.",
    campaign: true,
  },
  {
    slug: "ai-agent-development",
    title: "AI Agent Development",
    navLabel: "AI agents",
    category: "ai",
    icon: "bot",
    summary: "Agents that act across your tools, with human approval where it matters.",
    plain: "AI assistants that do tasks for you.",
    campaign: true,
  },
  {
    slug: "business-automation",
    title: "AI Business Automation",
    navLabel: "AI business automation",
    category: "ai",
    icon: "workflow",
    summary: "Automate repetitive work across email, documents, CRM and accounting.",
    plain: "Let software do the repetitive work.",
    campaign: true,
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    navLabel: "Custom software",
    category: "business",
    icon: "code",
    summary: "Software built around how your business actually runs.",
    plain: "Software made for the way you work.",
    campaign: true,
  },
  {
    slug: "crm-development",
    title: "CRM Development",
    navLabel: "CRM development",
    category: "business",
    icon: "contact",
    summary: "A CRM shaped to your sales process, with the integrations you need.",
    plain: "Customers and sales in one place.",
    campaign: true,
  },
  {
    slug: "erp-development",
    title: "ERP Development",
    navLabel: "ERP development",
    category: "business",
    icon: "boxes",
    summary: "Inventory, purchasing, production and finance in one connected system.",
    plain: "Stock, orders and finance in one system.",
    campaign: true,
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    navLabel: "Mobile apps",
    category: "apps",
    icon: "smartphone",
    summary: "iOS, Android and cross-platform apps for customers and field teams.",
    plain: "Apps for iPhone and Android.",
    campaign: true,
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    navLabel: "Web applications",
    category: "apps",
    icon: "monitor",
    summary: "Customer portals, dashboards, marketplaces and booking platforms.",
    plain: "Portals, dashboards and booking sites.",
    campaign: true,
  },
  {
    slug: "ecommerce-development",
    title: "eCommerce Development",
    navLabel: "eCommerce",
    category: "apps",
    icon: "cart",
    summary: "Custom storefronts, B2B ordering and marketplace builds.",
    plain: "Sell your products online.",
    campaign: false,
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    navLabel: "Digital transformation",
    category: "teams",
    icon: "refresh",
    summary: "Modernize legacy systems and connect the tools you already use.",
    plain: "Replace old systems with modern tools.",
    campaign: false,
  },
  {
    slug: "hire-software-developers",
    title: "Hire Software Developers",
    navLabel: "Hire developers",
    category: "teams",
    icon: "users",
    summary: "Dedicated developers and teams that work inside your process.",
    plain: "Add skilled developers to your team.",
    campaign: true,
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    navLabel: "UI/UX design",
    category: "engineering",
    icon: "pen",
    summary: "Research, user flows, wireframes and interface design for software products.",
    plain: "Screens that are easy to use.",
    campaign: false,
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    navLabel: "Cloud & DevOps",
    category: "engineering",
    icon: "cloud",
    summary: "Cloud architecture, CI/CD pipelines, monitoring and cost control.",
    plain: "Hosting and set-up that keeps apps running.",
    campaign: false,
  },
  {
    slug: "software-testing-qa",
    title: "Software Testing & QA",
    navLabel: "Testing & QA",
    category: "engineering",
    icon: "clipboard-check",
    summary: "Manual and automated testing for web, mobile and APIs.",
    plain: "Find bugs before your users do.",
    campaign: false,
  },
  {
    slug: "software-maintenance-support",
    title: "Software Maintenance & Support",
    navLabel: "Maintenance & support",
    category: "engineering",
    icon: "life-buoy",
    summary: "Monitoring, fixes, updates and improvements after launch.",
    plain: "Updates and fixes after launch.",
    campaign: false,
  },
  {
    slug: "big-data-analytics",
    title: "Big Data & Analytics",
    navLabel: "Data & analytics",
    category: "more",
    icon: "bar-chart",
    summary: "Data pipelines, warehouses and reporting for decision-making.",
    plain: "Turn your data into clear reports.",
    campaign: false,
  },
  {
    slug: "iot-development",
    title: "IoT Development",
    navLabel: "IoT development",
    category: "more",
    icon: "radio",
    summary: "Software for connected devices, telemetry and remote monitoring.",
    plain: "Software for connected devices.",
    campaign: false,
  },
  {
    slug: "blockchain-development",
    title: "Blockchain Development",
    navLabel: "Blockchain",
    category: "more",
    icon: "blocks",
    summary: "Smart contracts and ledger integrations where a blockchain fits.",
    plain: "Smart contracts and shared ledgers.",
    campaign: false,
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    navLabel: "Digital marketing",
    category: "more",
    icon: "megaphone",
    summary: "Search, paid campaigns and analytics for software products.",
    plain: "Help customers find your product.",
    campaign: false,
  },
];

export interface IndustrySummary {
  slug: string;
  name: string;
  icon: IconName;
  summary: string;
}

export const INDUSTRIES: IndustrySummary[] = [
  { slug: "healthcare", name: "Healthcare", icon: "heart-pulse", summary: "Scheduling, patient portals and clinic operations" },
  { slug: "retail-ecommerce", name: "Retail & eCommerce", icon: "bag", summary: "Storefronts, order management and loyalty" },
  { slug: "logistics-supply-chain", name: "Logistics & supply chain", icon: "truck", summary: "Shipment tracking, dispatch and warehousing" },
  { slug: "real-estate", name: "Real estate", icon: "home", summary: "Property, tenant and agent management" },
  { slug: "finance-fintech", name: "Finance & fintech", icon: "landmark", summary: "Client portals, lending workflows and reporting" },
  { slug: "education-elearning", name: "Education & e-learning", icon: "graduation", summary: "Learning platforms, admissions and assessments" },
  { slug: "travel-hospitality", name: "Travel & hospitality", icon: "plane", summary: "Bookings, itineraries and guest operations" },
  { slug: "manufacturing", name: "Manufacturing", icon: "factory", summary: "Production planning, inventory and quality" },
  { slug: "media-entertainment", name: "Media & entertainment", icon: "film", summary: "Content platforms, subscriptions and rights" },
  { slug: "automotive", name: "Automotive", icon: "car", summary: "Dealer systems, service booking and fleet tools" },
  { slug: "agriculture", name: "Agriculture", icon: "sprout", summary: "Farm records, procurement and traceability" },
  { slug: "insurance", name: "Insurance", icon: "umbrella", summary: "Quoting, claims intake and policy servicing" },
  { slug: "professional-services", name: "Professional services", icon: "briefcase", summary: "Client portals, time tracking and billing" },
  { slug: "telecommunications", name: "Telecommunications", icon: "antenna", summary: "Self-service portals, provisioning and field ops" },
  { slug: "energy-utilities", name: "Energy & utilities", icon: "zap", summary: "Asset maintenance, field crews and customer billing" },
  { slug: "startups-saas", name: "Startups & SaaS businesses", icon: "rocket", summary: "MVPs, product teams and platform scaling" },
];

export function serviceBySlug(slug: string): ServiceSummary | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

/** A service's display name for leads; enquiries from general pages have none. */
export function serviceLabel(slug: string | null | undefined): string {
  if (!slug) return "Not specified";
  if (slug === "not-sure") return "Not sure yet";
  return serviceBySlug(slug)?.title ?? slug;
}

export function industryBySlug(slug: string): IndustrySummary | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug);
}
