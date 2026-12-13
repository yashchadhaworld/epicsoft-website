"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TrackedAnchor } from "@/components/analytics/tracked-anchor";
import { Icon } from "@/components/ui/icon";
import type { ContactDetails } from "@/config/site";
import { cn, telHref, whatsappHref } from "@/lib/utils";

/**
 * Fixed bottom bar on phones and tablets: Call us, WhatsApp, Free quote.
 * Channels without a configured number are left out rather than faked.
 * The site layout adds bottom padding of the same height so the bar never
 * covers content or form buttons, and it hides while the cookie banner is open.
 * On the enquiry pages themselves, the quote button takes visitors back to the form instead.
 */
const ENQUIRY_PAGES = new Set(["/contact", "/get-a-quote", "/book-consultation"]);

export function MobileContactBar({ contact }: { contact: ContactDetails }) {
  const onEnquiryPage = ENQUIRY_PAGES.has(usePathname() ?? "");
  const buttons = [contact.phone, contact.whatsapp].filter(Boolean).length + 1;
  const base =
    "flex h-12 flex-1 items-center justify-center gap-2 rounded-xl text-[0.9375rem] font-semibold transition-colors active:scale-[0.98]";

  return (
    <div
      className="mobile-contact-bar fixed inset-x-0 bottom-0 z-40 border-t border-steel-200 bg-white/95 px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 shadow-[0_-12px_30px_-18px_rgb(11_26_51/0.35)] backdrop-blur lg:hidden"
      role="region"
      aria-label="Quick contact"
    >
      <div className={cn("mx-auto flex max-w-xl gap-2", buttons === 1 && "max-w-sm")}>
        {contact.phone ? (
          <TrackedAnchor
            href={telHref(contact.phone)}
            event="phone_click"
            location="mobile_bar"
            className={cn(base, "bg-steel-100 text-steel-900 hover:bg-steel-200")}
            ariaLabel={`Call now: ${contact.phone}`}
          >
            <Icon name="phone" className="size-[1.1rem]" />
            Call us
          </TrackedAnchor>
        ) : null}
        {contact.whatsapp ? (
          <TrackedAnchor
            href={whatsappHref(contact.whatsapp)}
            event="whatsapp_click"
            location="mobile_bar"
            external
            className={cn(base, "bg-whatsapp text-white hover:bg-whatsapp-dark")}
          >
            <Icon name="whatsapp" className="size-[1.1rem]" />
            WhatsApp
          </TrackedAnchor>
        ) : null}
        {onEnquiryPage ? (
          <a href="#enquiry" className={cn(base, "bg-signal-600 text-white hover:bg-signal-700")}>
            <Icon name="file-text" className="size-[1.1rem]" />
            Go to the form
          </a>
        ) : (
          <Link href="/get-a-quote" className={cn(base, "bg-signal-600 text-white hover:bg-signal-700")}>
            <Icon name="file-text" className="size-[1.1rem]" />
            Free quote
          </Link>
        )}
      </div>
    </div>
  );
}

/** Floating WhatsApp button for larger screens (phones use the bottom bar). */
export function FloatingWhatsApp({ number, leftSide }: { number: string; leftSide?: boolean }) {
  if (!number) return null;
  return (
    <TrackedAnchor
      href={whatsappHref(number)}
      event="whatsapp_click"
      location="floating_button"
      external
      ariaLabel="Chat with us on WhatsApp"
      className={cn(
        "fixed bottom-6 z-40 hidden h-12 items-center gap-2 rounded-full bg-whatsapp pl-4 pr-5 text-[0.9375rem] font-semibold text-white shadow-float transition-colors hover:bg-whatsapp-dark lg:inline-flex",
        leftSide ? "left-6" : "right-6",
      )}
    >
      <Icon name="whatsapp" className="size-5" />
      WhatsApp
    </TrackedAnchor>
  );
}
