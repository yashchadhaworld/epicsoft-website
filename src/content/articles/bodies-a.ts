/* Article bodies (Markdown). Figures in worked examples are illustrative, never quotes. */

export const SAAS_COST = `
"How much will it cost?" is usually the first question about a SaaS product, and the honest answer is "it depends". That answer is only useful if you know what it depends on. This guide explains what you are paying for, the factors that move the number, how a credible estimate is put together, and the costs that continue after launch.

## What you are actually paying for

Software development is priced on people's time. A SaaS product typically needs several kinds of work, even if some people cover more than one:

- **Product and design**: understanding users, defining features, designing screens and journeys.
- **Engineering**: frontend, backend, database, integrations and infrastructure.
- **Quality assurance**: test plans, automated tests and manual testing on real devices.
- **DevOps**: environments, deployment pipelines, monitoring and backups.
- **Project management**: planning, coordination, demos and communication.

Every estimate is some version of *hours of work multiplied by the rate for that work*. Different providers use different rates, so the most reliable way to compare quotes is to compare the hours and scope behind them, not just the totals.

## The factors that drive the cost

**Number of user roles and workflows.** A product used by one type of user doing one job is far smaller than one serving admins, managers, staff and customers, each with their own screens and permissions.

**Billing model.** Flat monthly plans are straightforward. Per-seat pricing, usage-based billing, annual contracts, coupons, trials and invoicing for enterprise customers each add work, especially around upgrades, downgrades and failed payments.

**Integrations.** Every connection to another system (a CRM, accounting package, calendar, payment provider or industry tool) needs building, testing and monitoring. Integrations with poor documentation or unreliable APIs take longer.

**Multi-tenancy and data isolation.** Serving many customer organisations from one application requires careful data design. Requirements for dedicated databases, regional hosting or customer-managed keys add more.

**Compliance and security.** Products that handle health, financial or personal data may need audit logs, encryption, access reviews and support for security questionnaires.

**Platforms.** A responsive web app is the usual starting point. Native or cross-platform mobile apps add a second front end to design, build and test.

**Design depth.** An internal tool can use a clean, functional interface. A product competing for consumers' attention needs more research, iteration and polish.

**AI features.** Generative AI and machine learning add work for data preparation, evaluation, guardrails and ongoing model costs.

## How a credible estimate is built

A trustworthy estimate comes from a process, not a guess. It usually looks like this:

1. **List the features** that the first release must include, and those deliberately left for later.
2. **Break features into user stories**, such as "an admin can invite a team member by email".
3. **Size each story** in hours or points, with ranges that reflect uncertainty.
4. **Add the surrounding work**: design, testing, deployment, project management and a risk buffer.
5. **Choose the team shape and timeline**, which together determine the schedule.
6. **Convert to cost** using the rates for each role.

If a quote arrives without questions about your users, workflows and integrations, it wasn't built this way.

## A worked example

The table below shows how an estimate for a hypothetical B2B SaaS MVP might be structured. The product lets small companies manage client projects, invite their team and pay a monthly subscription. **The hours are illustrative, to show the method; they are not a quote for your product.**

| Area | Illustrative effort (hours) |
| --- | --- |
| Discovery and planning | 40–60 |
| UX and interface design | 80–140 |
| Sign-up, accounts and team invitations | 60–100 |
| Core workflow (projects, tasks, comments) | 180–300 |
| Subscription billing and plan limits | 60–100 |
| Admin back office | 50–90 |
| Email notifications | 25–45 |
| Testing and quality assurance | 100–160 |
| Deployment, monitoring and backups | 30–50 |
| Project management | 70–110 |
| **Total** | **695–1,155** |

To turn this into a budget, multiply by the blended hourly rate of the team you hire. The width of the range is normal at this stage; it narrows as scope is confirmed.

## Costs that continue after launch

The build is only part of the cost of owning a SaaS product. Plan for:

- **Hosting and infrastructure**: servers or managed services, databases, storage and bandwidth.
- **Third-party services**: email delivery, payment processing fees, error monitoring, analytics and any APIs you depend on.
- **Maintenance**: security patches, framework and dependency updates, and fixes as browsers and devices change.
- **Support**: answering customers and investigating issues.
- **New features**: the roadmap rarely stops at the MVP.
- **Compliance**: audits or certifications if your market requires them.

## Ways to reduce cost without cutting corners

- **Ship a smaller first release.** Every feature you defer is money you can spend after you've learned what customers value.
- **Buy commodity components.** Authentication, payments, email and analytics are solved problems; use proven services rather than building them.
- **Make decisions quickly.** Waiting days for feedback or approvals stretches the timeline and the budget.
- **Start with a fixed-scope MVP,** then move to a dedicated team once you know where the product is heading.
- **Invest in automated tests early.** They make every later change cheaper and safer.

## Warning signs in a quote

- A fixed price for a broad, vague scope.
- No discovery or planning phase.
- No line for testing or deployment.
- No mention of who owns the code and intellectual property.
- No assumptions or exclusions listed.
- A price far below others for the same scope, with no explanation of why.

## Getting an estimate for your product

Every software project is different. Pricing depends on the features, complexity, integrations, technical requirements and development timeline. If you'd like a realistic estimate for your SaaS idea, [tell us about it](/get-a-quote) or read how we approach [SaaS development](/saas-development).
`;

export const SAAS_MVP = `
A minimum viable product is the smallest version of your product that real customers can use, and ideally pay for, so you can learn whether your idea works. Most first versions fail not because they lack features, but because they take too long and try to do too much. This is a practical path from idea to a first release.

## Start with the problem, not the feature list

Write down, in one or two sentences, the problem your customers have and what it costs them today. If you can't describe the problem without mentioning your solution, you are not ready to build yet.

Good problem statements are specific: "Accounting firms spend hours each month chasing clients for documents by email" is more useful than "Accountants need better document management".

## Talk to the people who have the problem

Before designing anything, speak to potential customers. Ten to fifteen conversations will teach you more than weeks of planning. Ask about what they do today, not what they would like:

- How do you handle this today? Walk me through the last time.
- What's frustrating about that?
- What have you tried to fix it? What did it cost?
- Who else is involved in the decision to change how this is done?

Listen for problems people already spend money or time trying to solve. Those are the ones they will pay to fix.

## Define the one job your MVP must do

An MVP should do one job well. Describe it as an outcome: "A firm can request documents from a client, the client uploads them through a link, and the firm sees what's missing."

Everything in the MVP should support that job. Everything else goes on a list for later.

## Cut scope ruthlessly

Sort every feature idea into three groups:

- **Must have:** without it, the core job can't be done.
- **Later:** useful, but the product works without it.
- **Never:** nice ideas that don't serve your customers' main problem.

Be strict. Settings pages, multiple user types, detailed reporting and most integrations usually belong in "later". Write down why each item was deferred; you'll revisit the list once you have real usage data.

## Build what's unique, buy the rest

Your MVP's value lies in the part that solves your customers' problem. For everything else, use proven services:

- sign-in and user management from an established authentication library or provider;
- payments and subscriptions through a payment provider such as Stripe or Razorpay;
- transactional email through an email delivery service;
- analytics and error monitoring from off-the-shelf tools.

This keeps the budget focused where it creates value.

## Decide whether to charge from day one

Charging from the start is the strongest test of demand: people saying "I'd use that" is not the same as people paying. If your market expects a free trial, offer one, but plan how trials convert to paid plans. If you decide not to charge yet, set a clear point at which you will.

## Build on foundations you won't regret

Small scope does not mean fragile software. A few decisions are expensive to change later, so get them right in the MVP:

- **Accounts and tenancy:** how customers, teams and their data are separated.
- **Data model:** a database design that will survive the next few releases.
- **Security basics:** secure sign-in, protected data, and safe handling of payments.
- **Deployment:** automated builds and releases, so fixes ship in minutes.

## Plan how you'll measure success

Decide before launch which numbers will tell you the MVP is working. Common ones are:

- **Activation:** the share of sign-ups that complete the core job once.
- **Retention:** how many come back to do it again the following week or month.
- **Conversion:** how many trials become paying customers.
- **Qualitative feedback:** what users say when you ask what they'd miss if the product disappeared.

Set up analytics so these numbers are visible from the first day.

## Launch to a small group first

Invite a group of early customers, ideally people from your interviews, and support them closely. Watch how they use the product, fix what gets in their way and ask what's missing. A small, engaged group teaches more than a large launch with no follow-up.

## After the MVP

Use what you've learned to decide what to build next. Typical next steps are improving onboarding, adding the most-requested features from your "later" list, and strengthening anything that slowed customers down. If the numbers aren't there, revisit the problem and the customer before adding features.

If you're ready to turn an idea into a first release, our [MVP development](/mvp-development) service starts with a scoping workshop, or you can [tell us about your idea](/contact).
`;

export const CUSTOM_VS_READY_MADE = `
Most businesses run on a mix of ready-made software and workarounds. At some point the workarounds become expensive enough that custom software is worth considering. This guide gives you a way to decide when to buy, when to build and when to combine the two.

## The case for ready-made software

Ready-made (off-the-shelf) software is the right choice more often than development companies like to admit:

- **It's available now.** You can start using it this week.
- **Costs are predictable.** A subscription or licence fee is easy to budget.
- **Someone else maintains it.** Security updates and new features arrive without your effort.
- **It reflects common practice.** For standard processes such as accounting, email or HR basics, the built-in workflow is usually good enough.

If a product fits your process with light configuration, buy it.

## When custom software makes sense

Custom software earns its cost in specific situations:

- **Your process is how you compete.** If the way you quote, schedule, deliver or serve customers is a real advantage, bending it to fit a generic tool weakens it.
- **Integration costs keep growing.** When staff spend hours moving data between tools, the cost of manual work can exceed the cost of building.
- **Licence costs outgrow the value.** Per-user pricing for large platforms you only partly use adds up as you grow.
- **You need to own your data and roadmap.** Custom software gives you control over features, data structure and where data is stored.
- **Nothing on the market fits.** Specialised industries often have processes no mainstream product supports well.

## Comparing the true costs

| Consideration | Ready-made | Custom |
| --- | --- | --- |
| Upfront cost | Low | Higher |
| Ongoing cost | Subscription per user or tier | Hosting and maintenance |
| Time to start | Days | Weeks to months |
| Fit with your process | Partial; you adapt to it | Designed around you |
| Integrations | Limited to what the vendor offers | Built to your needs |
| Control of roadmap | The vendor decides | You decide |
| Vendor lock-in | Data and workflows tied to the vendor | Code and data are yours |

Neither column is "better". The right choice depends on which costs matter most to your business.

## The hybrid option

Many of the best solutions combine both approaches:

- **Extend a platform** with custom modules or integrations through its API.
- **Build a custom layer** such as a customer portal or mobile app on top of ready-made back-office systems.
- **Use ready-made services for commodity parts** (payments, email, authentication) and build only what's specific to your business.

This keeps the custom work small and focused on where it adds value.

## A simple decision framework

Work through these questions:

1. How much time does your team spend on workarounds each week? Estimate it in hours and cost.
2. Is the process you want to support a source of competitive advantage?
3. Have you tried configuring existing tools properly? What specifically blocks you?
4. What will licences cost as you grow over the next three years?
5. How important is owning the data and controlling the roadmap?
6. Do you have the budget and attention to own and maintain custom software?

If most answers point to high workaround costs, a strategic process and growing licence fees, custom or hybrid software is worth exploring.

## Three examples

**A distributor with trade customers.** Ordering by phone and email causes errors and delays. An eCommerce platform handles retail well but not account-specific pricing and credit terms. A custom B2B ordering portal connected to their accounting system fits better.

**A consultancy tracking projects.** A popular project management tool covers tasks and timelines well. They keep it, and build a small integration that sends approved timesheets to invoicing.

**A clinic group.** A practice management system handles clinical records. A custom scheduling and reminder layer reduces no-shows across sites while the core system stays in place.

## Next steps

If you're weighing up options, we're happy to give an honest view, including when a ready-made product is the better choice. Read about our [custom software development](/custom-software-development) service or [get in touch](/contact).
`;

export const AI_AGENTS_OPERATIONS = `
AI agents have moved from demos to practical tools. Unlike chatbots, which answer questions, agents can take actions: look up an order, update a record, draft a reply, book a meeting. Used well, they take routine work off your team. Used carelessly, they create new risks. This guide covers what agents are good at today, where people are still essential, and how to introduce one safely.

## What an AI agent is

An AI agent combines a language model with **tools** (access to specific systems through their APIs) and a **loop**: it reads a request, plans a step, uses a tool, checks the result and repeats until the task is done or it needs help.

That differs from older automation in two ways. Rule-based automation follows fixed paths and breaks when inputs vary. Agents can handle variation, such as differently worded emails or documents in varying layouts, because the language model interprets them.

## Tasks agents handle well today

- **Triage:** reading incoming emails, tickets or forms and routing them to the right person or queue.
- **Data extraction:** pulling details from invoices, purchase orders, applications and forms.
- **Drafting:** preparing replies, summaries and follow-ups for a person to review.
- **Lookups and updates:** checking an order's status, updating a CRM record, logging a call.
- **Scheduling:** finding times and booking meetings within rules you define.
- **Report preparation:** compiling information from several systems into a regular summary.

The common thread is work that is frequent, follows recognisable patterns and currently requires someone to read something and copy information between systems.

## Where people are still essential

- **Judgement calls** where context, relationships or ethics matter.
- **Exceptions** that fall outside established patterns.
- **Money and commitments,** such as refunds, payments, discounts and contracts.
- **Regulated decisions** in areas like credit, health or employment.
- **Relationships** with important customers, where tone and trust matter more than speed.

A well-designed agent knows its limits: it hands these cases to people with the information already gathered.

## Anatomy of a reliable agent

Reliability comes from engineering around the model:

- **Narrow tools.** Each tool does one specific thing with minimal permissions.
- **Grounding.** Answers come from your documents and data, with sources shown, not from the model's general knowledge.
- **Approval steps.** Actions that move money or contact customers wait for a person.
- **Confidence thresholds.** Uncertain cases route to people automatically.
- **Logging.** Every step and action is recorded for review.
- **Evaluation.** A test set of real, anonymised cases checks quality before every change.

## Examples by department

**Sales:** qualify inbound enquiries, enrich lead records, draft first replies and schedule discovery calls.

**Customer support:** answer common questions from your policies, check order status, and summarise complex tickets for agents.

**Finance:** extract invoice data, match it to purchase orders and prepare entries for approval.

**Operations:** process routine orders, chase missing information from suppliers and flag exceptions.

**HR:** answer policy questions from the handbook and help schedule interviews.

## How to roll out an agent safely

1. **Pick one process** with enough volume, clear rules and a measurable outcome.
2. **Measure the baseline:** how long the task takes now, how often errors happen.
3. **Run in shadow mode:** the agent drafts or proposes; people decide. Compare its work with theirs.
4. **Move to assisted mode:** the agent completes routine cases, with approvals for sensitive actions and uncertain cases sent to people.
5. **Expand gradually:** add tasks or channels one at a time, re-measuring as you go.

Track time saved, accuracy, how often people override the agent, and cost per completed task.

## Costs to plan for

- **Build:** designing the process, tools, guardrails and evaluation.
- **Model usage:** language model providers charge by usage, so costs scale with volume.
- **Monitoring and improvement:** regular review of outputs and updates as your processes change.

## Questions to ask before you start

- Which process costs us the most time on routine work?
- What data does the agent need, and who is allowed to see it?
- Which actions must always have human approval?
- How will we know if it's working?
- What happens when it gets something wrong?

If you'd like help choosing a first process and building an agent with the right safeguards, see our [AI agent development](/ai-agent-development) service or our approach to [AI business automation](/business-automation).
`;

export const CHOOSING_DEV_COMPANY = `
Choosing a software development company is one of the most consequential decisions in a software project. Portfolios and price lists only tell you so much. This guide covers what to look for, what to ask and the warning signs that should make you pause.

## Start with your own clarity

Before you speak to anyone, write down:

- the problem you want to solve and who will use the software;
- what success looks like in six to twelve months;
- your budget range and any fixed deadlines;
- what you need from a partner: a full team, design only, extra developers, or advice.

You don't need a detailed specification. A good partner will help you shape the scope, but your answers to these questions will help you compare companies on a level footing.

## What to look for

**Relevant, verifiable experience.** Ask to see work similar to yours and to speak with past clients. Be wary of logos and testimonials you can't verify.

**A clear process.** How do they move from idea to launched product? How often will you see working software? What happens when requirements change?

**Communication.** Who will you speak to day to day? How quickly do they respond? Can they explain technical trade-offs in plain language?

**Technical depth.** Ask how they would approach the hardest part of your project. Good answers discuss options and trade-offs rather than promising everything.

**Quality practices.** How do they test? Do they write automated tests? Who reviews code?

**Support after launch.** Software needs ongoing care. What do maintenance and support look like?

**Ownership and transparency.** Will the code live in your repository? Will you own the intellectual property? Will you have access to hosting accounts?

**Security practices.** How do they handle secrets, access to your systems and personal data?

## Questions to ask in the first conversation

1. What would you need to know before estimating this project?
2. What do you see as the biggest risks, and how would you reduce them?
3. Who exactly would work on the project, and what is their experience?
4. How often will we see working software?
5. How do you handle changes to scope?
6. What is included in your estimate, and what isn't?
7. How do you test, and who is responsible for quality?
8. Who owns the code and when does ownership transfer?
9. Where will the code and infrastructure live?
10. What happens after launch?
11. Can we speak with a past client?
12. What would make you decline this project?

The last question is revealing. A partner who never says no to anything may not be telling you about the risks.

## How to evaluate proposals

Compare proposals on substance, not just price:

- **Scope:** Is it specific? Are features and exclusions listed?
- **Assumptions:** What is the estimate based on?
- **Team:** Which roles, and how much of their time?
- **Timeline:** Milestones, dependencies and buffers.
- **Risks:** Have they identified any? How will they be handled?
- **Change process:** How are new requests priced and approved?

A higher price with a detailed, realistic plan is often cheaper in the end than a low price based on a vague scope.

## Warning signs

- No questions before quoting.
- A fixed price for an unclear scope.
- Unwillingness to let you speak to past clients.
- Pressure to sign quickly or unexplained discounts for immediate commitment.
- Vague answers about who owns the code.
- No mention of testing or post-launch support.

## Contract essentials

Make sure your agreement covers:

- intellectual property ownership and when it transfers;
- confidentiality;
- payment milestones tied to deliverables;
- acceptance criteria and how disputes about them are resolved;
- warranty for defects after launch;
- termination terms, including handover of code and data;
- data protection responsibilities.

## Start small

If you're unsure, start with a small paid engagement, such as a discovery phase or a pilot feature. You'll see how the company works, communicates and delivers before committing to a larger project.

We're happy to answer all of the questions above. [Book a consultation](/book-consultation) or [send us your project details](/contact).
`;
