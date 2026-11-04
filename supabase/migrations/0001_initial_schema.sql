-- ═══════════════════════════════════════════════════════════════════════════════
-- Tourist Website – Initial Database Schema
-- Run this in the Supabase SQL editor or via supabase db push
-- ═══════════════════════════════════════════════════════════════════════════════

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── destinations ─────────────────────────────────────────────────────────────
create table if not exists destinations (
  id               uuid primary key default uuid_generate_v4(),
  name             text not null,
  slug             text not null unique,
  tagline          text not null default '',
  description      text not null default '',
  best_time_to_visit text not null default '',
  highlights       text[] not null default '{}',
  cover_image_url  text not null default '',
  gallery          text[] not null default '{}',
  is_featured      boolean not null default false,
  is_published     boolean not null default false,
  sort_order       integer not null default 0,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

alter table destinations enable row level security;

-- Public: read published only
create policy "Public read published destinations"
  on destinations for select
  using (is_published = true);

-- Admin: full access
create policy "Admin full access on destinations"
  on destinations for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ─── travel_plans ─────────────────────────────────────────────────────────────
create table if not exists travel_plans (
  id                uuid primary key default uuid_generate_v4(),
  title             text not null,
  slug              text not null unique,
  category          text not null check (category in ('backpackers','couples','families','groups','premium')),
  duration_days     integer not null default 1,
  summary           text not null default '',
  comfort_level     text not null check (comfort_level in ('budget','mid-range','premium')),
  indicative_price  numeric,
  currency          text,
  cover_image_url   text not null default '',
  gallery           text[] not null default '{}',
  inclusions        text[] not null default '{}',
  is_featured       boolean not null default false,
  is_published      boolean not null default false,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

alter table travel_plans enable row level security;

create policy "Public read published plans"
  on travel_plans for select
  using (is_published = true);

create policy "Admin full access on travel_plans"
  on travel_plans for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ─── plan_days ────────────────────────────────────────────────────────────────
create table if not exists plan_days (
  id          uuid primary key default uuid_generate_v4(),
  plan_id     uuid not null references travel_plans(id) on delete cascade,
  day_number  integer not null,
  title       text not null,
  description text not null default '',
  unique (plan_id, day_number)
);

alter table plan_days enable row level security;

create policy "Public read plan_days for published plans"
  on plan_days for select
  using (
    exists (
      select 1 from travel_plans
      where travel_plans.id = plan_days.plan_id
        and travel_plans.is_published = true
    )
  );

create policy "Admin full access on plan_days"
  on plan_days for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ─── plan_destinations (join table) ───────────────────────────────────────────
create table if not exists plan_destinations (
  plan_id        uuid not null references travel_plans(id) on delete cascade,
  destination_id uuid not null references destinations(id) on delete cascade,
  primary key (plan_id, destination_id)
);

alter table plan_destinations enable row level security;

create policy "Public read plan_destinations"
  on plan_destinations for select
  using (true);

create policy "Admin full access on plan_destinations"
  on plan_destinations for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ─── testimonials ─────────────────────────────────────────────────────────────
create table if not exists testimonials (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  country     text not null,
  rating      integer not null check (rating between 1 and 5),
  message     text not null,
  photo_url   text,
  status      text not null default 'pending' check (status in ('pending','approved','hidden')),
  source      text not null default 'tourist' check (source in ('admin','tourist')),
  is_featured boolean not null default false,
  created_at  timestamptz not null default now()
);

alter table testimonials enable row level security;

-- Public: read approved only
create policy "Public read approved testimonials"
  on testimonials for select
  using (status = 'approved');

-- Public: insert with status forced to 'pending'
create policy "Public insert testimonials as pending"
  on testimonials for insert
  with check (status = 'pending' and source = 'tourist');

-- Admin: full access
create policy "Admin full access on testimonials"
  on testimonials for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ─── trip_requests ────────────────────────────────────────────────────────────
create table if not exists trip_requests (
  id                       uuid primary key default uuid_generate_v4(),
  name                     text not null,
  email                    text not null,
  whatsapp                 text,
  arrival_date             date,
  departure_date           date,
  adults                   integer not null default 1,
  children                 integer not null default 0,
  budget_per_person        numeric,
  currency                 text,
  interests                text[] not null default '{}',
  comfort_level            text check (comfort_level in ('budget','mid-range','premium')),
  destinations_of_interest text[] not null default '{}',
  plan_id                  uuid references travel_plans(id) on delete set null,
  notes                    text,
  status                   text not null default 'new' check (status in ('new','contacted','quoted','confirmed','closed')),
  admin_notes              text,
  created_at               timestamptz not null default now(),
  updated_at               timestamptz not null default now()
);

alter table trip_requests enable row level security;

-- Public: insert only, never read
create policy "Public insert trip_requests"
  on trip_requests for insert
  with check (true);

-- Admin: full access
create policy "Admin full access on trip_requests"
  on trip_requests for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ─── updated_at trigger ───────────────────────────────────────────────────────
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_destinations_updated_at
  before update on destinations
  for each row execute function update_updated_at_column();

create trigger set_travel_plans_updated_at
  before update on travel_plans
  for each row execute function update_updated_at_column();

create trigger set_trip_requests_updated_at
  before update on trip_requests
  for each row execute function update_updated_at_column();

