-- ============================================================
-- Les Clés d'Agathé — Schéma Supabase
-- À coller tel quel dans le SQL Editor de Supabase (Run).
-- Idempotent : peut être relancé sans dupliquer les données.
-- ============================================================

create extension if not exists pgcrypto;

-- Les policies RLS ne suffisent pas seules : Postgres exige aussi les
-- privilèges de base au niveau table pour le rôle "anon" (clé publique).
grant usage on schema public to anon, authenticated;

-- ------------------------------------------------------------
-- 1. bookings_calendar — Calendrier propriétaire (séjours + blocages)
-- ------------------------------------------------------------
create table if not exists public.bookings_calendar (
  id uuid primary key default gen_random_uuid(),
  villa_slug text not null default 'villa-saint-martin',
  start_date date not null,
  end_date date not null,
  type text not null check (type in ('voyageur', 'proprietaire')),
  guest_label text not null,
  net_amount numeric not null default 0,
  created_at timestamptz not null default now()
);

alter table public.bookings_calendar enable row level security;

drop policy if exists "bookings_calendar_select" on public.bookings_calendar;
create policy "bookings_calendar_select"
  on public.bookings_calendar for select
  to anon
  using (true);

drop policy if exists "bookings_calendar_insert" on public.bookings_calendar;
create policy "bookings_calendar_insert"
  on public.bookings_calendar for insert
  to anon
  with check (true);

drop policy if exists "bookings_calendar_delete" on public.bookings_calendar;
create policy "bookings_calendar_delete"
  on public.bookings_calendar for delete
  to anon
  using (type = 'proprietaire');

grant select, insert, delete on public.bookings_calendar to anon;

-- Données de démonstration — Villa Saint-Martin (3 séjours voyageurs)
insert into public.bookings_calendar (villa_slug, start_date, end_date, type, guest_label, net_amount)
select 'villa-saint-martin', '2027-07-18', '2027-07-25', 'voyageur', 'Famille Dubreuil', 3200
where not exists (
  select 1 from public.bookings_calendar
  where villa_slug = 'villa-saint-martin' and start_date = '2027-07-18' and end_date = '2027-07-25'
);

insert into public.bookings_calendar (villa_slug, start_date, end_date, type, guest_label, net_amount)
select 'villa-saint-martin', '2027-08-02', '2027-08-16', 'voyageur', 'M. & Mme Hartmann', 6400
where not exists (
  select 1 from public.bookings_calendar
  where villa_slug = 'villa-saint-martin' and start_date = '2027-08-02' and end_date = '2027-08-16'
);

insert into public.bookings_calendar (villa_slug, start_date, end_date, type, guest_label, net_amount)
select 'villa-saint-martin', '2027-08-20', '2027-08-27', 'voyageur', 'Famille Costa', 3200
where not exists (
  select 1 from public.bookings_calendar
  where villa_slug = 'villa-saint-martin' and start_date = '2027-08-20' and end_date = '2027-08-27'
);

-- ------------------------------------------------------------
-- 2. stays — Fiches séjour voyageur (accès par code)
-- ------------------------------------------------------------
create table if not exists public.stays (
  access_code text primary key,
  villa_name text not null,
  checkin timestamptz not null,
  checkout timestamptz not null,
  gate_code text not null,
  wifi_name text not null,
  wifi_pass text not null,
  deposit_status text not null default 'En attente',
  created_at timestamptz not null default now()
);

alter table public.stays enable row level security;

drop policy if exists "stays_select" on public.stays;
create policy "stays_select"
  on public.stays for select
  to anon
  using (true);

grant select on public.stays to anon;

-- Démo : arrivée dans < 48h → codes visibles immédiatement
insert into public.stays (access_code, villa_name, checkin, checkout, gate_code, wifi_name, wifi_pass, deposit_status)
values (
  'MARTIN26',
  'Villa Saint-Martin',
  now() + interval '1 day',
  now() + interval '8 days',
  '4892#',
  'VillaSM-2027',
  'VillaSM-2027!',
  'Validée'
)
on conflict (access_code) do update set
  checkin = excluded.checkin,
  checkout = excluded.checkout;

-- Démo : arrivée dans > 48h → codes masqués jusqu'à J-2
insert into public.stays (access_code, villa_name, checkin, checkout, gate_code, wifi_name, wifi_pass, deposit_status)
values (
  'BRESCOU26',
  'Villa Horizon — Mont Saint-Martin',
  now() + interval '10 days',
  now() + interval '17 days',
  '7731#',
  'VillaHorizon-Net',
  'Brescou-2027!',
  'En attente'
)
on conflict (access_code) do update set
  checkin = excluded.checkin,
  checkout = excluded.checkout;

-- ------------------------------------------------------------
-- 3. owner_leads — Demandes d'estimation propriétaire
-- ------------------------------------------------------------
create table if not exists public.owner_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text not null,
  quartier text,
  type_bien text,
  capacite int,
  periode text,
  revenus_nets_estimes text,
  status text not null default 'En attente',
  created_at timestamptz not null default now()
);

alter table public.owner_leads enable row level security;

drop policy if exists "owner_leads_insert" on public.owner_leads;
create policy "owner_leads_insert"
  on public.owner_leads for insert
  to anon
  with check (true);

grant insert on public.owner_leads to anon;

-- Pas de policy SELECT pour anon : les leads (données personnelles)
-- ne sont pas lisibles publiquement, uniquement via le dashboard Supabase.

-- ------------------------------------------------------------
-- 4. extra_requests — Commandes Conciergerie VIP (upsell voyageurs)
-- ------------------------------------------------------------
create table if not exists public.extra_requests (
  id uuid primary key default gen_random_uuid(),
  villa_name text not null,
  extra_title text not null,
  price_label text,
  guest_name text not null,
  contact text not null,
  status text not null default 'En attente',
  created_at timestamptz not null default now()
);

alter table public.extra_requests enable row level security;

drop policy if exists "extra_requests_insert" on public.extra_requests;
create policy "extra_requests_insert"
  on public.extra_requests for insert
  to anon
  with check (true);

-- Lecture et validation/refus réservées à la Vue Admin (protégée par PIN côté app).
drop policy if exists "extra_requests_select" on public.extra_requests;
create policy "extra_requests_select"
  on public.extra_requests for select
  to anon
  using (true);

drop policy if exists "extra_requests_update" on public.extra_requests;
create policy "extra_requests_update"
  on public.extra_requests for update
  to anon
  using (true)
  with check (true);

grant select, insert, update on public.extra_requests to anon;

-- ------------------------------------------------------------
-- 5. properties — Annuaire biens ↔ code propriétaire (Espace Propriétaire)
-- ------------------------------------------------------------
create table if not exists public.properties (
  villa_slug text primary key,
  villa_name text not null,
  location text not null default 'Cap d''Agde',
  owner_code text not null unique,
  created_at timestamptz not null default now()
);

alter table public.properties enable row level security;

drop policy if exists "properties_select" on public.properties;
create policy "properties_select"
  on public.properties for select
  to anon
  using (true);

grant select on public.properties to anon;

insert into public.properties (villa_slug, villa_name, location, owner_code)
values ('villa-saint-martin', 'Villa Saint-Martin', 'Cap d''Agde', 'PRO-MARTIN')
on conflict (villa_slug) do update set owner_code = excluded.owner_code;

-- ------------------------------------------------------------
-- 6. cleaning_reports — Rapports ménage horodatés (checklist Admin)
-- ------------------------------------------------------------
create table if not exists public.cleaning_reports (
  id uuid primary key default gen_random_uuid(),
  villa_slug text not null default 'villa-saint-martin',
  checklist jsonb not null,
  photo_urls text[] not null default '{}',
  note text,
  created_at timestamptz not null default now()
);

alter table public.cleaning_reports
  add column if not exists photo_urls text[] not null default '{}';

alter table public.cleaning_reports enable row level security;

drop policy if exists "cleaning_reports_select" on public.cleaning_reports;
create policy "cleaning_reports_select"
  on public.cleaning_reports for select
  to anon
  using (true);

drop policy if exists "cleaning_reports_insert" on public.cleaning_reports;
create policy "cleaning_reports_insert"
  on public.cleaning_reports for insert
  to anon
  with check (true);

grant select, insert on public.cleaning_reports to anon;

-- ------------------------------------------------------------
-- 7. Storage — bucket "cleaning-photos" (rapport photo ménage)
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('cleaning-photos', 'cleaning-photos', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "cleaning_photos_public_read" on storage.objects;
create policy "cleaning_photos_public_read"
  on storage.objects for select
  to public
  using (bucket_id = 'cleaning-photos');

drop policy if exists "cleaning_photos_anon_upload" on storage.objects;
create policy "cleaning_photos_anon_upload"
  on storage.objects for insert
  to anon
  with check (bucket_id = 'cleaning-photos');
