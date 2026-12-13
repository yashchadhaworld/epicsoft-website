import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[76rem] px-5 sm:px-8", className)}>{children}</div>;
}

type Tone = "white" | "paper" | "midnight" | "none";

const toneClasses: Record<Tone, string> = {
  white: "bg-white",
  paper: "bg-steel-50",
  midnight: "on-dark bg-midnight-900 text-white",
  none: "",
};

export function Section({
  children,
  tone = "white",
  className,
  id,
  labelledBy,
  bordered,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  labelledBy?: string;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-20 sm:py-24 lg:py-28", toneClasses[tone], bordered && "border-t border-steel-200", className)}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  title,
  intro,
  id,
  align = "left",
  dark = false,
  as: Tag = "h2",
  className,
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: "left" | "center";
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Tag id={id} className={cn(Tag === "h1" ? "text-h1" : "text-h2", dark ? "text-white" : "text-steel-900")}>
        {title}
      </Tag>
      {intro ? (
        <div className={cn("text-lead mt-5", dark ? "text-steel-300" : "text-steel-600")}>{intro}</div>
      ) : null}
      {children}
    </div>
  );
}

/* ── Buttons ─────────────────────────────────────────────────────────────── */

export type ButtonVariant = "primary" | "secondary" | "outline-dark" | "whatsapp" | "ghost" | "white";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-signal-600 text-white hover:bg-signal-700 shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_10px_24px_-12px_rgb(42_91_255/0.75)]",
  secondary: "bg-white text-steel-900 ring-1 ring-inset ring-steel-300 hover:bg-steel-50 hover:ring-steel-400",
  "outline-dark": "text-white ring-1 ring-inset ring-white/30 hover:bg-white/10 hover:ring-white/50",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-dark",
  ghost: "text-steel-700 hover:bg-steel-100 hover:text-steel-900",
  white: "bg-white text-midnight-900 hover:bg-signal-50",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-7 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors",
    "disabled:pointer-events-none disabled:opacity-60",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export function ButtonLink({
  href,
  children,
  variant,
  size,
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  external?: boolean;
}) {
  const classes = buttonClasses({ variant, size, className });
  if (external || /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

/* ── Small pieces ───────────────────────────────────────────────────────── */

export function Tag({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "blue" | "dark" | "amber";
  className?: string;
}) {
  const tones = {
    neutral: "bg-steel-100 text-steel-700 ring-steel-200",
    blue: "bg-signal-50 text-signal-800 ring-signal-100",
    dark: "bg-white/10 text-steel-200 ring-white/15",
    amber: "bg-amber-50 text-amber-800 ring-amber-200",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function CheckList({
  items,
  dark,
  className,
  columns,
}: {
  items: ReactNode[];
  dark?: boolean;
  className?: string;
  columns?: 2;
}) {
  return (
    <ul className={cn("grid gap-3", columns === 2 && "sm:grid-cols-2 sm:gap-x-8", className)}>
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span
            className={cn(
              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
              dark ? "bg-signal-500/20 text-signal-300" : "bg-signal-50 text-signal-700",
            )}
          >
            <Icon name="check" className="size-3.5" strokeWidth={2.4} />
          </span>
          <span className={dark ? "text-steel-200" : "text-steel-700"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TextLink({
  href,
  children,
  className,
  dark,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline",
        dark ? "text-signal-300" : "text-signal-700",
        className,
      )}
    >
      {children}
      <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function FaqList({ faqs, dark }: { faqs: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <div className={cn("divide-y border-y", dark ? "divide-white/10 border-white/10" : "divide-steel-200 border-steel-200")}>
      {faqs.map((faq) => (
        <details key={faq.q} className="group py-1">
          <summary
            className={cn(
              "flex cursor-pointer items-start justify-between gap-6 py-4 text-left text-[1.0625rem] font-medium",
              dark ? "text-white" : "text-steel-900",
            )}
          >
            <span>{faq.q}</span>
            <span
              className={cn(
                "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ring-1 transition-transform group-open:rotate-45",
                dark ? "text-signal-300 ring-white/20" : "text-signal-700 ring-steel-300",
              )}
              aria-hidden="true"
            >
              <Icon name="plus" className="size-3.5" strokeWidth={2.2} />
            </span>
          </summary>
          <div className={cn("max-w-3xl pb-5 pr-10 leading-relaxed", dark ? "text-steel-300" : "text-steel-600")}>
            {faq.a}
          </div>
        </details>
      ))}
    </div>
  );
}

/** JSON-LD script. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
