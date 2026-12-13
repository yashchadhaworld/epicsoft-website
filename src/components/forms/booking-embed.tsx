"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { buttonClasses } from "@/components/ui/primitives";
import { track } from "@/lib/analytics";

/**
 * Consultation scheduling.
 * Calendly links are embedded inline; a "consultation_booked" event is sent only
 * when Calendly reports a completed booking (not when the page is opened).
 * Other scheduling tools open in a new tab and record a booking-link click.
 */
export function BookingEmbed({ url, embedDomain }: { url: string; embedDomain: string }) {
  const [booked, setBooked] = useState(false);
  const isCalendly = /^https:\/\/calendly\.com\//i.test(url);

  useEffect(() => {
    if (!isCalendly) return;
    function onMessage(event: MessageEvent) {
      if (event.origin !== "https://calendly.com") return;
      const data = event.data as { event?: string } | null;
      if (data?.event === "calendly.event_scheduled") {
        setBooked(true);
        track("consultation_booked", { provider: "calendly" });
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [isCalendly]);

  if (isCalendly) {
    const src = new URL(url);
    src.searchParams.set("embed_domain", embedDomain);
    src.searchParams.set("embed_type", "Inline");
    src.searchParams.set("hide_gdpr_banner", "1");
    return (
      <div>
        {booked ? (
          <p role="status" className="mb-4 rounded-xl bg-[#E6F6F0] p-4 font-medium text-[#0B7A5F]">
            Your consultation is booked. You&apos;ll receive a confirmation email with the details.
          </p>
        ) : null}
        <iframe
          title="Book a consultation"
          src={src.toString()}
          className="h-[720px] w-full rounded-2xl ring-1 ring-steel-200"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("booking_link_click", { location: "booking_page" })}
      className={buttonClasses({ size: "lg" })}
    >
      <Icon name="calendar" className="size-5" />
      Choose a time
    </a>
  );
}
