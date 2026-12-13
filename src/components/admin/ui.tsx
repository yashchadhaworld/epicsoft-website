import Link from "next/link";
import type { ReactNode } from "react";
import { LEAD_STATUSES, labelFor } from "@/lib/lead-options";
import { cn } from "@/lib/utils";

export function AdminHeader({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-steel-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-steel-900">{title}</h1>
        {description ? <div className="mt-1.5 max-w-3xl text-sm leading-relaxed text-steel-600">{description}</div> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

export function Card({ title, children, className, actions }: { title?: string; children: ReactNode; className?: string; actions?: ReactNode }) {
  return (
    <section className={cn("rounded-xl bg-white p-5 ring-1 ring-steel-200", className)}>
      {title ? (
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-steel-900">{title}</h2>
          {actions}
        </div>
      ) : null}
      {children}
    </section>
  );
}

const STATUS_TONES: Record<string, string> = {
  new: "bg-signal-50 text-signal-700 ring-signal-200",
  contacted: "bg-steel-100 text-steel-700 ring-steel-200",
  consultation_scheduled: "bg-[#EFEDFD] text-[#5A4BD1] ring-[#DAD5FB]",
  qualified: "bg-[#FDF3E2] text-[#9A5B07] ring-[#F3DDB3]",
  proposal_sent: "bg-[#FDF3E2] text-[#9A5B07] ring-[#F3DDB3]",
  negotiation: "bg-[#FDF3E2] text-[#9A5B07] ring-[#F3DDB3]",
  converted: "bg-[#E6F6F0] text-[#0B7A5F] ring-[#BFE8D9]",
  closed: "bg-steel-100 text-steel-500 ring-steel-200",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn("inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset", STATUS_TONES[status] ?? STATUS_TONES.contacted)}>
      {labelFor(LEAD_STATUSES, status)}
    </span>
  );
}

export function Notice({ tone = "info", children }: { tone?: "info" | "success" | "warning" | "error"; children: ReactNode }) {
  const tones = {
    info: "bg-signal-50 text-signal-800 ring-signal-100",
    success: "bg-[#E6F6F0] text-[#0B7A5F] ring-[#BFE8D9]",
    warning: "bg-amber-50 text-amber-900 ring-amber-200",
    error: "bg-[#FCEAEC] text-[#8F2632] ring-[#F3C2C8]",
  } as const;
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("mb-6 rounded-lg p-3.5 text-sm ring-1 ring-inset", tones[tone])}>
      {children}
    </div>
  );
}

export function AdminButtonLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-9 items-center justify-center rounded-lg px-4 text-sm font-semibold",
        variant === "primary" ? "bg-signal-600 text-white hover:bg-signal-700" : "bg-white text-steel-800 ring-1 ring-inset ring-steel-300 hover:bg-steel-50",
      )}
    >
      {children}
    </Link>
  );
}

export const adminInput =
  "block w-full rounded-lg bg-white px-3 text-sm text-steel-900 ring-1 ring-inset ring-steel-300 focus:outline-none focus:ring-2 focus:ring-signal-600";
