import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // SITE_NOINDEX=true keeps staging and preview deployments out of search results.
  if (siteConfig.noindex) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  const base = siteConfig.url || "http://localhost:3000";
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
