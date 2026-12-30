-- ============================================================================
-- PsychKeys Wellness Center — Initial Supabase / PostgreSQL Schema
-- ============================================================================
-- Follows Supabase Postgres Best Practices:
--   - UUID primary keys with gen_random_uuid()
--   - Strict CHECK constraints & explicit status enums via domain-like checks
--   - Foreign keys with explicit B-tree indexes
--   - Partial unique index preventing double-booking of active time slots
--   - Row Level Security (RLS) enabled on every table
--   - Public busy-slot RPC exposing NO customer PII
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Reusable updated_at trigger function
-- ----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- Admin profiles (maps Supabase auth.users to admin privileges)
-- ----------------------------------------------------------------------------
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null default 'admin' check (role in ('owner', 'admin', 'coordinator')),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_admin_profiles_updated_at
  before update on public.admin_profiles
  for each row execute function public.handle_updated_at();

create or replace function public.is_active_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = (select auth.uid())
      and is_active = true
  );
$$;

-- ----------------------------------------------------------------------------
-- Services catalog (configurable prices, durations, visibility)
-- ----------------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null check (category in ('Individual', 'Couples & Family', 'Assessments', 'In-Home')),
  tagline text not null default '',
  description text not null,
  includes jsonb not null default '[]'::jsonb,
  price_inr integer not null check (price_inr >= 0),
  duration_minutes integer not null check (duration_minutes > 0 and duration_minutes <= 480),
  delivery_modes text[] not null default array['In-Person', 'Online'],
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_services_active_sort
  on public.services (is_active, sort_order);

create trigger trg_services_updated_at
  before update on public.services
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- Clinicians (placeholders until approved clinic profiles are supplied)
-- ----------------------------------------------------------------------------
create table if not exists public.clinicians (
  id uuid primary key default gen_random_uuid(),
  display_name text not null,
  role_title text not null,
  registration_placeholder text not null default '[Registration ID — Pending Approval]',
  specialization text not null,
  languages text[] not null default array['English'],
  bio text not null,
  is_placeholder boolean not null default true,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_clinicians_updated_at
  before update on public.clinicians
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- Clinic settings (single-row configuration table)
-- ----------------------------------------------------------------------------
create table if not exists public.clinic_settings (
  id integer primary key default 1 check (id = 1),
  clinic_name text not null default 'PsychKeys Wellness Center',
  timezone text not null default 'Asia/Kolkata',
  working_days integer[] not null default array[1, 2, 3, 4, 5, 6], -- 0=Sun..6=Sat
  opening_time time not null default '09:30',
  closing_time time not null default '19:00',
  slot_interval_minutes integer not null default 30 check (slot_interval_minutes in (15, 30, 45, 60)),
  buffer_minutes integer not null default 15 check (buffer_minutes >= 0 and buffer_minutes <= 60),
  max_advance_days integer not null default 60 check (max_advance_days between 7 and 365),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_clinic_settings_updated_at
  before update on public.clinic_settings
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- Blocked unavailable dates (holidays, retreats, maintenance)
-- ----------------------------------------------------------------------------
create table if not exists public.blocked_dates (
  id uuid primary key default gen_random_uuid(),
  blocked_date date not null unique,
  reason text not null default 'Clinic unavailable',
  created_by uuid references public.admin_profiles (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_blocked_dates_date
  on public.blocked_dates (blocked_date);

-- ----------------------------------------------------------------------------
-- Appointments
-- ----------------------------------------------------------------------------
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  service_id uuid not null references public.services (id) on delete restrict,
  service_name_snapshot text not null,
  duration_minutes_snapshot integer not null check (duration_minutes_snapshot > 0),
  amount_inr_snapshot integer not null check (amount_inr_snapshot >= 0),
  appointment_date date not null,
  start_time time not null,
  end_time time not null,
  delivery_mode text not null default 'In-Person' check (delivery_mode in ('In-Person', 'Online', 'Home Visit')),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  booking_note text not null default '',
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'confirmed', 'completed', 'cancelled')),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'simulated_paid', 'razorpay_test_paid', 'failed', 'refunded')),
  payment_method text not null default 'Pending',
  is_demo_record boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint chk_appointment_time_order check (end_time > start_time)
);

-- Prevent double-booking of the exact same start slot for non-cancelled bookings
create unique index if not exists uq_appointments_active_slot
  on public.appointments (appointment_date, start_time)
  where status in ('pending_payment', 'confirmed', 'completed');

create index if not exists idx_appointments_date_status
  on public.appointments (appointment_date, status);

create index if not exists idx_appointments_service_id
  on public.appointments (service_id);

create index if not exists idx_appointments_created_at
  on public.appointments (created_at desc);

create trigger trg_appointments_updated_at
  before update on public.appointments
  for each row execute function public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- Payment transactions (audit log — test/simulated records only in demo)
-- ----------------------------------------------------------------------------
create table if not exists public.payment_transactions (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid not null references public.appointments (id) on delete cascade,
  provider text not null check (provider in ('simulated', 'razorpay_test')),
  provider_order_id text,
  provider_payment_id text,
  amount_inr integer not null check (amount_inr >= 0),
  currency text not null default 'INR',
  status text not null check (status in ('created', 'paid', 'pending', 'failed', 'refunded')),
  payment_method text not null default 'Simulated',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_payment_transactions_appointment_id
  on public.payment_transactions (appointment_id);

-- ----------------------------------------------------------------------------
-- Public non-PII RPC to fetch occupied time ranges for a date
-- ----------------------------------------------------------------------------
create or replace function public.get_busy_slots(p_date date)
returns table (start_time time, end_time time)
language sql
stable
security definer
set search_path = public
as $$
  select a.start_time, a.end_time
  from public.appointments a
  where a.appointment_date = p_date
    and a.status in ('pending_payment', 'confirmed', 'completed')
  order by a.start_time;
$$;

grant execute on function public.get_busy_slots(date) to anon, authenticated;

-- ----------------------------------------------------------------------------
-- Row Level Security (RLS)
-- ----------------------------------------------------------------------------
alter table public.admin_profiles enable row level security;
alter table public.services enable row level security;
alter table public.clinicians enable row level security;
alter table public.clinic_settings enable row level security;
alter table public.blocked_dates enable row level security;
alter table public.appointments enable row level security;
alter table public.payment_transactions enable row level security;

-- admin_profiles
create policy "Admins can read own profile"
  on public.admin_profiles for select
  to authenticated
  using (id = (select auth.uid()) or public.is_active_admin());

create policy "Owners can manage admin profiles"
  on public.admin_profiles for all
  to authenticated
  using (public.is_active_admin())
  with check (public.is_active_admin());

-- services: public reads active, admins manage all
create policy "Public can read active services"
  on public.services for select
  to anon, authenticated
  using (is_active = true or public.is_active_admin());

create policy "Admins can manage services"
  on public.services for all
  to authenticated
  using (public.is_active_admin())
  with check (public.is_active_admin());

-- clinicians: public reads active, admins manage all
create policy "Public can read active clinicians"
  on public.clinicians for select
  to anon, authenticated
  using (is_active = true or public.is_active_admin());

create policy "Admins can manage clinicians"
  on public.clinicians for all
  to authenticated
  using (public.is_active_admin())
  with check (public.is_active_admin());

-- clinic_settings: public reads, admins update
create policy "Public can read clinic settings"
  on public.clinic_settings for select
  to anon, authenticated
  using (true);

create policy "Admins can update clinic settings"
  on public.clinic_settings for all
  to authenticated
  using (public.is_active_admin())
  with check (public.is_active_admin());

-- blocked_dates: public reads, admins manage
create policy "Public can read blocked dates"
  on public.blocked_dates for select
  to anon, authenticated
  using (true);

create policy "Admins can manage blocked dates"
  on public.blocked_dates for all
  to authenticated
  using (public.is_active_admin())
  with check (public.is_active_admin());

-- appointments: public can create pending bookings via server/API, admins read/manage all
-- Note: Public booking lookup by reference should be routed through a server endpoint
-- with service-role verification or signed token to prevent enumerating customer PII.
create policy "Admins can read all appointments"
  on public.appointments for select
  to authenticated
  using (public.is_active_admin());

create policy "Public can create appointment requests"
  on public.appointments for insert
  to anon, authenticated
  with check (status in ('pending_payment', 'confirmed') and is_demo_record = true);

create policy "Admins can update appointments"
  on public.appointments for update
  to authenticated
  using (public.is_active_admin())
  with check (public.is_active_admin());

create policy "Admins can delete appointments"
  on public.appointments for delete
  to authenticated
  using (public.is_active_admin());

-- payment_transactions: admins only
create policy "Admins can manage payment transactions"
  on public.payment_transactions for all
  to authenticated
  using (public.is_active_admin())
  with check (public.is_active_admin());
