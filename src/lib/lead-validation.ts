/**
 * Enquiry validation, shared by the browser (instant feedback) and the API
 * (authoritative). The first step needs only what is required to call back:
 * name, phone and email. Project details arrive in the optional second step.
 */
import { BUDGETS, CONSULTATION_METHODS, COUNTRIES, OTHER_COUNTRY, PROJECT_TYPES, TIMELINES } from "./lead-options";

export type FormType = "enquiry" | "quote" | "consultation";

export interface LeadFields {
  fullName: string;
  phoneCountry: string;
  phoneDialCode: string;
  phoneNumber: string;
  email: string;
  service: string;
  description: string;
  company: string;
  budget: string;
  timeline: string;
  projectType: string;
  consultationMethod: string;
}

export interface NormalizedLead {
  formType: FormType;
  fullName: string;
  email: string;
  /** E.164, e.g. +16095550100 */
  phone: string;
  phoneCountry: string;
  /** Set from the page the visitor enquired on (for example a service landing page); not asked for. */
  service: string | null;
  description: string | null;
  company: string | null;
  budget: string | null;
  timeline: string | null;
  projectType: string | null;
  consultationMethod: string | null;
}

export type FieldErrors = Partial<Record<keyof LeadFields, string>>;

export const LIMITS = {
  fullName: 100,
  email: 254,
  description: 2000,
  descriptionMin: 10,
  company: 120,
};

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const URL_LIKE = /(https?:\/\/|www\.)/i;
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function str(value: unknown, max = 5000): string {
  return typeof value === "string" ? value.replace(CONTROL, "").trim().slice(0, max) : "";
}

const inOptions = (options: { value: string }[], value: string) => options.some((option) => option.value === value);

function descriptionError(description: string): string | undefined {
  if (!description) return undefined;
  if (description.length < LIMITS.descriptionMin) return "Tell us a little more about your project (at least 10 characters).";
  if (description.length > LIMITS.description) return `Keep the description under ${LIMITS.description} characters.`;
  if ((description.match(/https?:\/\//gi) ?? []).length > 3) return "Please include no more than three links.";
  return undefined;
}

/**
 * Builds an E.164 number from a country (or a typed dial code) and a national number.
 * A number typed in international format (+44 7700 900123 or 0044 …) keeps the country code it was typed with.
 */
export function normalizePhone(country: string, dialCode: string, number: string): string | null {
  const typed = number.trim();
  let digits = typed.replace(/\D/g, "");
  if (typed.startsWith("+") || /^00[1-9]/.test(typed)) {
    if (typed.startsWith("00")) digits = digits.slice(2);
    return digits.length >= 8 && digits.length <= 15 && !digits.startsWith("0") ? `+${digits}` : null;
  }
  const dial = (country === OTHER_COUNTRY ? dialCode : (COUNTRIES.find((c) => c.code === country)?.dial ?? "")).replace(/\D/g, "");
  if (!dial || dial.length > 4) return null;
  // Drop a leading trunk zero (e.g. 07700 900123 in the UK).
  let national = digits.replace(/^0+/, "");
  // Drop a country code typed without "+" (e.g. 91 98765 43210 with India selected). Numbers of ten digits
  // or fewer are kept as typed, because many national numbers begin with the same digits as their country
  // code (Indian mobiles such as 91234 56789).
  if (national.length > 10 && national.startsWith(dial) && national.length - dial.length >= 8) national = national.slice(dial.length);
  const total = dial.length + national.length;
  if (national.length < 6 || total > 15) return null;
  return `+${dial}${national}`;
}

export function validateLead(
  raw: Record<string, unknown>,
  options: { formType: FormType; services: string[] },
): { ok: true; value: NormalizedLead } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const fullName = str(raw.fullName, 300).replace(/\s+/g, " ");
  const email = str(raw.email, 400).toLowerCase();
  const phoneCountry = str(raw.phoneCountry, 10).toUpperCase();
  const phoneDialCode = str(raw.phoneDialCode, 8);
  const phoneNumber = str(raw.phoneNumber, 40);
  const service = str(raw.service, 80);
  const description = str(raw.description, LIMITS.description + 500);
  const company = str(raw.company, 300);
  const budget = str(raw.budget, 40);
  const timeline = str(raw.timeline, 40);
  const projectType = str(raw.projectType, 40);
  const consultationMethod = str(raw.consultationMethod, 40);

  if (fullName.length < 2) errors.fullName = "Enter your full name.";
  else if (fullName.length > LIMITS.fullName) errors.fullName = `Keep your name under ${LIMITS.fullName} characters.`;
  else if (URL_LIKE.test(fullName) || /[<>]/.test(fullName)) errors.fullName = "Enter your name without links or symbols.";

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > LIMITS.email || !EMAIL.test(email)) errors.email = "Enter a valid email address, like name@company.com.";

  const phone = phoneNumber ? normalizePhone(phoneCountry, phoneDialCode, phoneNumber) : null;
  if (!phoneNumber) errors.phoneNumber = "Enter your phone number.";
  else if (!phone) errors.phoneNumber = "Enter a valid phone number, including the area code.";

  // The service comes from the page, not from a field the visitor can correct, so an unknown value is dropped.
  const knownService = service && options.services.includes(service) ? service : null;

  const descError = descriptionError(description);
  if (descError) errors.description = descError;

  if (company.length > LIMITS.company) errors.company = `Keep the company name under ${LIMITS.company} characters.`;
  if (budget && !inOptions(BUDGETS, budget)) errors.budget = "Choose a budget range from the list.";
  if (timeline && !inOptions(TIMELINES, timeline)) errors.timeline = "Choose a timeline from the list.";
  if (projectType && !inOptions(PROJECT_TYPES, projectType)) errors.projectType = "Choose one of the options.";
  if (consultationMethod && !inOptions(CONSULTATION_METHODS, consultationMethod)) errors.consultationMethod = "Choose one of the options.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    value: {
      formType: options.formType,
      fullName,
      email,
      phone: phone as string,
      phoneCountry: phoneCountry || OTHER_COUNTRY,
      service: knownService,
      description: description || null,
      company: company || null,
      budget: budget || null,
      timeline: timeline || null,
      projectType: projectType || null,
      consultationMethod: consultationMethod || null,
    },
  };
}

export interface DetailsInput {
  description: string | null;
  company: string | null;
  budget: string | null;
  timeline: string | null;
  projectType: string | null;
  consultationMethod: string | null;
}

/** Step two: project details added to a saved enquiry. All fields optional, at least one required. */
export function validateDetails(raw: Record<string, unknown>): { ok: true; value: DetailsInput } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const description = str(raw.description, LIMITS.description + 500);
  const company = str(raw.company, 300);
  const budget = str(raw.budget, 40);
  const timeline = str(raw.timeline, 40);
  const projectType = str(raw.projectType, 40);
  const consultationMethod = str(raw.consultationMethod, 40);
  const descError = descriptionError(description);
  if (descError) errors.description = descError;
  if (company.length > LIMITS.company) errors.company = `Keep the company name under ${LIMITS.company} characters.`;
  if (budget && !inOptions(BUDGETS, budget)) errors.budget = "Choose a budget range from the list.";
  if (timeline && !inOptions(TIMELINES, timeline)) errors.timeline = "Choose a timeline from the list.";
  if (projectType && !inOptions(PROJECT_TYPES, projectType)) errors.projectType = "Choose one of the options.";
  if (consultationMethod && !inOptions(CONSULTATION_METHODS, consultationMethod)) errors.consultationMethod = "Choose one of the options.";
  if (!description && !company && !budget && !timeline && !projectType && !consultationMethod) {
    errors.description = "Add a short description, a budget or your company name, or skip this step.";
  }
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    value: {
      description: description || null,
      company: company || null,
      budget: budget || null,
      timeline: timeline || null,
      projectType: projectType || null,
      consultationMethod: consultationMethod || null,
    },
  };
}

/** Budget bands for analytics: coarse and non-personal. */
export function budgetBand(budget: string | null | undefined): string | undefined {
  if (!budget) return undefined;
  if (budget === "need-estimate") return "unknown";
  if (budget === "under-2500" || budget === "2500-5000") return "small";
  if (budget === "5000-10000" || budget === "10000-25000") return "medium";
  return "large";
}
