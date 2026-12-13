import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { CrmPreview, MobileAppPreview } from "./concepts";
import { Pill } from "./kit";

function FloatCard({
  icon,
  title,
  children,
  className,
}: {
  icon: IconName;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "w-[13.5rem] rounded-2xl bg-white p-3.5 text-[12px] leading-snug text-steel-700 shadow-float ring-1 ring-steel-900/10",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg bg-signal-50 text-signal-700">
          <Icon name={icon} className="size-4" />
        </span>
        <p className="text-[13px] font-semibold text-steel-900">{title}</p>
      </div>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}

/**
 * Homepage hero composition: a CRM dashboard with callouts naming what is
 * engineered underneath (tenancy, billing, roles) and a companion mobile app.
 */
export function HeroShowcase() {
  return (
    <figure className="relative mx-auto w-full max-w-[70rem]">
      <div className="relative">
        <div className="animate-rise [animation-delay:120ms]">
          <CrmPreview />
        </div>

        <FloatCard
          icon="layers"
          title="Tenant workspaces"
          className="absolute -left-10 top-[17%] hidden animate-pop [animation-delay:650ms] xl:block 2xl:-left-24"
        >
          <ul className="space-y-1">
            {[
              ["Harbor Dental", "#13A586", true],
              ["Kite Freight", "#E39A2D", false],
              ["Mesa Legal", "#7568EE", false],
            ].map(([name, color, active]) => (
              <li
                key={String(name)}
                className={cn("flex items-center gap-2 rounded-lg px-2 py-1.5", active ? "bg-steel-50 ring-1 ring-steel-200" : "")}
              >
                <span className="size-3.5 rounded" style={{ background: String(color) }} />
                <span className="flex-1 text-steel-800">{name}</span>
                {active ? <Icon name="check" className="size-3.5 text-signal-600" strokeWidth={2.4} /> : null}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-steel-500">Each customer&apos;s data stays in its own workspace.</p>
        </FloatCard>

        <FloatCard
          icon="credit-card"
          title="Subscription billing"
          className="absolute -right-10 top-[3%] hidden animate-pop [animation-delay:800ms] xl:block 2xl:-right-24"
        >
          <div className="flex items-baseline justify-between">
            <span className="font-medium text-steel-900">Growth plan</span>
            <span className="tabular-nums text-steel-900">$249 per month</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[11px] text-steel-500">
            <span>Invoice for December</span>
            <Pill tone="green">Paid</Pill>
          </div>
          <div className="mt-1 flex items-center justify-between text-[11px] text-steel-500">
            <span>Next renewal</span>
            <span>Jan 1</span>
          </div>
        </FloatCard>

        <FloatCard
          icon="shield-check"
          title="Roles and permissions"
          className="absolute -left-8 bottom-[11%] hidden animate-pop [animation-delay:950ms] xl:block 2xl:-left-20"
        >
          <dl className="space-y-1.5">
            {[
              ["Admin", "Full access"],
              ["Sales rep", "Own deals only"],
              ["Finance", "Billing, read-only CRM"],
            ].map(([role, scope]) => (
              <div key={role} className="flex justify-between gap-2">
                <dt className="font-medium text-steel-900">{role}</dt>
                <dd className="text-right text-steel-500">{scope}</dd>
              </div>
            ))}
          </dl>
        </FloatCard>

        <div className="absolute -bottom-10 -right-4 hidden w-[12.75rem] animate-pop [animation-delay:1100ms] lg:block 2xl:-right-16">
          <MobileAppPreview />
        </div>
      </div>
      <figcaption className="mt-6 text-center text-[0.8125rem] text-steel-500 lg:mt-20">
        <span className="sr-only">
          Illustration of a sales CRM with pipeline analytics, AI follow-up suggestions, tenant workspaces,
          subscription billing, role-based access and a companion mobile app.{" "}
        </span>
        Concept interface for illustration. Not a client project.
      </figcaption>
    </figure>
  );
}
