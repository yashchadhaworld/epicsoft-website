import Link from "next/link";
import { TrackedAnchor } from "@/components/analytics/tracked-anchor";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { buttonClasses } from "@/components/ui/primitives";
import { ctaLinks, siteConfig } from "@/config/site";
import { getContact } from "@/lib/settings";
import { telHref } from "@/lib/utils";
import { getNavData } from "@/lib/visibility";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";

export async function SiteHeader() {
  const [contact, nav] = await Promise.all([getContact(), getNavData()]);
  const cta = ctaLinks().quote;

  return (
    <header className="on-dark sticky top-0 z-50 border-b border-white/[0.08] bg-midnight-900">
      <a
        href="#main"
        className="sr-only rounded-md bg-white px-4 py-2 text-sm font-medium text-steel-900 focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[4.25rem] w-full max-w-[90rem] items-center gap-3 px-5 sm:px-8">
        <Logo name={siteConfig.companyName} dark className="shrink-0" />
        <MainNav data={nav} cta={cta} />
        <div className="ml-auto flex items-center gap-2">
          {contact.phone ? (
            <TrackedAnchor
              href={telHref(contact.phone)}
              event="phone_click"
              location="header"
              ariaLabel={`Call ${contact.phone}`}
              className="hidden h-10 items-center gap-2 rounded-full px-3 text-[0.9rem] font-medium text-steel-200 transition-colors hover:bg-white/[0.08] hover:text-white xl:inline-flex"
            >
              <Icon name="phone" className="size-[1.1rem] text-signal-300" />
              <span className="hidden 2xl:inline">{contact.phone}</span>
            </TrackedAnchor>
          ) : null}
          <div className="hidden sm:block">
            <Link href={cta.href} className={buttonClasses({ size: "sm", className: "h-10 px-5" })}>
              {cta.label}
            </Link>
          </div>
          <MobileNav data={nav} companyName={siteConfig.companyName} phone={contact.phone} whatsapp={contact.whatsapp} cta={cta} />
        </div>
      </div>
    </header>
  );
}
