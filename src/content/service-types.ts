import type { PreviewKey } from "@/components/previews/concepts";
import type { EngagementKey } from "./engagement";
import type { TechGroupKey } from "./technologies";

export interface Item {
  title: string;
  body: string;
}

export type CommitmentKey = "CLIENT_OWNS_IP" | "NDA_ON_REQUEST" | "WRITTEN_PROPOSAL" | "FREE_CONSULTATION" | "REPO_AND_STAGING_ACCESS";

interface SectionBase {
  id: string;
  heading: string;
  /** Only show the section when this commitment is enabled in business.ts. */
  requires?: CommitmentKey;
}

export type DetailSection =
  | (SectionBase & {
      kind: "diagram";
      diagram: "multi-tenant" | "agent-loop" | "integration";
      hub?: string;
      paragraphs: string[];
      bullets?: string[];
    })
  | (SectionBase & { kind: "options"; intro?: string; options: { title: string; body: string; items: string[] }[] })
  | (SectionBase & { kind: "list"; intro?: string; items: Item[] })
  | (SectionBase & { kind: "split"; paragraphs: string[]; bullets?: string[] });

export interface ServiceContent {
  slug: string;
  seo: { title: string; description: string };
  hero: { headline: string; subheadline: string; points: string[] };
  preview: PreviewKey | "mobile";
  previewCaption: string;
  intro: { heading: string; paragraphs: string[] };
  capabilities: { heading: string; intro?: string; items: Item[] };
  audience: { heading: string; items: Item[] };
  features?: { heading: string; intro?: string; items: string[] };
  sections?: DetailSection[];
  /** One note per process stage, tailored to the service. */
  processNotes: string[];
  tech: TechGroupKey[];
  engagement: EngagementKey[];
  pricingFactors: string[];
  faqs: { q: string; a: string; requires?: CommitmentKey }[];
  related: string[];
}
