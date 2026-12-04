-- Run this once in your Supabase project: Dashboard → SQL Editor → New query → paste → Run.
-- It creates one private row per user that holds their profile answers and progress.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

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
