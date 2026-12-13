"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { NavData } from "@/lib/visibility";

type MenuKey = "services" | "industries";

const LINKS = [
  { href: "/work", label: "Our work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const itemClass =
  "inline-flex h-10 items-center gap-1 rounded-full px-2.5 text-[0.9rem] font-medium text-steel-200 transition-colors hover:bg-white/[0.08] hover:text-white";

export function MainNav({ data, cta }: { data: NavData; cta: { href: string; label: string } }) {
  const [open, setOpen] = useState<MenuKey | null>(null);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const id = useId();

  // Close the menu after navigation.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
  }

  useEffect(() => {
    if (!open) return;
    const current = open;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(null);
        document.getElementById(`${id}-${current}-button`)?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpen(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, id]);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const scheduleClose = (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(null), 180);
  };
  const hoverOpen = (key: MenuKey) => (event: ReactPointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelClose();
    setOpen(key);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  // A render helper (not a nested component) so the button keeps its identity and focus between renders.
  function menuButton(menu: MenuKey, label: string) {
    const expanded = open === menu;
    return (
      <button
        type="button"
        id={`${id}-${menu}-button`}
        aria-expanded={expanded}
        aria-controls={`${id}-${menu}-panel`}
        onClick={() => setOpen(expanded ? null : menu)}
        onPointerEnter={hoverOpen(menu)}
        className={cn(itemClass, expanded && "bg-white/[0.08] text-white")}
      >
        {label}
        <Icon name="chevron-down" className={cn("size-4 transition-transform", expanded && "rotate-180")} />
      </button>
    );
  }

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="ml-5 hidden self-stretch xl:flex xl:items-center"
      onPointerEnter={cancelClose}
      onPointerLeave={scheduleClose}
      onBlur={(event) => {
        if (navRef.current && !navRef.current.contains(event.relatedTarget as Node)) setOpen(null);
      }}
    >
      <ul className="flex items-center">
        <li>{menuButton("services", "Services")}</li>
        <li>{menuButton("industries", "Industries")}</li>
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(itemClass, isActive(link.href) && "text-white")}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Panels stay in the HTML (hidden) so every link is crawlable. */}
      <div
        id={`${id}-services-panel`}
        hidden={open !== "services"}
        className="absolute inset-x-0 top-full animate-[pop_0.18s_ease-out_both] border-b border-steel-200 bg-white text-steel-900 shadow-[0_40px_60px_-30px_rgb(4_13_32/0.45)]"
      >
        <div className="mx-auto grid max-w-[90rem] grid-cols-[1fr_17rem] gap-10 px-8 py-8">
          <div className="grid grid-cols-3 gap-x-8 gap-y-7">
            {data.serviceGroups.map((group) => (
              <div key={group.key}>
                <p className="mb-2 text-[0.8125rem] font-semibold text-steel-500">{group.label}</p>
                <ul className="-mx-2.5 space-y-0.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(null)}
                        className="group flex gap-3 rounded-xl p-2.5 transition-colors hover:bg-steel-50"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-signal-50 text-signal-700 ring-1 ring-inset ring-signal-100 group-hover:bg-signal-600 group-hover:text-white">
                          <Icon name={item.icon} className="size-[1.15rem]" />
                        </span>
                        <span className="self-center text-[0.9375rem] font-medium leading-tight text-steel-900">{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-midnight-900 p-6 text-white">
            <div>
              <p className="text-lg font-semibold tracking-tight">Have an idea?</p>
              <p className="mt-2 text-sm leading-relaxed text-steel-300">Tell us about it. We&apos;ll plan it with you.</p>
            </div>
            <div className="mt-6 space-y-2">
              <Link
                href={cta.href}
                onClick={() => setOpen(null)}
                className="flex h-10 items-center justify-center rounded-full bg-signal-600 text-sm font-medium text-white hover:bg-signal-500"
              >
                {cta.label}
              </Link>
              <Link
                href="/services"
                onClick={() => setOpen(null)}
                className="flex h-10 items-center justify-center rounded-full text-sm font-medium text-steel-200 ring-1 ring-inset ring-white/20 hover:bg-white/10"
              >
                All services
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div
        id={`${id}-industries-panel`}
        hidden={open !== "industries"}
        className="absolute inset-x-0 top-full animate-[pop_0.18s_ease-out_both] border-b border-steel-200 bg-white text-steel-900 shadow-[0_40px_60px_-30px_rgb(4_13_32/0.45)]"
      >
        <div className="mx-auto max-w-[90rem] px-8 py-8">
          <ul className="grid grid-cols-4 gap-x-6 gap-y-1">
            {data.industries.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(null)}
                  className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-steel-50"
                >
                  <Icon name={item.icon} className="mt-0.5 size-5 text-signal-600" />
                  <span className="text-[0.9375rem] font-medium leading-tight">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between border-t border-steel-200 pt-5 text-sm">
            <p className="text-steel-600">Not listed? Most of our work is shaped by the process, not the sector.</p>
            <Link href="/industries" onClick={() => setOpen(null)} className="font-medium text-signal-700 hover:underline">
              All industries
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
