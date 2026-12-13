import { PRICING_MESSAGE } from "./engagement";
import type { ServiceContent } from "./service-types";

export const SAAS_SERVICES: ServiceContent[] = [
  /* ── SaaS Development (primary Google Ads landing page) ─────────────── */
  {
    slug: "saas-development",
    seo: {
      title: "SaaS Development Company for Startups & Businesses",
      description:
        "Custom SaaS development services: multi-tenant architecture, subscriptions and billing, admin dashboards and MVPs. Tell us your SaaS idea and get a tailored plan.",
    },
    hero: {
      headline: "Have a SaaS Idea? We'll Help You Build It.",
      subheadline:
        "End-to-end SaaS product development for startups, entrepreneurs and established businesses — from initial concept to deployment and ongoing support.",
      points: [
        "Multi-tenant architecture, subscriptions and billing designed in from the first release",
        "Start with a focused MVP and grow it into a full platform without a rewrite",
        "Fixed-price MVPs or a dedicated product team, depending on your stage",
      ],
    },
    preview: "subscription",
    previewCaption: "a subscription SaaS revenue dashboard with plans, MRR and invoices",
    intro: {
      heading: "SaaS products engineered to grow with your customers",
      paragraphs: [
        "A SaaS product is two things at once: the feature your customers pay for, and the commercial machinery underneath it. Accounts and teams, plans and invoices, permissions, onboarding, support tools and the metrics that tell you whether the business is working. We build both, so you can focus on the market.",
        "We start by agreeing what the first paying customer must be able to do, then design the architecture so that adding the hundredth customer, a second plan or an enterprise single sign-on requirement doesn't mean starting again.",
      ],
    },
    capabilities: {
      heading: "What we build",
      intro: "Every SaaS engagement draws on the same set of capabilities. Most projects need several of them.",
      items: [
        { title: "Custom SaaS platform development", body: "The complete product: customer-facing app, admin back office, APIs and the infrastructure to run it." },
        { title: "SaaS product architecture", body: "Tenancy model, data design, service boundaries and hosting plan, documented so your team can reason about it." },
        { title: "Multi-tenant SaaS applications", body: "One application serving many customer organisations, with data isolation enforced in the database." },
        { title: "Subscription management systems", body: "Plans, trials, upgrades, downgrades, seats, coupons and usage limits tied to what each customer can do." },
        { title: "SaaS MVP development", body: "A focused first release that proves demand and gives you something to sell, without shortcuts you'll pay for later." },
        { title: "SaaS dashboard development", body: "Customer analytics, admin dashboards and reporting built on clean, well-modelled data." },
        { title: "Payment gateway integration", body: "Stripe, Razorpay, PayPal and other providers for subscriptions, one-off charges, invoices and payouts." },
        { title: "SaaS modernization", body: "Moving a single-tenant or on-premise product to a multi-tenant cloud platform, in planned stages." },
        { title: "White-label SaaS platforms", body: "Per-customer branding, custom domains and configurable features for resellers and partners." },
        { title: "SaaS maintenance and scaling", body: "Monitoring, performance work, security updates and new features after launch." },
      ],
    },
    audience: {
      heading: "Who we build SaaS for",
      items: [
        { title: "Founders with a product idea", body: "You know the problem and the customer. You need a technical team to turn it into a product people can sign up for and pay for." },
        { title: "Businesses productising a tool or service", body: "An internal system or a service you deliver by hand could be sold to others as a subscription." },
        { title: "Software companies moving to SaaS", body: "You sell licences or host separate copies for each client and want one cloud platform with recurring revenue." },
        { title: "Agencies and resellers", body: "You need a white-label platform your clients can use under their own brand." },
      ],
    },
    features: {
      heading: "Features most SaaS products need",
      intro: "Not every product needs all of these on day one. We help you decide what belongs in the first release.",
      items: [
        "Sign-up, onboarding and team invitations",
        "Roles and permissions per workspace",
        "Single sign-on (Google, Microsoft, SAML) for business customers",
        "Plans, trials, coupons and usage limits",
        "Self-serve billing portal and invoices",
        "Super-admin back office for your team",
        "Audit logs of who changed what",
        "Email and in-app notifications",
        "Usage analytics and product metrics",
        "Public API, webhooks and integrations",
        "Data import and export",
        "Multi-currency and localisation",
      ],
    },
    sections: [
      {
        id: "mvp-options",
        kind: "options",
        heading: "MVP development options",
        intro: "Three common starting points. We'll recommend one after understanding your goals, budget and how much is already validated.",
        options: [
          {
            title: "Clickable prototype",
            body: "For testing the idea with customers or investors before writing production code.",
            items: ["User research and key journeys", "Interactive prototype of the main screens", "Feedback sessions and a prioritised feature list"],
          },
          {
            title: "Core MVP",
            body: "The smallest product customers can use and pay for, built on production-ready foundations.",
            items: ["Sign-up, accounts and roles", "The one workflow that delivers the value", "Subscription billing and a basic admin view"],
          },
          {
            title: "Launch-ready MVP",
            body: "For markets where buyers expect polish, security answers and support tooling at launch.",
            items: ["Everything in the core MVP", "Onboarding, notifications and analytics", "Back-office tools, audit logs and security review"],
          },
        ],
      },
      {
        id: "multi-tenant",
        kind: "diagram",
        diagram: "multi-tenant",
        heading: "Multi-tenant architecture, explained",
        paragraphs: [
          "In a multi-tenant SaaS product, every customer organisation (a tenant) uses the same application, but must only ever see its own data. Getting this wrong is the most expensive mistake a SaaS product can make, so we decide the model early and enforce it at the database level, not just in the interface.",
          "For most B2B products a shared database with row-level security is the right balance of cost and isolation. Where customers require it, we use a separate schema or database per tenant, or a hybrid where larger customers get dedicated resources.",
        ],
        bullets: [
          "Tenant context resolved on every request and checked by the database",
          "Per-tenant configuration, branding and feature flags",
          "Background jobs, file storage and caches that respect tenant boundaries",
          "Tests that try to read across tenants, run on every change",
        ],
      },
      {
        id: "billing",
        kind: "list",
        heading: "Subscription and billing integrations",
        intro: "Billing is where a SaaS business meets its customers' finance teams. We integrate established payment providers rather than handling card data ourselves.",
        items: [
          { title: "Stripe, Razorpay and PayPal", body: "Subscriptions, one-off payments and invoices, chosen for the countries and currencies you sell in." },
          { title: "Plans and entitlements", body: "Each plan unlocks specific features and limits, enforced in the product, not only on the pricing page." },
          { title: "Usage-based billing", body: "Metering for seats, API calls, storage or other units, reported to the payment provider." },
          { title: "Failed-payment recovery", body: "Automatic retries, reminder emails and grace periods before access is restricted." },
          { title: "Taxes and invoices", body: "Tax calculation through the payment provider's tax tools, and invoices your customers' accountants can use." },
          { title: "Revenue reporting", body: "MRR, churn and plan mix reconciled with the payment provider, so the numbers match." },
        ],
      },
      {
        id: "pricing",
        kind: "split",
        heading: "How SaaS development is priced",
        paragraphs: [
          PRICING_MESSAGE,
          "For a SaaS product, the biggest cost drivers are the number of user roles and workflows, the complexity of billing, the integrations you need and any compliance requirements. We price MVPs as a fixed scope after a short planning phase, and ongoing product work as a dedicated team or monthly plan.",
        ],
        bullets: ["Written proposal with scope, milestones and cost", "No obligation to proceed after the estimate", "Change requests priced before work starts"],
      },
      {
        id: "ownership",
        kind: "split",
        requires: "CLIENT_OWNS_IP",
        heading: "You own the product",
        paragraphs: [
          "The code we write for your product is yours. It lives in a repository you control from the first week, and the intellectual property transfers to you once invoices are paid, as set out in our agreement.",
          "Open-source libraries keep their own licences, which we list and check for commercial use. At handover you receive documentation, infrastructure access and everything needed for another team to continue the work.",
        ],
        bullets: ["Repository in your organisation's account", "Infrastructure in your own cloud account", "Architecture and handover documentation"],
      },
      {
        id: "support",
        kind: "list",
        heading: "Maintenance and support after launch",
        intro: "A SaaS product is never finished. These are the support options clients usually combine.",
        items: [
          { title: "Monitoring and incident response", body: "Uptime and error monitoring, with agreed response times for production issues." },
          { title: "Security and dependency updates", body: "Regular patching of frameworks, libraries and infrastructure." },
          { title: "Continuous product development", body: "A dedicated team working through your roadmap in planned iterations." },
          { title: "Scaling and performance", body: "Database tuning, caching and infrastructure changes as usage grows." },
        ],
      },
    ],
    processNotes: [
      "We clarify the customer, the problem and the commercial model: who pays, for what, and how often.",
      "We choose the tenancy model and billing approach, then map features into an MVP and later releases.",
      "Onboarding and the core workflow get the most design attention; they decide whether trials convert.",
      "We build the product and its back office together, with billing wired to the payment provider's test mode early.",
      "Testing covers tenant isolation, billing scenarios such as upgrades and failed payments, and load on key endpoints.",
      "We launch to your first customers, set up monitoring and product analytics, and plan the next release from real usage.",
    ],
    tech: ["frontend", "backend", "databases", "cloud", "payments", "ai"],
    engagement: ["mvp", "fixed-price", "dedicated-team", "maintenance"],
    pricingFactors: [
      "Number of user roles and core workflows",
      "Billing model: flat plans, seats, usage-based or hybrid",
      "Integrations with other products your customers use",
      "Tenancy and data-isolation requirements",
      "Compliance needs such as GDPR, HIPAA or security questionnaires",
      "Web only, or web plus mobile apps",
    ],
    faqs: [
      {
        q: "How long does it take to build a SaaS MVP?",
        a: "It depends on how many workflows and integrations the first release needs. We scope MVPs to the smallest set of features that lets customers sign up, get value and pay, and the proposal includes a milestone timeline before you commit.",
      },
      { q: "How much does SaaS development cost?", a: PRICING_MESSAGE },
      {
        q: "Will the MVP need to be rebuilt later?",
        a: "It shouldn't. We keep the first release small in features, not in foundations: tenancy, authentication, billing and data design are built properly from the start, so later releases extend it rather than replace it.",
      },
      {
        q: "Can you take over an existing SaaS product?",
        a: "Yes. We start with a code and architecture review, fix urgent risks, then agree a roadmap. Common work includes adding multi-tenancy, replacing a homegrown billing system or improving performance.",
      },
      {
        q: "Which payment providers do you work with?",
        a: "Stripe, Razorpay and PayPal most often, and other providers where they suit the countries and currencies you sell in. Card data is handled by the provider, not stored in your application.",
      },
      {
        q: "How do you keep customers' data separate?",
        a: "We choose a tenancy model during planning and enforce it in the database, usually with row-level security keyed on a tenant ID, plus automated tests that try to read across tenants.",
      },
      {
        q: "Do you offer hosting and support after launch?",
        a: "We deploy to a cloud account you own and offer monthly maintenance plans for monitoring, updates and improvements. You can also take the product in-house at any point.",
      },
    ],
    related: ["mvp-development", "ui-ux-design", "cloud-devops", "ai-development"],
  },

  /* ── MVP Development ─────────────────────────────────────────────────── */
  {
    slug: "mvp-development",
    seo: {
      title: "MVP Development Company for Startup Founders",
      description:
        "MVP development for founders and product teams: scope the smallest product that proves demand, design it, build it on solid foundations and launch it.",
    },
    hero: {
      headline: "Launch a First Version Customers Can Actually Use",
      subheadline:
        "We help founders and product teams decide what to build first, then design, build and launch a minimum viable product that is small in features but solid underneath.",
      points: [
        "A scoping workshop that turns your idea into a prioritised first release",
        "Design and development by one team, with working software shown at every demo",
        "Analytics in place at launch, so the next decision is based on real usage",
      ],
    },
    preview: "subscription",
    previewCaption: "an early-stage SaaS product with sign-ups, plans and revenue metrics",
    intro: {
      heading: "The smallest product that proves the idea",
      paragraphs: [
        "An MVP is a learning tool. Its job is to show whether the people you think have a problem will use, and ideally pay for, your solution. That means choosing ruthlessly: one core workflow done well beats ten features done halfway.",
        "We are equally careful about what we don't cut. Sign-in, data design, payments and security are built properly from the start, because rebuilding foundations after you find traction is slow and expensive.",
      ],
    },
    capabilities: {
      heading: "What an MVP engagement includes",
      items: [
        { title: "Idea and problem validation", body: "We test assumptions with you before writing code: who the user is, what they do today and why they'd switch." },
        { title: "Scope and feature prioritisation", body: "A workshop that sorts features into must-have, later and never, with the reasoning written down." },
        { title: "Clickable prototypes", body: "Interactive designs for customer interviews or investor conversations before development starts." },
        { title: "MVP design and development", body: "Production-quality design and code for the core workflow, sign-up and billing." },
        { title: "Web and mobile MVPs", body: "Web apps for most B2B products; cross-platform mobile apps where the product lives on the phone." },
        { title: "Launch and analytics", body: "Deployment, monitoring and product analytics, so you can see which features people use." },
        { title: "Post-launch iterations", body: "Short cycles of improvement based on feedback and data from your first users." },
        { title: "Investor and technical due diligence support", body: "Architecture notes and documentation that answer the technical questions investors ask." },
      ],
    },
    audience: {
      heading: "Who our MVP service is for",
      items: [
        { title: "Non-technical founders", body: "You understand the market. We provide the product and engineering team, and explain decisions in plain language." },
        { title: "Funded startups", body: "You need to ship a credible first release quickly and start learning from customers." },
        { title: "Companies testing a new product line", body: "You want to validate a new offering without pulling your core team off existing work." },
        { title: "Founders replacing a no-code prototype", body: "Your no-code version proved interest but is hitting limits on performance, cost or flexibility." },
      ],
    },
    features: {
      heading: "What's usually in a first release",
      items: [
        "Sign-up and sign-in, including Google or Microsoft accounts",
        "The one core workflow that delivers the value",
        "Basic roles: owner, member, and your own admin",
        "Payments or subscriptions, if you are charging from day one",
        "Email notifications for key events",
        "A simple admin view for your team",
        "Product analytics and error monitoring",
        "Feedback capture inside the product",
      ],
    },
    sections: [
      {
        id: "what-we-leave-out",
        kind: "split",
        heading: "What we deliberately leave out, and why",
        paragraphs: [
          "Most MVPs fail because they take too long, not because they lack features. We'll push back on anything that doesn't help you learn whether the core idea works: elaborate settings pages, multiple user types, every integration a future enterprise customer might ask for.",
          "Those features go on a written 'later' list with the reason they were deferred, so nothing is lost and you can revisit them once real users show you what matters.",
        ],
        bullets: ["Clear in-scope and out-of-scope lists in the proposal", "A later-release roadmap from day one", "Decisions recorded so they can be revisited"],
      },
      {
        id: "foundations",
        kind: "list",
        heading: "Foundations we never skip",
        intro: "Small scope doesn't mean fragile software. These are built properly in every MVP.",
        items: [
          { title: "Authentication and security", body: "Proven sign-in libraries, secure sessions, and protection against common web attacks." },
          { title: "Data model", body: "A database design that will survive the next three releases, with migrations from the start." },
          { title: "Payments", body: "Card handling through Stripe, Razorpay or PayPal, never stored in your application." },
          { title: "Deployment pipeline", body: "Automated tests and deployments, so releasing a fix takes minutes, not a weekend." },
        ],
      },
    ],
    processNotes: [
      "We learn about your customer, the problem and what you've already validated, and agree what the MVP must prove.",
      "A scoping workshop produces the feature list, the out-of-scope list, the architecture and a fixed-scope proposal.",
      "We design the core journey first and test it with a clickable prototype before development.",
      "We build in short iterations, with a demo at the end of each one and a staging link you can share.",
      "We test the core journey on real devices, check security basics and fix issues before launch.",
      "We launch, watch the analytics and error reports with you, and plan the first iteration from what users actually do.",
    ],
    tech: ["frontend", "backend", "mobile", "databases", "cloud", "payments"],
    engagement: ["mvp", "fixed-price", "dedicated-team"],
    pricingFactors: [
      "How many workflows the first release must support",
      "Web, mobile or both",
      "Whether you charge customers from day one",
      "Integrations with third-party services",
      "How much design and research is already done",
    ],
    faqs: [
      { q: "How much does an MVP cost?", a: PRICING_MESSAGE },
      {
        q: "How long does it take to build an MVP?",
        a: "That depends on the scope we agree in the workshop. Our goal is always the shortest path to real users, and the proposal includes a milestone timeline before you commit.",
      },
      {
        q: "Do I need a technical co-founder?",
        a: "No. We act as your product and engineering team and explain technical decisions in plain language. If you plan to hire in-house later, we document everything so the handover is smooth.",
      },
      {
        q: "What if I only have an idea and no designs?",
        a: "That's the most common starting point. The discovery and design stages turn the idea into a prioritised feature list and a clickable prototype before any code is written.",
      },
      {
        q: "Can the MVP grow into a full product?",
        a: "Yes. We build the foundations properly so later releases extend the MVP rather than replace it.",
      },
      {
        q: "Will you sign an NDA?",
        requires: "NDA_ON_REQUEST",
        a: "Yes. We're happy to sign a mutual NDA before you share the details of your idea.",
      },
    ],
    related: ["saas-development", "ui-ux-design", "mobile-app-development", "web-application-development"],
  },

  /* ── Custom Software Development ─────────────────────────────────────── */
  {
    slug: "custom-software-development",
    seo: {
      title: "Custom Software Development Company",
      description:
        "Custom software development for businesses: enterprise systems, CRM and ERP, workflow tools, billing, dashboards and API integrations built around your processes.",
    },
    hero: {
      headline: "Software Built Around How Your Business Works",
      subheadline:
        "When spreadsheets, email and off-the-shelf tools stop keeping up, we design and build custom business software that fits your processes and connects the systems you already use.",
      points: [
        "Enterprise software, CRM, ERP, billing and workflow systems",
        "Integrations with your accounting, payments, email and messaging tools",
        "Phased delivery, so each release is useful on its own",
      ],
    },
    preview: "inventory",
    previewCaption: "an inventory and purchasing system with reorder alerts and stock movement",
    intro: {
      heading: "When off-the-shelf software stops fitting",
      paragraphs: [
        "Most businesses run on a patchwork: a CRM nobody updates, an accounting package, spreadsheets that hold the real process together, and people copying data between them. It works until it doesn't, usually when the business grows or a key person leaves.",
        "Custom software replaces the patchwork with one system shaped around how you actually work. We build it in phases, starting with the process that costs you the most time or money, and integrate rather than replace tools that already do their job well.",
      ],
    },
    capabilities: {
      heading: "Custom software we develop",
      items: [
        { title: "Enterprise software", body: "Systems used across departments and sites, with roles, approvals, audit trails and integrations." },
        { title: "Business management software", body: "One place to run operations: customers, jobs, scheduling, documents and reporting." },
        { title: "Custom CRM systems", body: "Pipelines, accounts and activities shaped around your sales process." },
        { title: "ERP development", body: "Inventory, purchasing, production and finance connected in one system." },
        { title: "Inventory management systems", body: "Stock by location, reorder points, barcode scanning and purchase orders." },
        { title: "Billing and invoicing software", body: "Quotes, invoices, recurring billing and payment collection tied to your services." },
        { title: "Workflow management systems", body: "Requests, approvals and handoffs with clear owners and deadlines." },
        { title: "Employee management platforms", body: "Records, leave, timesheets and onboarding for your workforce." },
        { title: "Custom reporting dashboards", body: "Live views of the numbers you currently compile by hand each week." },
        { title: "API development and integration", body: "Connections between your systems, partners and the services your business relies on." },
      ],
    },
    audience: {
      heading: "Signs you need custom software",
      items: [
        { title: "Your process lives in spreadsheets", body: "Critical work depends on files that only a few people understand and that break when edited." },
        { title: "Staff re-enter the same data", body: "Orders, customer details or hours are typed into several systems by hand." },
        { title: "Software licences no longer fit", body: "You pay for large platforms but use a fraction of them, and still need workarounds." },
        { title: "Reporting takes days", body: "Answering basic questions about sales, stock or margins means exporting and stitching data together." },
      ],
    },
    features: {
      heading: "Built into every business system",
      items: [
        "Role-based access for each team and location",
        "Approval steps with notifications and reminders",
        "Complete audit trail of changes",
        "Search, filters and saved views",
        "Import from your current spreadsheets and systems",
        "Exports to Excel, CSV and PDF",
        "Dashboards for managers and owners",
        "Mobile-friendly screens for staff on the move",
      ],
    },
    sections: [
      {
        id: "integrations",
        kind: "diagram",
        diagram: "integration",
        hub: "Your business system",
        heading: "Connected to the tools you already use",
        paragraphs: [
          "Custom software rarely stands alone. We connect it to your accounting package, payment provider, email and calendar, messaging channels such as WhatsApp, and any industry systems you rely on.",
          "Integrations are built with retries, logging and alerts, so a failed sync is noticed and fixed rather than silently losing data.",
        ],
        bullets: ["REST and GraphQL APIs", "Webhooks and event queues", "Scheduled imports where a system has no API", "Single sign-on with Google or Microsoft"],
      },
      {
        id: "phased-delivery",
        kind: "options",
        heading: "Phased delivery, lower risk",
        intro: "Large systems are delivered in phases that are each useful on their own. A typical sequence:",
        options: [
          { title: "Phase 1: the costly process", body: "Replace the workflow that wastes the most time or causes the most errors.", items: ["Discovery and process mapping", "Core data model", "First workflow live with real users"] },
          { title: "Phase 2: connect and report", body: "Integrate surrounding tools and give managers the reporting they need.", items: ["Accounting and payment integrations", "Dashboards and exports", "Retire the spreadsheets it replaces"] },
          { title: "Phase 3: extend", body: "Add departments, locations or customer-facing portals as the system proves itself.", items: ["Further workflows", "Customer or partner portal", "Mobile access for field staff"] },
        ],
      },
    ],
    processNotes: [
      "We map how the work happens today, including the workarounds, and agree which process to fix first.",
      "We define the data model, integrations and phases, and price the first phase as a fixed scope.",
      "We design screens around each role's daily tasks and test them with the people who will use them.",
      "We build the system with integrations and data migration scripts, demonstrating progress regularly.",
      "We test with real data samples, including edge cases from your old spreadsheets, and run user acceptance testing.",
      "We migrate data, train your team, go live in stages and support the system under a maintenance plan.",
    ],
    tech: ["frontend", "backend", "databases", "cloud", "ai"],
    engagement: ["fixed-price", "dedicated-team", "enterprise", "maintenance"],
    pricingFactors: [
      "Number of processes, roles and approval steps",
      "Integrations with existing systems",
      "Volume and quality of data to migrate",
      "Reporting and dashboard requirements",
      "Security, audit and compliance needs",
    ],
    faqs: [
      { q: "How much does custom software cost?", a: PRICING_MESSAGE },
      {
        q: "Is custom software better than buying a ready-made product?",
        a: "Not always. If a ready-made product fits your process with light configuration, buy it. Custom software makes sense when your process is a competitive advantage, when you're paying for large platforms you barely use, or when integrations and workarounds cost more than building.",
      },
      {
        q: "Can you work with our existing systems?",
        a: "Yes. Most projects integrate with accounting, payment, email and industry-specific systems. We review what you have and recommend whether to integrate, extend or replace each one.",
      },
      {
        q: "How do you move our data from spreadsheets?",
        a: "We write migration scripts, run them against copies of your data, and review the results with you before go-live. Messy or duplicated data is cleaned as part of the migration.",
      },
      {
        q: "What happens after the system goes live?",
        a: "We offer monthly maintenance for monitoring, fixes and updates, and can continue with further phases. Documentation is provided so another team could take over if you prefer.",
      },
      {
        q: "Who owns the software?",
        requires: "CLIENT_OWNS_IP",
        a: "You do. The code is kept in a repository you control and the intellectual property transfers to you once invoices are paid, as set out in our agreement.",
      },
    ],
    related: ["crm-development", "erp-development", "business-automation", "web-application-development"],
  },
];
