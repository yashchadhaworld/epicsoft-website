# Launch readiness report

**Project:** EpicSoft website
**Date:** 12 December 2026

## Status at a glance

**12 December 2026: simpler pages.** The homepage, service pages and other main pages now use short, plain-language text and more pictures: six service tiles with small illustrations, three steps for how a project works, and short lists instead of paragraphs. The longer copy for each service (intro, audience, detailed sections, technology and pricing notes) is still in `src/content/services-*.ts` but is no longer shown. Guides and legal pages are unchanged.

The website, enquiry backend and admin dashboard are complete and tested. Launching needs three kinds of input from you:

1. **Business details** that only you can supply: the domain and a WhatsApp number. The company names, phone numbers, email and both office addresses are set.
2. **Accounts and credentials:** database, email provider, Google Tag Manager, GA4 and Google Ads.
3. **Decisions and reviews:** a lawyer's review of the legal pages, and confirming the commitments and services the site describes.

One step could not be done in the build environment, which had no internet access to install packages: **`npm install` and `next build` have not been run.** Run them first (see [First steps](#first-steps)). The application code was type-checked, rendered and tested with the methods described below, but the real Next.js build is the final check.

---

## What was built

| Requirement from the brief | Status |
| --- | --- |
| Premium corporate homepage with the specified hero, CTAs and sections | Done |
| Sticky header with menus, phone link and "Get a free quote" | Done (the phone link appears once a number is set) |
| Service pages for every confirmed service | 17 published; 4 specialist services written but off until confirmed |
| Dedicated `/saas-development` page ("Have a SaaS Idea? We'll Help You Build It.") | Done |
| 11 Google Ads landing URLs | Done, all at the root as specified |
| 16 industry pages | Done |
| 12 concept projects with product previews, labelled "Concept project" | Done (previews are coded interfaces, not stock images) |
| Six-stage development process, tech stack, engagement models with the pricing message | Done |
| Enquiry, quote and consultation forms with the brief's budget ranges | Done, as a two-step form: name, phone and email are saved first; description, budget and company follow |
| Server validation, spam protection, database storage, email, CRM webhook | Done |
| Phone (`tel:`), WhatsApp with the exact pre-filled message, mobile Call us / WhatsApp / Free quote bar | Done (hidden until numbers are set) |
| No pop-ups, no fake chat or notifications, no countdowns | Done |
| Trust sections shown only with verified data | Done (nothing is published yet) |
| Legal pages with configurable fields | Done (need legal review) |
| SEO: titles, descriptions, canonicals, sitemap, robots, Open Graph, JSON-LD | Done |
| GTM, GA4, Google Ads conversions, Consent Mode v2, UTM and click ID capture | Done (needs your IDs) |
| Events: `generate_lead`, `phone_click`, `whatsapp_click`, `consultation_booked`, `quote_requested`, `qualified_lead` | Done, plus `converted_lead`, `email_click`, `lead_details_added`, `booking_link_click` |
| No personal data in analytics or URLs | Done and covered by tests |
| Offline conversion import | Done (CSV export in Google Ads format) |
| Admin: leads, filters, 8 statuses, assignment, CSV export, roles | Done |
| Admin: testimonials, portfolio, content, contact info, service pages, blog posts | Done |
| 10 original resource articles | Done |
| One central business configuration file | `src/config/business.ts` |
| `.env.example`, deployment instructions | Done (`README.md`) |

## How it was verified

| Check | Result |
| --- | --- |
| Server rendering of every public page with the project's own components | 73 of 73 pages, no errors |
| Admin screens rendered against a PostgreSQL 16 database with sample leads and content | 15 of 15 screens, no errors |
| HTML audit of all 73 pages: one H1 and ordered headings, unique titles and descriptions within length limits, canonical URLs, valid JSON-LD, labelled form fields, image alt text, every internal link resolving to a real page | No issues |
| Horizontal overflow at 360, 390, 768 and 1024 px (public pages) and 390 and 1024 px (admin) | None |
| Screenshots of the homepage, service, contact, work, project, article and admin pages, desktop and mobile | Reviewed |
| TypeScript in strict mode, source and tests | Passes (against minimal type stubs for Next.js and React; `npm run typecheck` after install is authoritative) |
| Unit tests (`npm run test:unit`): validation, phone numbers, CSV safety, Markdown safety, passwords, analytics sanitising, roles, content integrity and the brief's exact wording | 81 passing |
| Server tests (`npm run test:server`), including the lead pipeline against a real PostgreSQL 16 database | 23 passing |
| API and sign-in tests run in the build environment (they need a stubbed Next.js request context, so they are not part of the shipped suite) | 15 passing: the two-step form (contact details saved first, project details added after), stored enquiry with attribution, consent-gated GA client ID, single-use details step, cross-site rejection, oversized and malformed bodies, honeypot, too-fast submissions, field errors, the 5-per-10-minutes rate limit, email-only fallback, refusal in production with no delivery channel, sign-in success, wrong password, inactive account and lockout |
| `npm run db:migrate` on an empty database, run twice | Applies cleanly; safe to re-run |
| `npm run admin:create` | Creates and resets accounts; its password hashes verify in the app |

### Problems found and fixed during testing

- Indian mobile numbers beginning with 91 (for example 91234 56789) were mistaken for a repeated country code and shortened. Numbers are now kept as typed unless they are clearly longer than a national number.
- The spam timing check compared the visitor's clock with the server's, so a phone or laptop with a fast clock could be refused. The form now measures time on the visitor's device.
- Articles with wide tables could scroll sideways on narrow phones. Tables now scroll inside their own box.

### Not verified here

`next build` and `npm run lint` (packages could not be installed), real email delivery, real Google tags firing in Tag Assistant, the Vercel deployment, and Core Web Vitals measured on the live domain. These are covered by the steps below.

---

## First steps

```bash
npm install
npm run typecheck && npm run lint && npm test
npm run build
```

Then follow **Deployment** in `README.md`. After deploying, sign in and open **Admin → Launch checklist**, which checks the live configuration and lists anything still missing.

## What you need to supply

### Required before running ads

| Item | Why it matters | Where to set it |
| --- | --- | --- |
| Phone number | **Set:** +1 607 213 1444 for call buttons, the header and the mobile Call us button. The India number, +91 92054 48487, is shown with the India office and on the contact page | `PHONE_NUMBER` or Admin → Contact settings; India in `ADDITIONAL_OFFICES` |
| Business email | **Set:** contact@epicsoft.in. Shown on the contact and legal pages, and receives enquiry notifications unless `LEAD_NOTIFICATION_EMAIL` is set | `EMAIL_ADDRESS` or Admin → Contact settings |
| Domain | Not set. On Vercel the site uses the project's production domain automatically, which becomes your custom domain once it is connected | `SITE_URL` (optional on Vercel) |
| Registered legal names | **Set:** Epicfash Global LLC (United States) and Epicfash Pvt Ltd (India). Each must match the company's registration certificate exactly, including any comma or full stop, because Google's advertiser verification compares them | `LEGAL_COMPANY_NAME`; India in `ADDITIONAL_OFFICES` |
| Governing law | Terms and conditions | `LEGAL_JURISDICTION` |
| PostgreSQL database | Stores leads; without it, enquiries can only be emailed | `DATABASE_URL` |
| App secret | Hashes IP addresses for rate limiting | `APP_SECRET` (32+ random characters) |
| Email provider | Enquiry notifications | `RESEND_API_KEY` or `SMTP_*`, plus `EMAIL_FROM` |
| Tag Manager, GA4 and Google Ads conversion actions | Conversion tracking and bidding | `GTM_ID` (or the gtag IDs); see README |
| Legal review | The five legal pages are drafts for a lawyer to review | Then set `LEGAL_REVIEW_COMPLETE=true` |

### Recommended

| Item | Notes |
| --- | --- |
| WhatsApp number | WhatsApp buttons appear automatically once set. |
| Operating hours and a response-time promise | Only set a response time you can consistently meet. |
| Consultation booking link | Calendly or Cal.com. Without it, the consultation page uses a request form. |
| Cloudflare Turnstile keys | Adds a bot check once traffic grows. Honeypot, timing and rate limits already work without it. |
| `GA4_API_SECRET` | Sends `qualified_lead` and `converted_lead` to GA4 when you update leads. |
| `CRM_WEBHOOK_URL` | Pushes each lead to your CRM or an automation tool. |
| SPF, DKIM and DMARC records | Needed for notification emails and auto-replies to arrive reliably. |

### Decisions to confirm

| Setting | Current value | Confirm |
| --- | --- | --- |
| Commitments (`COMMITMENTS` in `business.ts`) | Free consultation, NDA on request, client owns code and IP once invoices are paid, written proposal before work starts, repository and staging access during development: all **on** | Each matches how you work and what your contracts say. The process section (`src/content/process.ts`) describes the same practices |
| Published services (`SERVICE_AVAILABILITY`) | 17 on; big data and analytics, IoT, blockchain and digital marketing **off** | You can deliver everything that's on. Review the content of any specialist service before switching it on |
| Technologies (`src/content/technologies.ts`) | The stack listed in the brief | Your team works with each one. The page states that listing a technology doesn't imply a partnership |
| Areas served (`AREAS_SERVED`) | United States, India, Worldwide | See the note below |
| Legal effective date (`LEGAL_EFFECTIVE_DATE` in `src/content/legal.ts`) | 8 December 2026 | Update to the date the reviewed policies take effect |

**A note on locations.** The site lists two offices: Epicfash Global LLC in Hamilton, New Jersey and Epicfash Pvt Ltd in New Delhi. Ads can mention New Jersey, New Delhi, the United States or India. Avoid ad text that implies an office in any other city (for example "software company in Mumbai"), because Google's misrepresentation policy and visitors both penalise it.

### Trust content

No testimonials, client logos, case studies, team profiles, certifications, partnerships or company statistics are published, as the brief requires. Those sections stay hidden until you add items in **Admin → Content** and mark them both Published and Verified. Real case studies, added there as they are approved, are the most valuable addition you can make to conversion rates. They will appear alongside the concept projects, which stay clearly labelled.

`phone_click` measures taps on call buttons, not answered calls. If phone enquiries matter, add Google forwarding numbers or a call tracking provider (see README).

---

## Google Ads readiness

- **Landing pages:** each campaign has its own page with a form above the fold on desktop, a sticky Call us / WhatsApp / Free quote bar on mobile, and no pop-ups or interstitials.
- **Honest claims:** no discounts, starting prices, countdowns, awards, statistics, client names or partnerships are claimed. Automated tests fail if such wording is added to service, industry or project content.
- **Policies:** privacy, cookie, terms, cancellation and refund, and payment terms pages are linked from every page footer. Consent Mode v2 defaults to denied.
- **Business identity:** the footer, About page, contact page and legal pages name both companies (Epicfash Global LLC and Epicfash Pvt Ltd), with addresses, phone numbers and email. Google asks advertisers to show up-to-date contact information and an About page.
- **Before submitting ads:** make sure the business name, address and website on your Google Ads account, billing profile and advertiser verification match what the site shows.

### Meta (Facebook and Instagram) ads

The Meta Pixel (dataset "Epicsoft", ID 2371921176929805) is on every public page. It loads after a visitor allows advertising cookies and sends `PageView`, `Lead`, `Contact` and `Schedule`. Still to do in Meta: keep **Automatic advanced matching** off (Events Manager → the dataset → Settings) unless the privacy policy is updated first, optimise lead campaigns for `Lead`, and verify your own domain once it's connected.

### Still to do in your Google accounts

| Step | What to do |
| --- | --- |
| Choose the paying company | The company on the Google Ads payments profile becomes the advertiser name shown in Google's ad disclosures. Use Epicfash Global LLC with US registration documents, or Epicfash Pvt Ltd with Indian ones. The name and address must match those documents exactly. "EpicSoft" can appear as the advertiser name only if it is registered as a trade name on the same documents |
| Advertiser verification | Complete it when Google asks: registration documents for the company plus a government photo ID for the payments profile admin |
| Tags and conversions | Create a Tag Manager container, a GA4 property and a Google Ads conversion action for `generate_lead`, then set `GTM_ID` (or the gtag IDs) in Vercel. See README |
| Search Console | Verify the domain with a DNS record once it's connected, then submit `/sitemap.xml`. Remove `SITE_NOINDEX` at the same time |
| Google Business Profile | Only for an address where you meet clients or staff work during stated hours. A registered office or virtual office address isn't eligible |
| Call assets | Use +1 607 213 1444 for US campaigns and +91 92054 48487 for Indian ones. Both are on the site, which Google may check |
| Visitors in Europe and the UK | Consent Mode is already on, which is what Google requires of advertisers. A Google-certified consent platform is only required if you show Google ads on this site (AdSense) |
| Remarketing | If you use remarketing lists or Google signals, keep the Remarketing section of the privacy policy. Otherwise delete it and the matching paragraph in the cookie policy |
| Before the first ad | Set up the email provider, send a test enquiry from your phone, and check that it arrives in Admin and by email |

## Suggested first campaigns

Based on your priorities, start with the first five as separate Search campaigns, each sending traffic to its own landing page:

| Campaign | Landing page |
| --- | --- |
| SaaS Development | `/saas-development` |
| Custom Software Development | `/custom-software-development` |
| AI Agent Development | `/ai-agent-development` |
| CRM & ERP Development | `/crm-development` and `/erp-development`, in separate ad groups |
| MVP Development | `/mvp-development` |
| Later: AI Automation | `/business-automation` |
| Later: Mobile App Development | `/mobile-app-development` |
| Later: Website Development | `/web-application-development` (see note) |

To optimise toward qualified enquiries rather than cheap form fills:

- Track `generate_lead` from day one, and import **Qualified lead** and **Converted customer** offline conversions weekly from the admin (steps in README). Once qualified conversions arrive steadily, make "Qualified lead" the primary bidding goal.
- Keep lead statuses current in the admin. Bidding can only learn from leads that are marked.
- Use the budget, timeline and project-type answers to qualify leads quickly.
- Start with Search campaigns only (not Display or search partners), phrase and exact match keywords, and negative keywords that attract the wrong audience, such as *free, cheap, template, course, tutorial, jobs, salary, internship, freelance, download* and *open source*.

**Website Development note:** the site has a web application page rather than a brochure-website page, which suits your guidance that website enquiries tend to be more price-sensitive. If you later want to bid on "website development" searches, consider a dedicated page so the ad, keyword and page match.

## Known limitations and suggested next steps

- **Build not run here.** Expect to resolve any small issues the real `next build` or ESLint reports.
- **Articles** run from about 500 to 1,000 words. Adding your own project experience and examples will make them stronger for search and more persuasive.
- **Offline conversions** are uploaded as a CSV. This can later be automated through the Google Ads API.
- **iOS click IDs** (`gbraid`, `wbraid`) are captured and stored with each lead, but the CSV upload uses the Google Click ID only.
- **Backups:** enable automatic backups for your database (Supabase includes daily backups on paid plans) before leads accumulate.
- **Dependencies:** install the latest Next.js 16.x patch release at setup and keep it updated for security fixes.
