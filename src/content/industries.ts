/**
 * Industry pages. Practical software use cases for each sector.
 * No industry certifications, regulatory compliance or completed projects are
 * claimed. Compliance notes describe how we approach requirements, not
 * credentials we hold.
 */

export interface IndustryContent {
  slug: string;
  seo: { title: string; description: string };
  headline: string;
  intro: string;
  challenges: { title: string; body: string }[];
  useCases: { title: string; body: string }[];
  note?: { heading: string; body: string };
  services: string[];
  projects: string[];
  faqs: { q: string; a: string }[];
}

export const INDUSTRY_CONTENT: IndustryContent[] = [
  {
    slug: "healthcare",
    seo: { title: "Healthcare Software Development", description: "Custom healthcare software: appointment scheduling, patient portals, clinic operations, telehealth and AI document processing, designed with privacy requirements in mind." },
    headline: "Software for clinics and healthcare providers",
    intro: "Healthcare teams lose hours to phone booking, paper intake forms and disconnected systems. We build scheduling, patient-facing and operational software that gives staff time back while treating patient data with the care it requires.",
    challenges: [
      { title: "Front desk overload", body: "Phones, walk-ins and rescheduling compete for the same few people." },
      { title: "No-shows", body: "Missed appointments waste clinical time and revenue." },
      { title: "Paper and re-keying", body: "Intake forms and referrals are typed into systems by hand." },
    ],
    useCases: [
      { title: "Appointment scheduling", body: "Online booking across providers, rooms and appointment types, with automated reminders." },
      { title: "Patient portals", body: "Secure access to bookings, forms, documents and messages." },
      { title: "Digital intake forms", body: "Forms completed before the visit and attached to the right record." },
      { title: "Clinic operations dashboards", body: "Utilisation, wait times and no-show patterns across locations." },
      { title: "Telehealth scheduling", body: "Video visits booked and run alongside in-person appointments." },
      { title: "Referral and document processing", body: "AI-assisted extraction from referral letters and forms, with staff review." },
    ],
    note: {
      heading: "Patient data and regulation",
      body: "Software that handles health information carries legal obligations, such as HIPAA in the United States. We design with those requirements in mind, including access controls, audit logs and encryption, and work with your compliance advisers to confirm them. We do not claim certifications on your behalf.",
    },
    services: ["custom-software-development", "web-application-development", "mobile-app-development", "ai-development"],
    projects: ["healthcare-appointment-system", "ai-document-management-system"],
    faqs: [
      { q: "Can you integrate with our practice management or EHR system?", a: "Often, yes, depending on the APIs or data exchange standards the system supports. We review integration options during discovery." },
      { q: "Is the software HIPAA compliant?", a: "Compliance depends on how the software is built, hosted and operated by your organisation. We design to support your obligations and work with your compliance team; we don't certify compliance ourselves." },
    ],
  },
  {
    slug: "retail-ecommerce",
    seo: { title: "Retail & eCommerce Software Development", description: "Custom retail and eCommerce software: storefronts, order management, inventory sync, loyalty programs, B2B ordering and analytics across channels." },
    headline: "Software for retailers and online sellers",
    intro: "Selling across a store, marketplaces and physical locations creates a data problem before it creates a sales one. We build commerce software that keeps stock, orders and customers consistent everywhere you sell.",
    challenges: [
      { title: "Stock out of sync", body: "Items oversell online because stock updates lag behind sales." },
      { title: "Channel reporting", body: "Each channel reports revenue differently." },
      { title: "Manual order handling", body: "Orders are copied between systems for fulfilment and accounting." },
    ],
    useCases: [
      { title: "Custom storefronts", body: "Fast, branded shopping experiences with custom checkout logic." },
      { title: "Order management", body: "Orders from every channel routed, fulfilled and tracked in one place." },
      { title: "Inventory synchronisation", body: "Stock updated across store, marketplaces and locations in near real time." },
      { title: "Loyalty and customer accounts", body: "Points, rewards and personalised offers tied to purchase history." },
      { title: "B2B ordering portals", body: "Trade customers order with their own pricing and terms." },
      { title: "Sales analytics", body: "Unified reporting on revenue, margin and product performance." },
    ],
    services: ["ecommerce-development", "web-application-development", "erp-development", "business-automation"],
    projects: ["ecommerce-analytics-dashboard", "enterprise-inventory-management", "ai-customer-support-platform"],
    faqs: [
      { q: "Do we need to leave our current eCommerce platform?", a: "Usually not. We often extend existing platforms or build around them, and only recommend a rebuild when the platform blocks how you need to sell." },
      { q: "Can you connect our store to our ERP or accounting?", a: "Yes. Orders, stock, customers and invoices can be synchronised between your store and back-office systems." },
    ],
  },
  {
    slug: "logistics-supply-chain",
    seo: { title: "Logistics & Supply Chain Software Development", description: "Custom logistics software: shipment tracking, dispatch, warehouse management, carrier integrations and exception handling for supply chains." },
    headline: "Software for logistics and supply chain teams",
    intro: "Logistics runs on timing and information, and both get lost between carriers, warehouses and spreadsheets. We build software that shows where everything is, flags problems early and automates the paperwork.",
    challenges: [
      { title: "Limited visibility", body: "Status lives in carrier portals, emails and phone calls." },
      { title: "Late exception handling", body: "Delays are noticed when the customer complains." },
      { title: "Paper-based processes", body: "Delivery notes and proofs are scanned or typed by hand." },
    ],
    useCases: [
      { title: "Shipment tracking", body: "One view of shipment status and ETAs across carriers." },
      { title: "Dispatch and route planning", body: "Assign jobs to drivers and vehicles with live updates." },
      { title: "Driver apps", body: "Jobs, navigation, photos and signatures on the driver's phone." },
      { title: "Warehouse management", body: "Receiving, putaway, picking and shipping with barcode scanning." },
      { title: "Exception management", body: "Delays and failed deliveries collected with owners and deadlines." },
      { title: "Document automation", body: "AI extraction from bills of lading, delivery notes and invoices." },
    ],
    services: ["custom-software-development", "mobile-app-development", "erp-development", "ai-development"],
    projects: ["logistics-management-dashboard", "enterprise-inventory-management", "ai-document-management-system"],
    faqs: [
      { q: "Can you integrate with our carriers?", a: "Where carriers provide APIs or EDI feeds, yes. For carriers without them, we look at file imports or email parsing." },
      { q: "Do driver apps work offline?", a: "Yes. We design driver apps to store jobs and proof of delivery offline and sync when a connection returns." },
    ],
  },
  {
    slug: "real-estate",
    seo: { title: "Real Estate Software Development", description: "Custom real estate software: property management, tenant portals, lease tracking, rent collection, agent CRMs and listing platforms." },
    headline: "Software for property managers, agents and developers",
    intro: "Real estate businesses juggle properties, tenants, owners, vendors and agents, each with their own documents and deadlines. We build platforms that put the portfolio in one place and give each party the access they need.",
    challenges: [
      { title: "Scattered records", body: "Leases, maintenance and payments live in separate tools and folders." },
      { title: "Slow owner reporting", body: "Statements and occupancy figures take days to compile." },
      { title: "Agent follow-up", body: "Leads from listings go cold without consistent follow-up." },
    ],
    useCases: [
      { title: "Property management platforms", body: "Buildings, units, leases and maintenance in one system." },
      { title: "Tenant portals", body: "Online rent payment, maintenance requests and documents." },
      { title: "Agent CRMs", body: "Leads from listing sites, viewings and offers tracked to close." },
      { title: "Listing websites", body: "Property search with maps, filters and enquiry forms." },
      { title: "Owner reporting", body: "Automated monthly statements for owners and investors." },
      { title: "Project and sales tracking for developers", body: "Unit inventory, bookings and payment schedules for new developments." },
    ],
    services: ["web-application-development", "crm-development", "mobile-app-development", "saas-development"],
    projects: ["real-estate-management-platform", "ai-crm-platform"],
    faqs: [
      { q: "Can tenants pay rent online?", a: "Yes, through established payment providers, with automatic reconciliation against each lease." },
      { q: "Can you pull listings onto our website?", a: "Where listing sources provide feeds or APIs, yes. We can also publish your listings to partner sites." },
    ],
  },
  {
    slug: "finance-fintech",
    seo: { title: "Finance & Fintech Software Development", description: "Custom finance and fintech software: client portals, onboarding workflows, lending and approval systems, reporting dashboards and payment integrations." },
    headline: "Software for financial services and fintech",
    intro: "Financial businesses need software that is precise, auditable and secure, without making customers wait. We build client portals, onboarding and approval workflows, and reporting systems on solid, well-tested foundations.",
    challenges: [
      { title: "Slow onboarding", body: "Document collection and checks stretch over weeks of emails." },
      { title: "Manual approvals", body: "Applications move between people with little visibility." },
      { title: "Reporting effort", body: "Regulatory and management reports are assembled by hand." },
    ],
    useCases: [
      { title: "Client portals", body: "Secure access to statements, documents and requests." },
      { title: "Digital onboarding", body: "Guided application flows with document upload and verification provider integrations." },
      { title: "Loan and approval workflows", body: "Applications routed through checks and approvals with a full audit trail." },
      { title: "Payment integrations", body: "Collections, payouts and reconciliation through established providers." },
      { title: "Reporting dashboards", body: "Portfolio, risk and performance reporting from clean data." },
      { title: "Document processing", body: "AI extraction from bank statements and forms, reviewed by staff." },
    ],
    note: {
      heading: "Regulation and security",
      body: "Financial software is often subject to regulatory and security requirements that depend on your licence and jurisdiction. We build with audit trails, access controls and encryption, and work with your compliance team on specific obligations. We do not provide regulated financial services ourselves.",
    },
    services: ["custom-software-development", "web-application-development", "ai-development", "saas-development"],
    projects: ["ai-document-management-system", "ai-crm-platform", "subscription-saas-platform"],
    faqs: [
      { q: "Can you integrate identity verification?", a: "Yes, through specialist verification providers, chosen to suit the countries and checks you need." },
      { q: "How do you approach security?", a: "Least-privilege access, encryption in transit and at rest, audit logging, dependency scanning and security-focused testing, with independent penetration testing arranged when required." },
    ],
  },
  {
    slug: "education-elearning",
    seo: { title: "Education & E-learning Software Development", description: "Custom education software: learning platforms, course marketplaces, admissions and enrolment systems, assessments and student portals." },
    headline: "Software for education and e-learning",
    intro: "Schools, training providers and edtech companies need platforms that make learning easy to deliver and easy to manage. We build learning experiences and the administration behind them.",
    challenges: [
      { title: "Fragmented tools", body: "Enrolment, payments, content and communication live in separate systems." },
      { title: "Manual admissions", body: "Applications and documents are processed by email." },
      { title: "Limited insight", body: "It's hard to see which learners are struggling until it's late." },
    ],
    useCases: [
      { title: "Learning platforms", body: "Courses, video, quizzes and progress tracking." },
      { title: "Admissions and enrolment", body: "Online applications, document upload, interviews and offers." },
      { title: "Course marketplaces", body: "Sell courses with payments, coupons and instructor payouts." },
      { title: "Assessments", body: "Online tests, assignments and grading workflows." },
      { title: "Student and parent portals", body: "Schedules, results, fees and messages in one place." },
      { title: "AI tutoring and feedback", body: "AI assistance grounded in course material, with instructor oversight." },
    ],
    services: ["saas-development", "web-application-development", "mobile-app-development", "ai-development"],
    projects: ["subscription-saas-platform", "ai-customer-support-platform"],
    faqs: [
      { q: "Can you integrate with video conferencing?", a: "Yes. Live classes can be scheduled and launched from the platform using established video providers." },
      { q: "Can learners pay online?", a: "Yes, with one-off payments, instalments or subscriptions through established payment providers." },
    ],
  },
  {
    slug: "travel-hospitality",
    seo: { title: "Travel & Hospitality Software Development", description: "Custom travel and hospitality software: booking engines, package management, guest apps, operations dashboards and supplier integrations." },
    headline: "Software for travel and hospitality businesses",
    intro: "Travel and hospitality depend on availability, timing and service. We build booking, operations and guest-facing software that keeps inventory accurate and guests informed.",
    challenges: [
      { title: "Inventory across suppliers", body: "Rooms, seats and activities are managed in separate systems." },
      { title: "Payment chasing", body: "Deposits and balances are collected manually." },
      { title: "Guest communication", body: "Itineraries and updates are sent by hand." },
    ],
    useCases: [
      { title: "Booking engines", body: "Real-time availability, pricing and online payment." },
      { title: "Package management", body: "Combine hotels, transport and activities into sellable packages." },
      { title: "Guest apps", body: "Itineraries, check-in, requests and offers on the guest's phone." },
      { title: "Operations dashboards", body: "Arrivals, departures, housekeeping and supplier confirmations." },
      { title: "Agent and partner portals", body: "Partner bookings with commissions and allocations." },
      { title: "AI guest support", body: "Answers to common questions on WhatsApp and web chat, with staff handover." },
    ],
    services: ["web-application-development", "mobile-app-development", "custom-software-development", "ai-agent-development"],
    projects: ["travel-booking-system", "ai-customer-support-platform"],
    faqs: [
      { q: "Can you connect to channel managers or supplier systems?", a: "Where they offer APIs or standard feeds, yes. We assess each supplier connection during discovery." },
      { q: "Do you support multiple currencies?", a: "Yes, for pricing, payments and reporting, through providers that support the currencies you need." },
    ],
  },
  {
    slug: "manufacturing",
    seo: { title: "Manufacturing Software Development", description: "Custom manufacturing software: production planning, inventory and materials, quality control, shop-floor apps and ERP integration." },
    headline: "Software for manufacturers",
    intro: "Manufacturers balance materials, machines, people and orders. We build planning, inventory and quality software that connects the shop floor with the office.",
    challenges: [
      { title: "Planning in spreadsheets", body: "Production schedules break when orders or materials change." },
      { title: "Material shortages", body: "Stock problems are found when production is about to start." },
      { title: "Paper quality records", body: "Inspections are hard to search and trace." },
    ],
    useCases: [
      { title: "Production planning", body: "Work orders, capacity and schedules that update with demand." },
      { title: "Materials and inventory", body: "Raw materials, WIP and finished goods by location and batch." },
      { title: "Quality management", body: "Inspections, non-conformance and traceability records." },
      { title: "Shop-floor apps", body: "Tablet apps for job status, checklists and downtime reasons." },
      { title: "Supplier portals", body: "Purchase orders, confirmations and delivery schedules shared with suppliers." },
      { title: "Operations dashboards", body: "Output, scrap, on-time delivery and machine utilisation." },
    ],
    services: ["erp-development", "custom-software-development", "business-automation", "mobile-app-development"],
    projects: ["enterprise-inventory-management", "workflow-automation-platform", "hr-payroll-software"],
    faqs: [
      { q: "Can you connect to our machines?", a: "Where machines expose data through standard protocols or gateways, we can bring it into dashboards. We assess hardware connectivity case by case." },
      { q: "Do you replace our ERP?", a: "Not necessarily. We often build focused modules that integrate with an existing ERP or accounting system." },
    ],
  },
  {
    slug: "media-entertainment",
    seo: { title: "Media & Entertainment Software Development", description: "Custom media software: content platforms, subscription and paywall systems, rights and royalties tracking, and audience analytics." },
    headline: "Software for media and entertainment",
    intro: "Media businesses need platforms that deliver content smoothly and turn audiences into revenue. We build content, subscription and rights management software.",
    challenges: [
      { title: "Monetisation", body: "Subscriptions, ads and one-off purchases need to work together." },
      { title: "Rights tracking", body: "Licences and royalties are tracked in spreadsheets." },
      { title: "Audience data", body: "Engagement data is split across platforms." },
    ],
    useCases: [
      { title: "Content platforms", body: "Web and app platforms for video, audio or articles." },
      { title: "Subscriptions and paywalls", body: "Plans, trials, access rules and payments." },
      { title: "Rights and royalties", body: "Contracts, territories, windows and royalty calculations." },
      { title: "Creator and contributor portals", body: "Uploads, approvals and payouts for contributors." },
      { title: "Audience analytics", body: "Engagement and revenue by content, channel and segment." },
      { title: "AI content tools", body: "Transcription, tagging and summaries to make archives searchable." },
    ],
    services: ["saas-development", "web-application-development", "mobile-app-development", "ai-development"],
    projects: ["subscription-saas-platform", "ecommerce-analytics-dashboard"],
    faqs: [
      { q: "Can you integrate with streaming providers?", a: "Yes. We typically use established video infrastructure providers for encoding and delivery, and build the platform around them." },
      { q: "Can you build subscription paywalls?", a: "Yes, including metered access, trials and bundles through established payment providers." },
    ],
  },
  {
    slug: "automotive",
    seo: { title: "Automotive Software Development", description: "Custom automotive software: dealer management, service booking, parts inventory, fleet management and customer apps." },
    headline: "Software for dealers, service centres and fleets",
    intro: "Automotive businesses run on bookings, parts and customer relationships. We build dealer, service and fleet software that keeps vehicles moving and customers informed.",
    challenges: [
      { title: "Phone-based bookings", body: "Service appointments are booked and rescheduled by phone." },
      { title: "Parts availability", body: "Jobs stall when parts aren't in stock." },
      { title: "Customer updates", body: "Customers call for status updates on repairs." },
    ],
    useCases: [
      { title: "Service booking", body: "Online booking with bay and technician capacity." },
      { title: "Workshop management", body: "Job cards, technician time and approvals for extra work." },
      { title: "Parts inventory", body: "Stock, reorders and supplier orders linked to jobs." },
      { title: "Dealer CRM", body: "Leads, test drives and follow-ups through to sale." },
      { title: "Fleet management", body: "Vehicles, maintenance schedules, fuel and driver records." },
      { title: "Customer apps", body: "Booking, status updates, invoices and payments on the phone." },
    ],
    services: ["custom-software-development", "crm-development", "mobile-app-development", "erp-development"],
    projects: ["enterprise-inventory-management", "ai-crm-platform", "logistics-management-dashboard"],
    faqs: [
      { q: "Can customers approve extra work online?", a: "Yes. Workshops can send photos and quotes for extra work, and customers approve them from a link or app." },
      { q: "Can you integrate telematics data?", a: "Where telematics providers offer APIs, yes. Data can feed maintenance schedules and fleet dashboards." },
    ],
  },
  {
    slug: "agriculture",
    seo: { title: "Agriculture Software Development", description: "Custom agriculture software: farm records, procurement and sales, traceability, field apps and supply chain coordination." },
    headline: "Software for agriculture and agribusiness",
    intro: "Agriculture businesses coordinate land, inputs, labour and buyers, often from the field with patchy connectivity. We build practical software that works where the work happens.",
    challenges: [
      { title: "Paper records", body: "Field activities and inputs are recorded on paper." },
      { title: "Traceability demands", body: "Buyers ask where and how produce was grown." },
      { title: "Coordination", body: "Procurement, harvest and sales are planned by phone." },
    ],
    useCases: [
      { title: "Farm management records", body: "Fields, crops, inputs, labour and yields." },
      { title: "Field apps with offline mode", body: "Data captured in the field and synced later." },
      { title: "Traceability", body: "Batch records from field to buyer." },
      { title: "Procurement and sales", body: "Orders, contracts and payments with buyers and suppliers." },
      { title: "Collection centre operations", body: "Weighing, grading and payments to growers." },
      { title: "Weather and sensor dashboards", body: "Data from weather services and sensors in one view." },
    ],
    services: ["custom-software-development", "mobile-app-development", "web-application-development", "erp-development"],
    projects: ["enterprise-inventory-management", "logistics-management-dashboard"],
    faqs: [
      { q: "Will apps work without mobile signal?", a: "Yes. We design field apps to store data offline and sync when connectivity returns." },
      { q: "Can farmers use the app in their own language?", a: "Yes. Interfaces can be translated and designed for users with different levels of digital experience." },
    ],
  },
  {
    slug: "insurance",
    seo: { title: "Insurance Software Development", description: "Custom insurance software: quoting tools, claims intake, policy servicing portals, document processing and agent CRMs." },
    headline: "Software for insurers, brokers and agencies",
    intro: "Insurance is document-heavy and process-driven. We build software that speeds up quoting, claims and servicing while keeping a clear record of every decision.",
    challenges: [
      { title: "Slow claims intake", body: "First notice of loss arrives by phone and email, missing details." },
      { title: "Document volume", body: "Forms and evidence are read and keyed by hand." },
      { title: "Agent productivity", body: "Brokers chase renewals and quotes across systems." },
    ],
    useCases: [
      { title: "Quoting tools", body: "Guided quote flows with rating rules and document generation." },
      { title: "Claims intake", body: "Online claims with photo upload and status tracking." },
      { title: "Policy servicing portals", body: "Customers update details, download documents and make changes." },
      { title: "Document processing", body: "AI extraction from claim forms and evidence, with adjuster review." },
      { title: "Agent and broker CRMs", body: "Renewals, quotes and commissions tracked in one place." },
      { title: "Workflow automation", body: "Routing, approvals and reminders across the policy lifecycle." },
    ],
    note: {
      heading: "Regulated processes",
      body: "Insurance processes are subject to rules that vary by jurisdiction and line of business. We build configurable rules, audit trails and access controls, and work with your compliance team on the specific requirements.",
    },
    services: ["custom-software-development", "ai-development", "business-automation", "crm-development"],
    projects: ["ai-document-management-system", "healthcare-appointment-system", "ai-crm-platform"],
    faqs: [
      { q: "Can AI make claim decisions?", a: "We design AI to assist, such as extracting data and flagging missing information, with decisions made by qualified staff." },
      { q: "Can you integrate with our policy administration system?", a: "Where it offers APIs or data exports, yes. We assess integration options during discovery." },
    ],
  },
  {
    slug: "professional-services",
    seo: { title: "Software for Professional Services Firms", description: "Custom software for professional services: client portals, project and time tracking, billing, document workflows and CRM." },
    headline: "Software for agencies, consultancies and firms",
    intro: "Professional services firms sell time and expertise, so every hour lost to admin matters. We build portals, workflow and billing software that lets your people focus on client work.",
    challenges: [
      { title: "Client communication", body: "Documents and updates are scattered across email threads." },
      { title: "Unbilled time", body: "Time tracking is incomplete, so work goes unbilled." },
      { title: "Onboarding effort", body: "New clients mean repetitive forms and checks." },
    ],
    useCases: [
      { title: "Client portals", body: "Documents, approvals, invoices and updates in one secure place." },
      { title: "Project and time tracking", body: "Budgets, tasks and time linked to billing." },
      { title: "Billing and invoicing", body: "Retainers, milestones and hourly billing with online payment." },
      { title: "Client onboarding", body: "Engagement letters, forms and checks completed online." },
      { title: "Proposal and CRM tools", body: "Pipelines and proposals tailored to how you win work." },
      { title: "Knowledge assistants", body: "AI search across your templates, precedents and past work." },
    ],
    services: ["custom-software-development", "crm-development", "web-application-development", "ai-agent-development"],
    projects: ["ai-crm-platform", "workflow-automation-platform", "ai-document-management-system"],
    faqs: [
      { q: "Can the portal be branded as our firm?", a: "Yes. Client portals use your branding and can run on your own domain." },
      { q: "Can you integrate with our accounting software?", a: "Yes. Invoices and payments can sync with your accounting package." },
    ],
  },
  {
    slug: "telecommunications",
    seo: { title: "Telecommunications Software Development", description: "Custom telecom software: self-service portals, order and provisioning workflows, field engineer apps and AI customer support." },
    headline: "Software for telecom and connectivity providers",
    intro: "Telecom providers manage large customer bases, complex orders and field operations. We build self-service, workflow and support software that reduces calls and speeds up installs.",
    challenges: [
      { title: "Call volume", body: "Routine requests flood support lines." },
      { title: "Order handoffs", body: "Orders pass between sales, provisioning and field teams by email." },
      { title: "Field coordination", body: "Engineers lack job details and customer history on site." },
    ],
    useCases: [
      { title: "Customer self-service portals", body: "Plans, usage, bills, upgrades and fault reports online." },
      { title: "Order and provisioning workflows", body: "Orders tracked from sale to activation with clear ownership." },
      { title: "Field engineer apps", body: "Jobs, maps, checklists and photos on the engineer's phone." },
      { title: "AI customer support", body: "Answers to routine questions and fault triage before handover." },
      { title: "Network operations dashboards", body: "Tickets, outages and SLAs in one view." },
      { title: "Partner and reseller portals", body: "Orders and commissions for channel partners." },
    ],
    services: ["web-application-development", "mobile-app-development", "ai-agent-development", "business-automation"],
    projects: ["ai-customer-support-platform", "workflow-automation-platform", "logistics-management-dashboard"],
    faqs: [
      { q: "Can you integrate with our billing and OSS/BSS systems?", a: "Where they provide APIs, yes. We assess integration options and data flows during discovery." },
      { q: "Can AI handle fault reports?", a: "AI can collect details, run basic checks and route tickets, with engineers handling diagnosis and fixes." },
    ],
  },
  {
    slug: "energy-utilities",
    seo: { title: "Energy & Utilities Software Development", description: "Custom energy and utilities software: asset maintenance, field crew apps, customer portals, outage communication and reporting." },
    headline: "Software for energy and utility operations",
    intro: "Energy and utility providers maintain physical assets across large areas while serving customers who expect clear information. We build maintenance, field and customer software for those operations.",
    challenges: [
      { title: "Asset records", body: "Maintenance history is incomplete or on paper." },
      { title: "Field coordination", body: "Crews receive jobs by phone and report back late." },
      { title: "Customer communication", body: "Outage and billing questions overwhelm contact centres." },
    ],
    useCases: [
      { title: "Asset and maintenance management", body: "Asset registers, inspections and planned maintenance." },
      { title: "Field crew apps", body: "Work orders, safety checklists and photos, with offline support." },
      { title: "Customer portals", body: "Accounts, bills, usage and service requests." },
      { title: "Outage communication", body: "Status pages and notifications by SMS and email." },
      { title: "Meter and sensor dashboards", body: "Readings and alerts from meters and sensors." },
      { title: "Regulatory reporting", body: "Reports assembled from operational data." },
    ],
    services: ["custom-software-development", "mobile-app-development", "web-application-development", "cloud-devops"],
    projects: ["logistics-management-dashboard", "workflow-automation-platform"],
    faqs: [
      { q: "Can field apps work in remote areas?", a: "Yes. Apps store work orders and records offline and sync when crews are back in coverage." },
      { q: "Can you integrate with GIS?", a: "Where your GIS exposes data through APIs or standard formats, yes. We assess mapping requirements during discovery." },
    ],
  },
  {
    slug: "startups-saas",
    seo: { title: "Software Development for Startups & SaaS", description: "Software development for startups and SaaS businesses: MVPs, multi-tenant platforms, product teams, AI features and scaling support." },
    headline: "A product team for startups and SaaS businesses",
    intro: "Startups need to move fast without building a product they'll have to throw away. We help founders scope, design, build and grow SaaS products, as a full team or alongside your own engineers.",
    challenges: [
      { title: "Time to market", body: "Every month before launch costs runway and feedback." },
      { title: "Hiring delays", body: "Building an engineering team takes longer than the roadmap allows." },
      { title: "Early technical debt", body: "Shortcuts in the first version slow every release after it." },
    ],
    useCases: [
      { title: "MVP development", body: "A focused first release on solid foundations." },
      { title: "Multi-tenant SaaS platforms", body: "Accounts, tenancy, roles and billing done properly." },
      { title: "Dedicated product teams", body: "Engineers, design and QA working through your roadmap." },
      { title: "AI product features", body: "AI capabilities built into your product with quality measurement." },
      { title: "Scaling and performance", body: "Architecture and infrastructure work as usage grows." },
      { title: "Technical due diligence support", body: "Documentation and architecture notes for investor reviews." },
    ],
    services: ["saas-development", "mvp-development", "hire-software-developers", "ai-development"],
    projects: ["subscription-saas-platform", "ai-crm-platform", "workflow-automation-platform"],
    faqs: [
      { q: "Do you work with pre-seed founders?", a: "Yes. Many projects start with a scoping workshop and prototype before a larger build, which keeps early spending proportionate." },
      { q: "Can you work with our in-house developers?", a: "Yes. We can provide a full team, extend your team, or support your engineers with architecture and reviews." },
    ],
  },
];

export function industryContent(slug: string): IndustryContent | undefined {
  return INDUSTRY_CONTENT.find((industry) => industry.slug === slug);
}
