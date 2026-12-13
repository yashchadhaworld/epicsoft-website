"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { TrackedAnchor } from "@/components/analytics/tracked-anchor";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";
import { buttonClasses } from "@/components/ui/primitives";
import { telHref, whatsappHref } from "@/lib/utils";
import type { NavData } from "@/lib/visibility";

const LINKS = [
  { href: "/work", label: "Our work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav({
  data,
  companyName,
  phone,
  whatsapp,
  cta,
}: {
  data: NavData;
  companyName: string;
  phone: string;
  whatsapp: string;
  cta: { href: string; label: string };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const restore = () => {
      document.documentElement.style.overflow = "";
    };
    dialog.addEventListener("close", restore);
    return () => dialog.removeEventListener("close", restore);
  }, []);

  function openMenu() {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  const rowClass = "flex w-full items-center justify-between py-3.5 text-[1.0625rem] font-medium text-steel-900";

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-haspopup="dialog"
        aria-label="Open menu"
        className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10 xl:hidden"
      >
        <Icon name="menu" className="size-6" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-steel-900"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) closeMenu();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-[4.25rem] shrink-0 items-center justify-between border-b border-steel-200 px-5">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label={`${companyName} home`}>
              <LogoMark />
              <span className="text-[1.2rem] font-semibold tracking-[-0.03em]">{companyName}</span>
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-full text-steel-700 hover:bg-steel-100"
            >
              <Icon name="x" className="size-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-2">
            <ul className="divide-y divide-steel-100">
              <li>
                <Link href="/" className={rowClass}>
                  Home
                </Link>
              </li>
              <li>
                <details className="group">
                  <summary className={`${rowClass} cursor-pointer`}>
                    Services
                    <Icon name="chevron-down" className="size-5 text-steel-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="space-y-5 pb-5 pt-1">
                    {data.serviceGroups.map((group) => (
                      <div key={group.key}>
                        <p className="mb-1.5 text-[0.8125rem] font-semibold text-steel-500">{group.label}</p>
                        <ul>
                          {group.items.map((item) => (
                            <li key={item.href}>
                              <Link href={item.href} className="flex items-center gap-3 py-2 text-steel-800">
                                <Icon name={item.icon} className="size-[1.15rem] text-signal-600" />
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href="/services" className="inline-block text-sm font-medium text-signal-700">
                      All services
                    </Link>
                  </div>
                </details>
              </li>
              <li>
                <details className="group">
                  <summary className={`${rowClass} cursor-pointer`}>
                    Industries
                    <Icon name="chevron-down" className="size-5 text-steel-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="grid grid-cols-1 pb-4 sm:grid-cols-2">
                    {data.industries.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="flex items-center gap-3 py-2 text-steel-800">
                          <Icon name={item.icon} className="size-[1.15rem] text-signal-600" />
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={rowClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="shrink-0 space-y-3 border-t border-steel-200 px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4">
            <Link href={cta.href} className={buttonClasses({ size: "lg", className: "w-full" })}>
              {cta.label}
            </Link>
            {phone || whatsapp ? (
              <div className="grid grid-cols-2 gap-3">
                {phone ? (
                  <TrackedAnchor
                    href={telHref(phone)}
                    event="phone_click"
                    location="mobile_menu"
                    className={buttonClasses({ variant: "secondary", className: whatsapp ? "" : "col-span-2" })}
                  >
                    <Icon name="phone" className="size-4" />
                    Call us
                  </TrackedAnchor>
                ) : null}
                {whatsapp ? (
                  <TrackedAnchor
                    href={whatsappHref(whatsapp)}
                    event="whatsapp_click"
                    location="mobile_menu"
                    external
                    className={buttonClasses({ variant: "whatsapp", className: phone ? "" : "col-span-2" })}
                  >
                    <Icon name="whatsapp" className="size-4" />
                    WhatsApp
                  </TrackedAnchor>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </dialog>
    </>
  );
}
