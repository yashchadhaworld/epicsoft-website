"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { CONSENT_OPEN_EVENT, readConsent, writeConsent, type ConsentState } from "@/lib/consent";
import { cn } from "@/lib/utils";

const OPTIONS: { key: keyof ConsentState; label: string; description: string }[] = [
  {
    key: "analytics",
    label: "Analytics",
    description: "Counts visits and shows which pages are useful, using Google Analytics.",
  },
  {
    key: "marketing",
    label: "Advertising measurement",
    description: "Tells us which Google and Meta (Facebook, Instagram) ads lead to enquiries, and lets us show our ads to past visitors.",
  },
  {
    key: "functional",
    label: "Live chat",
    description: "Loads the chat widget, which sets its own cookies to keep your conversation.",
  },
];

/**
 * Cookie banner and preferences. Nothing non-essential runs until a choice is
 * made: Google Consent Mode starts as "denied" and is updated from here.
 * Accept and reject carry equal weight; preferences reopen from the footer.
 */
export function ConsentManager({ showFunctional }: { showFunctional: boolean }) {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [choice, setChoice] = useState<ConsentState>({ analytics: false, marketing: false, functional: false });
  const headingRef = useRef<HTMLHeadingElement>(null);
  const id = useId();

  useEffect(() => {
    if (readConsent()) return;
    // Defer to the next frame so the banner never blocks first paint.
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    function open() {
      setChoice(readConsent() ?? { analytics: false, marketing: false, functional: false });
      setCustomizing(true);
      setVisible(true);
      requestAnimationFrame(() => headingRef.current?.focus());
    }
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);

  useEffect(() => {
    document.body.dataset.consentOpen = visible ? "true" : "false";
  }, [visible]);

  function save(state: ConsentState) {
    writeConsent(state);
    setChoice(state);
    setVisible(false);
    setCustomizing(false);
  }

  if (!visible) return null;
  const options = OPTIONS.filter((option) => option.key !== "functional" || showFunctional);

  return (
    <div
      role="region"
      aria-labelledby={`${id}-title`}
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:bottom-4 sm:left-4 sm:right-auto sm:p-0"
    >
      <div className="max-h-[85dvh] w-full overflow-y-auto rounded-2xl bg-white p-5 text-steel-800 shadow-[0_24px_60px_-20px_rgb(4_13_32/0.55)] ring-1 ring-steel-200 sm:w-[27rem] sm:p-6">
        <h2 id={`${id}-title`} ref={headingRef} tabIndex={-1} className="text-base font-semibold text-steel-900 outline-none">
          Cookies and measurement
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-steel-600">
          We use essential cookies to run this site. With your permission we also measure visits and ad performance.
          You can change this at any time from &ldquo;Cookie settings&rdquo; in the footer.{" "}
          <Link href="/cookie-policy" className="font-medium text-signal-700 underline underline-offset-2">
            Cookie Policy
          </Link>
        </p>

        {customizing ? (
          <fieldset className="mt-4 space-y-3">
            <legend className="sr-only">Choose which cookies to allow</legend>
            <div className="flex items-start justify-between gap-4 rounded-xl bg-steel-50 p-3">
              <div>
                <p className="text-sm font-medium text-steel-900">Essential</p>
                <p className="mt-0.5 text-[0.8125rem] leading-snug text-steel-600">
                  Security, form spam protection and remembering this choice. Always on.
                </p>
              </div>
              <span className="mt-0.5 shrink-0 text-xs font-medium text-steel-500">Always on</span>
            </div>
            {options.map((option) => (
              <label key={option.key} className="flex cursor-pointer items-start justify-between gap-4 rounded-xl p-3 ring-1 ring-inset ring-steel-200">
                <span>
                  <span className="block text-sm font-medium text-steel-900">{option.label}</span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-steel-600">{option.description}</span>
                </span>
                <input
                  type="checkbox"
                  className="mt-1 size-5 shrink-0 accent-signal-600"
                  checked={choice[option.key]}
                  onChange={(event) => setChoice((prev) => ({ ...prev, [option.key]: event.target.checked }))}
                />
              </label>
            ))}
          </fieldset>
        ) : null}

        <div className={cn("mt-5 grid gap-2", customizing ? "grid-cols-1" : "grid-cols-2")}>
          {customizing ? (
            <button
              type="button"
              onClick={() => save(choice)}
              className="h-11 rounded-full bg-midnight-900 text-sm font-semibold text-white hover:bg-midnight-800"
            >
              Save choices
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => save({ analytics: false, marketing: false, functional: false })}
                className="h-11 rounded-full bg-midnight-900 text-sm font-semibold text-white hover:bg-midnight-800"
              >
                Reject all
              </button>
              <button
                type="button"
                onClick={() => save({ analytics: true, marketing: true, functional: true })}
                className="h-11 rounded-full bg-midnight-900 text-sm font-semibold text-white hover:bg-midnight-800"
              >
                Accept all
              </button>
            </>
          )}
        </div>
        {!customizing ? (
          <button
            type="button"
            onClick={() => setCustomizing(true)}
            className="mt-3 w-full text-center text-sm font-medium text-signal-700 hover:underline"
          >
            Choose what to allow
          </button>
        ) : null}
      </div>
    </div>
  );
}
