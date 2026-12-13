import { readingMinutes } from "@/lib/utils";
import { BODIES } from "./bodies";

export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  category: "Cost & planning" | "SaaS" | "AI & automation" | "Business software" | "Choosing a partner";
  publishedAt: string;
  updatedAt?: string;
  author: string;
  relatedServices: string[];
  body: string;
  readingMinutes: number;
}

type ArticleMeta = Omit<Article, "body" | "readingMinutes">;

const AUTHOR = "EpicSoft engineering team";
const PUBLISHED = "2026-12-08";

const META: ArticleMeta[] = [
  {
    slug: "saas-development-cost",
    title: "How much does SaaS development cost?",
    seoTitle: "How Much Does SaaS Development Cost? A Practical Breakdown",
    description: "What drives the cost of building a SaaS product, how estimates are put together, and the running costs founders forget. A worked example you can adapt.",
    excerpt: "The honest answer is “it depends”, so here is exactly what it depends on, how a credible estimate is built, and the costs that continue after launch.",
    category: "Cost & planning",
    publishedAt: PUBLISHED,
    author: AUTHOR,
    relatedServices: ["saas-development", "mvp-development"],
  },
  {
    slug: "saas-idea-to-mvp",
    title: "How to turn a SaaS idea into an MVP",
    seoTitle: "How to Turn a SaaS Idea Into an MVP: A Step-by-Step Guide",
    description: "A step-by-step path from SaaS idea to minimum viable product: validating the problem, cutting scope, choosing what to build first and measuring the result.",
    excerpt: "Most first versions fail because they try to do too much. A practical path from idea to a first release that real customers will use and pay for.",
    category: "SaaS",
    publishedAt: PUBLISHED,
    author: AUTHOR,
    relatedServices: ["mvp-development", "saas-development"],
  },
  {
    slug: "custom-vs-ready-made-software",
    title: "Custom software vs ready-made software",
    seoTitle: "Custom Software vs Ready-Made Software: How to Decide",
    description: "When off-the-shelf software is the right call, when custom software pays for itself, and the hybrid options in between. A decision framework with examples.",
    excerpt: "Buying is usually faster and cheaper, until it isn't. A framework for deciding when to buy, when to build and when to do a bit of both.",
    category: "Business software",
    publishedAt: PUBLISHED,
    author: AUTHOR,
    relatedServices: ["custom-software-development", "crm-development", "erp-development"],
  },
  {
    slug: "ai-agents-business-operations",
    title: "How AI agents can automate business operations",
    seoTitle: "How AI Agents Can Automate Business Operations",
    description: "What AI agents are, which business tasks they handle well today, where they still need people, and how to roll one out safely with approvals and logging.",
    excerpt: "AI agents can now read requests, use your systems and finish routine tasks. Where they work, where they don't, and how to introduce one without risk.",
    category: "AI & automation",
    publishedAt: PUBLISHED,
    author: AUTHOR,
    relatedServices: ["ai-agent-development", "business-automation", "ai-development"],
  },
  {
    slug: "choosing-a-software-development-company",
    title: "How to choose a software development company",
    seoTitle: "How to Choose a Software Development Company: A Checklist",
    description: "What to look for, what to ask and which warning signs to watch for when choosing a software development company for your project.",
    excerpt: "Portfolios and price lists only tell you so much. The questions that reveal how a development partner will actually work on your project.",
    category: "Choosing a partner",
    publishedAt: PUBLISHED,
    author: AUTHOR,
    relatedServices: ["custom-software-development", "hire-software-developers"],
  },
  {
    slug: "building-a-subscription-saas-platform",
    title: "How to build a subscription-based SaaS platform",
    seoTitle: "How to Build a Subscription-Based SaaS Platform",
    description: "The building blocks of a subscription SaaS product: plans and entitlements, billing, trials, failed payments, tenancy, admin tools and metrics.",
    excerpt: "The parts of a subscription business that sit underneath the product: plans, billing, trials, failed payments and the metrics that tie them together.",
    category: "SaaS",
    publishedAt: PUBLISHED,
    author: AUTHOR,
    relatedServices: ["saas-development"],
  },
  {
    slug: "multi-tenant-saas-architecture",
    title: "What is multi-tenant SaaS architecture?",
    seoTitle: "Multi-Tenant SaaS Architecture: Models and Trade-offs",
    description: "Multi-tenant architecture explained: shared database, schema-per-tenant and database-per-tenant models, data isolation, and how to choose.",
    excerpt: "How one application serves many customers while keeping their data apart, the three common models, and how to pick the right one.",
    category: "SaaS",
    publishedAt: PUBLISHED,
    author: AUTHOR,
    relatedServices: ["saas-development"],
  },
  {
    slug: "custom-crm-development-guide",
    title: "How to develop a custom CRM",
    seoTitle: "How to Develop a Custom CRM: Features, Process and Pitfalls",
    description: "When a custom CRM makes sense, the features to start with, integrations to plan for, data migration and how a CRM project runs from discovery to rollout.",
    excerpt: "A custom CRM can fit your sales process exactly, if you plan it well. What to build first, what to integrate and how to get your team to use it.",
    category: "Business software",
    publishedAt: PUBLISHED,
    author: AUTHOR,
    relatedServices: ["crm-development", "custom-software-development"],
  },
  {
    slug: "software-development-timelines",
    title: "Software development timelines explained",
    seoTitle: "Software Development Timelines Explained",
    description: "How long software projects take, what drives the timeline at each stage, typical phase lengths, and practical ways to ship sooner without cutting quality.",
    excerpt: "Why estimates slip, what each phase really involves, and the decisions that make the biggest difference to when you can launch.",
    category: "Cost & planning",
    publishedAt: PUBLISHED,
    author: AUTHOR,
    relatedServices: ["custom-software-development", "mvp-development"],
  },
  {
    slug: "legacy-software-modernization",
    title: "How businesses can modernize legacy software",
    seoTitle: "How to Modernize Legacy Software Safely",
    description: "Legacy modernization approaches compared: rehost, refactor, rebuild or replace. How to reduce risk with incremental migration and data planning.",
    excerpt: "Replacing an old system all at once is risky. Incremental approaches that let you modernize while the business keeps running.",
    category: "Business software",
    publishedAt: PUBLISHED,
    author: AUTHOR,
    relatedServices: ["digital-transformation", "custom-software-development"],
  },
];

export const ARTICLES: Article[] = META.map((meta) => {
  const body = BODIES[meta.slug] ?? "";
  return { ...meta, body, readingMinutes: readingMinutes(body) };
});

export function articleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function latestArticles(count: number): Article[] {
  return [...ARTICLES].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, count);
}

export function articlesForService(slug: string, count = 3): Article[] {
  return ARTICLES.filter((article) => article.relatedServices.includes(slug)).slice(0, count);
}
