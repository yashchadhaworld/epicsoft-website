export type EngagementKey = "fixed-price" | "dedicated-team" | "hourly" | "maintenance" | "mvp" | "enterprise";

export interface EngagementModel {
  key: EngagementKey;
  name: string;
  bestFor: string;
  billing: string;
  includes: string[];
}

/** The pricing message required by the brief. Shown wherever pricing is discussed. */
export const PRICING_MESSAGE =
  "Every software project is different. Pricing depends on the features, complexity, integrations, technical requirements and development timeline. Contact our team for a customized estimate.";

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    key: "fixed-price",
    name: "Fixed-price development",
    bestFor: "Projects with a clear, stable scope, such as a defined portal, integration or rebuild.",
    billing: "An agreed price for an agreed scope, invoiced against milestones.",
    includes: ["Written scope and acceptance criteria", "Milestone plan", "Change requests priced before they start"],
  },
  {
    key: "dedicated-team",
    name: "Dedicated development team",
    bestFor: "Ongoing product work where priorities change and you want consistent people.",
    billing: "A monthly fee per team member, for the team size you choose.",
    includes: ["Developers who work only on your product", "Your backlog and your tools", "Scale the team up or down with notice"],
  },
  {
    key: "hourly",
    name: "Hourly development",
    bestFor: "Smaller changes, investigations, audits and work that is hard to scope in advance.",
    billing: "Time spent, billed at an agreed hourly rate with regular timesheets.",
    includes: ["Estimates before larger tasks", "Detailed timesheets", "No minimum project size"],
  },
  {
    key: "maintenance",
    name: "Monthly maintenance",
    bestFor: "Live software that needs monitoring, fixes, updates and small improvements.",
    billing: "A monthly plan sized to the hours and response times you need.",
    includes: ["Monitoring and backups", "Security and dependency updates", "A set number of improvement hours"],
  },
  {
    key: "mvp",
    name: "MVP development",
    bestFor: "Founders and teams testing a new product idea with real users.",
    billing: "A fixed scope for the first release, priced after a short planning phase.",
    includes: ["Feature prioritisation workshop", "Design and build of the first release", "Launch and analytics setup"],
  },
  {
    key: "enterprise",
    name: "Enterprise development",
    bestFor: "Larger organisations with security reviews, integrations and several stakeholders.",
    billing: "Phased statements of work, usually discovery first, then delivery phases.",
    includes: ["Architecture and security documentation", "Integration with existing systems", "Formal acceptance and handover"],
  },
];

export function engagementByKey(key: EngagementKey): EngagementModel {
  const model = ENGAGEMENT_MODELS.find((item) => item.key === key);
  if (!model) throw new Error(`Unknown engagement model: ${key}`);
  return model;
}
