export interface ProcessStage {
  number: string;
  key: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
}

/** The six-stage development process from the brief. */
export const PROCESS: ProcessStage[] = [
  {
    number: "01",
    key: "discovery",
    title: "Discovery & Consultation",
    summary: "Understand your requirements, business objectives and target users.",
    detail:
      "We start with a conversation about what you want to achieve, who will use the software and what is in place today. We ask about constraints early: budget, deadlines, compliance, existing systems.",
    deliverables: ["Requirements summary", "Open questions and risks", "Recommended next step"],
  },
  {
    number: "02",
    key: "strategy",
    title: "Product Strategy & Planning",
    summary: "Define features, technical architecture, scope, milestones and estimated costs.",
    detail:
      "We turn the requirements into a prioritised feature list, choose the architecture and technology, and split the work into milestones. You receive a written proposal with scope, timeline and cost before any build work starts.",
    deliverables: ["Feature map and release plan", "Architecture outline", "Proposal with milestones and estimate"],
  },
  {
    number: "03",
    key: "design",
    title: "UI/UX Design",
    summary: "Create user journeys, wireframes and interactive product designs.",
    detail:
      "We map how each type of user moves through the product, sketch the key screens as wireframes, then produce clickable designs you can review with your team or test with customers.",
    deliverables: ["User journeys", "Wireframes", "Clickable prototype and design system"],
  },
  {
    number: "04",
    key: "development",
    title: "Software Development",
    summary: "Build the frontend, backend, database and required integrations.",
    detail:
      "We build in short iterations and show working software at regular demos. You get access to the code repository and a staging environment, so progress is visible rather than reported.",
    deliverables: ["Working software each iteration", "Code repository access", "Staging environment"],
  },
  {
    number: "05",
    key: "testing",
    title: "Testing & Quality Assurance",
    summary: "Perform functional, usability, performance and appropriate security testing.",
    detail:
      "Testing runs alongside development, not only at the end. We combine automated tests with manual checks on real devices, and agree the security and performance testing your product needs.",
    deliverables: ["Test plan and results", "Automated test suite", "Issue log with fixes"],
  },
  {
    number: "06",
    key: "deployment",
    title: "Deployment & Ongoing Support",
    summary: "Launch the product and provide maintenance according to the agreed scope.",
    detail:
      "We prepare the production environment, migrate data where needed and launch. After launch we monitor, fix issues and keep dependencies current under the support plan you choose.",
    deliverables: ["Production launch", "Monitoring and backups", "Handover documentation"],
  },
];
