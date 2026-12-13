import { PRICING_MESSAGE } from "./engagement";
import type { ServiceContent } from "./service-types";

export const AI_AND_BUSINESS_SERVICES: ServiceContent[] = [
  /* ── AI Agent Development ────────────────────────────────────────────── */
  {
    slug: "ai-agent-development",
    seo: {
      title: "AI Agent Development Company",
      description:
        "AI agent development for business operations: agents that read requests, use your CRM, calendar and internal tools, and finish tasks with approvals and full logging.",
    },
    hero: {
      headline: "AI Agents That Take Work Off Your Team's Plate",
      subheadline:
        "We design and build AI agents that handle real tasks across your systems, from answering customers to updating records, with people approving the decisions that matter.",
      points: [
        "Agents connected to your CRM, inbox, calendar, documents and databases",
        "Approval steps, permissions and a log of every action",
        "Piloted on one process first, measured, then expanded",
      ],
    },
    preview: "support",
    previewCaption: "an AI support agent drafting a grounded reply with sources and a confidence level",
    intro: {
      heading: "From chatbot to colleague",
      paragraphs: [
        "A chatbot answers questions. An AI agent gets things done: it reads a request, works out the steps, uses your systems through their APIs, checks the result and either finishes the task or hands it to a person with everything prepared.",
        "The technology is capable, but the value comes from engineering around it. That means choosing the right tasks, giving the agent narrow and well-tested tools, deciding where a human must approve, and measuring results honestly. That's the work we do.",
      ],
    },
    capabilities: {
      heading: "Agents we build",
      items: [
        { title: "Customer service agents", body: "Answer questions from your policies and order data, process routine requests and escalate the rest with context." },
        { title: "Sales and lead agents", body: "Qualify inbound enquiries, enrich records, draft follow-ups and book meetings into the right calendar." },
        { title: "Operations agents", body: "Process orders, update inventory, reconcile records and chase missing information." },
        { title: "Back-office agents", body: "Read invoices and forms, match them to purchase orders and prepare entries for approval." },
        { title: "AI voice agents", body: "Phone agents that answer common calls, take bookings and pass complex calls to staff." },
        { title: "WhatsApp and chat agents", body: "Conversational agents on the channels your customers already use." },
        { title: "Internal knowledge agents", body: "Answer staff questions from manuals, wikis and past tickets, with sources cited." },
        { title: "Multi-step workflow agents", body: "Agents that coordinate several tools to complete a process end to end." },
      ],
    },
    audience: {
      heading: "Where AI agents pay off",
      items: [
        { title: "High-volume, repetitive requests", body: "Hundreds of similar emails, tickets or messages that follow recognisable patterns." },
        { title: "Work spread across systems", body: "Tasks where staff look things up in one tool and update another." },
        { title: "After-hours demand", body: "Enquiries and bookings that arrive when your team is offline." },
        { title: "Teams stretched thin", body: "Skilled people spending hours on admin instead of the work only they can do." },
      ],
    },
    features: {
      heading: "Safeguards built into every agent",
      items: [
        "Answers grounded in your documents and data, with sources",
        "Tool permissions limited to what each task needs",
        "Human approval for payments, refunds and outbound messages",
        "Confidence thresholds that route uncertain cases to people",
        "Complete action log for review and audit",
        "Evaluation suite that tests the agent before each change",
        "Rate limits and spending caps on model usage",
        "Easy handover to a person at any point",
      ],
    },
    sections: [
      {
        id: "how-agents-work",
        kind: "diagram",
        diagram: "agent-loop",
        heading: "How an AI agent works",
        paragraphs: [
          "Every agent we build follows the same loop: something triggers it, it plans a step, it uses a tool, it checks the result, and it repeats until the task is done or it needs a person. The guardrails sit around that loop, not inside the model's goodwill.",
        ],
      },
      {
        id: "pilot",
        kind: "options",
        heading: "How we introduce an agent safely",
        options: [
          { title: "1. Shadow mode", body: "The agent drafts, people decide. We compare its work with what your team actually did.", items: ["No customer-facing actions", "Accuracy measured on real cases", "Prompt and tool fixes"] },
          { title: "2. Assisted mode", body: "The agent completes routine cases; anything uncertain or sensitive goes to a person.", items: ["Approval for risky actions", "Confidence thresholds", "Weekly quality review"] },
          { title: "3. Expanded scope", body: "With evidence it works, the agent takes on more task types or more channels.", items: ["New tools added one at a time", "Ongoing evaluation", "Cost and outcome reporting"] },
        ],
      },
      {
        id: "data",
        kind: "split",
        heading: "Your data, handled carefully",
        paragraphs: [
          "Agents only see the data they need for a task. We use model providers' business offerings with data controls suited to your requirements, keep sensitive fields out of prompts where possible, and log access.",
          "Where regulations apply to your data, such as health or financial information, we design for those requirements and work with your compliance advisers before anything goes live.",
        ],
      },
    ],
    processNotes: [
      "We pick one process with clear volume and rules, and measure how it's handled today.",
      "We define the agent's tasks, tools, permissions, approval points and how success will be measured.",
      "We design the handover experience: how staff review drafts, approve actions and take over conversations.",
      "We build the agent, its tools and its evaluation suite, using real anonymised examples.",
      "We test against hundreds of past cases, including tricky and adversarial ones, before shadow mode.",
      "We run shadow and assisted modes, report results, then expand scope based on evidence.",
    ],
    tech: ["ai", "backend", "databases", "cloud"],
    engagement: ["fixed-price", "dedicated-team", "maintenance"],
    pricingFactors: [
      "Number of tasks and systems the agent works with",
      "Availability and quality of APIs for those systems",
      "Channels: email, chat, WhatsApp, voice",
      "Approval and compliance requirements",
      "Expected volume, which drives model usage costs",
    ],
    faqs: [
      {
        q: "What's the difference between an AI agent and a chatbot?",
        a: "A chatbot answers questions in a conversation. An agent can also take actions: look up an order, update the CRM, book a meeting or prepare an invoice, using tools you've approved.",
      },
      {
        q: "Will an AI agent make mistakes?",
        a: "Yes, sometimes, which is why we design for it. Uncertain cases go to people, risky actions need approval, every action is logged, and an evaluation suite catches regressions before changes go live.",
      },
      { q: "How much does it cost to build an AI agent?", a: PRICING_MESSAGE + " Running costs depend mainly on volume, which we estimate with you during planning." },
      {
        q: "Which AI models do you use?",
        a: "We work with models from providers such as Anthropic and OpenAI, chosen per task for quality, speed and cost. The architecture lets you switch models without rebuilding the agent.",
      },
      {
        q: "Can the agent work with our existing software?",
        a: "Usually, yes. If a system has an API, the agent can use it. For systems without one, we look at exports, email-based workflows or adding a small integration layer.",
      },
      {
        q: "Is our data used to train the AI models?",
        a: "We use provider settings and agreements that keep your data out of model training where the provider offers that, and we keep sensitive data out of prompts where the task allows.",
      },
    ],
    related: ["business-automation", "ai-development", "crm-development", "custom-software-development"],
  },

  /* ── AI Development ──────────────────────────────────────────────────── */
  {
    slug: "ai-development",
    seo: {
      title: "AI Software Development Company",
      description:
        "AI software development: custom AI applications, chatbots, generative AI integration, machine learning, document processing and AI-powered analytics for your business.",
    },
    hero: {
      headline: "AI Features That Solve Real Business Problems",
      subheadline:
        "We build AI applications and add AI to existing products, using your data and documents, with clear measures of whether it works.",
      points: [
        "Generative AI, machine learning and document intelligence",
        "Built on your data, with privacy and access controls",
        "Measured against real examples before and after launch",
      ],
    },
    preview: "documents",
    previewCaption: "an AI document system extracting invoice fields with confidence scores",
    intro: {
      heading: "Practical AI, not demos",
      paragraphs: [
        "It's easy to build an impressive AI demo and hard to build an AI feature people rely on every day. The difference is in the unglamorous parts: preparing data, grounding answers in your sources, handling the cases the model gets wrong, and measuring quality over time.",
        "We start from the business problem, not the technology. Sometimes the answer is a large language model, sometimes a classic machine learning model, and sometimes a well-designed rule. We'll tell you which.",
      ],
    },
    capabilities: {
      heading: "AI development services",
      items: [
        { title: "Custom AI applications", body: "Products where AI is the core: assistants, analysis tools, content and decision support." },
        { title: "AI agents", body: "Systems that take actions across your tools with approvals and logging." },
        { title: "AI-powered chatbots", body: "Chat assistants grounded in your knowledge base, on your website, app or WhatsApp." },
        { title: "Generative AI integration", body: "Summaries, drafting, search and classification added to your existing software." },
        { title: "Machine learning solutions", body: "Forecasting, scoring, recommendations and anomaly detection trained on your data." },
        { title: "AI voice agents", body: "Phone assistants for bookings, FAQs and call routing." },
        { title: "AI customer support systems", body: "Suggested replies, ticket triage and self-service grounded in your policies." },
        { title: "Intelligent document processing", body: "Extracting data from invoices, forms, contracts and IDs, with human review for low confidence." },
        { title: "AI workflow automation", body: "AI steps inside business workflows: classify, extract, decide, route." },
        { title: "AI-powered business analytics", body: "Ask questions of your data in plain language and get answers with the query shown." },
      ],
    },
    audience: {
      heading: "Common starting points",
      items: [
        { title: "Too many documents", body: "Teams reading and re-keying invoices, applications, contracts or reports." },
        { title: "Knowledge locked away", body: "Answers exist in manuals, tickets and wikis, but finding them takes too long." },
        { title: "A product that needs AI", body: "Customers expect AI features, and you need them built properly into your product." },
        { title: "Decisions on gut feel", body: "Forecasts, prioritisation or risk scoring that could be informed by your historical data." },
      ],
    },
    features: {
      heading: "How we make AI dependable",
      items: [
        "Retrieval from your documents with citations",
        "Evaluation sets built from real examples",
        "Confidence scores and human review paths",
        "Guardrails for sensitive topics and data",
        "Monitoring of quality, latency and cost",
        "Model choice per task, swappable later",
        "Access controls that match your existing permissions",
        "Clear user interface cues when AI generated content",
      ],
    },
    sections: [
      {
        id: "measuring",
        kind: "list",
        heading: "How we measure whether AI works",
        intro: "Every AI feature gets an agreed measure of success before we build it.",
        items: [
          { title: "Accuracy on real cases", body: "A test set of anonymised examples with known correct answers, run before every release." },
          { title: "Time saved", body: "How long the task took before and after, measured on the same kind of work." },
          { title: "Human override rate", body: "How often people correct or reject the AI's output, tracked over time." },
          { title: "Cost per task", body: "Model and infrastructure cost per completed task, so the business case stays clear." },
        ],
      },
    ],
    processNotes: [
      "We identify the decision or task, gather real examples and agree how success will be measured.",
      "We choose the approach (LLM, retrieval, classic ML or rules) and plan data access and privacy.",
      "We design how people see, trust and correct the AI's output inside their workflow.",
      "We build the feature and its evaluation set, iterating on prompts, retrieval or models.",
      "We test on held-out examples and edge cases, then run a limited pilot with real users.",
      "We launch, monitor quality and cost, and retrain or refine as your data changes.",
    ],
    tech: ["ai", "backend", "databases", "cloud"],
    engagement: ["fixed-price", "dedicated-team", "hourly"],
    pricingFactors: [
      "Type of AI: generative, retrieval, classic ML or a combination",
      "Data preparation and access work",
      "Accuracy and review requirements",
      "Integration into existing software",
      "Expected usage volume and model costs",
    ],
    faqs: [
      { q: "How much does AI development cost?", a: PRICING_MESSAGE },
      {
        q: "Do we need a lot of data to use AI?",
        a: "Not always. Generative AI with retrieval can work from your existing documents. Classic machine learning models need enough historical examples, which we assess during discovery.",
      },
      {
        q: "Can you add AI to our existing software?",
        a: "Yes. Many projects add AI features such as search, summaries, document extraction or suggested replies to software you already have, through its API or codebase.",
      },
      {
        q: "How do you stop AI from making things up?",
        a: "We ground answers in your documents and data, show sources, set confidence thresholds and route uncertain cases to people. We also test against real examples before every release.",
      },
      {
        q: "Who owns the AI system you build?",
        requires: "CLIENT_OWNS_IP",
        a: "You own the application code and any models we train for you on your data. Third-party models used through APIs remain the provider's, used under their terms.",
      },
    ],
    related: ["ai-agent-development", "business-automation", "custom-software-development", "saas-development"],
  },

  /* ── AI Business Automation ──────────────────────────────────────────── */
  {
    slug: "business-automation",
    seo: {
      title: "AI Business Automation Services",
      description:
        "AI automation for small and medium businesses: automate data entry, document handling, follow-ups and reporting across email, CRM, accounting and WhatsApp.",
    },
    hero: {
      headline: "Automate the Work That Slows Your Team Down",
      subheadline:
        "We find the repetitive tasks costing you hours each week and automate them with workflows and AI, connected to the tools you already use.",
      points: [
        "Data entry, document handling, follow-ups and reporting",
        "Works with your email, CRM, accounting and messaging tools",
        "Approvals where needed, and a log of every automated step",
      ],
    },
    preview: "workflow",
    previewCaption: "a workflow automation connecting orders, stock, invoicing and team alerts",
    intro: {
      heading: "Hours back every week",
      paragraphs: [
        "In most small and medium businesses, skilled people spend part of every day moving information around: copying orders into accounting, chasing documents, updating spreadsheets, sending the same follow-up emails. None of it needs their judgement.",
        "Automation handles that work reliably, around the clock. AI extends it to tasks that used to need a person to read something first, like sorting emails, extracting details from a PDF or drafting a reply.",
      ],
    },
    capabilities: {
      heading: "What we automate",
      items: [
        { title: "Business process automation", body: "Multi-step processes such as order-to-invoice or onboarding, run automatically with approvals." },
        { title: "Document processing", body: "Invoices, receipts, forms and contracts read by AI and entered into your systems." },
        { title: "Email triage and replies", body: "Incoming emails sorted, summarised and routed, with draft replies for common requests." },
        { title: "Lead follow-up", body: "New enquiries enriched, assigned and followed up on time, every time." },
        { title: "Reporting", body: "Weekly and monthly reports compiled automatically from your systems." },
        { title: "Data sync between tools", body: "Customers, orders and stock kept consistent across your software." },
        { title: "WhatsApp and SMS automation", body: "Appointment reminders, order updates and simple requests handled over messaging." },
        { title: "Approval workflows", body: "Purchase requests, discounts and expenses routed to the right person with reminders." },
      ],
    },
    audience: {
      heading: "Good candidates for automation",
      items: [
        { title: "It happens often", body: "Daily or weekly tasks with enough volume to be worth automating." },
        { title: "It follows rules", body: "Most cases are handled the same way, with clear exceptions." },
        { title: "It touches several tools", body: "Information is copied from one system into another." },
        { title: "Delays cost money", body: "Slow follow-ups lose leads; late invoices delay cash." },
      ],
    },
    features: {
      heading: "Built to be trusted",
      items: [
        "Run history showing every step and its result",
        "Automatic retries and alerts when something fails",
        "Approvals before money moves or customers are contacted",
        "AI steps with confidence thresholds and human review",
        "Simple controls to pause or adjust a workflow",
        "Monthly report of tasks completed and time saved",
      ],
    },
    sections: [
      {
        id: "audit",
        kind: "options",
        heading: "How an automation project runs",
        options: [
          { title: "Automation audit", body: "We map your repetitive tasks and estimate the time each one costs.", items: ["Interviews with the people doing the work", "Ranked list of opportunities", "Effort and payback estimate for each"] },
          { title: "First automation", body: "We build the highest-value automation and run it alongside your team.", items: ["Integration with your tools", "Approval and exception handling", "Measured time saved"] },
          { title: "Automation roadmap", body: "We work through the list, reusing integrations to make each step faster.", items: ["Monthly releases", "Shared run dashboard", "Ongoing monitoring"] },
        ],
      },
      {
        id: "tools",
        kind: "diagram",
        diagram: "integration",
        hub: "Your automation layer",
        heading: "Works with the tools you have",
        paragraphs: [
          "We connect accounting packages, CRMs, online stores, email, calendars, spreadsheets and messaging apps through their APIs. Where an off-the-shelf automation tool fits, we'll use it; where you need custom rules, approvals or AI, we build what's missing.",
        ],
      },
    ],
    processNotes: [
      "We list your repetitive tasks, how often they happen and how long they take.",
      "We rank them by time saved and risk, and agree which to automate first and how to measure it.",
      "We design the approval points, alerts and dashboards your team will use day to day.",
      "We build the workflow, integrations and any AI steps, using real examples from your business.",
      "We run the automation in parallel with the manual process until results match.",
      "We switch over, monitor runs, report time saved and move to the next automation.",
    ],
    tech: ["ai", "backend", "databases", "cloud"],
    engagement: ["fixed-price", "maintenance", "hourly"],
    pricingFactors: [
      "Number of steps and systems involved",
      "Whether AI is needed to read documents or messages",
      "API availability for your tools",
      "Volume of runs per day",
      "Approval and audit requirements",
    ],
    faqs: [
      { q: "How much does business automation cost?", a: PRICING_MESSAGE },
      {
        q: "Do we need to replace our current software?",
        a: "Usually not. Automation connects the tools you already use. We only suggest replacing software when it has no way to exchange data or is the root cause of the manual work.",
      },
      {
        q: "What if an automation makes a mistake?",
        a: "Every run is logged, failures trigger alerts, and risky steps wait for approval. We run new automations alongside your manual process until the results match.",
      },
      {
        q: "Can you use tools like Zapier or Make?",
        a: "Yes, where they fit. For complex rules, approvals, AI steps or high volumes, a custom automation is often more reliable and cheaper to run.",
      },
      {
        q: "Is this suitable for a small business?",
        a: "Yes. Small teams often benefit most, because a few hours saved each week is a large share of their capacity. We start with an audit and a single automation so the investment stays proportionate.",
      },
    ],
    related: ["ai-agent-development", "ai-development", "digital-transformation", "crm-development"],
  },

  /* ── CRM Development ─────────────────────────────────────────────────── */
  {
    slug: "crm-development",
    seo: {
      title: "Custom CRM Development Services",
      description:
        "Custom CRM software development: pipelines, accounts, activities, automation and reporting built around your sales process, integrated with email, calendar and WhatsApp.",
    },
    hero: {
      headline: "A CRM Built Around How You Sell",
      subheadline:
        "We develop custom CRM systems that match your sales process, connect to the tools your team already uses and give managers a forecast they can trust.",
      points: [
        "Pipelines, accounts and activities shaped to your process",
        "Email, calendar, phone and WhatsApp in one timeline",
        "AI suggestions and automation that save reps time",
      ],
    },
    preview: "crm",
    previewCaption: "a CRM pipeline dashboard with revenue against target and AI next steps",
    intro: {
      heading: "When a generic CRM gets in the way",
      paragraphs: [
        "Off-the-shelf CRMs are built for every business, so they fit none perfectly. Teams end up with dozens of custom fields, workarounds in spreadsheets and reps who update the system only when a manager asks. The data stops being trusted, and the forecast becomes a guess.",
        "A custom CRM is built around your stages, your products and your way of selling. It does less, but it does exactly what your team needs, and it connects to the rest of your business: quoting, billing, delivery and support.",
      ],
    },
    capabilities: {
      heading: "CRM capabilities we build",
      items: [
        { title: "Pipeline management", body: "Stages, required fields and probability rules that match your sales process." },
        { title: "Accounts and contacts", body: "Company hierarchies, buying committees and relationship history in one place." },
        { title: "Activity tracking", body: "Calls, emails, meetings and WhatsApp messages logged automatically." },
        { title: "Quotes and proposals", body: "Product catalogues, pricing rules, discount approvals and PDF proposals." },
        { title: "Forecasting and reporting", body: "Revenue forecasts, win rates and team performance updated in real time." },
        { title: "Sales automation", body: "Lead assignment, follow-up reminders and sequences triggered by deal events." },
        { title: "AI assistance", body: "Next-step suggestions, call summaries and draft emails from deal history." },
        { title: "Customer portals", body: "A space for clients to view quotes, documents and project status." },
        { title: "Mobile CRM", body: "Field sales apps for visits, notes and quick updates on the move." },
        { title: "CRM migration", body: "Moving data from spreadsheets or another CRM with cleaning and de-duplication." },
      ],
    },
    audience: {
      heading: "Who chooses a custom CRM",
      items: [
        { title: "Complex or regulated sales", body: "Long cycles, approvals or compliance steps that generic tools can't model well." },
        { title: "Growing sales teams", body: "Per-seat licences are becoming expensive and the team still works around the tool." },
        { title: "Industry-specific processes", body: "Real estate, distribution, education, finance and others with their own workflows." },
        { title: "Businesses selling a service", body: "Where the sale flows straight into delivery, scheduling and billing." },
      ],
    },
    features: {
      heading: "Standard in our CRM builds",
      items: [
        "Role-based access by team, region or account",
        "Email and calendar sync with Google or Microsoft",
        "WhatsApp and phone activity logging",
        "Duplicate detection and merge",
        "Custom reports and saved views",
        "Import and export with field mapping",
        "Audit trail on every record",
        "API for integrations with billing and support",
      ],
    },
    sections: [
      {
        id: "crm-integrations",
        kind: "diagram",
        diagram: "integration",
        hub: "Your CRM",
        heading: "Connected to the rest of your business",
        paragraphs: [
          "A CRM is most valuable when it isn't an island. We connect it to your website forms, email and calendar, telephony and WhatsApp, accounting for invoices, and support tools, so the customer record shows the whole relationship.",
        ],
      },
      {
        id: "adoption",
        kind: "list",
        heading: "Designed so your team actually uses it",
        intro: "CRM projects fail on adoption more often than on technology. We design against that from the start.",
        items: [
          { title: "Fewer clicks per update", body: "We time the most common tasks and design to make them fast." },
          { title: "Automatic data capture", body: "Emails, meetings and calls logged without manual entry." },
          { title: "Value for reps, not just managers", body: "Reminders, suggestions and a clear daily view help reps sell." },
          { title: "Training and rollout", body: "Pilot with a small group, refine, then roll out with short training sessions." },
        ],
      },
    ],
    processNotes: [
      "We sit with your sales team, map your stages and find where the current tools slow them down.",
      "We define the data model, integrations, migration plan and a phased release plan.",
      "We design the rep's daily view and the most frequent actions first, and test them with real users.",
      "We build the CRM, integrations and migration scripts, showing progress at regular demos.",
      "We test with migrated data and a pilot group before wider rollout.",
      "We migrate, train, roll out by team and support improvements as your process evolves.",
    ],
    tech: ["frontend", "backend", "databases", "cloud", "ai", "mobile"],
    engagement: ["fixed-price", "dedicated-team", "maintenance"],
    pricingFactors: [
      "Number of pipelines, roles and approval rules",
      "Integrations with email, telephony, WhatsApp and accounting",
      "Data migration volume and quality",
      "Quoting and pricing complexity",
      "Mobile app requirements",
    ],
    faqs: [
      { q: "How much does a custom CRM cost?", a: PRICING_MESSAGE },
      {
        q: "Should we build a CRM or customise an existing one?",
        a: "If a mainstream CRM fits your process with configuration, customising it is usually cheaper. A custom CRM makes sense when your process is unusual, per-seat costs are high, or you need deep integration with your own systems.",
      },
      {
        q: "Can you migrate data from our current CRM?",
        a: "Yes. We export, clean, de-duplicate and map your data, run trial migrations and review the results with you before the final switch.",
      },
      {
        q: "Can the CRM work with WhatsApp?",
        a: "Yes. Through the WhatsApp Business Platform, conversations can be logged against contacts and deals, and templates sent from the CRM within WhatsApp's rules.",
      },
      {
        q: "Will it work on mobile?",
        a: "The web app is responsive, and we can build a companion mobile app for field sales with offline notes and visit planning.",
      },
    ],
    related: ["custom-software-development", "erp-development", "ai-agent-development", "business-automation"],
  },

  /* ── ERP Development ─────────────────────────────────────────────────── */
  {
    slug: "erp-development",
    seo: {
      title: "Custom ERP Software Development",
      description:
        "Custom ERP development for growing businesses: inventory, purchasing, production, sales orders and finance in one system, integrated with your existing tools.",
    },
    hero: {
      headline: "One System for Inventory, Orders and Finance",
      subheadline:
        "We build custom ERP software that connects purchasing, inventory, production, sales and finance, sized for your business rather than for a global enterprise.",
      points: [
        "Modules delivered in phases, starting where the pain is",
        "Barcode scanning, multi-location stock and approvals",
        "Integrated with accounting, eCommerce and shipping",
      ],
    },
    preview: "inventory",
    previewCaption: "an ERP inventory module with reorder alerts, warehouses and stock movement",
    intro: {
      heading: "ERP without the enterprise overhead",
      paragraphs: [
        "Large ERP suites are powerful but heavy: long implementations, expensive licences, and processes bent to fit the software. Small and mid-sized businesses often end up with an ERP they half-use, surrounded by spreadsheets.",
        "A custom ERP covers the modules you need, built around your workflows and connected to tools that already work. It grows with you, one module at a time.",
      ],
    },
    capabilities: {
      heading: "ERP modules we develop",
      items: [
        { title: "Inventory management", body: "Stock by warehouse, bin and batch, with transfers, cycle counts and valuation." },
        { title: "Purchasing", body: "Requisitions, purchase orders, approvals, receiving and supplier management." },
        { title: "Sales orders", body: "Quotes to orders to dispatch, with pricing rules and credit limits." },
        { title: "Production planning", body: "Bills of materials, work orders, capacity and material requirements." },
        { title: "Finance integration", body: "Invoices, payments and journals synced with your accounting system." },
        { title: "Warehouse operations", body: "Picking, packing and shipping with barcode scanners and mobile devices." },
        { title: "Quality control", body: "Inspections, non-conformance records and traceability by batch or serial number." },
        { title: "Reporting and dashboards", body: "Margins, stock turns, supplier performance and cash flow." },
      ],
    },
    audience: {
      heading: "Businesses that benefit",
      items: [
        { title: "Manufacturers", body: "Raw materials, work in progress and finished goods tracked in one system." },
        { title: "Wholesalers and distributors", body: "Multiple warehouses, large catalogues and complex pricing." },
        { title: "Multi-channel sellers", body: "Stock shared across your store, marketplaces and B2B orders." },
        { title: "Service businesses with parts", body: "Field service, repairs and maintenance that consume inventory." },
      ],
    },
    features: {
      heading: "Included across modules",
      items: [
        "Multi-location and multi-currency support",
        "Approval rules by value and department",
        "Barcode and QR scanning on mobile devices",
        "Full audit trail and document attachments",
        "Role-based dashboards",
        "Imports from your current spreadsheets",
        "Scheduled reports by email",
        "APIs for eCommerce and shipping integration",
      ],
    },
    sections: [
      {
        id: "erp-integrations",
        kind: "diagram",
        diagram: "integration",
        hub: "Your ERP",
        heading: "Integrated, not isolated",
        paragraphs: [
          "Your ERP should be the source of truth for stock and orders, while specialist tools keep doing what they're good at. We integrate accounting packages, online stores and marketplaces, shipping carriers, payment providers and BI tools.",
        ],
      },
      {
        id: "erp-phases",
        kind: "options",
        heading: "A phased ERP rollout",
        options: [
          { title: "Start with inventory", body: "Accurate stock is the foundation for everything else.", items: ["Locations and stock levels", "Transfers and counts", "Reorder alerts"] },
          { title: "Add purchasing and sales", body: "Orders flow in and out of the stock you can now trust.", items: ["Purchase orders and receiving", "Sales orders and dispatch", "Accounting sync"] },
          { title: "Extend to production and reporting", body: "Plan production and see margins across the business.", items: ["Bills of materials and work orders", "Quality records", "Management dashboards"] },
        ],
      },
    ],
    processNotes: [
      "We walk through your operations floor to office: how orders, stock and money move today.",
      "We define modules, data model, integrations and phases, starting with the one that hurts most.",
      "We design screens for each role, including scanner and tablet views for the warehouse.",
      "We build modules and integrations in iterations, with regular demos on realistic data.",
      "We test with real product, order and stock data, including stock-take reconciliation.",
      "We migrate opening balances, train staff, go live by module and support the system after launch.",
    ],
    tech: ["frontend", "backend", "databases", "cloud", "mobile"],
    engagement: ["enterprise", "fixed-price", "dedicated-team", "maintenance"],
    pricingFactors: [
      "Number of modules and locations",
      "Integrations with accounting, eCommerce and shipping",
      "Hardware such as barcode scanners and label printers",
      "Data migration and opening balances",
      "Reporting and compliance requirements",
    ],
    faqs: [
      { q: "How much does custom ERP development cost?", a: PRICING_MESSAGE },
      {
        q: "Should we buy an ERP or build one?",
        a: "If a packaged ERP fits your processes, buying is usually faster. Custom ERP suits businesses with unusual workflows, high licence costs for limited use, or a need for deep integration with their own systems.",
      },
      {
        q: "Can we start with just one module?",
        a: "Yes, and we recommend it. Most clients start with inventory or purchasing, prove the value, then add modules.",
      },
      {
        q: "Will the ERP replace our accounting software?",
        a: "Usually not. We integrate with your accounting package so financial reporting stays where your accountant expects it, while the ERP manages operations.",
      },
      {
        q: "Do you support barcode scanning?",
        a: "Yes. We support handheld scanners, mobile devices with cameras and label printers for receiving, picking, transfers and counts.",
      },
    ],
    related: ["custom-software-development", "crm-development", "business-automation", "cloud-devops"],
  },
];
