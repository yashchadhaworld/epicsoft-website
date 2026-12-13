/** Options shared by the enquiry forms (client) and the API validation (server). */

export interface Option {
  value: string;
  label: string;
}

/** Customer budget preferences from the brief. These are not advertised prices. */
export const BUDGETS: Option[] = [
  { value: "under-2500", label: "Below $2,500" },
  { value: "2500-5000", label: "$2,500–$5,000" },
  { value: "5000-10000", label: "$5,000–$10,000" },
  { value: "10000-25000", label: "$10,000–$25,000" },
  { value: "25000-50000", label: "$25,000–$50,000" },
  { value: "over-50000", label: "Above $50,000" },
  { value: "need-estimate", label: "Need an estimate" },
];

export const TIMELINES: Option[] = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-3-months", label: "Within 1–3 months" },
  { value: "3-6-months", label: "In 3–6 months" },
  { value: "6-plus-months", label: "In 6 months or later" },
  { value: "exploring", label: "Just exploring options" },
];

export const PROJECT_TYPES: Option[] = [
  { value: "new", label: "New software" },
  { value: "existing", label: "Improving existing software" },
];

export const CONSULTATION_METHODS: Option[] = [
  { value: "video", label: "Video call" },
  { value: "phone", label: "Phone call" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
];

export const LEAD_STATUSES: Option[] = [
  { value: "new", label: "New enquiry" },
  { value: "contacted", label: "Contacted" },
  { value: "consultation_scheduled", label: "Consultation scheduled" },
  { value: "qualified", label: "Qualified lead" },
  { value: "proposal_sent", label: "Proposal sent" },
  { value: "negotiation", label: "Negotiation" },
  { value: "converted", label: "Converted" },
  { value: "closed", label: "Closed" },
];

export const LEAD_CHANNELS: Option[] = [
  { value: "web_form", label: "Website form" },
  { value: "phone", label: "Phone call" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "referral", label: "Referral" },
  { value: "other", label: "Other" },
];

export interface Country {
  code: string;
  dial: string;
  name: string;
}

/** Dialling codes for the phone field. "Other" lets visitors type any code. */
export const COUNTRIES: Country[] = [
  { code: "US", dial: "1", name: "United States" },
  { code: "IN", dial: "91", name: "India" },
  { code: "CA", dial: "1", name: "Canada" },
  { code: "GB", dial: "44", name: "United Kingdom" },
  { code: "AU", dial: "61", name: "Australia" },
  { code: "AE", dial: "971", name: "United Arab Emirates" },
  { code: "SA", dial: "966", name: "Saudi Arabia" },
  { code: "QA", dial: "974", name: "Qatar" },
  { code: "SG", dial: "65", name: "Singapore" },
  { code: "MY", dial: "60", name: "Malaysia" },
  { code: "NZ", dial: "64", name: "New Zealand" },
  { code: "IE", dial: "353", name: "Ireland" },
  { code: "DE", dial: "49", name: "Germany" },
  { code: "FR", dial: "33", name: "France" },
  { code: "NL", dial: "31", name: "Netherlands" },
  { code: "BE", dial: "32", name: "Belgium" },
  { code: "CH", dial: "41", name: "Switzerland" },
  { code: "SE", dial: "46", name: "Sweden" },
  { code: "NO", dial: "47", name: "Norway" },
  { code: "DK", dial: "45", name: "Denmark" },
  { code: "ES", dial: "34", name: "Spain" },
  { code: "IT", dial: "39", name: "Italy" },
  { code: "PT", dial: "351", name: "Portugal" },
  { code: "PL", dial: "48", name: "Poland" },
  { code: "IL", dial: "972", name: "Israel" },
  { code: "ZA", dial: "27", name: "South Africa" },
  { code: "NG", dial: "234", name: "Nigeria" },
  { code: "KE", dial: "254", name: "Kenya" },
  { code: "EG", dial: "20", name: "Egypt" },
  { code: "BR", dial: "55", name: "Brazil" },
  { code: "MX", dial: "52", name: "Mexico" },
  { code: "JP", dial: "81", name: "Japan" },
  { code: "KR", dial: "82", name: "South Korea" },
  { code: "HK", dial: "852", name: "Hong Kong" },
  { code: "ID", dial: "62", name: "Indonesia" },
  { code: "PH", dial: "63", name: "Philippines" },
  { code: "TH", dial: "66", name: "Thailand" },
  { code: "VN", dial: "84", name: "Vietnam" },
  { code: "BD", dial: "880", name: "Bangladesh" },
  { code: "PK", dial: "92", name: "Pakistan" },
  { code: "LK", dial: "94", name: "Sri Lanka" },
  { code: "NP", dial: "977", name: "Nepal" },
];

export const OTHER_COUNTRY = "OTHER";

export function labelFor(options: Option[], value: string | null | undefined): string {
  if (!value) return "";
  return options.find((option) => option.value === value)?.label ?? value;
}
