# EpicSoft website

The EpicSoft marketing website, enquiry backend and admin dashboard: a Next.js application built to turn Google Ads and organic traffic into qualified software and SaaS development enquiries.

- **Public site:** homepage, 17 published service pages (11 of them dedicated Google Ads landing pages), 16 industry pages, 12 concept project pages, technologies, pricing approach, about, contact, quote and consultation pages, 10 resource articles and 5 legal pages.
- **Lead capture:** enquiry, quote and consultation forms with server-side validation, spam protection, database storage, email notification, a signed CRM webhook, and an optional second step for qualification details.
- **Admin dashboard:** leads with filters, statuses, assignment, notes and CSV export; Google Ads offline conversion export; content management for trust content and blog posts; page text overrides; contact settings; users with roles; and a launch checklist.
- **Measurement:** Google Tag Manager or gtag.js with Consent Mode v2, conversion events without personal data, UTM and click ID capture, and GA4 Measurement Protocol events for qualified and converted leads.

See [LAUNCH-READINESS.md](./LAUNCH-READINESS.md) for what has been verified and what the business must supply before launch.

---

## Contents

1. [Tech stack](#tech-stack)
2. [Project structure](#project-structure)
3. [Run it locally](#run-it-locally)
4. [Business information and content](#business-information-and-content)
5. [How enquiries flow](#how-enquiries-flow)
6. [Admin dashboard](#admin-dashboard)
7. [Measurement and Google Ads](#measurement-and-google-ads)
8. [Deployment](#deployment)
9. [Security](#security)
10. [Testing](#testing)

---

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React Server Components, server actions), React 19, TypeScript |
| Styling | Tailwind CSS 4 with a small set of design tokens in `src/app/globals.css` |
| Database | PostgreSQL 14+ (Supabase recommended) through `postgres` (postgres.js) |
| Email | Resend API or any SMTP server (nodemailer) |
| Spam protection | Honeypot, timing check, rate limits, optional Cloudflare Turnstile |
| Hosting | Vercel recommended; any Node.js 20.12+ host works |

There is no ORM and no client-side data fetching library. Every SQL statement is a parameterised query in `src/lib/*.ts`.

## Project structure

```
src/
  app/
    (site)/                 Public pages (route group shares the header and footer)
      [service]/            Service and campaign landing pages: /saas-development, /crm-development …
      industries/[slug]/    Industry pages
      work/[slug]/          Concept project pages
      resources/[slug]/     Articles (built-in) and blog posts (from the admin)
      contact/ get-a-quote/ book-consultation/ pricing/ about/ technologies/ …
      privacy-policy/ terms-and-conditions/ cookie-policy/ cancellation-refund-policy/ service-payment-terms/
    admin/                  Sign-in, dashboard, leads, content, pages, settings, users, launch checklist
    api/leads/              Enquiry endpoint and the optional details step
    api/health/             Health check (database connectivity)
    sitemap.ts robots.ts opengraph-image.tsx icon.svg …
  components/               Layout, sections, forms, coded product previews, admin UI
  config/business.ts        ← The one file for business details, commitments and which services are live
  config/site.ts            Reads business.ts and environment variables (server only)
  content/                  Service, industry, project, article and legal page content
  lib/                      Database, leads, validation, auth, email, analytics, SEO, Markdown
db/schema.sql               Database schema (idempotent; safe to run more than once)
scripts/                    migrate.mjs and create-admin.mjs
tests/unit/                 Tests that need no database
tests/server/               Server-side tests; database tests run when TEST_DATABASE_URL is set
```

## Run it locally

Requirements: Node.js 20.12 or newer (22 LTS recommended) and npm. Docker is optional, for a local PostgreSQL.

```bash
npm install
cp .env.example .env.local        # then fill in at least DATABASE_URL and APP_SECRET

docker compose up -d              # optional local PostgreSQL 16
# .env.local: DATABASE_URL=postgres://epicsoft:epicsoft@localhost:5432/epicsoft

npm run db:migrate                # creates the tables
npm run admin:create -- --email you@yourcompany.com --name "Your Name"
npm run dev                       # http://localhost:3000, admin at /admin/login
```

`admin:create` prints a temporary password unless `ADMIN_PASSWORD` is set; temporary passwords must be changed at first sign-in. Run it again with the same email to reset a password or change a role (`--role admin|sales|editor`).

Without a database, the site still runs: forms return a development reference and log the enquiry to the console instead of storing it. In production, the form refuses submissions rather than lose them if neither a database nor email is configured.

## Business information and content

### Business details: `src/config/business.ts`

Company name, legal name, phone, WhatsApp, email, address, hours, booking link, analytics IDs, social profiles, areas served, the commitments shown next to forms, and which services are published all live in this one file. The main office (Epicfash Global LLC, New Jersey) is `OFFICE_ADDRESS`; other offices, such as Epicfash Pvt Ltd in New Delhi, are listed in `ADDITIONAL_OFFICES` with their own company name, phone and address, and appear in the footer, on the contact and About pages, in the legal pages and in the structured data. Each value can be overridden by an environment variable (see `.env.example`), and contact details can also be changed in **Admin → Contact settings** without a deployment. Precedence: admin settings, then environment variables, then `business.ts`.

Missing values are never replaced with placeholders. If there is no phone number, call buttons are hidden; if there is no WhatsApp number, WhatsApp buttons are hidden; and so on. The WhatsApp button always opens with the message from the brief:

> Hi, I'm interested in developing a software or SaaS platform. I'd like to discuss my project requirements.

### Commitments

`COMMITMENTS` in `business.ts` controls promises such as "free initial consultation", "we sign NDAs on request", "you own the source code once invoices are paid" and "access to the code repository and a staging environment while we build". They are currently on. Turn off any that don't match your contracts; the related text, FAQs and sections disappear automatically. `RESPONSE_TIME` is empty, so no response-time promise is shown until you set one.

### Services

`SERVICE_AVAILABILITY` publishes 17 services. Big data and analytics, IoT, blockchain and digital marketing are written but switched off until you confirm you deliver them; when switched on, they also appear in menus, the sitemap and the forms. Their content is shorter than the core pages and should be reviewed before publishing.

### Page content

| Content | Where |
| --- | --- |
| Service and campaign pages | `src/content/services-saas.ts`, `services-ai.ts`, `services-apps.ts`, `services-engineering.ts` |
| Industries | `src/content/industries.ts` |
| Concept projects | `src/content/projects.ts` (product previews are coded in `src/components/previews/`) |
| Articles | `src/content/articles/` (Markdown bodies in `bodies-a.ts` and `bodies-b.ts`) |
| Legal pages | `src/content/legal.ts` |
| Process, engagement models, technologies | `src/content/process.ts`, `engagement.ts`, `technologies.ts` |

SEO titles, meta descriptions and hero text for service and industry pages can also be overridden in **Admin → Pages**, where those pages can be hidden too.

### Trust content (testimonials, logos, case studies, team, certifications, partnerships, company facts)

These are managed in **Admin → Content**. On the production site an item appears only when it is both **Published** and marked **Verified**. Each item also has a private *Permission record* field for noting how publication was approved (for example, the client's written consent). Unverified items are visible in development only, so you can see the layout without publishing anything you can't stand behind. Sections with no verified items are not shown at all.

### Legal pages

The legal pages are drafts written for a software services company. They contain `[[REVIEW: …]]` notes for points to confirm, which appear only in development. Have them reviewed by a qualified lawyer, confirm `LEGAL_COMPANY_NAME` and fill in `LEGAL_JURISDICTION`, then set `LEGAL_REVIEW_COMPLETE=true`.

## How enquiries flow

Every enquiry form (service pages, Discuss your project, Get a quote and consultation requests) works in two steps, so contact details are captured even when a visitor doesn't finish:

1. **Step 1: name, phone and email.** When the visitor presses Continue, the browser checks the fields with the same rules the server uses and sends them. The service comes from the page they're on (for example the SaaS landing page); visitors aren't asked to pick one.
2. `POST /api/leads` checks the origin, body size, honeypot and fill time, applies a rate limit (5 enquiries per address per 10 minutes, shared through the database), verifies Turnstile when configured, and validates the fields.
3. The lead and a "created" event are written in one statement. Phone numbers are stored in international (E.164) format; IP addresses are stored only as keyed hashes. After the response is sent, the team is emailed (so you can call back straight away), the CRM webhook is called and, optionally, an auto-reply is sent. Failures are recorded on the lead's history.
4. **Step 2: project description, budget range and company name**, all optional, with a "Skip this step" link. They're added to the same lead through a single-use token that expires after two hours (`POST /api/leads/details`), and the team gets a second email with the details.
5. The visitor sees a reference such as `EPS-7K3M9Q`.

If the database is unavailable, the enquiry is delivered by email instead, and the visitor is told only once the email provider has accepted it.

### CRM webhook

When `CRM_WEBHOOK_URL` is set, each new lead (`lead.created`) and each details update (`lead.details_added`) is posted as JSON:

```json
{ "event": "lead.created", "sentAt": "2026-12-08T15:04:05.000Z", "data": { "id": "…", "reference": "EPS-7K3M9Q", "fullName": "…", "email": "…", "phone": "+1…", "service": "saas-development", "budget": "25000-50000", "utmCampaign": "…" } }
```

With `CRM_WEBHOOK_SECRET`, the request carries `X-Signature-256: sha256=<hex HMAC of the raw body>`. Verify it before trusting the payload:

```js
const expected = "sha256=" + crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
const valid = crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(request.headers["x-signature-256"] ?? ""));
```

This works with Zapier, Make, n8n, HubSpot workflows or your own endpoint.

## Admin dashboard

Sign in at `/admin/login`. Roles:

| Role | Can |
| --- | --- |
| Admin | Everything: leads, assignment, exports, content, pages, settings, users, launch checklist |
| Sales | View and work leads: status, notes, manual leads |
| Editor | Website content, blog posts and page text |

Lead statuses: New enquiry, Contacted, Consultation scheduled, Qualified lead, Proposal sent, Negotiation, Converted, Closed. Every change is recorded in the lead's history with who made it. Leads can be filtered by status, service, budget, source, campaign, assignee and date, and exported to CSV (cells that could be read as spreadsheet formulas are neutralised). Calls and WhatsApp conversations can be added as manual leads so every enquiry is in one place.

**Admin → Launch checklist** shows what is configured and what is missing before you spend on ads.

## Measurement and Google Ads

### Consent

Consent Mode v2 defaults to **denied** for analytics and advertising storage (`CONSENT_DEFAULT`). The cookie banner lets visitors accept, reject or choose categories, and "Cookie settings" in the footer reopens it. Tags are never loaded on `/admin`. Live chat (if configured) loads only after functional cookies are accepted.

### Events

All events are pushed to the `dataLayer`. Parameters are restricted to an allow-list and anything resembling an email address or phone number is dropped, so names, emails, phone numbers and project descriptions never reach analytics or URLs.

| Event | When | Parameters |
| --- | --- | --- |
| `generate_lead` | Any form submitted and stored | `form_type`, `service`, `budget_band`, `page_type` |
| `quote_requested` | Quote form submitted | same as above |
| `consultation_booked` | A meeting is booked in the embedded Calendly scheduler | `provider` |
| `phone_click` | Call link tapped | `location` |
| `whatsapp_click` | WhatsApp link tapped | `location` |
| `email_click` | Email link clicked | `location` |
| `lead_details_added` | Optional details step completed | `budget_band` |
| `booking_link_click` | Booking link opened from the consultation page | `location` |
| `qualified_lead` | A lead is moved to Qualified (or later) in the admin | Sent server-side to GA4 (see below) |
| `converted_lead` | A lead is marked Converted | Sent server-side to GA4 |

`budget_band` is coarse (`small`, `medium`, `large`, `unknown`) rather than the selected range.

### Google Tag Manager setup (recommended)

1. Set `GTM_ID`. In the container, enable the built-in consent overview (Admin → Container settings → Enable consent overview).
2. Add a **Google tag** for GA4 on all pages, and a **Conversion Linker** tag.
3. For each event above, create a **Custom Event** trigger with the event name, and a **GA4 Event** tag. Map the parameters with Data Layer Variables.
4. In Google Ads, create website conversion actions for `generate_lead` (primary), `quote_requested`, `consultation_booked`, `phone_click` and `whatsapp_click`, and add a **Google Ads Conversion Tracking** tag for each with its trigger.
5. Preview in Tag Assistant, submit a test enquiry, then publish.

Without GTM, set `GA4_MEASUREMENT_ID`, `GOOGLE_ADS_CONVERSION_ID` and the `GOOGLE_ADS_LABEL_*` values instead; the site then sends the same events through gtag.js.

### Meta (Facebook and Instagram) Pixel

The pixel ID is `META_PIXEL_ID` in `src/config/business.ts` (the "Epicsoft" dataset in Events Manager); an environment variable of the same name overrides it. The pixel loads only after a visitor allows **Advertising measurement** in the cookie banner, and stops sending if they withdraw it. It sends:

| Meta event | When |
| --- | --- |
| `PageView` | Every page, including pages opened without a full reload |
| `Lead` | Step 1 of any enquiry form succeeds (`content_category` = form type, `content_name` = service) |
| `Contact` | Call, WhatsApp or email link tapped |
| `Schedule` | A meeting is booked in the embedded scheduler |

Automatic button tracking (`autoConfig`) is off, and no names, emails or phone numbers are sent. Keep **Automatic advanced matching** off in Events Manager unless you update the privacy policy first. In Ads Manager, optimise lead campaigns for the `Lead` event. Once your own domain is connected, verify it under Business settings → Brand safety → Domains.

### Optimising for qualified enquiries, not cheap form fills

Form submissions alone teach Google's bidding to find people who fill forms. To optimise for enquiries that turn into projects, feed back what happens after the form:

1. In Google Ads, create two conversion actions under **Goals → Conversions → Import → Other data sources or CRMs → Track conversions from clicks**, named exactly as `GOOGLE_ADS_OFFLINE_QUALIFIED_NAME` and `GOOGLE_ADS_OFFLINE_CONVERTED_NAME` (defaults "Qualified lead" and "Converted customer").
2. Keep lead statuses current in the admin. Moving a lead to Qualified records the qualification time; marking it Converted records the deal value.
3. Each week, download **Leads → Google Ads conversions** and upload it under **Goals → Uploads**. Leads that arrived with a Google click ID are included automatically. Uploads must happen within 90 days of the click.
4. Once enough qualified conversions have been recorded, make "Qualified lead" the primary conversion for bidding and keep `generate_lead` as secondary.

With `GA4_API_SECRET` set, the same qualification and conversion are sent to GA4 as `qualified_lead` and `converted_lead` events for visitors who consented to analytics.

`phone_click` counts taps on the call button, not answered calls. To measure connected calls, use Google forwarding numbers (call conversions from website) or a call tracking provider.

## Deployment

### Vercel and Supabase (recommended)

1. **Database.** Create a Supabase project in a region near your customers (for the United States, an East Coast region). Copy the pooled connection string in **Transaction** mode (port 6543) for `DATABASE_URL`.
2. **Schema and first admin.** From your computer: `DATABASE_URL="postgres://…" npm run db:migrate`, then `npm run admin:create -- --email … --name "…"`.
3. **Project.** Import the repository into Vercel. Add the environment variables from `.env.example` for Production. For Preview deployments, also set `SITE_NOINDEX=true`.
4. **Domain.** Add your domain in Vercel. Canonical URLs and the sitemap follow the project's production domain automatically; set `SITE_URL` only to override it. Remove `SITE_NOINDEX` (or set it to `false`) when the site should appear in search results.
5. **Email.** Verify your sending domain with Resend (or your SMTP provider) and set `RESEND_API_KEY` and `EMAIL_FROM`. Send a test enquiry and check that it arrives.
6. **Launch checklist.** Sign in and work through **Admin → Launch checklist**.
7. **Search.** Verify the domain in Google Search Console (`GOOGLE_SITE_VERIFICATION`) and submit `https://yourdomain.com/sitemap.xml`.

Row level security is enabled on every table with no public policies, so Supabase's public API cannot read leads. The site connects with the database password in `DATABASE_URL` and never uses Supabase API keys, so none are needed.

### Any Node.js host

```bash
npm ci
npm run build
npm start          # serves on port 3000; put it behind HTTPS (nginx, Caddy, a load balancer)
```

Use PostgreSQL 14 or newer. Set `DATABASE_SSL=require` if your database needs TLS and the hostname is not recognised automatically. `GET /api/health` reports whether the database is reachable, for uptime monitoring.

### Updating the schema

`db/schema.sql` uses `create … if not exists` throughout and can be re-run safely after an update: `npm run db:migrate`.

## Security

- Secrets live only in environment variables; nothing secret is sent to the browser. `.env*` files are git-ignored except `.env.example`.
- Admin passwords are hashed with scrypt. Sessions are random tokens stored as SHA-256 hashes, in an `HttpOnly`, `Secure`, `SameSite=Lax` cookie with the `__Host-` prefix in production, and expire after 12 hours.
- Sign-in is rate limited per email and per address. Every admin page and action checks the user's role on the server.
- Public POST endpoints reject cross-site requests and oversized bodies. All SQL is parameterised.
- IP addresses are stored only as keyed hashes (`APP_SECRET`), used for rate limiting.
- Security headers (HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) are set in `next.config.ts`. Admin pages are `noindex` and never cached.
- Markdown from the admin is rendered as React elements, never as raw HTML, and only `http(s)`, `mailto:`, `tel:` and relative links are allowed.

## Testing

```bash
npm run typecheck
npm run lint
npm test                 # unit tests, then server tests
```

Database tests run the real SQL against a scratch database and are skipped unless `TEST_DATABASE_URL` is set:

```bash
createdb epicsoft_test
DATABASE_URL=postgres://…/epicsoft_test npm run db:migrate
TEST_DATABASE_URL=postgres://…/epicsoft_test npm run test:server
```

Never point `TEST_DATABASE_URL` at the production database; the tests insert and delete rows.
