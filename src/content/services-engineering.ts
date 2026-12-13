import { PRICING_MESSAGE } from "./engagement";
import type { ServiceContent } from "./service-types";

export const ENGINEERING_SERVICES: ServiceContent[] = [
  /* ── UI/UX Design ────────────────────────────────────────────────────── */
  {
    slug: "ui-ux-design",
    seo: {
      title: "UI/UX Design for Software Products",
      description:
        "UI/UX design for SaaS, web and mobile software: user research, journeys, wireframes, interactive prototypes and design systems that developers can build from.",
    },
    hero: {
      headline: "Software Design That Makes Complex Work Simple",
      subheadline:
        "We design interfaces for SaaS products, business systems and mobile apps, grounded in research with the people who will use them and ready for development.",
      points: ["User research, journeys and wireframes", "Interactive prototypes you can test with customers", "Design systems that keep products consistent"],
    },
    preview: "hr",
    previewCaption: "a payroll and HR interface with approvals and employee records",
    intro: {
      heading: "Design for software people use every day",
      paragraphs: [
        "Business software is used for hours at a time by people with a job to do. Good design there is less about visual flair and more about clarity: the right information at the right moment, fewer clicks for frequent tasks, and errors that explain how to fix them.",
        "Our designers work alongside our engineers, so designs are realistic to build and decisions about trade-offs happen early.",
      ],
    },
    capabilities: {
      heading: "Design services",
      items: [
        { title: "User research", body: "Interviews and observation with the people who will use the product." },
        { title: "User journeys and information architecture", body: "How each type of user moves through the product, and how content is organised." },
        { title: "Wireframes", body: "Fast, low-detail layouts to agree structure before visual design." },
        { title: "Interactive prototypes", body: "Clickable designs for usability testing, investor demos and stakeholder sign-off." },
        { title: "Visual interface design", body: "Polished, accessible screens for web and mobile." },
        { title: "Design systems", body: "Reusable components and guidelines shared by designers and developers." },
        { title: "Usability testing", body: "Sessions with real users to find where the design gets in the way." },
        { title: "UX audits", body: "Review of an existing product with prioritised, practical fixes." },
      ],
    },
    audience: {
      heading: "When design makes the difference",
      items: [
        { title: "Before building an MVP", body: "Test the core journey with customers before investing in code." },
        { title: "Low adoption of an internal tool", body: "Staff avoid the system because it's slow or confusing." },
        { title: "Trials that don't convert", body: "Sign-ups drop off during onboarding." },
        { title: "An inconsistent product", body: "Years of features have left screens that look and behave differently." },
      ],
    },
    processNotes: [
      "We meet users, review analytics and support tickets, and agree the design goals.",
      "We map journeys and structure, and decide which screens matter most.",
      "We move from wireframes to prototypes to final designs, testing at each step.",
      "We hand over components and specifications, and stay involved during development.",
      "We test the built product against the designs and with real users.",
      "After launch we review analytics and feedback to plan design improvements.",
    ],
    tech: ["frontend", "mobile"],
    engagement: ["fixed-price", "hourly", "dedicated-team"],
    pricingFactors: ["Number of user types and journeys", "Amount of research and testing", "Web, mobile or both", "Design system scope"],
    faqs: [
      { q: "How much does UI/UX design cost?", a: PRICING_MESSAGE },
      { q: "Can you design without building?", a: "Yes. We can deliver research, prototypes and production-ready designs for your own developers." },
      { q: "Which design tools do you use?", a: "Figma for design and prototyping, with components organised so developers can inspect spacing, colours and states." },
      { q: "Do you design for accessibility?", a: "Yes. We design to WCAG guidelines for contrast, keyboard use, focus states and screen reader support." },
    ],
    related: ["mvp-development", "saas-development", "web-application-development", "mobile-app-development"],
  },

  /* ── Cloud & DevOps ──────────────────────────────────────────────────── */
  {
    slug: "cloud-devops",
    seo: {
      title: "Cloud & DevOps Services: AWS, Azure, Google Cloud",
      description:
        "Cloud and DevOps services: architecture on AWS, Azure and Google Cloud, Docker and Kubernetes, CI/CD pipelines, monitoring, backups and cloud cost control.",
    },
    hero: {
      headline: "Cloud Infrastructure Your Team Can Rely On",
      subheadline:
        "We design, automate and run cloud infrastructure on AWS, Azure and Google Cloud, with deployment pipelines, monitoring and costs you can predict.",
      points: ["Cloud architecture and migration", "CI/CD pipelines and infrastructure as code", "Monitoring, backups and cost reviews"],
    },
    preview: "logistics",
    previewCaption: "an operations dashboard with live status and exceptions",
    intro: {
      heading: "Infrastructure that stays out of the way",
      paragraphs: [
        "Good infrastructure is invisible: releases are routine, outages are rare and short, and the monthly bill holds no surprises. Getting there takes automation and a few sound decisions made early.",
        "We set up environments as code, automate testing and deployment, and add the monitoring that tells you about problems before your customers do.",
      ],
    },
    capabilities: {
      heading: "Cloud and DevOps services",
      items: [
        { title: "Cloud architecture", body: "Designs on AWS, Azure or Google Cloud sized for your workload and budget." },
        { title: "Cloud migration", body: "Moving applications from servers or other providers in planned, tested steps." },
        { title: "CI/CD pipelines", body: "Automated build, test and deployment with GitHub Actions or similar." },
        { title: "Containers and Kubernetes", body: "Docker packaging and Kubernetes where the scale justifies it." },
        { title: "Infrastructure as code", body: "Environments defined in code, reviewed and versioned like the application." },
        { title: "Monitoring and alerting", body: "Uptime, errors, performance and logs with sensible alerts." },
        { title: "Backups and disaster recovery", body: "Tested backups and documented recovery steps." },
        { title: "Cloud cost optimisation", body: "Right-sizing, reserved capacity and removal of unused resources." },
      ],
    },
    audience: {
      heading: "Signs it's time",
      items: [
        { title: "Releases are stressful", body: "Deployments are manual, infrequent and sometimes break things." },
        { title: "Costs keep creeping up", body: "The cloud bill grows faster than usage." },
        { title: "Outages are found by customers", body: "There's no monitoring that alerts your team first." },
        { title: "One person knows the servers", body: "Infrastructure knowledge isn't written down or automated." },
      ],
    },
    processNotes: [
      "We review your current infrastructure, deployments, costs and incidents.",
      "We propose a target architecture and migration or improvement plan.",
      "We design dashboards and alerts around what your team needs to know.",
      "We implement infrastructure as code, pipelines and monitoring in stages.",
      "We test failover, backups and restores, and load-test critical paths.",
      "We hand over runbooks and documentation, or run the infrastructure under a support plan.",
    ],
    tech: ["cloud", "backend", "databases"],
    engagement: ["fixed-price", "maintenance", "hourly"],
    pricingFactors: ["Number of environments and services", "Migration complexity", "Compliance and security requirements", "Level of ongoing support"],
    faqs: [
      { q: "How much do cloud and DevOps services cost?", a: PRICING_MESSAGE + " Cloud provider charges are billed to your own account and are separate from our fees." },
      { q: "Which cloud provider do you recommend?", a: "It depends on your team, existing contracts and services needed. AWS, Azure and Google Cloud are all capable; we'll explain the trade-offs for your case." },
      { q: "Do we need Kubernetes?", a: "Often not. Many products run well on managed container or platform services. We recommend Kubernetes when scale or operational needs justify its complexity." },
      { q: "Whose cloud account is used?", a: "Yours. Infrastructure is created in accounts you own, so you keep full control and billing visibility." },
    ],
    related: ["software-maintenance-support", "saas-development", "digital-transformation", "software-testing-qa"],
  },

  /* ── Software Testing & QA ───────────────────────────────────────────── */
  {
    slug: "software-testing-qa",
    seo: {
      title: "Software Testing & QA Services",
      description:
        "Software testing and quality assurance: functional, regression, automated, performance, accessibility and security testing for web, mobile and APIs.",
    },
    hero: {
      headline: "Release With Confidence",
      subheadline:
        "We test web apps, mobile apps and APIs with a mix of automated suites and careful manual testing, so problems are found before your users find them.",
      points: ["Functional and regression testing", "Test automation for web, mobile and APIs", "Performance, accessibility and security checks"],
    },
    preview: "workflow",
    previewCaption: "an automated pipeline with run history and failures",
    intro: {
      heading: "Quality built in, not bolted on",
      paragraphs: [
        "Testing at the end of a project finds problems when they're most expensive to fix. We work testing into every iteration: acceptance criteria before development, automated tests alongside the code, and manual exploration of the things automation misses.",
        "For existing products, we start by covering the journeys that matter most to revenue and trust, then expand coverage over time.",
      ],
    },
    capabilities: {
      heading: "Testing services",
      items: [
        { title: "Functional testing", body: "Checking each feature against its requirements and acceptance criteria." },
        { title: "Regression testing", body: "Making sure new releases don't break what already worked." },
        { title: "Test automation", body: "End-to-end, API and unit test suites that run on every change." },
        { title: "Mobile device testing", body: "Real devices and OS versions, including poor network conditions." },
        { title: "Performance testing", body: "Load and stress tests on critical journeys and APIs." },
        { title: "Accessibility testing", body: "Keyboard, screen reader and contrast checks against WCAG." },
        { title: "Security testing", body: "Checks for common vulnerabilities, with specialist penetration testing arranged where required." },
        { title: "User acceptance testing support", body: "Test plans and coordination for your team's sign-off." },
      ],
    },
    audience: {
      heading: "When to bring in QA",
      items: [
        { title: "Bugs reaching customers", body: "Users report problems your team didn't catch." },
        { title: "Fear of releasing", body: "Releases are delayed because nobody is sure what might break." },
        { title: "A product with no tests", body: "Growth has outpaced quality practices." },
        { title: "A launch or audit coming up", body: "You need evidence that the product works and is secure." },
      ],
    },
    processNotes: [
      "We learn the product, its users and where failures would hurt most.",
      "We write a test strategy and plan, prioritised by risk.",
      "We review designs and requirements for testability and missing cases.",
      "We build automated suites and run manual tests within each iteration.",
      "We report issues with clear steps, evidence and severity, and verify fixes.",
      "We keep regression suites current and report quality trends over time.",
    ],
    tech: ["frontend", "backend", "mobile", "cloud"],
    engagement: ["dedicated-team", "fixed-price", "hourly"],
    pricingFactors: ["Size and complexity of the product", "Platforms and devices to cover", "Level of automation", "Performance and security testing needs"],
    faqs: [
      { q: "How much does software testing cost?", a: PRICING_MESSAGE },
      { q: "Can you test software another team built?", a: "Yes. We regularly test products built in-house or by other vendors, and report findings to whoever maintains the code." },
      { q: "Do you do penetration testing?", a: "We test for common vulnerabilities as part of QA. For formal penetration tests, we work with independent specialist firms when an audit or customer requires one." },
      {
        q: "Do you automate tests or test manually?",
        a: "Both. We automate the checks that must run on every release, such as key user journeys and APIs, and test manually where judgement matters: exploratory testing, usability and new features.",
      },
    ],
    related: ["software-maintenance-support", "cloud-devops", "web-application-development", "mobile-app-development"],
  },

  /* ── Software Maintenance & Support ──────────────────────────────────── */
  {
    slug: "software-maintenance-support",
    seo: {
      title: "Software Maintenance & Technical Support",
      description:
        "Software maintenance and technical support plans: monitoring, bug fixes, security updates, performance improvements and small enhancements for live software.",
    },
    hero: {
      headline: "Keep Your Software Healthy After Launch",
      subheadline:
        "Monthly maintenance and support for web apps, mobile apps and business systems, whether we built them or not.",
      points: ["Monitoring, fixes and security updates", "Agreed response times for production issues", "Hours for small improvements each month"],
    },
    preview: "logistics",
    previewCaption: "a live operations view with alerts and exceptions",
    intro: {
      heading: "Software needs looking after",
      paragraphs: [
        "Every live application depends on frameworks, libraries, operating systems and third-party services that change constantly. Without regular care, small issues accumulate into security risks, outages and costly rewrites.",
        "Our maintenance plans keep your software current and stable, with a clear process for reporting issues and a set amount of time for improvements.",
      ],
    },
    capabilities: {
      heading: "What maintenance covers",
      items: [
        { title: "Monitoring", body: "Uptime, errors and performance tracked, with alerts to our team." },
        { title: "Bug fixes", body: "Issues triaged by severity and fixed within the agreed response times." },
        { title: "Security updates", body: "Dependencies, frameworks and servers patched regularly." },
        { title: "Compatibility updates", body: "Changes for new browser, iOS and Android versions." },
        { title: "Performance tuning", body: "Slow pages and queries found and fixed." },
        { title: "Small enhancements", body: "Improvements and minor features from your list each month." },
        { title: "Backups and recovery checks", body: "Backups verified and restores tested on schedule." },
        { title: "Monthly reporting", body: "What was done, what's coming up and any risks to plan for." },
      ],
    },
    audience: {
      heading: "Who our plans suit",
      items: [
        { title: "Businesses after a launch", body: "Your product is live and needs ongoing care." },
        { title: "Teams without in-house developers", body: "You rely on software but don't employ engineers." },
        { title: "Software from a previous vendor", body: "The original developers are gone and you need someone dependable." },
        { title: "Products in steady state", body: "You need maintenance and small changes, not a full team." },
      ],
    },
    processNotes: [
      "We review the code, infrastructure and open issues to understand the software's health.",
      "We agree a plan: hours, response times, coverage and reporting.",
      "Improvements are designed with you before development, as with any project.",
      "We fix, update and improve within the plan's hours, tracked in a shared board.",
      "Every change is tested and deployed through a controlled release process.",
      "Monthly reports summarise work done and recommend what to plan next.",
    ],
    tech: ["backend", "frontend", "cloud", "databases"],
    engagement: ["maintenance", "hourly"],
    pricingFactors: ["Size and age of the software", "Response times required", "Monthly improvement hours", "Hosting and monitoring scope"],
    faqs: [
      { q: "How much does a maintenance plan cost?", a: PRICING_MESSAGE },
      { q: "Can you maintain software we didn't build?", a: "Yes. We start with a review to understand the code and its risks, then propose a plan." },
      { q: "What happens with an urgent issue?", a: "Urgent production issues are handled according to the response times in your plan. We agree those times before the plan starts." },
      {
        q: "Can a plan include small new features?",
        a: "Yes. A plan can include a set number of hours each month for improvements from your list. We agree priorities with you, and larger features are estimated separately.",
      },
    ],
    related: ["cloud-devops", "software-testing-qa", "digital-transformation", "hire-software-developers"],
  },

  /* ── Specialist services: off until confirmed in business.ts ─────────── */
  {
    slug: "big-data-analytics",
    seo: {
      title: "Big Data & Analytics Services",
      description: "Data engineering and analytics: pipelines, data warehouses, dashboards and reporting that turn scattered business data into reliable insight.",
    },
    hero: {
      headline: "Turn Scattered Data Into Reliable Answers",
      subheadline: "We build the pipelines, warehouses and dashboards that bring your business data together and keep it trustworthy.",
      points: ["Data pipelines from your systems into one warehouse", "Dashboards with consistent definitions", "Analytics that support AI and forecasting"],
    },
    preview: "ecommerce",
    previewCaption: "an analytics dashboard combining channels with consistent definitions",
    intro: {
      heading: "One version of the numbers",
      paragraphs: [
        "When each system reports differently, meetings become debates about whose numbers are right. A data platform pulls data from each source, cleans it and applies agreed definitions, so reporting is consistent and automatic.",
      ],
    },
    capabilities: {
      heading: "Data services",
      items: [
        { title: "Data pipelines", body: "Scheduled and real-time ingestion from databases, APIs and files." },
        { title: "Data warehouses", body: "Modelled, documented data ready for reporting and analysis." },
        { title: "Dashboards and reporting", body: "Self-serve dashboards for teams and executives." },
        { title: "Data quality", body: "Tests and alerts that catch broken or unexpected data." },
        { title: "Forecasting and analytics", body: "Statistical and machine learning models on top of clean data." },
        { title: "Data governance", body: "Access controls, lineage and documentation." },
      ],
    },
    audience: {
      heading: "Who it's for",
      items: [
        { title: "Multi-system businesses", body: "Data spread across CRM, ERP, store and finance tools." },
        { title: "Growing reporting needs", body: "Analysts spend most of their time preparing data." },
        { title: "AI ambitions", body: "AI projects that need clean, connected data first." },
        { title: "Regulated reporting", body: "Reports that must be accurate and auditable." },
      ],
    },
    processNotes: [
      "We list your data sources and the decisions your reports must support.",
      "We design the warehouse model, pipelines and definitions.",
      "We design dashboards around each audience's questions.",
      "We build pipelines, models and dashboards iteratively.",
      "We test data quality and reconcile figures with source systems.",
      "We document, train users and monitor pipelines after launch.",
    ],
    tech: ["databases", "backend", "cloud", "ai"],
    engagement: ["fixed-price", "dedicated-team", "maintenance"],
    pricingFactors: ["Number of data sources", "Data volume and freshness", "Dashboard scope", "Governance requirements"],
    faqs: [{ q: "How much does a data platform cost?", a: PRICING_MESSAGE }],
    related: ["ai-development", "custom-software-development", "cloud-devops", "erp-development"],
  },
  {
    slug: "iot-development",
    seo: {
      title: "IoT Software Development Services",
      description: "IoT software development: device connectivity, telemetry ingestion, remote monitoring dashboards and mobile apps for connected products and equipment.",
    },
    hero: {
      headline: "Software for Connected Devices",
      subheadline: "We build the cloud platforms, dashboards and apps that collect device data, monitor equipment and trigger action.",
      points: ["Device data ingestion and storage", "Remote monitoring dashboards and alerts", "Mobile apps for connected products"],
    },
    preview: "logistics",
    previewCaption: "a monitoring dashboard with live status and alerts",
    intro: {
      heading: "From sensor readings to decisions",
      paragraphs: [
        "Connected devices produce constant streams of data. The value comes from the software that makes sense of it: storing it reliably, spotting what matters and putting the right information in front of the right person.",
      ],
    },
    capabilities: {
      heading: "IoT software services",
      items: [
        { title: "Device connectivity", body: "Secure communication using protocols such as MQTT and HTTPS." },
        { title: "Telemetry platforms", body: "Ingestion and time-series storage for device data." },
        { title: "Monitoring dashboards", body: "Live status, history and alerts for fleets of devices." },
        { title: "Companion mobile apps", body: "Apps to set up, control and monitor connected products." },
        { title: "Rules and automation", body: "Alerts and actions triggered by device events." },
      ],
    },
    audience: {
      heading: "Who it's for",
      items: [
        { title: "Equipment manufacturers", body: "Adding remote monitoring to products." },
        { title: "Facilities and energy", body: "Monitoring assets, meters and environments." },
        { title: "Logistics", body: "Tracking vehicles, containers and conditions in transit." },
        { title: "Agriculture", body: "Sensors for soil, weather and irrigation." },
      ],
    },
    processNotes: [
      "We review devices, connectivity and the decisions the data should support.",
      "We design the data flow, storage, security model and alerting.",
      "We design dashboards and apps for operators and customers.",
      "We build ingestion, storage, dashboards and apps.",
      "We test with real or simulated devices at expected scale.",
      "We deploy, monitor and support the platform.",
    ],
    tech: ["backend", "databases", "cloud", "mobile"],
    engagement: ["fixed-price", "dedicated-team"],
    pricingFactors: ["Number of devices and message volume", "Protocols and hardware", "Dashboard and app scope", "Security requirements"],
    faqs: [{ q: "How much does IoT software development cost?", a: PRICING_MESSAGE }],
    related: ["cloud-devops", "mobile-app-development", "big-data-analytics", "custom-software-development"],
  },
  {
    slug: "blockchain-development",
    seo: {
      title: "Blockchain Development Services",
      description: "Blockchain development where it fits: smart contracts, ledger integrations and traceability, with an honest assessment of whether a blockchain is the right tool.",
    },
    hero: {
      headline: "Blockchain Where It Genuinely Fits",
      subheadline: "Smart contracts, ledger integrations and traceability solutions, starting with an honest assessment of whether a blockchain is the right tool.",
      points: ["Use-case assessment before any build", "Smart contract development and audits arranged", "Integration with existing business systems"],
    },
    preview: "documents",
    previewCaption: "a document verification interface",
    intro: {
      heading: "The right tool for the right problem",
      paragraphs: [
        "A blockchain helps when several parties who don't fully trust each other need a shared, tamper-evident record. For many other problems, a conventional database is simpler and cheaper. We'll tell you which applies.",
      ],
    },
    capabilities: {
      heading: "Blockchain services",
      items: [
        { title: "Use-case assessment", body: "An independent view of whether blockchain adds value for your case." },
        { title: "Smart contracts", body: "Contract development with tests, with independent audits arranged before launch." },
        { title: "Ledger integration", body: "Connecting business systems to blockchain networks." },
        { title: "Traceability solutions", body: "Recording provenance across a supply chain." },
      ],
    },
    audience: {
      heading: "Who it's for",
      items: [
        { title: "Supply chains", body: "Provenance shared across several companies." },
        { title: "Financial services", body: "Settlement and tokenisation projects within regulatory limits." },
        { title: "Consortia", body: "Industry groups sharing records." },
        { title: "Product companies", body: "Adding wallet or token features to an existing product." },
      ],
    },
    processNotes: [
      "We assess the problem and whether a blockchain is justified.",
      "We choose the network and architecture, including what stays off-chain.",
      "We design user flows that hide complexity from non-technical users.",
      "We build contracts and integrations with extensive tests.",
      "We arrange independent security audits before any mainnet launch.",
      "We deploy and monitor, with upgrade paths planned.",
    ],
    tech: ["backend", "frontend", "cloud"],
    engagement: ["fixed-price", "hourly"],
    pricingFactors: ["Network and contract complexity", "Audit requirements", "Integrations", "Regulatory constraints"],
    faqs: [{ q: "How much does blockchain development cost?", a: PRICING_MESSAGE }],
    related: ["custom-software-development", "web-application-development", "cloud-devops", "software-testing-qa"],
  },
  {
    slug: "digital-marketing",
    seo: {
      title: "Digital Marketing for Software Products",
      description: "Digital marketing for software and SaaS products: technical SEO, Google Ads, analytics and conversion tracking set up properly.",
    },
    hero: {
      headline: "Marketing Built on Accurate Measurement",
      subheadline: "Technical SEO, paid search and analytics for software products, with conversion tracking you can trust.",
      points: ["Technical SEO for web apps and sites", "Google Ads campaigns tied to qualified leads", "Analytics and conversion tracking set up properly"],
    },
    preview: "ecommerce",
    previewCaption: "an analytics dashboard showing channels and conversion",
    intro: {
      heading: "Marketing that engineers can respect",
      paragraphs: [
        "Most marketing problems in software companies are measurement problems. We start by making sure tracking, consent and attribution are correct, then improve search visibility and campaigns based on numbers you can trust.",
      ],
    },
    capabilities: {
      heading: "Marketing services",
      items: [
        { title: "Technical SEO", body: "Site structure, performance, structured data and indexing." },
        { title: "Paid search", body: "Google Ads campaigns optimised for qualified enquiries." },
        { title: "Analytics setup", body: "GA4, Tag Manager and consent mode configured correctly." },
        { title: "Conversion tracking", body: "Online and offline conversions, including qualified leads from your CRM." },
      ],
    },
    audience: {
      heading: "Who it's for",
      items: [
        { title: "SaaS companies", body: "Growing trials and demos efficiently." },
        { title: "B2B service firms", body: "Generating qualified enquiries from search." },
        { title: "Businesses with new websites", body: "Launching with tracking done right." },
        { title: "Teams wasting ad spend", body: "Campaigns optimised for clicks rather than customers." },
      ],
    },
    processNotes: [
      "We audit tracking, search visibility and campaign performance.",
      "We set goals tied to qualified leads and revenue, not clicks.",
      "We plan landing page improvements with your design team.",
      "We implement tracking, SEO fixes and campaign changes.",
      "We test tracking end to end before relying on the data.",
      "We report monthly and refine based on results.",
    ],
    tech: ["frontend", "cloud"],
    engagement: ["maintenance", "hourly"],
    pricingFactors: ["Channels managed", "Tracking complexity", "Content needs", "Reporting frequency"],
    faqs: [{ q: "How much do digital marketing services cost?", a: PRICING_MESSAGE + " Advertising spend is paid directly to the ad platform and is separate from our fees." }],
    related: ["web-application-development", "saas-development", "ui-ux-design", "ecommerce-development"],
  },
];
