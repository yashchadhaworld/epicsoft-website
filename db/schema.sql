-- ─────────────────────────────────────────────────────────────────────────────
-- EpicSoft website database schema
-- PostgreSQL 14+ (works on Supabase, Neon, RDS, Cloud SQL, local Docker).
-- Apply with:  npm run db:migrate
-- Idempotent: safe to run again after updates.
-- ─────────────────────────────────────────────────────────────────────────────

-- Staff accounts for the admin dashboard.
create table if not exists admin_users (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  name text not null,
  role text not null check (role in ('admin', 'sales', 'editor')),
  password_hash text not null,
  is_active boolean not null default true,
  must_change_password boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  last_login_at timestamptz
);
create unique index if not exists admin_users_email_key on admin_users (lower(email));

-- Login sessions. Only a SHA-256 hash of the session token is stored.
create table if not exists admin_sessions (
  token_hash text primary key,
  user_id uuid not null references admin_users (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  user_agent text
);
create index if not exists admin_sessions_user_idx on admin_sessions (user_id);
create index if not exists admin_sessions_expires_idx on admin_sessions (expires_at);

-- Enquiries from the website, plus leads added by staff (phone, WhatsApp, referrals).
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'new' check (status in (
    'new', 'contacted', 'consultation_scheduled', 'qualified',
    'proposal_sent', 'negotiation', 'converted', 'closed'
  )),
  assigned_to uuid references admin_users (id) on delete set null,
  form_type text not null check (form_type in ('enquiry', 'quote', 'consultation', 'manual')),
  channel text not null default 'web_form' check (channel in ('web_form', 'phone', 'whatsapp', 'email', 'referral', 'other')),
  full_name text not null,
  email text,
  phone text,
  phone_country text,
  service text,
  description text,
  company text,
  budget text,
  timeline text,
  project_type text,
  consultation_method text,
  details_token_hash text,
  details_token_expires_at timestamptz,
  details_added_at timestamptz,
  page_path text,
  landing_page text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  gclid text,
  gbraid text,
  wbraid text,
  ga_client_id text,
  consent_analytics boolean not null default false,
  consent_marketing boolean not null default false,
  ip_hash text,
  user_agent text,
  deal_value numeric(12, 2),
  currency text not null default 'USD',
  qualified_at timestamptz,
  converted_at timestamptz,
  closed_reason text
);
create index if not exists leads_created_idx on leads (created_at desc);
create index if not exists leads_status_idx on leads (status);
create index if not exists leads_service_idx on leads (service);
create index if not exists leads_assigned_idx on leads (assigned_to);
create index if not exists leads_ip_hash_idx on leads (ip_hash, created_at);
create index if not exists leads_details_token_idx on leads (details_token_hash) where details_token_hash is not null;

-- Timeline for each lead: creation, status changes, assignments, notes, delivery problems.
create table if not exists lead_events (
  id bigint generated always as identity primary key,
  lead_id uuid not null references leads (id) on delete cascade,
  created_at timestamptz not null default now(),
  actor_id uuid references admin_users (id) on delete set null,
  type text not null,
  data jsonb not null default '{}'::jsonb
);
create index if not exists lead_events_lead_idx on lead_events (lead_id, created_at);

-- Admin-managed content: testimonials, client logos, case studies, team members,
-- certifications, partnerships, company facts and blog posts.
-- Public pages only show items that are published AND verified (where verification applies).
create table if not exists cms_items (
  id uuid primary key default gen_random_uuid(),
  collection text not null,
  slug text,
  data jsonb not null default '{}'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published')),
  verified boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references admin_users (id) on delete set null
);
create unique index if not exists cms_items_slug_key on cms_items (collection, slug) where slug is not null;
create index if not exists cms_items_collection_idx on cms_items (collection, status, sort_order);

-- Key/value settings: contact details ("contact") and page overrides ("page:<key>").
create table if not exists site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references admin_users (id) on delete set null
);

-- Shared rate-limit counters (lead submissions, login attempts) across server instances.
create table if not exists rate_limit_hits (
  id bigint generated always as identity primary key,
  bucket text not null,
  created_at timestamptz not null default now()
);
create index if not exists rate_limit_hits_bucket_idx on rate_limit_hits (bucket, created_at);

-- Supabase publishes the public schema through its REST API. Row level security
-- with no policies blocks that API for these tables. The website connects
-- directly as the table owner, which RLS does not restrict.
alter table admin_users enable row level security;
alter table admin_sessions enable row level security;
alter table leads enable row level security;
alter table lead_events enable row level security;
alter table cms_items enable row level security;
alter table site_settings enable row level security;
alter table rate_limit_hits enable row level security;
