/* Article bodies (Markdown), continued. */

export const SUBSCRIPTION_SAAS = `
A subscription SaaS product has two layers. The first is the product customers pay for. The second is the commercial machinery underneath: plans, billing, trials, renewals, failed payments and the metrics that show whether the business works. This guide covers that second layer, which is often underestimated.

## The building blocks

Most subscription platforms need:

- **Accounts and tenancy:** customer organisations, their users and roles, with data kept separate.
- **Plans and entitlements:** what each plan includes and how limits are enforced.
- **Billing:** charging customers, issuing invoices and handling taxes, through a payment provider.
- **Trials and onboarding:** getting new customers to value quickly and converting them to paid plans.
- **Lifecycle emails:** welcome, trial reminders, receipts, payment problems and renewals.
- **Back office:** tools for your team to support customers and manage accounts.
- **Metrics:** revenue and retention numbers you can trust.

## Designing plans and entitlements

Plans are a pricing decision; entitlements are how the product enforces them. Keep them separate in your design. A plan maps to a set of entitlements, such as "up to 10 users", "API access" or "advanced reports", and the product checks entitlements, never plan names.

This makes it easy to change pricing later, run promotions or create custom plans for large customers without touching product code.

## Choosing a billing provider and model

Use an established payment provider rather than handling card data yourself. Stripe, Razorpay and PayPal all support subscriptions; the right choice depends on the countries and currencies you sell in, the payment methods your customers expect and the provider's support for invoicing and tax.

Common billing models:

- **Flat rate:** one price per plan. Simple to build and to understand.
- **Per seat:** price scales with users. Requires seat counting and proration.
- **Usage-based:** price scales with consumption such as API calls or storage. Requires metering.
- **Hybrid:** a base fee plus usage or seats.

Start with the simplest model that fits your market. Complex pricing adds engineering and support work.

## Trials, upgrades and downgrades

Decide early how trials work: with or without a card, how long they last and what happens at the end. Plan upgrades and downgrades too. Upgrades usually take effect immediately with a prorated charge; downgrades often apply at the next renewal so customers keep what they paid for.

## Failed payments and dunning

Cards expire and payments fail. "Dunning" is the process of recovering those payments:

- automatic retries on a schedule;
- emails asking customers to update their card;
- a grace period before access is limited;
- clear in-app messages explaining what's needed.

Good dunning recovers revenue that would otherwise silently churn.

## Taxes, invoices and receipts

Business customers need proper invoices with their company details and tax identifiers. Depending on where you sell, you may need to charge sales tax, VAT or GST. Payment providers offer tax calculation tools; confirm your obligations with an accountant.

## Keeping your product in sync with billing

Payment providers notify your application of events, such as a renewal, a failed payment or a cancellation, through webhooks. Treat these carefully:

- **Verify signatures** so only genuine events are processed.
- **Make handlers idempotent,** because the same event can arrive more than once.
- **Retry and log failures** so nothing is silently missed.
- **Reconcile regularly** between your database and the provider.

## Admin and support tools

Your team will need to look up customers, see their plan and billing history, extend a trial, apply a credit or impersonate a user to troubleshoot (with logging). Building these early saves hours of developer time answering support questions.

## Metrics that matter

- **MRR (monthly recurring revenue):** the normalised monthly value of active subscriptions.
- **Churn:** the share of customers or revenue lost in a period.
- **Net revenue retention:** revenue from existing customers this period compared with the same customers a year ago, including expansion and churn.
- **Trial conversion:** the share of trials that become paying customers.
- **ARPA:** average revenue per account.

Calculate these from your billing data with clear definitions, and check them against the payment provider so finance and product teams see the same numbers.

## Security and compliance basics

Protect customer data with tenant isolation, role-based access, encryption in transit and at rest, audit logs and regular dependency updates. Business customers will send security questionnaires; good records make them quicker to answer.

If you're planning a subscription product, see our [SaaS development](/saas-development) service or read [how multi-tenant architecture works](/resources/multi-tenant-saas-architecture).
`;

export const MULTI_TENANT = `
Multi-tenant architecture means one running application serves many customers, called tenants, while keeping each tenant's data private. It's how most SaaS products operate, and the decisions you make about it early are among the hardest to change later.

## Single-tenant versus multi-tenant

In a **single-tenant** setup, each customer gets their own copy of the application and database. Isolation is strong, but every new customer adds servers to run, updates to deploy and costs to carry.

In a **multi-tenant** setup, customers share the application and usually some or all of the data infrastructure. Updates roll out once for everyone, and costs are shared. The challenge is making sure tenants can never see each other's data.

## Three common models

| Model | Isolation | Cost per tenant | Operational effort | Best for |
| --- | --- | --- | --- | --- |
| Shared database, shared tables | Logical, enforced by tenant ID | Lowest | Lowest | Most B2B SaaS products |
| Schema per tenant | Stronger, separate tables | Medium | Medium | Moderate tenant counts needing separation |
| Database per tenant | Strongest | Highest | Highest | Regulated or very large customers |

**Shared tables** store every tenant's rows in the same tables with a tenant ID column. It's efficient and simple to operate, and with database-level enforcement it is safe.

**Schema per tenant** gives each tenant its own set of tables inside one database. It adds separation but complicates migrations, because every schema must be updated.

**Database per tenant** offers the strongest isolation and lets you place data in specific regions, at the cost of more infrastructure to manage.

Many products use a **hybrid**: shared tables for most customers, with dedicated databases for enterprise customers who require them.

## Enforcing isolation

Relying on every query to remember a tenant filter is risky: one missed condition can expose data. Enforce isolation in the database itself. PostgreSQL's row-level security lets you define a policy once:

\`\`\`
alter table projects enable row level security;

create policy tenant_isolation on projects
  using (tenant_id = current_setting('app.tenant_id')::uuid);
\`\`\`

The application sets the current tenant at the start of each request, and the database refuses to return rows from any other tenant, even if a query forgets the filter.

Combine this with:

- tenant context resolved from the signed-in user, never from user input alone;
- background jobs, caches and file storage that carry the tenant ID;
- automated tests that deliberately try to read across tenants.

## Noisy neighbours and scaling

In a shared system, one very active tenant can slow others down. Protect against this with per-tenant rate limits, query timeouts, efficient indexes that include the tenant ID, and monitoring of usage by tenant. Large tenants can later be moved to dedicated resources if needed.

## Customisation per tenant

Tenants often need their own settings, branding or features. Handle this with configuration and feature flags rather than separate code. That keeps one codebase while giving each tenant what their plan includes.

## Data residency and enterprise requirements

Some customers require data to stay in a specific country or region, or ask for dedicated infrastructure. Plan for this early by keeping the tenant-to-database mapping flexible, even if every tenant shares one database at first.

## Moving from single-tenant to multi-tenant

If you currently host a separate copy for each customer, migrate in stages: add tenant IDs to the data model, introduce isolation policies, consolidate customers gradually and keep a rollback plan. Rushing this risks the very data leaks the change is meant to prevent.

## How to choose

For most B2B products, start with shared tables and database-enforced isolation, and design so that individual tenants can move to dedicated resources later. Choose stronger isolation from the start only if regulation or your target customers demand it.

We design and build multi-tenant platforms as part of our [SaaS development](/saas-development) service. If you're planning one, [let's talk it through](/contact).
`;

export const CUSTOM_CRM = `
A custom CRM can fit your sales process exactly, connect to the rest of your business and avoid per-seat licence costs that grow with your team. It can also fail if nobody uses it. This guide covers when a custom CRM makes sense and how to plan one that your team will adopt.

## When a custom CRM makes sense

- Your sales process has stages, approvals or rules that mainstream CRMs handle only with heavy customisation.
- Sales flows directly into delivery, scheduling or billing, and you want one system rather than several.
- Per-seat licences for a large CRM platform are becoming expensive relative to how much of it you use.
- You need deep integration with your own systems or industry tools.

If a mainstream CRM fits your process with configuration, use it. A custom build is worth it when the fit is poor and the workarounds are costly.

## Start with your sales process

Map how a deal actually moves today, from first contact to signed contract and handover:

- Where do leads come from?
- What are the real stages, and what must be true to move from one to the next?
- Who is involved at each step?
- What information do managers need to forecast?
- Where do things fall through the cracks?

This map becomes the backbone of the CRM's design.

## Core features for a first release

- Contacts and companies, with relationships between them.
- Deals with stages, values and expected close dates.
- Activities: calls, meetings, emails and notes linked to the right records.
- Tasks and reminders so follow-ups happen on time.
- A pipeline view and basic reports.
- Roles and permissions by team or territory.
- Import from your current spreadsheets or CRM.

Resist adding everything at once. Launch the core, then extend based on how people use it.

## Integrations to plan for

- **Email and calendar,** so conversations and meetings are logged automatically.
- **Website forms,** so new enquiries become leads instantly.
- **Telephony,** to log calls and recordings.
- **WhatsApp,** through the WhatsApp Business Platform, where your customers prefer messaging.
- **Accounting,** to create invoices from won deals.
- **Support tools,** so account managers see open issues.

Automatic data capture is the single biggest factor in keeping CRM data complete.

## Data migration

Moving data is often harder than expected. Plan for:

- exporting from every current source;
- cleaning duplicates and inconsistent formats;
- mapping old fields to the new data model;
- trial migrations reviewed by the people who know the data;
- a final cutover with a short freeze on changes.

## Designing for adoption

CRM projects fail on adoption more often than on technology. Design against that:

- make the most frequent tasks fast, ideally a few clicks;
- capture data automatically wherever possible;
- give reps something useful in return, such as reminders, prioritised lists and prepared context before calls;
- pilot with a small group, refine, then roll out with short training sessions.

## Reporting and forecasting

Agree definitions before building reports: what counts as a qualified lead, how stage probabilities are set, when revenue is recognised. Consistent definitions matter more than elaborate dashboards.

## Adding AI sensibly

AI can summarise calls, suggest next steps, draft follow-up emails and flag stalled deals. Introduce it once the core data is reliable, keep people in control of what is sent to customers, and measure whether it actually saves time.

## A typical project plan

1. **Discovery:** process mapping, user interviews and integration review.
2. **Design:** data model, key screens and a clickable prototype tested with reps.
3. **First release:** core CRM, imports and the most important integrations.
4. **Pilot and rollout:** a small group first, then the wider team.
5. **Extension:** quoting, automation, AI features and mobile access.

Read more about our [CRM development](/crm-development) service, or [tell us how your team sells](/contact).
`;

export const TIMELINES = `
"How long will it take?" is as common as "how much will it cost?", and the answers are linked. This guide explains what each phase of a software project involves, why timelines slip, and the decisions that make the biggest difference to when you can launch.

## What happens in each phase

**Discovery.** Understanding your goals, users, constraints and existing systems. Short, but it shapes everything after it.

**Planning.** Turning requirements into a prioritised feature list, architecture and milestone plan.

**Design.** User journeys, wireframes and final interface designs. Design can overlap with early development once the core journeys are agreed.

**Development.** Building the frontend, backend, database and integrations in short iterations, with regular demos.

**Testing.** Ongoing throughout development, with a final stabilisation period before launch.

**Deployment.** Preparing production, migrating data, launching and monitoring.

## An illustrative timeline

For a mid-sized web application with a handful of integrations, a plan might look like the table below. **These ranges illustrate how phases relate; your project's timeline depends on its scope.**

| Phase | Illustrative duration |
| --- | --- |
| Discovery | 1–2 weeks |
| Planning | 1–2 weeks |
| Design | 2–5 weeks, overlapping development |
| Development | 8–16 weeks |
| Stabilisation and final testing | 1–3 weeks |
| Launch | about 1 week |

## Typical ranges by type of project

Projects of the same type still vary widely, so treat these ranges as a starting point for discussion rather than a commitment. **They are illustrative, not a quote.**

| Type of project | Illustrative range |
| --- | --- |
| Clickable prototype to test an idea | 2–4 weeks |
| Focused MVP with one core workflow | 8–14 weeks |
| Internal tool or portal with a few integrations | 10–16 weeks |
| First release of a customer-facing SaaS platform | 4–7 months |
| Cross-platform mobile app with its own backend | 3–6 months |
| ERP-style system replacing several tools | 6–12 months, delivered in phases |

Larger systems are almost always delivered in phases, with each phase going live before the next one starts. That brings value sooner and lowers risk.

## Why timelines slip

- **Unclear requirements.** Work starts before key decisions are made, and parts are rebuilt later.
- **Slow decisions and feedback.** Every day waiting for an answer is a day the team can't move forward on that feature.
- **Integrations.** Third-party systems with poor documentation, rate limits or unexpected behaviour.
- **Data migration.** Old data is almost always messier than expected.
- **Scope growth.** Small additions accumulate into weeks of extra work.
- **Compliance and security reviews** that start late.
- **Team changes** that cost time in handover.

## How to ship sooner without cutting quality

- **Make the first release smaller.** This has the biggest effect on time to launch.
- **Decide quickly.** Nominate one person who can make product decisions and respond within a day.
- **Overlap design and development** once the core journeys are agreed.
- **Use proven services** for authentication, payments and email instead of building them.
- **Automate testing and deployment** so releases are routine.
- **Hold regular demos** so problems surface early.

## What to prepare before kickoff

A few things gathered in advance can save weeks once the project starts:

- **Users and jobs:** a list of the people who will use the software and the main things each of them needs to do.
- **Examples of today's process:** the spreadsheets, forms, documents and screens your team uses now.
- **Integration details:** access to the systems you want to connect, with any API documentation.
- **Sample data:** real examples with personal details removed, so designs and tests reflect reality.
- **Brand assets:** logo, colours and fonts, if you have them.
- **Decision-makers:** who approves designs and scope, and when they're available.

## Why adding people doesn't always help

It's tempting to add developers to finish sooner. Beyond a point, it slows things down: new people need onboarding, and more people means more coordination. This observation is known as Brooks's law. Teams can grow, but it works best when planned from the start with clear areas of ownership.

## Reading a timeline in a proposal

A credible timeline shows:

- milestones with what will be delivered at each one;
- dependencies, including what's needed from you and when;
- assumptions the plan relies on;
- a buffer for the unknowns every project has.

If a timeline has none of these, ask how it was built.

Want a realistic timeline for your project? [Request a quote](/get-a-quote) and we'll include a milestone plan.
`;

export const LEGACY_MODERNIZATION = `
Many businesses depend on software that is old, hard to change and understood by fewer people every year. Replacing it all at once is risky. This guide covers how to recognise when modernisation is needed, the options available and how to modernise while the business keeps running.

## Signs it's time

- Changes take weeks and often break something else.
- The technology is no longer supported, or security updates have stopped.
- Only one or two people understand how it works.
- It can't connect to the tools your business now relies on.
- Staff work around it with spreadsheets and manual steps.
- Hosting or licence costs keep rising.

## The risk of a big-bang rewrite

Rewriting everything and switching over on one day is appealing in theory. In practice, it often runs late and over budget, because the old system contains years of business rules that nobody fully documented. Meanwhile the business still needs changes to the old system, so you end up maintaining two.

Incremental approaches reduce that risk by delivering value in stages.

## Modernisation options

| Approach | What it means | When it fits |
| --- | --- | --- |
| Rehost | Move to modern infrastructure with minimal code changes | Infrastructure is the main problem |
| Replatform | Move to a managed platform with small adaptations | You want lower operating effort quickly |
| Refactor | Improve the code in place, module by module | The core design is sound but the code is hard to change |
| Rebuild incrementally | Replace parts one at a time behind stable interfaces | The system must keep running while it's replaced |
| Replace | Adopt a packaged product | Your needs match what the market offers |

Most real projects combine several of these.

## The "strangler fig" approach

Named after a plant that gradually grows around a tree, this approach replaces a system piece by piece:

1. Put a layer, such as an API gateway or routing rule, in front of the old system.
2. Build one capability in the new system.
3. Route that capability's traffic to the new system.
4. Repeat until nothing is left in the old system, then retire it.

Each step is small, testable and reversible.

## Start with the data

Data is usually the hardest and most valuable part of a legacy system. Before building anything:

- map where data lives and how it flows;
- identify the data that must be migrated and its quality issues;
- decide how data will stay consistent while old and new systems run together;
- rehearse migrations on copies of real data.

## Keeping the business running

- **Parallel runs:** run old and new side by side and compare results before switching.
- **Feature toggles:** switch capabilities to the new system for some users first.
- **Rollback plans:** know exactly how to return to the old path if something goes wrong.
- **Communication:** tell users what is changing and when, and train them before each step.

## Building the business case

Estimate the cost of standing still: staff time on workarounds, lost opportunities, security risk and rising hosting or licence fees. Compare it with the cost of each modernisation phase. Phased plans also make the case easier, because the first phase can prove value before larger spending.

## A phased roadmap example

1. **Assessment:** review the code, infrastructure, data and how people use the system.
2. **Stabilise:** fix urgent security and reliability issues, add monitoring and backups.
3. **Integrate:** add an API so other tools can exchange data with the old system.
4. **Replace incrementally:** move one capability at a time to new software.
5. **Retire:** switch off the old system once nothing depends on it.

We help businesses plan and carry out this kind of work through our [digital transformation](/digital-transformation) service. [Tell us about the system you're dealing with](/contact).
`;
