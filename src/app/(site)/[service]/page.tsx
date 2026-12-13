import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/sections/service-page";
import { serviceBySlug } from "@/content/catalog";
import { serviceContent } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { getPageOverride } from "@/lib/settings";
import { publishedServices } from "@/lib/visibility";

/**
 * Root-level service pages, e.g. /saas-development, /crm-development.
 * These are also the Google Ads landing URLs. Only services enabled in
 * src/config/business.ts (SERVICE_AVAILABILITY) are generated; any other
 * path at this level returns 404.
 */
export const dynamicParams = false;
export const revalidate = 300;

type Params = { params: Promise<{ service: string }> };

export function generateStaticParams() {
  return publishedServices().map((service) => ({ service: service.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { service } = await params;
  const content = serviceContent(service);
  if (!content) return {};
  const override = await getPageOverride(`service:${service}`);
  return pageMetadata({
    title: override.seoTitle || content.seo.title,
    description: override.metaDescription || content.seo.description,
    path: `/${service}`,
    noindex: override.hidden,
  });
}

export default async function ServicePage({ params }: Params) {
  const { service } = await params;
  const summary = serviceBySlug(service);
  const content = serviceContent(service);
  const override = await getPageOverride(`service:${service}`);
  if (!summary || !content || override.hidden) notFound();
  return <ServicePageView summary={summary} content={content} override={override} />;
}
