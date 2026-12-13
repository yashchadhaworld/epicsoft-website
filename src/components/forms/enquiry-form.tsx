"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { buttonClasses } from "@/components/ui/primitives";
import { readGaClientId, track } from "@/lib/analytics";
import { readAttribution } from "@/lib/attribution";
import { readConsent } from "@/lib/consent";
import { BUDGETS, COUNTRIES, OTHER_COUNTRY, type Option } from "@/lib/lead-options";
import { budgetBand, LIMITS, validateDetails, validateLead, type FieldErrors, type FormType, type LeadFields } from "@/lib/lead-validation";
import { cn, firstName, mailtoHref, telHref } from "@/lib/utils";

export interface FormContact {
  phone: string;
  email: string;
  responseTime: string;
}

const inputClass =
  "block w-full rounded-xl bg-white px-3.5 text-[0.9375rem] text-steel-900 ring-1 ring-inset ring-steel-300 placeholder:text-steel-400 transition-shadow hover:ring-steel-400 focus:outline-none focus:ring-2 focus:ring-signal-600";
const invalidClass = "ring-2 ring-[#D33A47] hover:ring-[#D33A47] focus:ring-[#D33A47]";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-steel-800">
      {children}
      {optional ? <span className="font-normal text-steel-500"> (optional)</span> : null}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm text-[#B4313E]">
      <Icon name="alert" className="mt-0.5 size-4" />
      {message}
    </p>
  );
}

function ChipGroup({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  errorId,
}: {
  name: string;
  legend: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  errorId: string;
}) {
  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-2 text-sm font-medium text-steel-800">
        {legend} <span className="font-normal text-steel-500">(optional)</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="relative">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span className="inline-flex h-10 cursor-pointer select-none items-center rounded-full px-3.5 text-sm text-steel-700 ring-1 ring-inset ring-steel-300 transition-colors hover:ring-steel-400 peer-checked:bg-signal-600 peer-checked:text-white peer-checked:ring-signal-600 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal-600">
              {option.label}
            </span>
          </label>
        ))}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

/** Two-segment progress bar with the step's name. */
function StepHeader({ step, title }: { step: 1 | 2; title: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-semibold text-steel-900">{title}</p>
        <p className="shrink-0 text-sm text-steel-500 tabular-nums">Step {step} of 2</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-1.5" aria-hidden="true">
        <span className="h-1 rounded-full bg-signal-600" />
        <span className={cn("h-1 rounded-full transition-colors duration-300", step === 2 ? "bg-signal-600" : "bg-steel-200")} />
      </div>
    </div>
  );
}

const EMPTY: LeadFields = {
  fullName: "",
  phoneCountry: "US",
  phoneDialCode: "",
  phoneNumber: "",
  email: "",
  service: "",
  description: "",
  company: "",
  budget: "",
  timeline: "",
  projectType: "",
  consultationMethod: "",
};

const CONTACT_FIELDS = ["fullName", "phoneNumber", "email"] as const;

const FIELD_LABELS: Record<(typeof CONTACT_FIELDS)[number], string> = {
  fullName: "Full name",
  phoneNumber: "Phone number",
  email: "Email address",
};

/**
 * Two-step enquiry form.
 * Step 1 asks only for name, phone and email and saves the enquiry straight away,
 * so the team can call back even if the visitor stops there.
 * Step 2 adds a project description, budget and company to the saved enquiry.
 * The service comes from the page the form is on; the visitor isn't asked for it.
 */
export function EnquiryForm({
  formType = "enquiry",
  services,
  defaultService = "",
  pageType = "page",
  submitLabel = "Continue",
  turnstileSiteKey = "",
  contact,
}: {
  formType?: FormType;
  services: Option[];
  defaultService?: string;
  pageType?: string;
  submitLabel?: string;
  turnstileSiteKey?: string;
  contact: FormContact;
}) {
  const id = useId();
  const fid = (name: string) => `${id}-${name}`;
  const [values, setValues] = useState<LeadFields>({ ...EMPTY, service: defaultService });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [formError, setFormError] = useState("");
  const [step, setStep] = useState<"contact" | "project" | "done">("contact");
  const [result, setResult] = useState<{ reference: string; detailsToken?: string; devMode?: boolean } | null>(null);
  const [detailsAdded, setDetailsAdded] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const startedAt = useRef<number>(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = performance.now();
    // Pre-select the visitor's country from their browser language, e.g. en-IN → India.
    const region = (navigator.language.split("-")[1] ?? "").toUpperCase();
    if (region && COUNTRIES.some((c) => c.code === region)) {
      setValues((prev) => (prev.phoneNumber ? prev : { ...prev, phoneCountry: region }));
    }
  }, []);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileRef.current) return;
    const el = turnstileRef.current;
    const w = window as unknown as { turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => void } };
    const render = () =>
      w.turnstile?.render(el, {
        sitekey: turnstileSiteKey,
        callback: (token: string) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
      });
    if (w.turnstile) {
      render();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = render;
    document.head.appendChild(script);
  }, [turnstileSiteKey]);

  // Move focus to each new step so keyboard and screen reader users follow along.
  useEffect(() => {
    if (step !== "contact") stepRef.current?.focus();
  }, [step]);

  function set<K extends keyof LeadFields>(key: K, value: LeadFields[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const check = validateLead(values as unknown as Record<string, unknown>, { formType, services: services.map((s) => s.value) });
    if (!check.ok) {
      setErrors(check.errors);
      setShowSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors({});
    setShowSummary(false);
    setFormError("");
    setStatus("submitting");

    const consent = readConsent();
    const honeypot = (event.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType,
          fullName: values.fullName,
          phoneCountry: values.phoneCountry,
          phoneDialCode: values.phoneDialCode,
          phoneNumber: values.phoneNumber,
          email: values.email,
          service: values.service,
          website: honeypot,
          elapsedMs: Math.round(performance.now() - startedAt.current),
          turnstileToken,
          pagePath: window.location.pathname,
          attribution: readAttribution(),
          consent: { analytics: Boolean(consent?.analytics), marketing: Boolean(consent?.marketing) },
          gaClientId: consent?.analytics ? readGaClientId() : "",
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok: true; reference: string; detailsToken?: string; devMode?: boolean }
        | { ok: false; errors?: FieldErrors; message?: string }
        | null;

      if (response.ok && data && data.ok) {
        setResult({ reference: data.reference, detailsToken: data.detailsToken, devMode: data.devMode });
        setStatus("idle");
        const params = { form_type: formType, service: values.service, page_type: pageType };
        track("generate_lead", params);
        if (formType === "quote") track("quote_requested", params);
        setStep(data.detailsToken ? "project" : "done");
        return;
      }
      if (response.status === 400 && data && !data.ok && data.errors) {
        setErrors(data.errors);
        setShowSummary(true);
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setStatus("error");
      setFormError(
        (data && !data.ok && data.message) ||
          (response.status === 429
            ? "You've sent several enquiries in a short time. Please wait a few minutes and try again."
            : "We couldn't send your details. Please try again in a moment."),
      );
    } catch {
      setStatus("error");
      setFormError("We couldn't reach our server. Check your connection and try again.");
    }
  }

  if (step !== "contact" && result) {
    return (
      <div ref={stepRef} tabIndex={-1} className="outline-none">
        {step === "project" && result.detailsToken ? (
          <ProjectStep
            token={result.detailsToken}
            idPrefix={id}
            name={firstName(values.fullName)}
            formType={formType}
            onDone={(added) => {
              setDetailsAdded(added);
              setStep("done");
            }}
          />
        ) : (
          <Done
            name={firstName(values.fullName)}
            reference={result.reference}
            detailsAdded={detailsAdded}
            devMode={Boolean(result.devMode)}
            responseTime={contact.responseTime}
          />
        )}
      </div>
    );
  }

  const errorList = CONTACT_FIELDS.filter((key) => errors[key]);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby={formError ? fid("form-error") : undefined}>
      <StepHeader step={1} title="Your contact details" />

      {showSummary && errorList.length > 0 ? (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-xl bg-[#FCEAEC] p-4 text-sm text-[#8F2632] outline-none ring-1 ring-[#F3C2C8]">
          <p className="font-semibold">Please check {errorList.length === 1 ? "this field" : `these ${errorList.length} fields`}:</p>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-5">
            {errorList.map((key) => (
              <li key={key}>
                <a
                  href={`#${fid(key)}`}
                  className="underline underline-offset-2"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(fid(key))?.focus();
                  }}
                >
                  {FIELD_LABELS[key]}: {errors[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div>
        <Label htmlFor={fid("fullName")}>Full name</Label>
        <input
          id={fid("fullName")}
          type="text"
          autoComplete="name"
          value={values.fullName}
          onChange={(e) => set("fullName", e.target.value)}
          maxLength={LIMITS.fullName}
          className={cn(inputClass, "h-12", errors.fullName && invalidClass)}
          aria-invalid={Boolean(errors.fullName) || undefined}
          aria-describedby={errors.fullName ? fid("fullName-error") : undefined}
          required
        />
        <FieldError id={fid("fullName-error")} message={errors.fullName} />
      </div>

      <div>
        <Label htmlFor={fid("phoneNumber")}>Phone number</Label>
        <div className="flex gap-2">
          <div className="relative w-[8.25rem] shrink-0">
            <label htmlFor={fid("phoneCountry")} className="sr-only">
              Country code
            </label>
            <select
              id={fid("phoneCountry")}
              value={values.phoneCountry}
              onChange={(e) => set("phoneCountry", e.target.value)}
              autoComplete="country"
              className={cn(inputClass, "h-12 appearance-none pr-8")}
            >
              {COUNTRIES.map((country) => (
                <option key={`${country.code}-${country.dial}`} value={country.code}>
                  {country.code} +{country.dial}
                </option>
              ))}
              <option value={OTHER_COUNTRY}>Other</option>
            </select>
            <Icon name="chevron-down" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-steel-500" />
          </div>
          {values.phoneCountry === OTHER_COUNTRY ? (
            <div className="w-20 shrink-0">
              <label htmlFor={fid("phoneDialCode")} className="sr-only">
                Country dialling code
              </label>
              <input
                id={fid("phoneDialCode")}
                type="text"
                inputMode="numeric"
                placeholder="+00"
                value={values.phoneDialCode}
                onChange={(e) => set("phoneDialCode", e.target.value)}
                className={cn(inputClass, "h-12")}
              />
            </div>
          ) : null}
          <input
            id={fid("phoneNumber")}
            type="tel"
            autoComplete="tel-national"
            inputMode="tel"
            value={values.phoneNumber}
            onChange={(e) => set("phoneNumber", e.target.value)}
            className={cn(inputClass, "h-12 min-w-0 flex-1", errors.phoneNumber && invalidClass)}
            aria-invalid={Boolean(errors.phoneNumber) || undefined}
            aria-describedby={errors.phoneNumber ? fid("phoneNumber-error") : undefined}
            required
          />
        </div>
        <FieldError id={fid("phoneNumber-error")} message={errors.phoneNumber} />
      </div>

      <div>
        <Label htmlFor={fid("email")}>Email address</Label>
        <input
          id={fid("email")}
          type="email"
          autoComplete="email"
          inputMode="email"
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
          maxLength={LIMITS.email}
          className={cn(inputClass, "h-12", errors.email && invalidClass)}
          aria-invalid={Boolean(errors.email) || undefined}
          aria-describedby={errors.email ? fid("email-error") : undefined}
          required
        />
        <FieldError id={fid("email-error")} message={errors.email} />
      </div>

      {/* Spam trap: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={fid("website")}>Leave this field empty</label>
        <input id={fid("website")} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {turnstileSiteKey ? <div ref={turnstileRef} className="min-h-[65px]" /> : null}

      {formError ? (
        <div id={fid("form-error")} role="alert" className="rounded-xl bg-[#FCEAEC] p-4 text-sm leading-relaxed text-[#8F2632] ring-1 ring-[#F3C2C8]">
          <p>{formError}</p>
          {contact.phone || contact.email ? (
            <p className="mt-1">
              You can also reach us{" "}
              {contact.phone ? (
                <>
                  on{" "}
                  <a className="font-medium underline" href={telHref(contact.phone)}>
                    {contact.phone}
                  </a>
                </>
              ) : null}
              {contact.phone && contact.email ? " or " : null}
              {contact.email ? (
                <>
                  at{" "}
                  <a className="font-medium underline" href={mailtoHref(contact.email, "Project enquiry")}>
                    {contact.email}
                  </a>
                </>
              ) : null}
              .
            </p>
          ) : null}
        </div>
      ) : null}

      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          aria-busy={status === "submitting" || undefined}
          className={buttonClasses({ size: "lg", className: "w-full" })}
        >
          {status === "submitting" ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
              Saving…
            </>
          ) : (
            submitLabel
          )}
        </button>
        <p className="mt-3 text-[0.8125rem] leading-relaxed text-steel-500">
          We save these details when you continue, so our team can call you back even if you stop here. We use them only to respond to
          your enquiry. See our{" "}
          <Link href="/privacy-policy" className="text-steel-700 underline underline-offset-2 hover:text-steel-900">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

const PROMPTS: Record<FormType, { label: string; placeholder: string }> = {
  enquiry: {
    label: "What do you want to build or improve?",
    placeholder: "For example: a booking platform for our clinics, with online payments and an admin dashboard.",
  },
  quote: {
    label: "What do you need a quote for?",
    placeholder: "Describe the software, who will use it and the main things it must do.",
  },
  consultation: {
    label: "What would you like to discuss?",
    placeholder: "A sentence or two about your idea or the problem you want to solve.",
  },
};

/** Step 2: project details added to the enquiry saved in step 1. */
export function ProjectStep({
  token,
  idPrefix,
  name,
  formType,
  onDone,
}: {
  token: string;
  idPrefix: string;
  name: string;
  formType: FormType;
  onDone: (added: boolean) => void;
}) {
  const fid = (field: string) => `${idPrefix}-project-${field}`;
  const [values, setValues] = useState({ description: "", budget: "", company: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [message, setMessage] = useState("");
  const prompt = PROMPTS[formType];

  function set(key: keyof typeof values, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "saving") return;
    const check = validateDetails(values);
    if (!check.ok) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    setMessage("");
    setStatus("saving");
    try {
      const response = await fetch("/api/leads/details", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, ...values }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; errors?: FieldErrors; message?: string } | null;
      if (response.ok && data?.ok) {
        track("lead_details_added", { form_type: formType, budget_band: budgetBand(values.budget) });
        onDone(true);
        return;
      }
      if (response.status === 400 && data?.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }
      setStatus("error");
      setMessage(data?.message ?? "We couldn't save these details.");
    } catch {
      setStatus("error");
      setMessage("We couldn't reach our server.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <StepHeader step={2} title="About your project" />

      <p className="flex gap-2.5 rounded-xl bg-[#E6F6F0] px-4 py-3 text-sm leading-relaxed text-[#0B5E49]">
        <Icon name="check" className="mt-0.5 size-4 shrink-0" strokeWidth={2.4} />
        <span>
          Thanks{name ? `, ${name}` : ""}. We have your contact details. A few lines about the project help us prepare for the call.
        </span>
      </p>

      <div>
        <Label htmlFor={fid("description")}>{prompt.label}</Label>
        <textarea
          id={fid("description")}
          rows={4}
          value={values.description}
          onChange={(e) => set("description", e.target.value)}
          maxLength={LIMITS.description}
          placeholder={prompt.placeholder}
          className={cn(inputClass, "min-h-28 resize-y py-3 leading-relaxed", errors.description && invalidClass)}
          aria-invalid={Boolean(errors.description) || undefined}
          aria-describedby={errors.description ? fid("description-error") : undefined}
        />
        <FieldError id={fid("description-error")} message={errors.description} />
      </div>

      <ChipGroup
        name={fid("budget")}
        legend="Project budget"
        options={BUDGETS}
        value={values.budget}
        onChange={(value) => set("budget", value)}
        error={errors.budget}
        errorId={fid("budget-error")}
      />

      <div>
        <Label htmlFor={fid("company")} optional>
          Company name
        </Label>
        <input
          id={fid("company")}
          type="text"
          autoComplete="organization"
          value={values.company}
          onChange={(e) => set("company", e.target.value)}
          maxLength={LIMITS.company}
          className={cn(inputClass, "h-12", errors.company && invalidClass)}
          aria-invalid={Boolean(errors.company) || undefined}
          aria-describedby={errors.company ? fid("company-error") : undefined}
        />
        <FieldError id={fid("company-error")} message={errors.company} />
      </div>

      {status === "error" ? (
        <p role="alert" className="rounded-xl bg-[#FCEAEC] p-4 text-sm leading-relaxed text-[#8F2632] ring-1 ring-[#F3C2C8]">
          {message} Your contact details are already saved, so we&apos;ll still be in touch.
        </p>
      ) : null}

      <div className="flex flex-col items-center gap-1">
        <button
          type="submit"
          disabled={status === "saving"}
          aria-busy={status === "saving" || undefined}
          className={buttonClasses({ size: "lg", className: "w-full" })}
        >
          {status === "saving" ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
              Sending…
            </>
          ) : (
            "Send project details"
          )}
        </button>
        <button
          type="button"
          onClick={() => onDone(false)}
          className="h-11 whitespace-nowrap rounded-xl px-4 text-sm font-medium text-steel-600 hover:bg-steel-50 hover:text-steel-900"
        >
          Skip this step
        </button>
      </div>
    </form>
  );
}

export function Done({
  name,
  reference,
  detailsAdded,
  devMode,
  responseTime,
}: {
  name: string;
  reference: string;
  detailsAdded: boolean;
  devMode: boolean;
  responseTime: string;
}) {
  return (
    <div role="status">
      <span className="grid size-12 place-items-center rounded-full bg-[#E6F6F0] text-[#0B7A5F]">
        <Icon name="check" className="size-6" strokeWidth={2.4} />
      </span>
      <h3 className="mt-4 text-xl font-semibold tracking-tight text-steel-900">
        Thanks{name ? `, ${name}` : ""}. Your enquiry is with our team.
      </h3>
      <p className="mt-2 leading-relaxed text-steel-600">
        Your reference is <span className="font-semibold text-steel-900">{reference}</span>. We&apos;ll review it and contact you by phone or
        email{responseTime ? ` ${responseTime}` : ""}.
      </p>
      {!detailsAdded ? <p className="mt-2 leading-relaxed text-steel-600">You can tell us about the project when we speak.</p> : null}
      {devMode ? (
        <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200">
          Development mode: no database or email provider is configured, so this enquiry was only written to the server log.
        </p>
      ) : null}
    </div>
  );
}
