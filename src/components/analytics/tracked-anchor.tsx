"use client";

import type { ReactNode } from "react";
import { track, type TrackedEvent } from "@/lib/analytics";

/** An <a> that records a measurement event when clicked (phone, WhatsApp, email, booking links). */
export function TrackedAnchor({
  href,
  event,
  location,
  className,
  children,
  external,
  ariaLabel,
}: {
  href: string;
  event: TrackedEvent;
  location: string;
  className?: string;
  children: ReactNode;
  external?: boolean;
  ariaLabel?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={() => track(event, { location })}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
