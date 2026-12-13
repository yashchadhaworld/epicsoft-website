import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ResourceCards } from "@/components/sections/resources";
import { CtaBand } from "@/components/sections/shared";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, JsonLd } from "@/components/ui/primitives";
import { siteConfig } from "@/config/site";
import { ARTICLES, articleBySlug } from "@/content/articles";
import { serviceBySlug, type ServiceSummary } from "@/content/catalog";
import { getPublicItemBySlug } from "@/lib/cms";
import { markdownToText, renderMarkdown } from "@/lib/markdown";
import { articleJsonLd, pageMetadata } from "@/lib/seo";
import { formatDate, readingMinutes } from "@/lib/utils";
import { visibleServices } from "@/lib/visibility";

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

interface ViewArticle {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  body: string;
  readingMinutes: number;
  relatedServices: string[];
}

async function loadArticle(slug: string): Promise<ViewArticle | null> {
  const article = articleBySlug(slug);
  if (article) return article;
  const post = await getPublicItemBySlug("blog-posts", slug);
  if (!post) return null;
  const body = post.data.body ?? "";
  return {
    slug,
    title: post.data.title,
    seoTitle: post.data.metaTitle || post.data.title,
    description: post.data.metaDescription || post.data.excerpt || markdownToText(body).slice(0, 155),
    excerpt: post.data.excerpt,
    category: post.data.category || "Article",
    publishedAt: post.data.publishedAt || post.createdAt,
    updatedAt: post.updatedAt,
    author: post.data.author || `${siteConfig.companyName} team`,
    body,
    readingMinutes: readingMinutes(markdownToText(body)),
    relatedServices: [],
  };
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const article = await loadArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.seoTitle,
    description: article.description,
    path: `/resources/${slug}`,
    type: "article",
    publishedTime: article.publishedAt,
  });
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = await loadArticle(slug);
  if (!article) notFound();

  const { content, headings } = renderMarkdown(article.body);
  const visible = new Set((await visibleServices()).map((s) => s.slug));
  const services = article.relatedServices.filter((s) => visible.has(s)).map(serviceBySlug).filter(Boolean) as ServiceSummary[];
  const more = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const toc = headings.filter((h) => h.level === 2);

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.description,
          path: `/resources/${article.slug}`,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          author: article.author,
        })}
      />
      <section className="border-b border-steel-200 bg-steel-50" aria-labelledby="page-heading">
        <Container className="py-12 sm:py-16">
          <Breadcrumbs items={[{ label: "Resources", href: "/resources" }, { label: article.title }]} />
          <p className="mt-6 text-sm text-steel-500">
            {article.category}, {article.readingMinutes} min read
          </p>
          <h1 id="page-heading" className="text-h1 mt-3 max-w-4xl text-steel-900">
            {article.title}
          </h1>
          <p className="text-lead mt-5 max-w-3xl text-steel-600">{article.excerpt}</p>
          <p className="mt-6 text-sm text-steel-500">
            By {article.author}. Published <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            {article.updatedAt && article.updatedAt !== article.publishedAt ? (
              <>
                , updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
              </>
            ) : null}
            .
          </p>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <article className="prose-epic min-w-0">{content}</article>
          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            {toc.length > 2 ? (
              <nav aria-label="On this page">
                <p className="text-sm font-semibold text-steel-900">On this page</p>
                <ul className="mt-3 space-y-2 border-l border-steel-200 text-sm">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="-ml-px block border-l border-transparent pl-4 text-steel-600 hover:border-signal-600 hover:text-steel-900">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
            <div className="rounded-2xl bg-midnight-900 p-6 text-white">
              <p className="font-semibold">Planning a project?</p>
              <p className="mt-2 text-sm leading-relaxed text-steel-300">Tell us what you want to build and we&apos;ll come back with questions and a realistic plan.</p>
              <ButtonLink href="/get-a-quote" size="sm" className="mt-4 w-full">
                Get a quote
              </ButtonLink>
            </div>
            {services.length ? (
              <div>
                <p className="text-sm font-semibold text-steel-900">Related services</p>
                <ul className="mt-3 space-y-2.5">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link href={`/${service.slug}`} className="flex items-center gap-2 text-sm font-medium text-signal-700 hover:underline">
                        <Icon name={service.icon} className="size-4" />
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </Container>

      <section className="border-t border-steel-200 bg-steel-50 py-16 sm:py-20" aria-labelledby="more-heading">
        <Container>
          <h2 id="more-heading" className="text-h2 text-steel-900">
            More guides
          </h2>
          <ResourceCards articles={more} className="mt-10" />
        </Container>
      </section>

      <CtaBand location="article_cta" />
    </>
  );
}
