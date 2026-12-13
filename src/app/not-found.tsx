import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink, Container } from "@/components/ui/primitives";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

const POPULAR = [
  { href: "/saas-development", label: "SaaS development" },
  { href: "/custom-software-development", label: "Custom software development" },
  { href: "/ai-agent-development", label: "AI agent development" },
  { href: "/work", label: "Our work" },
  { href: "/resources", label: "Resources" },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-steel-50">
        <Container className="py-24 sm:py-32">
          <p className="text-sm font-semibold text-signal-700">Error 404</p>
          <h1 className="text-h1 mt-4 max-w-2xl text-steel-900">We couldn&apos;t find that page.</h1>
          <p className="text-lead mt-5 max-w-2xl text-steel-600">
            The link may be out of date, or the page may have moved. Try one of these, or tell us what you were looking for.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {POPULAR.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="font-medium text-signal-700 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/" size="lg">
              Go to the homepage
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Contact us
            </ButtonLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
