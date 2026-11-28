-- TAJLANDIA 2026 – konfiguracja wspólnego dziennika grupy + konta gościa (tylko podgląd)
-- Uruchom cały skrypt w Supabase: SQL Editor -> New query -> Run.
-- Skrypt jest bezpieczny do ponownego uruchomienia (zachowuje istniejące wpisy i zdjęcia).

create extension if not exists pgcrypto;

create table if not exists public.trip_visits (
  trip_id text not null,
  place_id text not null,
  visited boolean not null default true,
  visit_date date,
  comment text not null default '',
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null,
  primary key (trip_id, place_id)
);

create table if not exists public.trip_photos (
  id uuid primary key default gen_random_uuid(),
  trip_id text not null,
  place_id text not null,
  storage_path text not null unique,
  caption text not null default '',
  author_name text not null default '',
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null default auth.uid()
);

-- Lista adresów e-mail kont gościa (np. dla rodziców lub siostry – wyłącznie podgląd na żywo)
create table if not exists public.trip_guest_emails (
  email text primary key,
  label text not null default 'Gość',
  created_at timestamptz not null default now()
);

alter table public.trip_visits enable row level security;
alter table public.trip_photos enable row level security;
alter table public.trip_guest_emails enable row level security;

revoke all on table public.trip_visits from anon, authenticated;
revoke all on table public.trip_photos from anon, authenticated;
revoke all on table public.trip_guest_emails from anon, authenticated;

grant select, insert, update, delete on public.trip_visits to authenticated;
grant select, insert, delete on public.trip_photos to authenticated;
grant select on table public.trip_guest_emails to authenticated;

-- Funkcja pomocnicza: zwraca TRUE, jeśli zalogowany użytkownik jest gościem (tylko podgląd)
create or replace function public.is_trip_guest()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'guest', false)
    or exists (
      select 1
      from public.trip_guest_emails g
      where lower(g.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    );
$$;

revoke all on function public.is_trip_guest() from public;
grant execute on function public.is_trip_guest() to authenticated;

drop policy if exists "Authenticated users can read guest emails" on public.trip_guest_emails;
create policy "Authenticated users can read guest emails" on public.trip_guest_emails
  for select to authenticated using (true);

-- Polityki dla odwiedzonych miejsc (wszyscy zalogowani czytają, tylko uczestnicy grupy edytują)
drop policy if exists "Group can read trip visits" on public.trip_visits;
create policy "Group can read trip visits" on public.trip_visits
  for select to authenticated using (true);
drop policy if exists "Group can add trip visits" on public.trip_visits;
create policy "Group can add trip visits" on public.trip_visits
  for insert to authenticated with check (not public.is_trip_guest());
drop policy if exists "Group can update trip visits" on public.trip_visits;
create policy "Group can update trip visits" on public.trip_visits
  for update to authenticated using (not public.is_trip_guest()) with check (not public.is_trip_guest());
drop policy if exists "Group can remove trip visits" on public.trip_visits;
create policy "Group can remove trip visits" on public.trip_visits
  for delete to authenticated using (not public.is_trip_guest());

-- Polityki dla metadanych zdjęć (wszyscy zalogowani czytają, tylko uczestnicy grupy dodają/usuwają)
drop policy if exists "Group can read trip photos metadata" on public.trip_photos;
create policy "Group can read trip photos metadata" on public.trip_photos
  for select to authenticated using (true);
drop policy if exists "Group can add trip photos metadata" on public.trip_photos;
create policy "Group can add trip photos metadata" on public.trip_photos
  for insert to authenticated with check (not public.is_trip_guest());
drop policy if exists "Group can remove trip photos metadata" on public.trip_photos;
create policy "Group can remove trip photos metadata" on public.trip_photos
  for delete to authenticated using (not public.is_trip_guest());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('thai-trip-photos', 'thai-trip-photos', false, 5242880, array['image/jpeg'])
on conflict (id) do update set public=false, file_size_limit=5242880, allowed_mime_types=array['image/jpeg'];

-- Polityki dla plików w Storage (goście mogą pobierać tymczasowe linki podglądu, nie mogą wgrywać ani kasować)
drop policy if exists "Group can view trip photo files" on storage.objects;
create policy "Group can view trip photo files" on storage.objects
  for select to authenticated using (bucket_id = 'thai-trip-photos');
drop policy if exists "Group can upload trip photo files" on storage.objects;
create policy "Group can upload trip photo files" on storage.objects
  for insert to authenticated with check (bucket_id = 'thai-trip-photos' and not public.is_trip_guest());
drop policy if exists "Group can delete trip photo files" on storage.objects;
create policy "Group can delete trip photo files" on storage.objects
  for delete to authenticated using (bucket_id = 'thai-trip-photos' and not public.is_trip_guest());

-- Włącz subskrypcje Realtime, aby inne telefony (oraz goście) widziały zmiany bez odświeżania.
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='trip_visits') then
    alter publication supabase_realtime add table public.trip_visits;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='trip_photos') then
    alter publication supabase_realtime add table public.trip_photos;
  end if;
end $$;

-- ============================================================================
-- JAK DODAĆ KONTO GOŚCIA (np. dla rodziców lub siostry):
-- 1. W Supabase: Authentication -> Users -> Add user -> Create new user
--    (np. rodzice@tajlandia2026.pl oraz hasło; zaznacz "Auto Confirm User").
-- 2. Następnie uruchom poniżej (podmieniając adres e-mail):
--
-- insert into public.trip_guest_emails (email, label)
-- values ('rodzice@tajlandia2026.pl', 'Rodzice i siostra')
-- on conflict (email) do update set label = excluded.label;
-- ============================================================================
