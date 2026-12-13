/**
 * Admin-managed content collections. Stored in the cms_items table.
 * Collections with `requiresVerification` only appear on the live site when an
 * item is both published AND marked verified by staff, so no unconfirmed
 * testimonial, logo, statistic or credential can be shown.
 */

export type FieldType = "text" | "textarea" | "markdown" | "url" | "date";

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  max?: number;
  help?: string;
}

export type AdminRole = "admin" | "sales" | "editor";

export interface CollectionDef {
  key: string;
  label: string;
  singular: string;
  description: string;
  requiresVerification: boolean;
  hasSlug: boolean;
  titleField: string;
  fields: FieldDef[];
}

const permission: FieldDef = {
  name: "permission",
  label: "Permission record",
  type: "text",
  max: 300,
  help: "How and when publication was approved, e.g. “Email from J. Smith, 4 March 2027”. Not shown publicly.",
};

export const COLLECTIONS: CollectionDef[] = [
  {
    key: "testimonials",
    label: "Testimonials",
    singular: "testimonial",
    description: "Quotes from real clients. Only published and verified testimonials appear on the live site.",
    requiresVerification: true,
    hasSlug: false,
    titleField: "personName",
    fields: [
      { name: "quote", label: "Quote", type: "textarea", required: true, max: 700 },
      { name: "personName", label: "Name", type: "text", required: true, max: 100 },
      { name: "personRole", label: "Role", type: "text", max: 100 },
      { name: "company", label: "Company", type: "text", max: 120 },
      { name: "sourceUrl", label: "Original source link", type: "url", help: "Where the review was first published, if anywhere (e.g. Clutch or Google)." },
      permission,
    ],
  },
  {
    key: "client-logos",
    label: "Client logos",
    singular: "client logo",
    description: "Logos of clients who have agreed to be named. Shown only when published and verified.",
    requiresVerification: true,
    hasSlug: false,
    titleField: "name",
    fields: [
      { name: "name", label: "Client name", type: "text", required: true, max: 120 },
      { name: "logoUrl", label: "Logo image URL", type: "url", required: true, help: "SVG or transparent PNG, ideally on your own domain." },
      { name: "website", label: "Client website", type: "url" },
      permission,
    ],
  },
  {
    key: "case-studies",
    label: "Case studies",
    singular: "case study",
    description: "Real client projects. Shown on Our Work as client work, separate from concept projects.",
    requiresVerification: true,
    hasSlug: true,
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 140 },
      { name: "client", label: "Client name", type: "text", required: true, max: 120 },
      { name: "industry", label: "Industry", type: "text", max: 80 },
      { name: "summary", label: "Summary", type: "textarea", required: true, max: 400 },
      { name: "challenge", label: "Challenge", type: "markdown" },
      { name: "solution", label: "What we built", type: "markdown" },
      { name: "results", label: "Results (only verifiable figures)", type: "markdown" },
      { name: "services", label: "Services (comma-separated)", type: "text", max: 300 },
      { name: "technologies", label: "Technologies (comma-separated)", type: "text", max: 300 },
      { name: "coverImageUrl", label: "Cover image URL", type: "url" },
      permission,
    ],
  },
  {
    key: "team-members",
    label: "Team members",
    singular: "team member",
    description: "People shown on the About page.",
    requiresVerification: true,
    hasSlug: false,
    titleField: "name",
    fields: [
      { name: "name", label: "Name", type: "text", required: true, max: 100 },
      { name: "role", label: "Role", type: "text", required: true, max: 100 },
      { name: "bio", label: "Short bio", type: "textarea", max: 400 },
      { name: "photoUrl", label: "Photo URL", type: "url" },
      { name: "linkedinUrl", label: "LinkedIn profile", type: "url" },
    ],
  },
  {
    key: "certifications",
    label: "Certifications",
    singular: "certification",
    description: "Company or team certifications that can be verified by a credential link.",
    requiresVerification: true,
    hasSlug: false,
    titleField: "name",
    fields: [
      { name: "name", label: "Certification", type: "text", required: true, max: 140 },
      { name: "issuer", label: "Issued by", type: "text", required: true, max: 120 },
      { name: "credentialUrl", label: "Verification link", type: "url" },
      { name: "year", label: "Year", type: "text", max: 10 },
    ],
  },
  {
    key: "partnerships",
    label: "Technology partnerships",
    singular: "partnership",
    description: "Formal partner programs only. Using a technology is not a partnership.",
    requiresVerification: true,
    hasSlug: false,
    titleField: "partner",
    fields: [
      { name: "partner", label: "Partner", type: "text", required: true, max: 120 },
      { name: "program", label: "Program or tier", type: "text", required: true, max: 140 },
      { name: "verificationUrl", label: "Partner directory link", type: "url" },
    ],
  },
  {
    key: "company-facts",
    label: "Company facts",
    singular: "company fact",
    description: "Figures such as founding year or projects delivered. Shown only when verified.",
    requiresVerification: true,
    hasSlug: false,
    titleField: "label",
    fields: [
      { name: "label", label: "Label", type: "text", required: true, max: 60, help: "e.g. “Founded”" },
      { name: "value", label: "Value", type: "text", required: true, max: 40, help: "e.g. “2019”" },
      { name: "source", label: "Evidence", type: "text", max: 300, help: "How this can be verified. Not shown publicly." },
    ],
  },
  {
    key: "blog-posts",
    label: "Blog posts",
    singular: "blog post",
    description: "Articles for the Resources section, written in Markdown.",
    requiresVerification: false,
    hasSlug: true,
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 140 },
      { name: "excerpt", label: "Excerpt", type: "textarea", required: true, max: 300 },
      { name: "body", label: "Body (Markdown)", type: "markdown", required: true },
      { name: "category", label: "Category", type: "text", max: 60 },
      { name: "author", label: "Author", type: "text", max: 100 },
      { name: "metaTitle", label: "SEO title", type: "text", max: 70 },
      { name: "metaDescription", label: "Meta description", type: "textarea", max: 170 },
      { name: "publishedAt", label: "Publish date", type: "date" },
    ],
  },
];

export function collectionByKey(key: string): CollectionDef | undefined {
  return COLLECTIONS.find((collection) => collection.key === key);
}
