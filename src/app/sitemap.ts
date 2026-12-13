import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { ARTICLES } from "@/content/articles";
import { INDUSTRY_CONTENT } from "@/content/industries";
import { LEGAL_EFFECTIVE_DATE } from "@/content/legal";
import { PROJECTS } from "@/content/projects";
import { listPublicItems } from "@/lib/cms";
import { visibleIndustries, visibleServices } from "@/lib/visibility";

export const revalidate = 3600;

/** Date the built-in content was last revised. Update when you edit page copy. */
const CONTENT_UPDATED = "2026-12-08";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url || "http://localhost:3000";
  const [services, industries, posts, caseStudies] = await Promise.all([
    visibleServices(),
    visibleIndustries(),
    listPublicItems("blog-posts", 1000),
    listPublicItems("case-studies", 1000),
  ]);
  const industrySlugs = new Set(industries.map((i) => i.slug));
  const staticSlugs = new Set(ARTICLES.map((a) => a.slug));
  const entry = (path: string, lastModified: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${base}${path === "/" ? "" : path}`,
    lastModified: new Date(lastModified),
    priority,
  });

  return [
    entry("/", CONTENT_UPDATED, 1),
    ...services.map((s) => entry(`/${s.slug}`, CONTENT_UPDATED, s.campaign ? 0.9 : 0.7)),
    entry("/services", CONTENT_UPDATED, 0.8),
    entry("/industries", CONTENT_UPDATED, 0.6),
    ...INDUSTRY_CONTENT.filter((i) => industrySlugs.has(i.slug)).map((i) => entry(`/industries/${i.slug}`, CONTENT_UPDATED, 0.6)),
    entry("/work", CONTENT_UPDATED, 0.7),
    ...PROJECTS.map((p) => entry(`/work/${p.slug}`, CONTENT_UPDATED, 0.5)),
    ...caseStudies.filter((c) => c.slug).map((c) => entry(`/work/client/${c.slug}`, c.updatedAt, 0.6)),
    entry("/technologies", CONTENT_UPDATED, 0.5),
    entry("/pricing", CONTENT_UPDATED, 0.7),
    entry("/about", CONTENT_UPDATED, 0.6),
    entry("/contact", CONTENT_UPDATED, 0.8),
    entry("/get-a-quote", CONTENT_UPDATED, 0.8),
    entry("/book-consultation", CONTENT_UPDATED, 0.7),
    entry("/resources", CONTENT_UPDATED, 0.6),
    ...ARTICLES.map((a) => entry(`/resources/${a.slug}`, a.updatedAt ?? a.publishedAt, 0.6)),
    ...posts.filter((p) => p.slug && !staticSlugs.has(p.slug)).map((p) => entry(`/resources/${p.slug}`, p.updatedAt, 0.5)),
    ...["privacy-policy", "terms-and-conditions", "cookie-policy", "cancellation-refund-policy", "service-payment-terms"].map((slug) =>
      entry(`/${slug}`, LEGAL_EFFECTIVE_DATE, 0.2),
    ),
  ];
}
