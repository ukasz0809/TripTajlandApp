-- TAJLANDIA 2026 – konfiguracja wspólnego dziennika grupy
-- Uruchom cały skrypt w Supabase: SQL Editor -> New query -> Run.
-- Projekt jest przeznaczony dla jednej grupy podróżnej. Użytkownicy aplikacji
-- logują się na jedno wspólne konto grupy; po jego utworzeniu wyłącz publiczne rejestracje.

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

alter table public.trip_visits enable row level security;
alter table public.trip_photos enable row level security;

grant select, insert, update, delete on public.trip_visits to authenticated;
grant select, insert, delete on public.trip_photos to authenticated;

drop policy if exists "Group can read trip visits" on public.trip_visits;
create policy "Group can read trip visits" on public.trip_visits
  for select to authenticated using (true);
drop policy if exists "Group can add trip visits" on public.trip_visits;
create policy "Group can add trip visits" on public.trip_visits
  for insert to authenticated with check (true);
drop policy if exists "Group can update trip visits" on public.trip_visits;
create policy "Group can update trip visits" on public.trip_visits
  for update to authenticated using (true) with check (true);
drop policy if exists "Group can remove trip visits" on public.trip_visits;
create policy "Group can remove trip visits" on public.trip_visits
  for delete to authenticated using (true);

drop policy if exists "Group can read trip photos metadata" on public.trip_photos;
create policy "Group can read trip photos metadata" on public.trip_photos
  for select to authenticated using (true);
drop policy if exists "Group can add trip photos metadata" on public.trip_photos;
create policy "Group can add trip photos metadata" on public.trip_photos
  for insert to authenticated with check (true);
drop policy if exists "Group can remove trip photos metadata" on public.trip_photos;
create policy "Group can remove trip photos metadata" on public.trip_photos
  for delete to authenticated using (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('thai-trip-photos', 'thai-trip-photos', false, 5242880, array['image/jpeg'])
on conflict (id) do update set public=false, file_size_limit=5242880, allowed_mime_types=array['image/jpeg'];

drop policy if exists "Group can view trip photo files" on storage.objects;
create policy "Group can view trip photo files" on storage.objects
  for select to authenticated using (bucket_id = 'thai-trip-photos');
drop policy if exists "Group can upload trip photo files" on storage.objects;
create policy "Group can upload trip photo files" on storage.objects
  for insert to authenticated with check (bucket_id = 'thai-trip-photos');
drop policy if exists "Group can delete trip photo files" on storage.objects;
create policy "Group can delete trip photo files" on storage.objects
  for delete to authenticated using (bucket_id = 'thai-trip-photos');

-- Włącz subskrypcje Realtime, aby inne telefony widziały zmiany bez odświeżania.
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='trip_visits') then
    alter publication supabase_realtime add table public.trip_visits;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='trip_photos') then
    alter publication supabase_realtime add table public.trip_photos;
  end if;
end $$;
