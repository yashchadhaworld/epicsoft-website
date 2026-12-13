import Link from "next/link";
import { cn } from "@/lib/utils";

/** EpicSoft mark: an "E" whose middle stroke is a separate module plugged into the frame. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8.5" fill="#2A5BFF" />
      <rect x="9" y="8" width="4.2" height="16" rx="1.6" fill="#fff" />
      <rect x="9" y="8" width="14" height="4.2" rx="1.6" fill="#fff" />
      <rect x="9" y="19.8" width="14" height="4.2" rx="1.6" fill="#fff" />
      <rect x="15.2" y="13.9" width="7.8" height="4.2" rx="1.6" fill="#9DB6FF" />
    </svg>
  );
}

export function Logo({
  name,
  dark = false,
  className,
}: {
  name: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5 rounded-lg", className)} aria-label={`${name} home`}>
      <LogoMark />
      <span className={cn("text-[1.2rem] font-semibold tracking-[-0.03em]", dark ? "text-white" : "text-steel-900")}>
        {name}
      </span>
    </Link>
  );
}
