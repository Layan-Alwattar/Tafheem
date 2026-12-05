-- Reflection title + bookmarking (saving) published reflections.
-- Both come from the dashboard / editor design. Safe to re-run.

-- ---------- Optional title ---------------------------------------------------
alter table public.reflections
  add column if not exists title text;

alter table public.reflections
  drop constraint if exists reflections_title_length;
alter table public.reflections
  add constraint reflections_title_length check (char_length(title) <= 200);

-- The title is part of what readers saw, so it locks on publish like the body.
-- Same as 0003's lock_published_body, plus the title rule.
create or replace function public.lock_published_body()
returns trigger
language plpgsql
as $$
begin
  -- Reject any change to an already-set snapshot (NULL-safe).
  if old.is_published = true
     and new.published_body is distinct from old.published_body then
    raise exception 'published_body is immutable once set';
  end if;

  if old.is_published = true and new.title is distinct from old.title then
    raise exception 'title is immutable once published';
  end if;

  -- First publish (false -> true): take the immutable snapshot.
  if new.is_published = true and old.is_published = false then
    new.published_body := new.body;
  end if;

  -- A published reflection cannot be un-published (Phase 1 rule).
  if old.is_published = true and new.is_published = false then
    raise exception 'a published reflection cannot be unpublished';
  end if;

  return new;
end;
$$;

-- ---------- Saved (bookmarked) reflections -----------------------------------
create table if not exists public.reflection_bookmarks (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.profiles (id) on delete cascade,
  reflection_id  uuid not null references public.reflections (id) on delete cascade,
  created_at     timestamptz not null default now(),
  unique (user_id, reflection_id)
);

create index if not exists reflection_bookmarks_user_idx
  on public.reflection_bookmarks (user_id);

alter table public.reflection_bookmarks enable row level security;

-- Users see and remove only their own saves.
drop policy if exists reflection_bookmarks_select_own on public.reflection_bookmarks;
create policy reflection_bookmarks_select_own on public.reflection_bookmarks
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists reflection_bookmarks_delete_own on public.reflection_bookmarks;
create policy reflection_bookmarks_delete_own on public.reflection_bookmarks
  for delete to authenticated using (auth.uid() = user_id);

-- Only published reflections can be saved (a private one is invisible anyway).
drop policy if exists reflection_bookmarks_insert_own on public.reflection_bookmarks;
create policy reflection_bookmarks_insert_own on public.reflection_bookmarks
  for insert to authenticated
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.reflections r
      where r.id = reflection_id and r.is_published = true
    )
  );
