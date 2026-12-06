-- Run this once in your Supabase project: Dashboard → SQL Editor → New query → paste → Run.
-- It creates one private row per user that holds their profile answers and progress.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Soft delete: "Delete account" marks the row instead of removing it, so the record is kept
-- (e.g. for the admin dashboard). null means an active account; a timestamp means it was deleted.
alter table public.profiles add column if not exists deleted_at timestamptz;

-- Logged-in users may use the table (newer Supabase projects don't grant this automatically).
-- Visitors who are not logged in get no access at all.
grant select, insert, update, delete on public.profiles to authenticated;
revoke all on public.profiles from anon;

-- Row Level Security: every user can only see and change their own row.
alter table public.profiles enable row level security;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select using (auth.uid() = id);

drop policy if exists "Users can create their own profile" on public.profiles;
create policy "Users can create their own profile"
  on public.profiles for insert with check (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Users can delete their own profile" on public.profiles;
create policy "Users can delete their own profile"
  on public.profiles for delete using (auth.uid() = id);

-- "Delete account" in the app: a logged-in user closes their own account. It is a SOFT delete —
-- the profile row is kept (so the admin dashboard still has the record) and only marked deleted,
-- and the login is blocked so the account can no longer be used or signed in to. Nobody can close
-- another user's account with it. Runs with the rights of its owner (the website may not touch auth.users).
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'not logged in';
  end if;
  -- Mark the profile deleted but keep the row and its data.
  update public.profiles set deleted_at = now() where id = auth.uid() and deleted_at is null;
  -- Block all future sign-in and token refresh for this account (GoTrue honours banned_until).
  update auth.users set banned_until = 'infinity' where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- Make the API see the function straight away.
notify pgrst, 'reload schema';
