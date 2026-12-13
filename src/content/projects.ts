import type { PreviewKey } from "@/components/previews/concepts";

/**
 * Concept projects: product interfaces designed by EpicSoft to show the kinds
 * of software we build. They are NOT client engagements and are always
 * labelled "Concept project". Real case studies are added in Admin → Case
 * studies once the client has approved publication.
 */

export interface ConceptProject {
  slug: string;
  title: string;
  category: string;
  preview: PreviewKey;
  summary: string;
  seo: { title: string; description: string };
  problem: string;
  overview: string[];
  features: { title: string; body: string }[];
  useCases: string[];
  stack: string[];
  services: string[];
  industries: string[];
}

export const PROJECTS: ConceptProject[] = [
  {
    slug: "ai-crm-platform",
    title: "AI-powered CRM platform",
    category: "CRM",
    preview: "crm",
    summary: "A sales CRM that tracks the pipeline, forecasts revenue and suggests the next action for each deal.",
    seo: {
      title: "AI-Powered CRM Platform (Concept Project)",
      description: "Concept CRM with pipeline analytics, revenue forecasting and AI follow-up suggestions. See the features and stack, and how we would build one for your sales team.",
    },
    problem:
      "Sales teams often run on a generic CRM bent out of shape with custom fields, plus spreadsheets for forecasting. Reps spend their time updating records instead of selling, and managers see problems after the quarter is already lost.",
    overview: [
      "This concept shows a CRM designed around one sales process rather than every possible one. Deals move through stages that match how the team actually sells, and the dashboard answers the questions a sales lead asks every Monday: what will close, what is stuck, and who needs help.",
      "An AI assistant reads activity on each deal (emails opened, proposals viewed, days since last contact) and suggests a next step. Suggestions are drafts for a person to approve, never automatic messages to customers.",
    ],
    features: [
      { title: "Pipeline built for your stages", body: "Custom stages, required fields per stage and automatic reminders when a deal stalls." },
      { title: "Revenue against target", body: "Weekly revenue compared with target, filterable by team, region and product." },
      { title: "AI next-step suggestions", body: "Follow-up drafts and risk flags based on deal activity, always reviewed by the rep." },
      { title: "Email and calendar sync", body: "Meetings and email threads attach to the right contact and deal automatically." },
      { title: "Roles and territories", body: "Reps see their own accounts; managers see their team; finance sees what it needs." },
      { title: "Mobile companion app", body: "Today's visits, deal notes and quick updates for reps in the field." },
    ],
    useCases: ["B2B sales teams with a defined sales process", "Agencies and consultancies tracking proposals", "Distributors managing dealer accounts", "SaaS companies combining sales and onboarding"],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "OpenAI or Anthropic APIs", "React Native"],
    services: ["crm-development", "ai-development", "saas-development"],
    industries: ["professional-services", "startups-saas", "finance-fintech"],
  },
  {
    slug: "logistics-management-dashboard",
    title: "Logistics management dashboard",
    category: "Logistics",
    preview: "logistics",
    summary: "One view of shipments, carriers and exceptions across a regional delivery network.",
    seo: {
      title: "Logistics Management Dashboard (Concept Project)",
      description: "Concept logistics dashboard with live shipment tracking, carrier performance and exception handling. See how we approach logistics software.",
    },
    problem:
      "Operations teams juggle carrier portals, spreadsheets and phone calls to answer a simple question: where is this shipment and will it arrive on time? Exceptions are discovered when a customer complains.",
    overview: [
      "This concept brings shipment status, carrier performance and exceptions into one dashboard. Delays surface as soon as tracking data shows them, with the affected customers and orders listed alongside.",
      "Data arrives through carrier APIs and file imports, so the system works with the partners you already use instead of asking them to change.",
    ],
    features: [
      { title: "Live shipment status", body: "Status, ETA and location for every shipment, updated from carrier feeds." },
      { title: "Exception queue", body: "Delays, failed deliveries and missing scans collected in one place with owners and deadlines." },
      { title: "Carrier scorecards", body: "On-time rates and cost per shipment by carrier and lane." },
      { title: "Route view", body: "Map of active lanes and hubs, with problem routes highlighted." },
      { title: "Customer notifications", body: "Automatic delay notices by email or WhatsApp, using templates your team controls." },
      { title: "Proof of delivery", body: "Photos and signatures from the driver app attached to each shipment." },
    ],
    useCases: ["Regional distributors", "Third-party logistics providers", "Manufacturers shipping to dealers", "eCommerce brands with several carriers"],
    stack: ["React", "Node.js", "PostgreSQL", "Redis", "Mapping APIs", "Flutter"],
    services: ["custom-software-development", "web-application-development", "mobile-app-development"],
    industries: ["logistics-supply-chain", "manufacturing", "retail-ecommerce"],
  },
  {
    slug: "hr-payroll-software",
    title: "HR and payroll management software",
    category: "HR",
    preview: "hr",
    summary: "Employee records, leave and payroll runs with an approval step before money moves.",
    seo: {
      title: "HR and Payroll Software (Concept Project)",
      description: "Concept HR and payroll system with employee records, leave management and payroll approvals. See the features and how we would build one.",
    },
    problem:
      "Growing companies often keep employee data in one tool, leave requests in email and payroll in a spreadsheet sent to an accountant. Every payroll run means re-checking the same numbers by hand.",
    overview: [
      "This concept connects employee records, time off and payroll so each run starts from data that is already correct. Payroll is prepared automatically and waits for an approver before anything is paid.",
      "Payroll rules differ by country and state, so a system like this is built around your jurisdictions and usually integrates with a licensed payroll or tax provider rather than replacing one.",
    ],
    features: [
      { title: "Employee records", body: "Contracts, roles, compensation history and documents in one profile." },
      { title: "Leave and attendance", body: "Requests, approvals and balances, with team calendars to avoid clashes." },
      { title: "Payroll preparation", body: "Gross-to-net calculation inputs prepared from records and approved timesheets." },
      { title: "Approval workflow", body: "Payroll runs need an approver; changes after approval are logged." },
      { title: "Self-service portal", body: "Employees download payslips, update details and request leave." },
      { title: "Accounting export", body: "Journal entries sent to your accounting system after each run." },
    ],
    useCases: ["Companies between 50 and 1,000 employees", "Staffing and recruitment agencies", "Multi-location retail or hospitality groups", "Outsourced HR providers"],
    stack: ["Next.js", "TypeScript", "Python", "PostgreSQL", "Payroll provider APIs"],
    services: ["custom-software-development", "erp-development", "web-application-development"],
    industries: ["professional-services", "retail-ecommerce", "manufacturing"],
  },
  {
    slug: "real-estate-management-platform",
    title: "Real estate management platform",
    category: "Real estate",
    preview: "real-estate",
    summary: "Buildings, units, leases, rent collection and maintenance in one portfolio view.",
    seo: {
      title: "Real Estate Management Platform (Concept Project)",
      description: "Concept property management platform with occupancy, rent collection, leases and work orders. See the features and the technology we would use.",
    },
    problem:
      "Property managers piece together their portfolio from accounting exports, lease folders and maintenance emails. Owners ask for occupancy and arrears figures that take a day to compile.",
    overview: [
      "This concept gives a portfolio view of occupancy, rent collected and open maintenance, with drill-down to each building, unit and lease.",
      "Tenants pay rent and log maintenance requests through a portal, and vendors update work orders from their phones, so the dashboard reflects what is happening without anyone re-typing it.",
    ],
    features: [
      { title: "Portfolio dashboard", body: "Occupancy, arrears and maintenance across every building." },
      { title: "Lease management", body: "Terms, renewals and rent reviews with reminders ahead of key dates." },
      { title: "Online rent collection", body: "Card and bank payments with automatic reconciliation." },
      { title: "Work orders", body: "Requests from tenants routed to in-house staff or approved vendors." },
      { title: "Owner reporting", body: "Monthly statements generated per owner or investor." },
      { title: "Listing syndication", body: "Vacant units published to your website and listing partners." },
    ],
    useCases: ["Residential property managers", "Commercial landlords", "Co-living and student housing operators", "Real estate investment firms"],
    stack: ["Next.js", "Laravel", "MySQL", "Stripe", "Flutter"],
    services: ["web-application-development", "custom-software-development", "saas-development"],
    industries: ["real-estate", "finance-fintech"],
  },
  {
    slug: "ecommerce-analytics-dashboard",
    title: "eCommerce analytics dashboard",
    category: "Analytics",
    preview: "ecommerce",
    summary: "Revenue, conversion and product performance across your store and marketplaces.",
    seo: {
      title: "eCommerce Analytics Dashboard (Concept Project)",
      description: "Concept eCommerce analytics dashboard combining store and marketplace sales, checkout funnel and product performance. See how we would build it.",
    },
    problem:
      "Brands selling through their own store and several marketplaces get a different report from each channel, with different definitions. Nobody trusts a single revenue number.",
    overview: [
      "This concept pulls orders, sessions and stock from each sales channel into one model with consistent definitions, then presents revenue, conversion and product performance side by side.",
      "The checkout funnel shows where buyers drop off, and product tables combine sales with stock levels so promotions don't run on items about to sell out.",
    ],
    features: [
      { title: "Unified revenue", body: "Store and marketplace sales with consistent definitions of orders, refunds and revenue." },
      { title: "Checkout funnel", body: "Drop-off from session to purchase, by device and traffic source." },
      { title: "Product performance", body: "Units, revenue and margin per product, alongside stock levels." },
      { title: "Channel comparison", body: "Fees and margin by channel, not just top-line sales." },
      { title: "Scheduled reports", body: "Weekly summaries emailed to the people who need them." },
      { title: "Alerts", body: "Notifications when conversion drops or a best-seller runs low." },
    ],
    useCases: ["Direct-to-consumer brands", "Retailers selling on marketplaces", "Wholesalers with online ordering", "Agencies reporting to eCommerce clients"],
    stack: ["Next.js", "Python", "PostgreSQL", "dbt-style data models", "Commerce platform APIs"],
    services: ["web-application-development", "ecommerce-development", "custom-software-development"],
    industries: ["retail-ecommerce", "media-entertainment"],
  },
  {
    slug: "ai-customer-support-platform",
    title: "AI customer support platform",
    category: "Customer support",
    preview: "support",
    summary: "A support inbox where AI drafts answers from your policies and order data, and people stay in control.",
    seo: {
      title: "AI Customer Support Platform (Concept Project)",
      description: "Concept AI support platform with suggested replies grounded in your policies and order data, confidence scores and human handover.",
    },
    problem:
      "Support teams answer the same questions every day while customers wait. Generic chatbots frustrate people because they can't see orders and give confident wrong answers.",
    overview: [
      "This concept shows a support inbox where AI drafts replies using your own help articles, policies and the customer's order history. Each draft lists its sources and a confidence level.",
      "Agents send, edit or hand the conversation to a person. Simple, low-risk questions can be answered automatically once you are comfortable with the quality; refunds and exceptions always go to a person.",
    ],
    features: [
      { title: "Grounded suggested replies", body: "Drafts built from your knowledge base and the customer's records, with sources shown." },
      { title: "Confidence and handover", body: "Low-confidence or sensitive conversations route straight to a person." },
      { title: "Unified inbox", body: "Email, web chat and WhatsApp conversations in one queue." },
      { title: "Order and account lookups", body: "Agents and the AI see order status without switching tools." },
      { title: "Quality review", body: "Sample AI answers each week and correct them to improve future drafts." },
      { title: "Reporting", body: "Response times, automation rate and reopened tickets by topic." },
    ],
    useCases: ["eCommerce brands with repeat questions", "SaaS companies with growing ticket volume", "Travel and hospitality operators", "Utilities and telecom customer service"],
    stack: ["Next.js", "Python", "FastAPI", "PostgreSQL with pgvector", "Anthropic or OpenAI APIs"],
    services: ["ai-development", "ai-agent-development", "business-automation"],
    industries: ["retail-ecommerce", "telecommunications", "travel-hospitality"],
  },
  {
    slug: "healthcare-appointment-system",
    title: "Healthcare appointment management system",
    category: "Healthcare",
    preview: "healthcare",
    summary: "Scheduling across providers and rooms, automated reminders and a check-in queue.",
    seo: {
      title: "Healthcare Appointment System (Concept Project)",
      description: "Concept clinic scheduling system with provider calendars, automated reminders, online booking and check-in. See the features and approach.",
    },
    problem:
      "Clinics lose time and revenue to phone-only booking, double-booked rooms and patients who forget appointments. Front desk staff spend the day on the phone instead of with patients.",
    overview: [
      "This concept handles scheduling across providers, rooms and appointment types, with online booking for patients and reminders by SMS and email.",
      "Systems that handle health information carry legal obligations, such as HIPAA in the United States. We design for those requirements and work with your compliance advisers to confirm them.",
    ],
    features: [
      { title: "Provider and room calendars", body: "Availability rules per provider, room and appointment type." },
      { title: "Online booking", body: "Patients choose a slot that fits the rules, with intake forms before the visit." },
      { title: "Reminders", body: "Automated SMS and email reminders with easy rescheduling." },
      { title: "Check-in queue", body: "Front desk sees who has arrived, who is late and who is waiting." },
      { title: "Telehealth slots", body: "Video visits scheduled alongside in-person appointments." },
      { title: "No-show tracking", body: "Patterns by appointment type and day, to adjust reminders and overbooking." },
    ],
    useCases: ["Dental and specialist clinics", "Physiotherapy and wellness centres", "Multi-site outpatient groups", "Diagnostic and imaging centres"],
    stack: ["Next.js", "Node.js", "PostgreSQL", "SMS provider APIs", "Video API"],
    services: ["custom-software-development", "web-application-development", "mobile-app-development"],
    industries: ["healthcare", "insurance"],
  },
  {
    slug: "enterprise-inventory-management",
    title: "Enterprise inventory management software",
    category: "Inventory",
    preview: "inventory",
    summary: "Stock across warehouses, reorder alerts and purchase orders in one system.",
    seo: {
      title: "Enterprise Inventory Management Software (Concept Project)",
      description: "Concept multi-warehouse inventory system with reorder alerts, purchase orders and stock movement tracking. See how we would build it.",
    },
    problem:
      "When stock lives in several warehouses and spreadsheets, teams either over-order to be safe or run out of fast-moving items. Nobody can say what stock is worth today.",
    overview: [
      "This concept tracks stock by location in real time, flags items below their reorder point and drafts purchase orders with suggested quantities based on recent demand.",
      "Barcode scanning in the warehouse keeps counts accurate, and every movement is logged so differences can be traced instead of written off.",
    ],
    features: [
      { title: "Multi-warehouse stock", body: "Quantities, locations and value by warehouse, bin and batch." },
      { title: "Reorder alerts", body: "Reorder points per item and location, with suggested order quantities." },
      { title: "Purchase orders", body: "Draft, approve and send POs; receive against them with a scanner." },
      { title: "Transfers", body: "Move stock between locations with a full audit trail." },
      { title: "Cycle counts", body: "Scheduled counts by zone, with variance reports." },
      { title: "Accounting sync", body: "Stock valuation and goods received posted to accounting." },
    ],
    useCases: ["Wholesalers and distributors", "Manufacturers with raw materials and finished goods", "Retail chains with central warehouses", "Spare-parts operations"],
    stack: ["React", ".NET or Node.js", "PostgreSQL", "Barcode scanning", "Accounting APIs"],
    services: ["erp-development", "custom-software-development", "mobile-app-development"],
    industries: ["manufacturing", "logistics-supply-chain", "retail-ecommerce", "automotive"],
  },
  {
    slug: "subscription-saas-platform",
    title: "Subscription-based SaaS platform",
    category: "SaaS",
    preview: "subscription",
    summary: "Plans, trials, invoices and revenue metrics for a multi-tenant SaaS product.",
    seo: {
      title: "Subscription SaaS Platform (Concept Project)",
      description: "Concept SaaS billing and subscription platform with plans, trials, failed-payment recovery and MRR reporting. See the architecture and features.",
    },
    problem:
      "Many SaaS products bolt billing on late. Plan changes, trials, upgrades and failed payments then become manual work for the founders, and revenue numbers don't match the payment provider.",
    overview: [
      "This concept shows the commercial core of a SaaS product: plans and pricing, trials, upgrades and downgrades, invoices and the revenue dashboard that ties it together.",
      "Billing runs through a payment provider such as Stripe, with webhooks keeping each tenant's plan and access in sync. Failed payments trigger retries and reminders before access is limited.",
    ],
    features: [
      { title: "Plans and entitlements", body: "Feature access and usage limits tied to each plan." },
      { title: "Trials and onboarding", body: "Free trials with reminders and an upgrade path inside the app." },
      { title: "Self-serve plan changes", body: "Upgrades, downgrades and seat changes with prorated invoices." },
      { title: "Failed-payment recovery", body: "Automatic retries, reminder emails and grace periods." },
      { title: "Revenue dashboard", body: "MRR, churn, trial conversion and plan mix, reconciled with the payment provider." },
      { title: "Tenant admin", body: "Support staff view and manage any customer account with full audit logging." },
    ],
    useCases: ["Founders launching a B2B SaaS product", "Companies turning an internal tool into a product", "Agencies productising a service", "Software firms moving from licences to subscriptions"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe Billing", "Redis", "AWS"],
    services: ["saas-development", "mvp-development", "web-application-development"],
    industries: ["startups-saas", "professional-services", "education-elearning"],
  },
  {
    slug: "travel-booking-system",
    title: "Travel booking management system",
    category: "Travel",
    preview: "travel",
    summary: "Packages, inventory, bookings and itineraries for a tour operator or travel agency.",
    seo: {
      title: "Travel Booking Management System (Concept Project)",
      description: "Concept travel booking system with package management, availability, payments and traveller itineraries. See the features and stack.",
    },
    problem:
      "Tour operators manage availability across hotels, transport and guides, often in spreadsheets. Overbooking and late payment chasing eat into margins.",
    overview: [
      "This concept manages packages, room and seat inventory, bookings and payments, and generates each traveller's itinerary from the booking itself.",
      "Deposits and balances are collected online with automatic reminders, and supplier availability is held for a booking until payment arrives.",
    ],
    features: [
      { title: "Package builder", body: "Combine hotels, transfers and activities into sellable packages with seasonal pricing." },
      { title: "Inventory control", body: "Allocations per supplier with holds, releases and waitlists." },
      { title: "Online payments", body: "Deposits and balances with reminders and multi-currency support." },
      { title: "Itineraries", body: "Day-by-day itineraries generated from the booking, shared by email or app." },
      { title: "Agent portal", body: "Partner agents book on behalf of travellers with commission tracking." },
      { title: "Operations view", body: "Arrivals, departures and supplier confirmations for each day." },
    ],
    useCases: ["Tour operators", "Destination management companies", "Corporate travel teams", "Boutique hotel groups"],
    stack: ["Next.js", "Django", "PostgreSQL", "Payment gateways", "Flutter"],
    services: ["web-application-development", "custom-software-development", "mobile-app-development"],
    industries: ["travel-hospitality"],
  },
  {
    slug: "workflow-automation-platform",
    title: "Business workflow automation platform",
    category: "Automation",
    preview: "workflow",
    summary: "Visual workflows that connect your systems, with approvals and a full run history.",
    seo: {
      title: "Business Workflow Automation Platform (Concept Project)",
      description: "Concept workflow automation platform connecting stores, inventory, accounting and messaging, with approvals and run history.",
    },
    problem:
      "Staff copy data between systems all day: orders into accounting, stock into spreadsheets, updates into chat. Off-the-shelf automation tools hit limits with business rules and approvals.",
    overview: [
      "This concept models a business process as a workflow: a trigger, the steps that follow, the conditions that branch and the approvals that pause it. Each run is logged so anyone can see what happened and why.",
      "Steps call your systems through their APIs. Where a decision carries risk, such as a large purchase order, the workflow waits for a person to approve it.",
    ],
    features: [
      { title: "Visual workflow editor", body: "Triggers, actions, conditions and approvals laid out as a flow." },
      { title: "Approvals", body: "Steps that wait for the right person, with reminders and escalation." },
      { title: "Connectors", body: "Integrations with your store, inventory, accounting, CRM and messaging tools." },
      { title: "Run history", body: "Every run recorded with inputs, outputs and timing." },
      { title: "Retries and alerts", body: "Failed steps retry automatically and alert the owner if they keep failing." },
      { title: "AI steps", body: "Optional steps that classify, summarise or extract data from documents and emails." },
    ],
    useCases: ["Operations teams with repetitive cross-system tasks", "Finance teams automating order-to-cash", "Distributors processing orders from several channels", "Service businesses automating client onboarding"],
    stack: ["React", "Node.js", "PostgreSQL", "Queue workers", "Third-party APIs"],
    services: ["business-automation", "ai-agent-development", "digital-transformation"],
    industries: ["manufacturing", "retail-ecommerce", "professional-services"],
  },
  {
    slug: "ai-document-management-system",
    title: "AI-powered document management system",
    category: "Documents",
    preview: "documents",
    summary: "AI reads invoices and forms, extracts the fields and sends uncertain ones to a person.",
    seo: {
      title: "AI Document Management System (Concept Project)",
      description: "Concept AI document processing system that extracts invoice and form data with confidence scores and human review. See how we would build it.",
    },
    problem:
      "Finance and operations teams key in data from invoices, purchase orders and forms by hand. It is slow, error-prone and the work grows with the business.",
    overview: [
      "This concept reads incoming documents, extracts the fields you need and shows a confidence score for each one. High-confidence documents flow straight through; anything uncertain waits in a review queue.",
      "Approved data is posted to your accounting or ERP system, and the original document is stored and searchable alongside it.",
    ],
    features: [
      { title: "Field extraction", body: "Vendor, dates, totals, line items and references from invoices and forms." },
      { title: "Confidence scores", body: "Each field scored; low-confidence fields highlighted on the document." },
      { title: "Review queue", body: "People check and correct only what needs it." },
      { title: "Validation rules", body: "Matches against purchase orders, vendor records and totals." },
      { title: "Search", body: "Full-text and field search across every processed document." },
      { title: "System export", body: "Approved data posted to accounting or ERP with the source file attached." },
    ],
    useCases: ["Accounts payable teams", "Logistics companies handling delivery paperwork", "Insurers processing claim forms", "Professional firms managing client documents"],
    stack: ["Python", "FastAPI", "PostgreSQL", "Document AI and LLM APIs", "Object storage"],
    services: ["ai-development", "business-automation", "custom-software-development"],
    industries: ["finance-fintech", "insurance", "logistics-supply-chain", "professional-services"],
  },
];

export function projectBySlug(slug: string): ConceptProject | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
