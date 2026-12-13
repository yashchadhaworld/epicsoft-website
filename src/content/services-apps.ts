import { PRICING_MESSAGE } from "./engagement";
import type { ServiceContent } from "./service-types";

export const APP_AND_TEAM_SERVICES: ServiceContent[] = [
  /* ── Mobile App Development ──────────────────────────────────────────── */
  {
    slug: "mobile-app-development",
    seo: {
      title: "Mobile App Development Company: iOS & Android",
      description:
        "iOS and Android app development with Flutter, React Native, Swift and Kotlin: apps for customers, field teams and on-demand services, from design to app store launch.",
    },
    hero: {
      headline: "Mobile Apps Your Customers and Teams Will Use",
      subheadline:
        "We design and build iOS and Android apps, connected to your systems and published to the app stores, whether you need a customer app, a field app or an on-demand platform.",
      points: [
        "Cross-platform with Flutter or React Native, or native Swift and Kotlin",
        "Offline support, push notifications and secure sign-in",
        "App Store and Google Play submission handled for you",
      ],
    },
    preview: "mobile",
    previewCaption: "a field sales companion app alongside its web dashboard",
    intro: {
      heading: "Apps that earn a place on the home screen",
      paragraphs: [
        "People keep apps that save them time and delete the rest. A good business app does a few things very well: it opens fast, works on a poor connection, sends notifications that matter and never loses what you typed.",
        "We build the app and everything behind it: the API, admin dashboard, notifications and analytics, so the app is part of your business rather than a standalone project.",
      ],
    },
    capabilities: {
      heading: "Mobile development services",
      items: [
        { title: "iOS development", body: "Native Swift apps where you need platform-specific features or performance." },
        { title: "Android development", body: "Native Kotlin apps for Android-first markets and devices." },
        { title: "Flutter applications", body: "One codebase for iOS and Android with a consistent, custom interface." },
        { title: "React Native applications", body: "Cross-platform apps that share code and skills with your React web app." },
        { title: "Enterprise mobile applications", body: "Apps for field staff, inspections and warehouses, with device management and offline sync." },
        { title: "On-demand service applications", body: "Booking, dispatch, live tracking and payments for customers, providers and admins." },
        { title: "Mobile application modernization", body: "Rebuilding or upgrading ageing apps, improving performance and store ratings." },
        { title: "App backends and admin panels", body: "APIs, databases and dashboards to manage users, content and orders." },
      ],
    },
    audience: {
      heading: "Typical mobile projects",
      items: [
        { title: "Customer apps", body: "Ordering, booking, loyalty and account management for your customers." },
        { title: "Field and workforce apps", body: "Jobs, checklists, photos and signatures for staff away from a desk." },
        { title: "Marketplace and on-demand apps", body: "Two- or three-sided apps connecting customers with providers." },
        { title: "Companion apps for SaaS", body: "Mobile access to your web platform's most-used features." },
      ],
    },
    features: {
      heading: "Built into our apps",
      items: [
        "Secure sign-in with biometrics",
        "Push notifications with user preferences",
        "Offline mode with background sync",
        "In-app payments and subscriptions",
        "Maps, location and live tracking",
        "Camera, scanning and file uploads",
        "Crash reporting and analytics",
        "Accessibility for screen readers and large text",
      ],
    },
    sections: [
      {
        id: "native-vs-cross",
        kind: "list",
        heading: "Cross-platform or native?",
        intro: "We recommend the approach after understanding your features, users and team. As a rule of thumb:",
        items: [
          { title: "Flutter", body: "A good default for custom-designed apps on both platforms from one codebase." },
          { title: "React Native", body: "A strong choice when your web product uses React and you want to share code and people." },
          { title: "Native Swift and Kotlin", body: "Best for heavy use of device hardware, advanced graphics or platform-specific features." },
          { title: "Progressive web app", body: "Sometimes the right answer: no app store, instant updates, and good enough for many internal tools." },
        ],
      },
    ],
    processNotes: [
      "We clarify who uses the app, where and how often, and which device features it needs.",
      "We choose cross-platform or native, plan the backend and define the first release.",
      "We design the key flows for small screens and one-handed use, then test a prototype.",
      "We build the app, API and admin panel in iterations, with test builds on your phone throughout.",
      "We test on a range of real devices and OS versions, including poor connections.",
      "We handle store submission, monitor crash reports after launch and plan updates.",
    ],
    tech: ["mobile", "backend", "databases", "cloud", "payments"],
    engagement: ["fixed-price", "mvp", "dedicated-team", "maintenance"],
    pricingFactors: [
      "iOS, Android or both",
      "Number of screens and user types",
      "Offline, real-time or location features",
      "Backend and admin panel scope",
      "Integrations and payments",
    ],
    faqs: [
      { q: "How much does it cost to build a mobile app?", a: PRICING_MESSAGE },
      {
        q: "Do you publish apps to the App Store and Google Play?",
        a: "Yes. We prepare store listings, handle submission and respond to review feedback. Apps are published under your own developer accounts, so you own them.",
      },
      {
        q: "Should we build a mobile app or a web app?",
        a: "If users need notifications, offline access, the camera or frequent daily use, a mobile app is usually worth it. For occasional use, a responsive web app or progressive web app may be enough.",
      },
      {
        q: "Can you take over our existing app?",
        a: "Yes. We review the code, fix urgent issues and plan improvements or a rebuild, depending on what the review finds.",
      },
      {
        q: "Do you maintain apps after launch?",
        a: "Yes. Phones and operating systems change every year, so we offer maintenance plans covering OS updates, dependency upgrades, fixes and improvements.",
      },
    ],
    related: ["web-application-development", "ui-ux-design", "mvp-development", "software-testing-qa"],
  },

  /* ── Web Application Development ─────────────────────────────────────── */
  {
    slug: "web-application-development",
    seo: {
      title: "Custom Web Application Development Services",
      description:
        "Custom web application development: customer portals, B2B platforms, marketplaces, booking systems, admin dashboards and progressive web apps built for performance.",
    },
    hero: {
      headline: "Web Applications That Run Your Business Online",
      subheadline:
        "Customer portals, B2B platforms, marketplaces, booking systems and dashboards, designed for your users and built to be fast, secure and easy to extend.",
      points: [
        "Portals, marketplaces, booking platforms and dashboards",
        "Fast, accessible interfaces that work on any device",
        "Secure APIs and integrations with your existing systems",
      ],
    },
    preview: "real-estate",
    previewCaption: "a property management portal with occupancy, rent collection and work orders",
    intro: {
      heading: "More than a website",
      paragraphs: [
        "A web application is software your customers, partners or staff log in to and use: to book, order, track, approve or manage something. It has to be as reliable as any desktop tool and as easy as the best consumer apps.",
        "We build web applications with modern frameworks, server-side rendering for speed, and a clean API underneath, so the same backend can later serve a mobile app or partner integrations.",
      ],
    },
    capabilities: {
      heading: "Web applications we build",
      items: [
        { title: "Custom web applications", body: "Software tailored to a specific process, used in the browser on any device." },
        { title: "Progressive web applications", body: "Installable web apps with offline support and push notifications." },
        { title: "Enterprise websites", body: "Large, content-rich sites with a CMS, integrations and strict performance budgets." },
        { title: "Customer portals", body: "Self-service accounts for orders, invoices, documents and support." },
        { title: "B2B platforms", body: "Ordering, pricing, quoting and account management for business customers." },
        { title: "Online marketplaces", body: "Multi-vendor platforms with listings, payments, payouts and reviews." },
        { title: "Booking platforms", body: "Availability, scheduling, payments and reminders for appointments, rooms or rentals." },
        { title: "Admin dashboards", body: "Back-office tools for managing users, content, orders and settings." },
      ],
    },
    audience: {
      heading: "Who we build web apps for",
      items: [
        { title: "Service businesses going digital", body: "Move bookings, quotes and client communication online." },
        { title: "B2B suppliers", body: "Let trade customers order, reorder and track without phoning." },
        { title: "Marketplace founders", body: "Connect buyers and sellers with payments and trust built in." },
        { title: "Operations teams", body: "Replace a tangle of shared spreadsheets with one secure tool." },
      ],
    },
    features: {
      heading: "Engineering standards",
      items: [
        "Server-side rendering for fast first loads",
        "Accessible interfaces following WCAG guidelines",
        "Role-based access and audit logging",
        "Search, filters and bulk actions",
        "Secure payments through established providers",
        "Automated testing and deployment",
        "Performance monitoring after launch",
        "Documented APIs for integrations",
      ],
    },
    processNotes: [
      "We identify the users, what each needs to accomplish and the systems the app must connect to.",
      "We plan the architecture, data model and releases, starting with the highest-value journey.",
      "We design responsive screens for each role and test the main journeys with real users.",
      "We build front end, API and integrations in iterations, deploying to staging continuously.",
      "We test functionality, accessibility, performance and security before each release.",
      "We launch, monitor performance and errors, and continue improving under a support plan.",
    ],
    tech: ["frontend", "backend", "databases", "cloud", "payments"],
    engagement: ["fixed-price", "dedicated-team", "hourly", "maintenance"],
    pricingFactors: [
      "Number of user roles and journeys",
      "Payments, bookings or marketplace logic",
      "Integrations with other systems",
      "Content management needs",
      "Performance, accessibility and security requirements",
    ],
    faqs: [
      { q: "How much does a web application cost?", a: PRICING_MESSAGE },
      {
        q: "What's the difference between a website and a web application?",
        a: "A website mainly presents information. A web application lets users sign in and do things: book, buy, manage, approve or report. Many projects combine both.",
      },
      {
        q: "Which framework do you use?",
        a: "Usually React with Next.js and TypeScript, backed by Node.js or Python and PostgreSQL. If your team already works with Angular, Vue, Laravel, Java or .NET, we can work in those.",
      },
      {
        q: "Will the web app work on phones?",
        a: "Yes. Every interface is designed responsively, and we can make it installable as a progressive web app if offline access or notifications are useful.",
      },
      {
        q: "Can you integrate with our ERP, CRM or payment provider?",
        a: "Yes. Integrations are part of most web application projects. We review the APIs available during discovery.",
      },
    ],
    related: ["custom-software-development", "ui-ux-design", "ecommerce-development", "mobile-app-development"],
  },

  /* ── Hire Software Developers ────────────────────────────────────────── */
  {
    slug: "hire-software-developers",
    seo: {
      title: "Hire Dedicated Software Developers & Teams",
      description:
        "Hire dedicated software developers or a full team: React, Node.js, Python, mobile and AI engineers who work in your process, tools and time zone overlap.",
    },
    hero: {
      headline: "Add Experienced Developers to Your Team",
      subheadline:
        "Dedicated developers and complete product teams who work in your tools and process, so you can ship more without a long hiring cycle.",
      points: [
        "Individual developers or a team with a lead, QA and design",
        "Working hours that overlap with your team",
        "Scale up or down with notice as your roadmap changes",
      ],
    },
    preview: "workflow",
    previewCaption: "an engineering workflow with runs, approvals and history",
    intro: {
      heading: "Engineering capacity without the hiring delay",
      paragraphs: [
        "Hiring good engineers takes time, and roadmaps don't wait. Our developers join your team for as long as you need them, working on your backlog, in your repository and your communication tools.",
        "Unlike freelancer marketplaces, you get continuity and backup: if someone is unavailable, the work doesn't stop, and the team lead keeps quality consistent.",
      ],
    },
    capabilities: {
      heading: "Engagement options",
      items: [
        { title: "Dedicated developers", body: "Full-time engineers assigned to your product, managed day to day by you." },
        { title: "Dedicated product teams", body: "A small cross-functional team with a tech lead who owns delivery against your goals." },
        { title: "IT staff augmentation", body: "Specific skills to fill gaps in your existing team, for a project or a period." },
        { title: "Technical leadership", body: "An experienced lead or architect to guide your in-house developers." },
        { title: "QA and test automation engineers", body: "Specialists to raise quality and release confidence." },
        { title: "Team transition", body: "When you're ready to hire in-house, we help recruit and hand over." },
      ],
    },
    audience: {
      heading: "Roles we provide",
      items: [
        { title: "Frontend and full-stack", body: "React, Next.js, Angular, Vue and TypeScript engineers." },
        { title: "Backend", body: "Node.js, Python, Django, FastAPI, Laravel, Java and .NET engineers." },
        { title: "Mobile", body: "Flutter, React Native, Swift and Kotlin developers." },
        { title: "AI, data and DevOps", body: "Engineers for AI features, data pipelines, cloud and CI/CD." },
      ],
    },
    features: {
      heading: "How dedicated teams work with you",
      items: [
        "Your backlog, your sprint rhythm, your tools",
        "Daily overlap hours for calls and reviews",
        "Code in your repository from day one",
        "Regular check-ins on performance and fit",
        "Replacement if someone isn't the right fit",
        "Monthly billing per team member",
      ],
    },
    sections: [
      {
        id: "start",
        kind: "options",
        heading: "Getting started",
        options: [
          { title: "Tell us the roles", body: "Share the skills, seniority and how long you expect to need them.", items: ["Tech stack and level", "Working hours overlap", "Start date"] },
          { title: "Meet the candidates", body: "Interview proposed developers and review their experience.", items: ["Technical interview", "Trial task if you wish", "Your final say"] },
          { title: "Onboard and start", body: "Developers join your tools and start on real work in the first week.", items: ["Access and onboarding", "First tasks agreed", "Regular reviews"] },
        ],
      },
    ],
    processNotes: [
      "We understand your product, team structure, tech stack and the roles you need.",
      "We propose developers or a team shape, with profiles and an engagement plan.",
      "Where design is needed, designers join your process alongside developers.",
      "Developers work on your backlog in your sprints, with code reviews and documentation.",
      "QA engineers or developers write automated tests as part of your definition of done.",
      "We review fit and performance regularly and adjust the team as your roadmap changes.",
    ],
    tech: ["frontend", "backend", "mobile", "databases", "ai", "cloud"],
    engagement: ["dedicated-team", "hourly"],
    pricingFactors: ["Roles and seniority", "Number of team members", "Length of engagement", "Overlap hours required", "Management and QA support"],
    faqs: [
      { q: "How much does it cost to hire a dedicated developer?", a: PRICING_MESSAGE },
      {
        q: "How quickly can developers start?",
        a: "It depends on the roles and availability at the time. We'll give you a realistic start date with the proposal, after understanding the skills you need.",
      },
      {
        q: "Who manages the developers?",
        a: "With dedicated developers, you direct the work day to day. With a dedicated team, our tech lead manages delivery against your priorities.",
      },
      {
        q: "What if a developer isn't the right fit?",
        a: "Tell us and we'll discuss it promptly. If needed, we propose a replacement and handle the handover.",
      },
      {
        q: "Who owns the code they write?",
        requires: "CLIENT_OWNS_IP",
        a: "You do, under the terms of our agreement. Developers work in your repository, and the intellectual property for the work transfers to you once invoices are paid.",
      },
    ],
    related: ["custom-software-development", "saas-development", "software-testing-qa", "cloud-devops"],
  },

  /* ── Digital Transformation ──────────────────────────────────────────── */
  {
    slug: "digital-transformation",
    seo: {
      title: "Digital Transformation & Legacy Modernization",
      description:
        "Digital transformation services: business process automation, legacy software modernization, workflow digitization, system integration and technology consulting.",
    },
    hero: {
      headline: "Modernize How Your Business Runs, Step by Step",
      subheadline:
        "We help established businesses replace paper, spreadsheets and ageing systems with connected software, in planned stages that keep the business running.",
      points: [
        "Legacy software modernization without a risky big-bang switch",
        "Paper and spreadsheet processes turned into digital workflows",
        "Systems integrated so data is entered once",
      ],
    },
    preview: "workflow",
    previewCaption: "a digitised order-to-invoice process with approvals",
    intro: {
      heading: "Transformation that respects how you work",
      paragraphs: [
        "Digital transformation is a grand phrase for practical work: finding where time, money and information are lost, and fixing it with the right software. Most of that work is in the unglamorous middle of the business.",
        "We favour incremental change. Each step must be useful on its own, so the business benefits early and the risk of any single change stays small.",
      ],
    },
    capabilities: {
      heading: "Transformation services",
      items: [
        { title: "Business process automation", body: "Repetitive processes automated, with approvals and exception handling." },
        { title: "Legacy software modernization", body: "Ageing systems refactored, rebuilt or replaced in planned stages." },
        { title: "Digital workflow development", body: "Paper forms and email chains turned into tracked digital workflows." },
        { title: "Enterprise system integration", body: "CRM, ERP, accounting and industry systems connected through APIs and events." },
        { title: "Technology consulting", body: "Independent assessment of your systems, options and a practical roadmap." },
        { title: "Data migration and cleanup", body: "Moving and cleaning data from old systems without losing history." },
      ],
    },
    audience: {
      heading: "When to call us",
      items: [
        { title: "A critical system is ageing", body: "The software works but is unsupported, slow or understood by one person." },
        { title: "Growth is exposing manual work", body: "Processes that worked at your old size are now bottlenecks." },
        { title: "Systems don't talk to each other", body: "Staff re-enter data and reconcile reports by hand." },
        { title: "You need a plan before spending", body: "You want an independent view of options and costs first." },
      ],
    },
    sections: [
      {
        id: "approaches",
        kind: "list",
        heading: "Modernization approaches",
        intro: "There is no single right answer. We assess each system and recommend one of these, or a combination:",
        items: [
          { title: "Rehost", body: "Move the system to modern infrastructure with minimal code changes. Quick, but limited gains." },
          { title: "Refactor", body: "Improve the existing code in place, module by module, while it keeps running." },
          { title: "Rebuild incrementally", body: "Replace the system piece by piece behind the same interfaces, retiring old parts as new ones go live." },
          { title: "Replace", body: "Adopt a packaged product where one fits, and integrate it with the rest of your systems." },
        ],
      },
    ],
    processNotes: [
      "We map your processes and systems, and interview the people who use them daily.",
      "We recommend an approach and a phased roadmap, with costs and risks for each phase.",
      "We design new workflows with the teams affected, so change is adopted rather than imposed.",
      "We build and integrate in stages, running new and old systems side by side where needed.",
      "We test with real data and parallel runs before each cutover.",
      "We migrate, train and support each stage, then move to the next one on the roadmap.",
    ],
    tech: ["backend", "frontend", "databases", "cloud", "ai"],
    engagement: ["enterprise", "fixed-price", "dedicated-team"],
    pricingFactors: ["Number and age of systems involved", "Data volume and quality", "Integration complexity", "Business continuity requirements", "Training and change management"],
    faqs: [
      { q: "How much does a modernization project cost?", a: PRICING_MESSAGE },
      {
        q: "Do we have to replace everything at once?",
        a: "No, and we usually advise against it. Incremental modernization replaces one part at a time, so the business keeps running and each step can be tested.",
      },
      {
        q: "Can you work with old technology we still depend on?",
        a: "Usually, yes. We assess the code and infrastructure first, then decide whether to extend, wrap with an API, or gradually replace it.",
      },
      {
        q: "Will our data be safe during migration?",
        a: "We migrate in rehearsed steps with backups, validation checks and the option to roll back, and run old and new systems in parallel where the risk justifies it.",
      },
    ],
    related: ["business-automation", "custom-software-development", "cloud-devops", "erp-development"],
  },

  /* ── eCommerce Development ───────────────────────────────────────────── */
  {
    slug: "ecommerce-development",
    seo: {
      title: "Custom eCommerce Development Services",
      description:
        "Custom eCommerce development: storefronts, B2B ordering portals, marketplaces, headless commerce and integrations with inventory, payments, shipping and accounting.",
    },
    hero: {
      headline: "eCommerce Built for How You Sell",
      subheadline:
        "Custom storefronts, B2B ordering and marketplace platforms, connected to your inventory, payments, shipping and accounting.",
      points: [
        "Headless storefronts and custom checkout experiences",
        "B2B pricing, quotes, credit terms and reorders",
        "Integrated with inventory, shipping and accounting",
      ],
    },
    preview: "ecommerce",
    previewCaption: "an eCommerce analytics dashboard with channel revenue and checkout funnel",
    intro: {
      heading: "When a template store isn't enough",
      paragraphs: [
        "Hosted platforms are a great start. Businesses outgrow them when they need custom pricing for trade customers, complex product configuration, several sales channels sharing stock, or a checkout that matches how they actually sell.",
        "We extend your existing platform where that's sensible, or build a custom or headless commerce solution where it isn't.",
      ],
    },
    capabilities: {
      heading: "eCommerce services",
      items: [
        { title: "Custom storefronts", body: "Fast, branded shopping experiences, often headless on top of a commerce engine." },
        { title: "B2B ordering portals", body: "Customer-specific pricing, quick reorder, quotes, approvals and credit terms." },
        { title: "Marketplaces", body: "Multi-vendor catalogues, commissions, payouts and vendor dashboards." },
        { title: "Product configurators", body: "Custom options, bundles and made-to-order products with live pricing." },
        { title: "Commerce integrations", body: "Inventory, ERP, shipping carriers, payment providers and accounting." },
        { title: "Platform extensions", body: "Custom apps and features for your existing commerce platform." },
      ],
    },
    audience: {
      heading: "Who we help",
      items: [
        { title: "Growing direct-to-consumer brands", body: "Outgrowing themes and plugins, needing speed and custom features." },
        { title: "Wholesalers and manufacturers", body: "Taking trade orders online with account-specific pricing." },
        { title: "Multi-channel sellers", body: "Selling through a store and marketplaces from one stock pool." },
        { title: "Marketplace founders", body: "Building a platform where others sell." },
      ],
    },
    processNotes: [
      "We review your catalogue, customers, channels and current platform.",
      "We recommend extend, headless or custom, and plan integrations and releases.",
      "We design product discovery and checkout around your buyers, then test with real customers.",
      "We build the storefront, admin and integrations, with staging available throughout.",
      "We test payments, taxes, shipping rules, performance and accessibility before launch.",
      "We launch with redirects and analytics in place, then optimise from real data.",
    ],
    tech: ["frontend", "backend", "databases", "cloud", "payments"],
    engagement: ["fixed-price", "dedicated-team", "maintenance"],
    pricingFactors: ["Catalogue size and complexity", "B2B pricing and approval rules", "Number of channels and integrations", "Custom checkout requirements", "Migration from an existing store"],
    faqs: [
      { q: "How much does a custom eCommerce build cost?", a: PRICING_MESSAGE },
      {
        q: "Should we stay on our current platform?",
        a: "Often, yes. Extending a platform that works is usually cheaper. We recommend a custom or headless build only when the platform blocks how you need to sell.",
      },
      {
        q: "Can you migrate our store without losing search rankings?",
        a: "We plan URL redirects, preserve metadata and structured data, and monitor search performance after launch to protect rankings as far as possible.",
      },
      {
        q: "Do you integrate with our ERP or inventory system?",
        a: "Yes. Stock, orders, customers and invoices can sync between your store and back-office systems.",
      },
    ],
    related: ["web-application-development", "erp-development", "ui-ux-design", "software-maintenance-support"],
  },
];
