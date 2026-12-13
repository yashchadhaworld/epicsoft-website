import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { COMMITMENTS, SERVICE_AVAILABILITY } from "@/config/business";
import { ARTICLES } from "@/content/articles";
import { INDUSTRIES, SERVICES } from "@/content/catalog";
import { ENGAGEMENT_MODELS, PRICING_MESSAGE } from "@/content/engagement";
import { INDUSTRY_CONTENT } from "@/content/industries";
import { LEGAL_DOCS } from "@/content/legal";
import { PROCESS } from "@/content/process";
import { PROJECTS } from "@/content/projects";
import { SERVICE_CONTENT } from "@/content/services";
import { BUDGETS } from "@/lib/lead-options";

/** The Google Ads landing URLs required by the brief. */
const CAMPAIGN_SLUGS = [
  "saas-development",
  "custom-software-development",
  "ai-development",
  "ai-agent-development",
  "mobile-app-development",
  "crm-development",
  "erp-development",
  "mvp-development",
  "business-automation",
  "web-application-development",
  "hire-software-developers",
];

const STATIC_ROUTES = new Set([
  "/",
  "/services",
  "/industries",
  "/work",
  "/technologies",
  "/pricing",
  "/about",
  "/contact",
  "/get-a-quote",
  "/book-consultation",
  "/resources",
  ...Object.keys(LEGAL_DOCS).map((slug) => `/${slug}`),
]);

const serviceSlugs = new Set(SERVICES.map((s) => s.slug));
const industrySlugs = new Set(INDUSTRIES.map((i) => i.slug));
const projectSlugs = new Set(PROJECTS.map((p) => p.slug));
const articleSlugs = new Set(ARTICLES.map((a) => a.slug));

function knownPath(path: string): boolean {
  const clean = path.split("#")[0].split("?")[0];
  if (STATIC_ROUTES.has(clean)) return true;
  const [, first, second] = clean.split("/");
  if (!second) return serviceSlugs.has(first);
  if (first === "industries") return industrySlugs.has(second);
  if (first === "work") return projectSlugs.has(second);
  if (first === "resources") return articleSlugs.has(second);
  return false;
}

function assertUnique(values: string[], label: string) {
  const seen = new Set<string>();
  for (const value of values) {
    assert.ok(!seen.has(value), `duplicate ${label}: ${value}`);
    seen.add(value);
  }
}

function assertSeo(seo: { title: string; description: string }, label: string) {
  assert.ok(`${seo.title} | EpicSoft`.length <= 70, `${label}: title too long (${seo.title})`);
  assert.ok(seo.description.length >= 70 && seo.description.length <= 170, `${label}: description is ${seo.description.length} characters`);
}

describe("brief requirements", () => {
  test("every campaign landing URL is a published service page", () => {
    for (const slug of CAMPAIGN_SLUGS) {
      assert.ok(serviceSlugs.has(slug), `missing service ${slug}`);
      assert.equal(SERVICE_AVAILABILITY[slug], true, `${slug} must be published`);
      assert.ok(SERVICE_CONTENT[slug], `missing page content for ${slug}`);
    }
  });

  test("budget ranges match the brief exactly", () => {
    assert.deepEqual(
      BUDGETS.map((b) => b.label),
      ["Below $2,500", "$2,500–$5,000", "$5,000–$10,000", "$10,000–$25,000", "$25,000–$50,000", "Above $50,000", "Need an estimate"],
    );
  });

  test("pricing message is the brief's wording", () => {
    assert.equal(
      PRICING_MESSAGE,
      "Every software project is different. Pricing depends on the features, complexity, integrations, technical requirements and development timeline. Contact our team for a customized estimate.",
    );
  });

  test("there are 16 industries, 12 concept projects, 10 articles and a six-stage process", () => {
    assert.equal(INDUSTRIES.length, 16);
    assert.equal(PROJECTS.length, 12);
    assert.equal(ARTICLES.length, 10);
    assert.equal(PROCESS.length, 6);
  });
});

describe("catalog integrity", () => {
  test("slugs are unique and do not collide with fixed routes", () => {
    assertUnique(SERVICES.map((s) => s.slug), "service");
    assertUnique(INDUSTRIES.map((i) => i.slug), "industry");
    assertUnique(PROJECTS.map((p) => p.slug), "project");
    assertUnique(ARTICLES.map((a) => a.slug), "article");
    for (const slug of serviceSlugs) assert.ok(!STATIC_ROUTES.has(`/${slug}`), `service ${slug} collides with a page`);
  });

  test("every service has an availability setting and page content", () => {
    for (const service of SERVICES) {
      assert.equal(typeof SERVICE_AVAILABILITY[service.slug], "boolean", `availability for ${service.slug}`);
      if (SERVICE_AVAILABILITY[service.slug]) assert.ok(SERVICE_CONTENT[service.slug], `content for ${service.slug}`);
    }
  });

  test("service pages are complete and link to real pages", () => {
    for (const [slug, content] of Object.entries(SERVICE_CONTENT)) {
      assert.equal(content.slug, slug);
      assertSeo(content.seo, `service ${slug}`);
      assert.equal(content.processNotes.length, PROCESS.length, `${slug}: one note per process stage`);
      if (SERVICE_AVAILABILITY[slug]) {
        const minimum = CAMPAIGN_SLUGS.includes(slug) ? 5 : 4;
        assert.ok(content.faqs.length >= minimum, `${slug}: at least ${minimum} FAQs`);
      }
      for (const related of content.related) assert.ok(serviceSlugs.has(related), `${slug}: related ${related}`);
      for (const key of content.engagement) assert.ok(ENGAGEMENT_MODELS.some((m) => m.key === key), `${slug}: engagement ${key}`);
      for (const faq of content.faqs) if (faq.requires) assert.ok(faq.requires in COMMITMENTS, `${slug}: ${faq.requires}`);
    }
  });

  test("industry pages reference real services and projects", () => {
    assert.deepEqual(INDUSTRY_CONTENT.map((i) => i.slug).sort(), [...industrySlugs].sort());
    for (const industry of INDUSTRY_CONTENT) {
      assertSeo(industry.seo, `industry ${industry.slug}`);
      for (const slug of industry.services) assert.ok(serviceSlugs.has(slug), `${industry.slug}: service ${slug}`);
      for (const slug of industry.projects) assert.ok(projectSlugs.has(slug), `${industry.slug}: project ${slug}`);
    }
  });

  test("concept projects reference real services and industries", () => {
    for (const project of PROJECTS) {
      assertSeo(project.seo, `project ${project.slug}`);
      for (const slug of project.services) assert.ok(serviceSlugs.has(slug), `${project.slug}: service ${slug}`);
      for (const slug of project.industries) assert.ok(industrySlugs.has(slug), `${project.slug}: industry ${slug}`);
    }
  });

  test("articles have SEO metadata, real related services and working internal links", () => {
    for (const article of ARTICLES) {
      assertSeo({ title: article.seoTitle, description: article.description }, `article ${article.slug}`);
      for (const slug of article.relatedServices) assert.ok(serviceSlugs.has(slug), `${article.slug}: related ${slug}`);
      for (const [, href] of article.body.matchAll(/\]\((\/[^)\s]*)\)/g)) {
        assert.ok(knownPath(href), `${article.slug}: broken link ${href}`);
      }
    }
  });
});

describe("honest marketing", () => {
  // The brief forbids invented discounts, urgency, awards, statistics, certifications and partnerships.
  const MARKETING = JSON.stringify({ SERVICES, SERVICE_CONTENT, INDUSTRY_CONTENT, PROJECTS, ENGAGEMENT_MODELS, PROCESS });
  const FORBIDDEN: [RegExp, string][] = [
    [/\d+\s?% off/i, "percentage discounts"],
    [/limited[- ]time|act now|hurry|only \d+ (spots|slots)|countdown/i, "urgency"],
    [/award[- ]winning|#1 |number one|best in class|world[- ]class/i, "unverified superlatives"],
    [/\b\d+\+?\s+(years|projects|clients|customers|countries|developers)\b/i, "invented statistics"],
    [/trusted by|as seen (on|in)|featured in/i, "invented social proof"],
    [/\bcertified\b|\bofficial partner\b|\bpartnered with\b/i, "certifications or partnerships"],
    [/starting (at|from) \$|from \$\d|\$\d[\d,]*\s*(\/|per)\s*(hour|hr|month)/i, "advertised prices"],
  ];
  for (const [pattern, label] of FORBIDDEN) {
    test(`marketing content contains no ${label}`, () => {
      const match = MARKETING.match(pattern);
      assert.equal(match, null, `found "${match?.[0]}"`);
    });
  }
});
