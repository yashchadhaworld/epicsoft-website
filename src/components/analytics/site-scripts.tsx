"use client";

import { useEffect } from "react";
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
