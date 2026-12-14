"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { captureAttribution } from "@/lib/attribution";
import { CONSENT_CHANGE_EVENT, readConsent, type ConsentState } from "@/lib/consent";

/** Records campaign attribution once per page load. */
export function AttributionTracker() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}

type ChatProvider = "crisp" | "tawk" | "hubspot";

function injectChat(provider: ChatProvider, id: string) {
  if (document.getElementById("epicsoft-live-chat")) return;
  const script = document.createElement("script");
  script.id = "epicsoft-live-chat";
  script.async = true;
  if (provider === "crisp") {
    const w = window as unknown as { $crisp?: unknown[]; CRISP_WEBSITE_ID?: string };
    w.$crisp = [];
    w.CRISP_WEBSITE_ID = id;
    script.src = "https://client.crisp.chat/l.js";
  } else if (provider === "tawk") {
    // id format: "<propertyId>/<widgetId>"
    script.src = `https://embed.tawk.to/${id.replace(/[^a-zA-Z0-9/]/g, "")}`;
    script.setAttribute("crossorigin", "*");
  } else {
    script.src = `https://js.hs-scripts.com/${id.replace(/\D/g, "")}.js`;
  }
  document.body.appendChild(script);
}

/**
 * Loads a real live-chat provider (Crisp, Tawk.to or HubSpot) after the visitor
 * allows "Live chat" in cookie settings. No simulated agents or messages.
 */
export function LiveChat({ provider, id }: { provider: ChatProvider; id: string }) {
  useEffect(() => {
    if (readConsent()?.functional) injectChat(provider, id);
    function onChange(event: Event) {
      if ((event as CustomEvent<ConsentState>).detail?.functional) injectChat(provider, id);
    }
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
  }, [provider, id]);
  return null;
}

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[][]; loaded?: boolean; version?: string; push?: unknown };

/** Meta's standard loader, written out so nothing runs before consent. */
function installMetaPixel(pixelId: string) {
  const w = window as unknown as { fbq?: Fbq; _fbq?: Fbq };
  if (!w.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    } as Fbq;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = fbq;
    w.fbq = fbq;
    if (!w._fbq) w._fbq = fbq;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  // No automatic button or page scraping: only the events this site sends.
  w.fbq("set", "autoConfig", false, pixelId);
  w.fbq("init", pixelId);
}

/**
 * Meta (Facebook/Instagram) Pixel. Loads only after the visitor allows
 * advertising cookies, stops sending if they withdraw it, and records a
 * PageView for every page, including ones opened without a full reload.
 * Enquiries and calls are sent from track() as Lead, Contact and Schedule.
 */
export function MetaPixel({ pixelId }: { pixelId: string }) {
  const pathname = usePathname();
  const ready = useRef(false);
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    function fbq(...args: unknown[]) {
      (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.(...args);
    }
    function grant() {
      if (!ready.current) {
        installMetaPixel(pixelId);
        ready.current = true;
        lastPath.current = window.location.pathname;
        fbq("track", "PageView");
      } else {
        fbq("consent", "grant");
      }
    }
    if (readConsent()?.marketing) grant();
    function onChange(event: Event) {
      const state = (event as CustomEvent<ConsentState>).detail;
      if (state?.marketing) grant();
      else if (ready.current) fbq("consent", "revoke");
    }
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
  }, [pixelId]);

  useEffect(() => {
    if (!ready.current || lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (readConsent()?.marketing) (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "PageView");
  }, [pathname]);

  return null;
}
