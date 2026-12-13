import Link from "next/link";
import { TrackedAnchor } from "@/components/analytics/tracked-anchor";
import { Icon } from "@/components/ui/icon";
import { ctaLinks, type ContactDetails } from "@/config/site";
import { cn, telHref, whatsappHref } from "@/lib/utils";

/** Quick ways to reach us, rendered only for channels that are configured. */
export function ContactOptions({
  contact,
  location,
  dark,
  className,
  showBooking = true,
}: {
  contact: ContactDetails;
  location: string;
  dark?: boolean;
  className?: string;
  showBooking?: boolean;
}) {
  const linkClass = cn(
    "inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline",
    dark ? "text-steel-200 hover:text-white" : "text-steel-800 hover:text-steel-900",
  );
  const iconClass = cn("size-[1.1rem]", dark ? "text-signal-300" : "text-signal-600");
  const items = [
    contact.phone ? (
      <TrackedAnchor key="phone" href={telHref(contact.phone)} event="phone_click" location={location} className={linkClass}>
        <Icon name="phone" className={iconClass} />
        Call {contact.phone}
      </TrackedAnchor>
    ) : null,
    contact.whatsapp ? (
      <TrackedAnchor key="wa" href={whatsappHref(contact.whatsapp)} event="whatsapp_click" location={location} external className={linkClass}>
        <Icon name="whatsapp" className={iconClass} />
        WhatsApp us
      </TrackedAnchor>
    ) : null,
    showBooking ? (
      <Link key="book" href={ctaLinks().call.href} className={linkClass}>
        <Icon name="calendar" className={iconClass} />
        {ctaLinks().call.label}
      </Link>
    ) : null,
  ].filter(Boolean);

  if (!items.length) return null;
  return <div className={cn("flex flex-wrap gap-x-6 gap-y-3 text-[0.9375rem]", className)}>{items}</div>;
}
