export type TechGroupKey = "frontend" | "backend" | "mobile" | "databases" | "ai" | "cloud" | "payments";

export interface TechGroup {
  key: TechGroupKey;
  label: string;
  description: string;
  items: string[];
}

/**
 * Technologies from the brief. Confirm the team works with each one before
 * launch and remove any that don't apply. Listing a technology does not imply
 * a partnership with its owner.
 */
export const TECH_GROUPS: TechGroup[] = [
  {
    key: "frontend",
    label: "Frontend",
    description: "Interfaces for web apps, dashboards and portals. We default to React with Next.js and TypeScript, and work in Angular or Vue when your team already uses them.",
    items: ["React", "Next.js", "Angular", "Vue.js", "TypeScript", "Tailwind CSS"],
  },
  {
    key: "backend",
    label: "Backend",
    description: "APIs, business logic, background jobs and integrations. The choice depends on your team, hosting and the libraries the product needs.",
    items: ["Node.js", "Python", "Django", "FastAPI", "Laravel", "Java", ".NET"],
  },
  {
    key: "mobile",
    label: "Mobile",
    description: "Cross-platform apps with Flutter or React Native, and native Swift or Kotlin where a feature or performance target calls for it.",
    items: ["Flutter", "React Native", "Swift", "Kotlin"],
  },
  {
    key: "databases",
    label: "Databases",
    description: "PostgreSQL is our usual starting point for business data. Redis handles caching and queues; managed platforms such as Supabase and Firebase speed up early releases.",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Supabase"],
  },
  {
    key: "ai",
    label: "Artificial intelligence",
    description: "Large language models through provider APIs, retrieval over your own documents with vector search, and classic machine learning where a trained model fits better.",
    items: ["OpenAI APIs", "Anthropic APIs", "LangChain", "TensorFlow", "PyTorch", "Vector databases"],
  },
  {
    key: "cloud",
    label: "Cloud and DevOps",
    description: "Containerised deployments, automated pipelines and infrastructure your team can understand and run.",
    items: ["AWS", "Google Cloud", "Microsoft Azure", "Docker", "Kubernetes", "GitHub Actions"],
  },
  {
    key: "payments",
    label: "Payment integrations",
    description: "Subscriptions, one-off payments, invoices and payouts, plus other supported payment providers in the regions you sell to.",
    items: ["Stripe", "PayPal", "Razorpay"],
  },
];

export const TECH_DISCLAIMER =
  "Product names and logos are trademarks of their respective owners. Listing a technology means we build with it; it does not imply a partnership with, or endorsement by, its owner.";

export function techGroups(keys: TechGroupKey[]): TechGroup[] {
  return TECH_GROUPS.filter((group) => keys.includes(group.key));
}
