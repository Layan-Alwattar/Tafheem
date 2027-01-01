-- Reflection language (en/ar) + launch "collection mode". Safe to re-run.

-- ---------- Reflection language ---------------------------------------------
-- Picked by the writer at publish (defaults to the site language in the UI).
alter table public.reflections
  add column if not exists language text not null default 'en';

alter table public.reflections
  drop constraint if exists reflections_language_check;
alter table public.reflections
  add constraint reflections_language_check check (language in ('en', 'ar'));

create index if not exists reflections_published_language_idx
  on public.reflections (language) where is_published = true;

-- ---------- Global app settings (single row) --------------------------------
create table if not exists public.app_settings (
  id               boolean primary key default true check (id),
  -- true  = launch collection phase: published reflections are hidden from
  --         everyone except their author (and mods) until we switch it off.
  collection_mode  boolean not null default false,
  updated_at       timestamptz not null default now()
);

insert into public.app_settings (id) values (true) on conflict (id) do nothing;

alter table public.app_settings enable row level security;

-- Anyone may read the settings (the UI shows the "first reflections" message).
-- Nobody writes through the API: flip it in the Supabase Table Editor / SQL.
drop policy if exists app_settings_read on public.app_settings;
create policy app_settings_read on public.app_settings
  for select to anon, authenticated using (true);

create or replace function public.public_reflections_open()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select not collection_mode from public.app_settings where id), true);
$$;

revoke all on function public.public_reflections_open() from public;
grant execute on function public.public_reflections_open() to authenticated;

-- Other users only see published reflections when public sharing is open.
-- Authors still see their own (reflections_select_own); mods see everything.
drop policy if exists reflections_select_published on public.reflections;
create policy reflections_select_published on public.reflections
  for select to authenticated
  using (
    is_published = true
    and (public.public_reflections_open() or public.is_mod_or_admin())
  );
