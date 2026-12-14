/**
 * Draft legal pages, written from the information supplied so far.
 * {{placeholders}} are filled from business.ts; [[REVIEW: …]] notes flag
 * decisions for the owner and a qualified lawyer. Review notes appear only in
 * development. Set LEGAL_REVIEW_COMPLETE=true after review.
 */

export type LegalSlug = "privacy-policy" | "terms-and-conditions" | "cookie-policy" | "cancellation-refund-policy" | "service-payment-terms";

/** Update this date whenever the legal text changes. */
export const LEGAL_EFFECTIVE_DATE = "2026-12-08";

export const LEGAL_DOCS: Record<LegalSlug, { title: string; description: string; body: string }> = {
  "privacy-policy": {
    title: "Privacy Policy",
    description: "How {{companyName}} collects, uses and protects personal information submitted through this website and in our business relationships.",
    body: `
[[REVIEW: This policy reflects how the website is built: an enquiry form, optional cookies for Google Analytics, Google Ads and the Meta Pixel, optional live chat, and a staff CRM. Confirm it matches your actual providers, retention periods and the privacy laws that apply to your business (for example US state laws, India's Digital Personal Data Protection Act 2023, and the GDPR if you market to people in Europe).]]

[[REVIEW: Confirm with your lawyer which company is responsible for (the "controller" or, under India's DPDP Act, the "data fiduciary" for) enquiries from each country, and whether the two companies need an agreement between them for sharing enquiry data.]]

This policy explains how {{legalName}} ("{{companyName}}", "we", "us") handles personal information when you visit {{website}}, contact us, or work with us. Our business address is {{address}}.{{otherOffices}}

## Information we collect

**Information you give us.** When you send an enquiry, request a quote or book a consultation, the first step asks for your name, phone number and email address. We save these as soon as you continue, so that we can call or email you back even if you don't finish the form. In the optional second step you can add a description of your project, a budget range and your company name. If you start the form on a page about one of our services, we also record which service that page describes.

**Information from conversations.** If you contact us by phone, WhatsApp, email or live chat, we keep a record of the conversation and the details you share so we can respond and follow up.

**Technical information.** When you submit a form we record the page you were on, the page where your visit started, the website that referred you (the domain only), campaign parameters in the link you followed (such as utm_source or utm_campaign) and, if you arrived from an advertisement, an ad click identifier such as Google's gclid. For spam prevention we store a one-way hashed version of your IP address rather than the address itself, and a shortened browser description.

**Cookies.** We use a small number of essential cookies and, only with your permission, analytics and advertising cookies. See our [Cookie Policy](/cookie-policy).

## How we use your information

- To respond to your enquiry and arrange a consultation.
- To prepare proposals and estimates, and to deliver services if you become a client.
- To keep our website secure and protect our forms from spam and abuse.
- To understand which pages and advertising campaigns lead to useful enquiries, using analytics and advertising tools when you have allowed them.
- To meet legal, accounting and tax obligations.

We do not sell your personal information, and we do not add you to marketing mailing lists without your permission.

## Advertising measurement

If you arrived through a Google Ads advertisement and later become a qualified enquiry or a customer, we may report that outcome to Google Ads together with the ad click identifier, so we can measure which campaigns work. We do not send your name, email address, phone number or project description to Google in these reports.

If you allow advertising cookies, we also use the Meta Pixel from Meta Platforms, which runs Facebook and Instagram. It tells us which of our ads on those apps lead to visits and enquiries. Meta receives the pages you visit on this website, technical details such as your IP address and browser type, and a note when you call, message or send an enquiry. We do not send Meta your name, email address, phone number or project description.

[[REVIEW: Keep "Automatic advanced matching" turned off in Meta Events Manager (Settings of the Epicsoft dataset). If you turn it on, Meta collects hashed email addresses and phone numbers from the form, and this section and the cookie banner must say so first.]]

[[REVIEW: If you later enable Google Ads "enhanced conversions", which send hashed email addresses or phone numbers, update this section and your cookie consent text before turning it on.]]

## Remarketing

[[REVIEW: Keep this section only if you use remarketing or other audience features in Google Ads or Google Analytics (for example "Google signals" or remarketing lists). Google requires this disclosure when those features are on. Delete it, and the remarketing paragraph in the Cookie Policy, if you only measure conversions.]]

With your permission, we use remarketing in Google Ads, Google Analytics and Meta (Facebook and Instagram) to show our ads to people who have visited our website. Google and other third-party vendors use cookies to show you our ads on other websites and apps based on your past visits to this website. You can opt out of Google's use of cookies for personalised ads at [Google Ads Settings](https://adssettings.google.com), and of other vendors' use of cookies at the [Network Advertising Initiative opt-out page](https://optout.networkadvertising.org). You can also stop Google Analytics from collecting your data with the [Google Analytics opt-out browser add-on](https://tools.google.com/dlpage/gaoptout). To control ads you see on Facebook and Instagram, use your [Meta ad preferences](https://www.facebook.com/adpreferences/).

## Legal bases (for visitors in the UK and European Economic Area)

Where data protection laws such as the GDPR apply, we rely on: steps taken at your request before entering into a contract (responding to enquiries and preparing proposals); our legitimate interests in running and securing our business and website; your consent for analytics and advertising cookies and for live chat; and legal obligations for records we must keep.

## Who we share information with

We share personal information only with service providers who help us run our business, under agreements that require them to protect it, such as:

- website hosting and database providers;
- email delivery providers that send enquiry notifications to our team;
- Google, for analytics and advertising measurement, when you have allowed those cookies;
- our CRM and scheduling tools;
- a live chat provider, if you use live chat;
- WhatsApp (Meta), when you choose to message us on WhatsApp.

[[REVIEW: List or name the specific providers you use (for example your hosting company, database provider, Resend or your email provider, your CRM, Calendly) if your legal advice recommends naming them.]]

We may also disclose information if required by law or to protect our rights, and to a successor if our business is reorganised or sold.

## International transfers

Our service providers may process information in the United States, India and other countries. Where required, we rely on appropriate safeguards for these transfers.

## How long we keep information

We keep enquiry records for as long as needed to respond and follow up, and then for a limited period in case you contact us again. If you become a client, we keep project and billing records for as long as the relationship lasts and afterwards as required for legal, tax and accounting purposes.

[[REVIEW: Set specific retention periods, for example "enquiries that do not lead to a project are deleted 24 months after our last contact".]]

## Your rights

Depending on where you live, you may have the right to access, correct or delete your personal information, to object to or restrict certain uses, to withdraw consent at any time, and to receive a copy of your information. Residents of some US states, including California, have rights under state privacy laws; people in India have rights under the Digital Personal Data Protection Act, 2023; people in the UK and EEA have rights under the GDPR.

To exercise a right, contact us at {{email}}. We may need to verify your identity before acting on a request. You can also complain to your local data protection authority.

## Security

We protect information with encrypted connections, access controls limited to staff who need it, hashed passwords for staff accounts and regular software updates. No system is perfectly secure, but we work to protect your information and will act promptly if a problem occurs.

## Children

Our website and services are intended for businesses and are not directed at children. We do not knowingly collect information from anyone under 16.

## Changes to this policy

We may update this policy from time to time. The date at the top of the page shows when it was last changed.

## Contact

{{offices}} Email: {{email}}.
`,
  },

  "terms-and-conditions": {
    title: "Terms and Conditions",
    description: "The terms that apply when you use the {{companyName}} website, including content, concept projects, intellectual property and liability.",
    body: `
[[REVIEW: These are website terms of use. Services for clients are governed by a separate written agreement (proposal, statement of work or master services agreement). Have a lawyer confirm the governing law, liability limits and anything specific to your business, and state in each proposal which company you contract through (Epicfash Global LLC or Epicfash Pvt Ltd).]]

These terms apply to your use of {{website}} (the "website"), operated by {{legalName}} ("{{companyName}}", "we", "us"), {{address}}. By using the website you agree to these terms.

## Using the website

You may use the website to learn about our services and to contact us. You agree not to misuse it, including by attempting to gain unauthorised access, interfering with its operation, submitting false information through our forms, or using automated tools to send messages or collect content.

## Information on the website

We aim to keep the information on this website accurate and current, but it is provided for general information only. It is not an offer to provide services on particular terms. Services are provided only under a written agreement between you and us, which takes precedence over anything on the website.

## Concept projects and example interfaces

Product interfaces shown on the website, including those labelled "Concept project" or "Concept interface", were designed by us to illustrate the kinds of software we build. They are not client engagements, and the names, figures and data shown in them are fictional. Client work is shown only where it is labelled as a client project and the client has approved publication.

## Pricing and estimates

Information about pricing and engagement models explains how we work and is not a quotation. Budget ranges shown in our forms help us understand your expectations; they are not our prices. Any estimate or quotation we provide is subject to the terms stated in it.

## Intellectual property

The website's content, design, text and graphics belong to us or our licensors and are protected by intellectual property laws. You may view and print pages for your own reference. You may not copy, reproduce or republish them for commercial purposes without our written permission. Third-party names and logos remain the property of their owners; their mention does not imply a partnership or endorsement.

## Links to other websites

The website may link to websites operated by others. We are not responsible for their content or practices.

## No warranties

The website is provided "as is". To the extent permitted by law, we make no warranties that it will be available without interruption or free of errors.

## Limitation of liability

To the extent permitted by law, we are not liable for any loss arising from your use of, or inability to use, the website or reliance on its content. Nothing in these terms limits liability that cannot be limited by law.

## Governing law

These terms are governed by the laws of {{jurisdiction}}, and disputes relating to them are subject to the courts of that jurisdiction.

[[REVIEW: Confirm the governing law and venue, for example the State of New Jersey, United States, and set LEGAL_JURISDICTION.]]

## Changes

We may update these terms. The date at the top of the page shows when they were last changed.

## Contact

{{offices}} Email: {{email}}.
`,
  },

  "cookie-policy": {
    title: "Cookie Policy",
    description: "Which cookies and similar technologies the {{companyName}} website uses and how to control them.",
    body: `
[[REVIEW: Check this list against the tags you actually configure in Google Tag Manager and any live chat or scheduling tools before launch.]]

This policy explains how {{companyName}} uses cookies and similar technologies on {{website}}. You can change your choices at any time using **Cookie settings** in the website footer.

## What cookies are

Cookies are small text files a website stores in your browser. Similar technologies, such as browser storage, work in a comparable way. Some are essential for a site to work; others help measure how a site is used.

## How we ask for permission

Analytics, advertising and live chat technologies stay off until you choose to allow them. We use Google Consent Mode, which tells Google's tags whether you have agreed; without your consent they do not set analytics or advertising cookies.

If you allow advertising cookies and we use remarketing, Google, Meta and other ad vendors may also set their own cookies, on their own websites' domains, to show you our ads elsewhere. See the Remarketing section of our [Privacy Policy](/privacy-policy) for how to opt out.

## Cookies and storage we use

| Name | Category | Purpose | Duration |
| --- | --- | --- | --- |
| epicsoft_consent | Essential | Remembers your cookie choices | 180 days |
| epicsoft_attribution (browser storage) | Essential for your visit | Remembers which page and campaign link started your visit, so it can be included with an enquiry you choose to send | Session; 90 days only if you allow advertising cookies |
| Spam protection (Cloudflare Turnstile), if enabled | Essential | Protects our forms from automated spam | Session |
| _ga, _ga_* | Analytics, with consent | Google Analytics: distinguishes visits and measures page use | Up to 2 years |
| _gcl_au, _gcl_aw and related | Advertising, with consent | Google Ads: measures which ads lead to enquiries | Up to 90 days |
| _fbp | Advertising, with consent | Meta Pixel: measures which Facebook and Instagram ads lead to enquiries | Up to 90 days |
| Live chat cookies | Live chat, with consent | Keeps your chat conversation, set by our chat provider | Set by the provider |

Staff who sign in to our admin area also receive an essential session cookie, which is not used on public pages.

## Managing cookies

Use **Cookie settings** in the footer to change your choice. You can also delete cookies in your browser settings; if you do, we will ask for your choice again on your next visit.

## More information

See our [Privacy Policy](/privacy-policy) for how we handle personal information, or contact us at {{email}}.
`,
  },

  "cancellation-refund-policy": {
    title: "Cancellation and Refund Policy",
    description: "How cancellations and refunds work for {{companyName}} software development, maintenance and dedicated team services.",
    body: `
[[REVIEW: Refund and cancellation terms are commercial decisions. The text below avoids specific numbers; add the notice periods, deposit terms and refund rules you actually offer, and make sure they match your contracts.]]

This policy explains how cancellations and refunds work for services provided by {{legalName}} ("{{companyName}}"). The specific terms in your signed proposal, statement of work or agreement take precedence over this page.

## Before work starts

Requesting a quote, estimate or consultation is free and carries no obligation. You can decline a proposal at any time before you accept it in writing.

## Cancelling a project

You can cancel a project at any time by telling us in writing. When a project is cancelled:

- you pay for work completed up to the cancellation date, and for any committed third-party costs we cannot recover;
- we deliver the work completed to that point, including source code, once those amounts are paid;
- any amount you paid in advance for work not yet performed is refunded, less the amounts above.

[[REVIEW: State whether an initial deposit or discovery fee is non-refundable, and the timeframe for issuing refunds.]]

## Fixed-price milestones

Milestones that have been delivered and accepted are not refundable. If you believe a delivered milestone does not meet the agreed acceptance criteria, tell us and we will correct it as set out in your agreement.

## Dedicated teams and hourly work

Dedicated team arrangements can be ended or reduced with the notice period stated in your agreement. Hourly work is billed for time already worked and is not refundable once performed.

## Maintenance and support plans

Monthly plans can be cancelled with the notice stated in your plan, effective at the end of the billing period. Fees for periods already started are not refunded.

## Third-party costs

Fees paid to third parties on your behalf, such as hosting, software licences, app store accounts or domain names, are governed by those providers' terms and are usually not refundable by us.

## How to request a cancellation or refund

Email {{email}} with your name, company and project details. We will confirm receipt and explain the next steps.

## Contact

{{offices}}
`,
  },

  "service-payment-terms": {
    title: "Service and Payment Terms",
    description: "General terms for {{companyName}} software development services: proposals, changes, invoicing, payment, ownership and confidentiality.",
    body: `
[[REVIEW: These general terms summarise how engagements work. Your proposal or contract should set the binding details. Confirm payment periods, currency, late-payment terms, warranty period and liability limits with your lawyer and accountant.]]

These terms describe how {{legalName}} ("{{companyName}}", "we") provides software development and related services. Each engagement is confirmed in a written proposal, statement of work or agreement, which takes precedence over this page where they differ.

## Proposals and estimates

Before work starts, we provide a proposal describing the scope, deliverables, timeline, engagement model and price or rates. Estimates are based on the information available at the time. Fixed prices apply only to the scope described in the accepted proposal.

## Changes to scope

If you would like to change the agreed scope, we will describe the impact on cost and timeline and proceed only after you approve the change in writing.

## Engagement models and invoicing

- **Fixed-price projects** are invoiced against milestones set out in the proposal.
- **Dedicated teams** are invoiced monthly for the agreed team.
- **Hourly work** is invoiced for time worked, supported by timesheets.
- **Maintenance plans** are invoiced monthly or as stated in the plan.

## Payment

Invoices are payable within the period stated on the invoice, in the currency stated in your proposal. Applicable taxes are added where required. Third-party costs, such as hosting, licences and paid APIs, are your responsibility unless the proposal says otherwise, and are usually billed to your own accounts.

[[REVIEW: Add default payment terms (for example "due within 15 days"), accepted payment methods, the default currency and your policy on late payment.]]

## Your responsibilities

To keep the project on schedule, we rely on you to provide timely feedback, decisions, content, access to systems and a point of contact. Delays in these may affect the timeline.

## Acceptance

We demonstrate work throughout the project. Deliverables are reviewed against the acceptance criteria in your proposal; once accepted, further changes are handled as new work or under a support plan.

## Ownership and intellectual property

Once all invoices for the work are paid, the intellectual property in the custom code and designs we create specifically for you transfers to you, as set out in your agreement. Open-source components and third-party services remain subject to their own licences. We may reuse general know-how and non-client-specific tools we developed independently.

## Confidentiality

We treat information you share with us as confidential and use it only to provide our services. We are happy to sign a mutual non-disclosure agreement before you share details.

## Warranty and support

After acceptance, we fix defects in our work that are reported within the warranty period stated in your agreement. Ongoing maintenance, updates and new features are available under a support plan.

## Liability

Our liability is limited as set out in your agreement. Nothing in these terms limits liability that cannot be limited by law.

## Termination

Either party may end an engagement as described in the agreement. Work completed up to that point is paid for, as described in our [Cancellation and Refund Policy](/cancellation-refund-policy).

## Governing law

These terms are governed by the laws of {{jurisdiction}}, unless your agreement states otherwise.

## Contact

{{offices}} Email: {{email}}.
`,
  },
};
