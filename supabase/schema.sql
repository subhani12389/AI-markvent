-- AiMarkVent Customer Portal — Supabase Schema (Stage 1 + Stage 2 foundations)
-- Pilot region: NTR District, Andhra Pradesh
-- Security: Row-Level Security (RLS) enabled on every table.
-- Every customer sees ONLY their own records.

-- =============================================================================
-- Extensions
-- =============================================================================
create extension if not exists "pgcrypto";

-- =============================================================================
-- Profiles & Roles
-- =============================================================================
create type public.user_role as enum ('customer', 'vendor', 'staff');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.user_role not null default 'customer',
  full_name text not null,
  phone text,
  email text,
  preferred_language text not null default 'en' check (preferred_language in ('en', 'te')),
  consent_accepted_at timestamptz,
  consent_version text default '2026-pilot-v1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

create policy "Users can insert their own profile on signup"
  on public.profiles for insert
  with check (auth.uid() = id and role = 'customer');

-- Helper function to check current user role without RLS recursion
create or replace function public.current_user_role()
returns public.user_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

-- =============================================================================
-- Vendor Profiles
-- =============================================================================
create type public.verification_status as enum ('verified', 'pending', 'rejected');

create table public.vendor_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references public.profiles(id) on delete set null,
  business_name text not null,
  business_name_te text,
  category_labels text[] not null default '{}',
  mandal text not null, -- NTR District town/mandal
  about text,
  years_experience integer default 0,
  verification_status public.verification_status not null default 'pending',
  verified_at timestamptz,
  contact_phone text,
  contact_email text,
  is_sample boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.vendor_profiles enable row level security;

-- Authenticated customers can read vendor public details (verified or quoting)
create policy "Authenticated users can view vendor profiles"
  on public.vendor_profiles for select
  using (auth.role() = 'authenticated');

create policy "Vendors can update their own business profile"
  on public.vendor_profiles for update
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    and verification_status = (select verification_status from public.vendor_profiles where id = vendor_profiles.id)
  );

create policy "Staff can manage vendor verification"
  on public.vendor_profiles for all
  using (public.current_user_role() = 'staff');

-- =============================================================================
-- Event Requests (Customer Enquiries & Drafts)
-- =============================================================================
create type public.event_status as enum (
  'draft',
  'submitted',
  'quotes_received',
  'confirmed',
  'completed',
  'cancelled'
);

create type public.venue_setting as enum ('indoor', 'outdoor', 'both');

create table public.event_requests (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  event_type text not null,
  event_date date not null,
  event_end_date date,
  mandal text not null,
  locality text not null,
  venue_setting public.venue_setting not null default 'indoor',
  venue_name text,
  guest_count integer not null check (guest_count > 0),
  selected_services text[] not null default '{}',
  service_budgets jsonb not null default '{}'::jsonb,
  total_planned_budget numeric(12, 2) not null default 0 check (total_planned_budget >= 0),
  notes text,
  status public.event_status not null default 'draft',
  accepted_quotation_id uuid,
  submitted_at timestamptz,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_event_requests_customer on public.event_requests(customer_id);
create index idx_event_requests_status on public.event_requests(status);

alter table public.event_requests enable row level security;

-- Customers see and edit ONLY their own events
create policy "Customers view own event requests"
  on public.event_requests for select
  using (customer_id = auth.uid());

create policy "Customers create own event requests"
  on public.event_requests for insert
  with check (customer_id = auth.uid());

create policy "Customers update own draft or submitted requests"
  on public.event_requests for update
  using (customer_id = auth.uid())
  with check (customer_id = auth.uid());

create policy "Customers delete own drafts"
  on public.event_requests for delete
  using (customer_id = auth.uid() and status = 'draft');

-- Vendors can view non-draft open enquiries to prepare quotes (contact details stay in profiles, NOT exposed here)
create policy "Vendors view open non-draft enquiries"
  on public.event_requests for select
  using (
    public.current_user_role() = 'vendor'
    and status in ('submitted', 'quotes_received', 'confirmed')
  );

create policy "Staff view all event requests"
  on public.event_requests for select
  using (public.current_user_role() = 'staff');

-- =============================================================================
-- Vendor Quotations
-- =============================================================================
create type public.quotation_status as enum (
  'pending',
  'accepted',
  'rejected',
  'changes_requested'
);

create table public.quotations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.event_requests(id) on delete cascade,
  vendor_id uuid not null references public.vendor_profiles(id) on delete cascade,
  total_price numeric(12, 2) not null check (total_price >= 0),
  included_services text[] not null default '{}',
  line_items jsonb not null default '[]'::jsonb, -- [{ serviceId, description, amount }]
  terms text not null,
  notes text,
  customer_feedback text,
  valid_until date not null,
  status public.quotation_status not null default 'pending',
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (event_id, vendor_id)
);

create index idx_quotations_event on public.quotations(event_id);
create index idx_quotations_vendor on public.quotations(vendor_id);

alter table public.quotations enable row level security;

create policy "Customers view quotes for own events"
  on public.quotations for select
  using (
    exists (
      select 1 from public.event_requests er
      where er.id = quotations.event_id and er.customer_id = auth.uid()
    )
  );

create policy "Customers respond to quotes for own events"
  on public.quotations for update
  using (
    exists (
      select 1 from public.event_requests er
      where er.id = quotations.event_id and er.customer_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.event_requests er
      where er.id = quotations.event_id and er.customer_id = auth.uid()
    )
  );

create policy "Vendors manage their own quotations"
  on public.quotations for all
  using (
    exists (
      select 1 from public.vendor_profiles vp
      where vp.id = quotations.vendor_id and vp.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.vendor_profiles vp
      where vp.id = quotations.vendor_id and vp.user_id = auth.uid()
    )
  );

create policy "Staff view all quotations"
  on public.quotations for select
  using (public.current_user_role() = 'staff');

-- Add deferred FK from event_requests to quotations
alter table public.event_requests
  add constraint fk_accepted_quotation
  foreign key (accepted_quotation_id) references public.quotations(id) on delete set null;

-- =============================================================================
-- Change & Cancellation Requests
-- =============================================================================
create type public.change_request_type as enum ('change', 'cancellation');
create type public.change_request_status as enum ('open', 'acknowledged', 'resolved');

create table public.change_requests (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.event_requests(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  request_type public.change_request_type not null,
  reason text not null,
  details text,
  status public.change_request_status not null default 'open',
  created_at timestamptz not null default now()
);

alter table public.change_requests enable row level security;

create policy "Customers manage own change requests"
  on public.change_requests for all
  using (customer_id = auth.uid())
  with check (customer_id = auth.uid());

create policy "Staff view all change requests"
  on public.change_requests for select
  using (public.current_user_role() = 'staff');

-- =============================================================================
-- Notifications
-- =============================================================================
create type public.notification_type as enum (
  'new_quotation',
  'status_change',
  'quote_action',
  'change_request'
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  event_id uuid references public.event_requests(id) on delete cascade,
  type public.notification_type not null,
  title_en text not null,
  title_te text not null,
  body_en text not null,
  body_te text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_notifications_user on public.notifications(user_id, created_at desc);

alter table public.notifications enable row level security;

create policy "Users view own notifications"
  on public.notifications for select
  using (user_id = auth.uid());

create policy "Users mark own notifications read"
  on public.notifications for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- =============================================================================
-- Triggers: auto-advance event status & notify customer on new quotation
-- =============================================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger trg_event_requests_updated_at before update on public.event_requests
  for each row execute function public.set_updated_at();
create trigger trg_quotations_updated_at before update on public.quotations
  for each row execute function public.set_updated_at();

create or replace function public.on_new_quotation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_customer_id uuid;
  v_event_title text;
  v_vendor_name text;
begin
  select customer_id, title into v_customer_id, v_event_title
    from public.event_requests where id = new.event_id;
  select business_name into v_vendor_name
    from public.vendor_profiles where id = new.vendor_id;

  update public.event_requests
    set status = 'quotes_received'
    where id = new.event_id and status = 'submitted';

  insert into public.notifications (user_id, event_id, type, title_en, title_te, body_en, body_te)
  values (
    v_customer_id,
    new.event_id,
    'new_quotation',
    'New quotation received',
    'కొత్త కొటేషన్ వచ్చింది',
    coalesce(v_vendor_name, 'A vendor') || ' sent a quotation for "' || coalesce(v_event_title, 'your event') || '".',
    coalesce(v_vendor_name, 'ఒక వెండర్') || ' "' || coalesce(v_event_title, 'మీ ఈవెంట్') || '" కోసం కొటేషన్ పంపారు.'
  );
  return new;
end;
$$;

create trigger trg_on_new_quotation
  after insert on public.quotations
  for each row execute function public.on_new_quotation();

-- =============================================================================
-- Storage bucket (for Stage 2 documents, receipts, NOCs — locked down with RLS)
-- =============================================================================
insert into storage.buckets (id, name, public)
values ('event-documents', 'event-documents', false)
on conflict (id) do nothing;

create policy "Customers access only their own folder in event-documents"
  on storage.objects for all
  using (
    bucket_id = 'event-documents'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'event-documents'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- =============================================================================
-- STAGE 2 TABLES: Documents, Permissions, Payments, Support Tickets, Reviews
-- =============================================================================

-- Allow new notification types for permissions & support
alter type public.notification_type add value if not exists 'permission_update';
alter type public.notification_type add value if not exists 'support_update';

-- Event Documents (metadata pointing to private Storage bucket)
create type public.document_category as enum (
  'checklist',
  'receipt',
  'noc',
  'id_proof',
  'venue_layout',
  'other'
);

create table public.event_documents (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.event_requests(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  category public.document_category not null default 'other',
  file_name text not null,
  storage_path text not null,
  mime_type text,
  size_bytes bigint default 0,
  uploaded_by_role public.user_role not null default 'customer',
  authorized_note text default 'Accessible only to you and authorised portal staff.',
  is_sample boolean not null default false,
  created_at timestamptz not null default now()
);

create index idx_event_documents_event on public.event_documents(event_id);
alter table public.event_documents enable row level security;

create policy "Customers manage own event documents"
  on public.event_documents for all
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

create policy "Staff view authorized event documents"
  on public.event_documents for select
  using (public.current_user_role() = 'staff');

-- Staff storage access (read-only) for authorized verification
create policy "Staff read event-documents bucket"
  on storage.objects for select
  using (bucket_id = 'event-documents' and public.current_user_role() = 'staff');

-- Permission Tracking (PLACEHOLDER department entries — staff update status)
create type public.permission_status as enum (
  'not_started',
  'preparing',
  'submitted',
  'clarification_needed',
  'resubmitted',
  'approved',
  'rejected'
);

create table public.permission_items (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.event_requests(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  department_placeholder_en text not null,
  department_placeholder_te text not null,
  purpose_placeholder_en text not null,
  purpose_placeholder_te text not null,
  required_docs text[] not null default '{}',
  status public.permission_status not null default 'not_started',
  staff_note text,
  clarification_request text,
  customer_response text,
  resubmitted_at timestamptz,
  is_placeholder boolean not null default true,
  is_sample boolean not null default false,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index idx_permission_items_event on public.permission_items(event_id);
alter table public.permission_items enable row level security;

create policy "Customers view own permission items"
  on public.permission_items for select
  using (customer_id = auth.uid());

create policy "Customers submit clarification response on own permission items"
  on public.permission_items for update
  using (customer_id = auth.uid())
  with check (customer_id = auth.uid());

create policy "Staff manage all permission items"
  on public.permission_items for all
  using (public.current_user_role() = 'staff');

create trigger trg_permission_items_updated_at before update on public.permission_items
  for each row execute function public.set_updated_at();

create or replace function public.on_permission_updated()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status is distinct from old.status or new.clarification_request is distinct from old.clarification_request then
    insert into public.notifications (user_id, event_id, type, title_en, title_te, body_en, body_te)
    values (
      new.customer_id,
      new.event_id,
      'permission_update',
      'Permission status updated',
      'అనుమతి స్థితి అప్‌డేట్ అయింది',
      new.department_placeholder_en || ' status is now "' || replace(new.status::text, '_', ' ') || '".',
      new.department_placeholder_te || ' స్థితి ఇప్పుడు "' || replace(new.status::text, '_', ' ') || '" గా మారింది.'
    );
  end if;
  return new;
end;
$$;

create trigger trg_on_permission_updated
  after update on public.permission_items
  for each row execute function public.on_permission_updated();

-- Payment & Invoice Records (offline record-keeping only — NO online payment yet)
create type public.payment_status as enum (
  'pending',
  'partially_paid',
  'paid',
  'refund_pending',
  'refunded'
);

create table public.payment_records (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.event_requests(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  invoice_number text not null unique,
  description text not null,
  total_amount numeric(12, 2) not null check (total_amount >= 0),
  paid_amount numeric(12, 2) not null default 0 check (paid_amount >= 0),
  refund_amount numeric(12, 2) not null default 0 check (refund_amount >= 0),
  payment_status public.payment_status not null default 'pending',
  payment_method_note text default 'Offline / bank transfer (online payment not enabled yet)',
  issued_date date not null default current_date,
  is_sample boolean not null default false,
  created_at timestamptz not null default now()
);

create index idx_payment_records_customer on public.payment_records(customer_id);
alter table public.payment_records enable row level security;

create policy "Customers view own payment records"
  on public.payment_records for select
  using (customer_id = auth.uid());

create policy "Staff manage payment records"
  on public.payment_records for all
  using (public.current_user_role() = 'staff');

-- Support Tickets & Complaints
create type public.ticket_category as enum (
  'booking',
  'quotation',
  'permission',
  'payment',
  'vendor_issue',
  'other'
);

create type public.ticket_status as enum ('open', 'in_review', 'resolved');

create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  ticket_code text not null unique,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  event_id uuid references public.event_requests(id) on delete set null,
  category public.ticket_category not null default 'other',
  subject text not null,
  description text not null,
  status public.ticket_status not null default 'open',
  staff_response text,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.support_tickets enable row level security;

create policy "Customers manage own support tickets"
  on public.support_tickets for all
  using (customer_id = auth.uid())
  with check (customer_id = auth.uid());

create policy "Staff manage all support tickets"
  on public.support_tickets for all
  using (public.current_user_role() = 'staff');

create trigger trg_support_tickets_updated_at before update on public.support_tickets
  for each row execute function public.set_updated_at();

-- Vendor Reviews (post-event ratings)
create table public.vendor_reviews (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.event_requests(id) on delete cascade,
  vendor_id uuid not null references public.vendor_profiles(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique (event_id, vendor_id, customer_id)
);

alter table public.vendor_reviews enable row level security;

create policy "Customers manage own vendor reviews"
  on public.vendor_reviews for all
  using (customer_id = auth.uid())
  with check (customer_id = auth.uid());

create policy "Authenticated users read vendor reviews"
  on public.vendor_reviews for select
  using (auth.role() = 'authenticated');
