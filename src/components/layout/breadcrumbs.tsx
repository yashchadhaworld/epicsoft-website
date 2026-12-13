import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/primitives";
import { absoluteUrl, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, dark, className }: { items: Crumb[]; dark?: boolean; className?: string }) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const structured = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href && siteConfig.url ? { item: absoluteUrl(crumb.href) } : {}),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn("flex flex-wrap items-center gap-1 text-sm", dark ? "text-steel-400" : "text-steel-500")}>
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-1">
              {crumb.href && !last ? (
                <Link href={crumb.href} className={cn("hover:underline", dark ? "hover:text-white" : "hover:text-steel-900")}>
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={dark ? "text-steel-200" : "text-steel-700"}>
                  {crumb.label}
                </span>
              )}
              {!last ? <Icon name="chevron-right" className="size-3.5 opacity-60" /> : null}
            </li>
          );
        })}
      </ol>
      <JsonLd data={structured} />
    </nav>
  );
}
