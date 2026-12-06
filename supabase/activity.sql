-- Activity: who has the site open right now, and on which days each learner was active.
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run. (Running it again is safe.)
-- Needs schema.sql first. The admin dashboard (separate repo) reads these tables; the website only writes them,
-- through the heartbeat() function below. Nobody can read or change the tables directly.
--
-- What is stored, and for how long:
--   sessions       one row per open browser tab: when it started, when it was last seen, the screen it shows
--                  ("Patente · practice"), the device type (windows / mac / ios / android / linux / other) and the
--                  course track. Logged-in tabs are linked to the account; guests are anonymous (a random id that
--                  lives only as long as the tab). Guest rows are deleted after 2 days, the rest after 90 days.
--   activity_days  one row per learner per day they had the site open (UTC days), kept until the account is deleted.
-- Deleting an account deletes its rows too (on delete cascade).

create table if not exists public.sessions (
  id uuid primary key,                       -- random id made by the browser tab
  user_id uuid references auth.users (id) on delete cascade,  -- null for guests
  started_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  left_at timestamptz,                       -- set when the tab is hidden or closed; cleared when it comes back
  page text,
  platform text,
  track text
);
create index if not exists sessions_last_seen_idx on public.sessions (last_seen_at desc);
create index if not exists sessions_user_idx on public.sessions (user_id, last_seen_at desc) where user_id is not null;

create table if not exists public.activity_days (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  primary key (user_id, day)
);
create index if not exists activity_days_day_idx on public.activity_days (day);

-- No direct access for anyone: only heartbeat() writes, only the admin functions read.
alter table public.sessions enable row level security;
alter table public.activity_days enable row level security;
revoke all on public.sessions from anon, authenticated;
revoke all on public.activity_days from anon, authenticated;

-- Called by the website about once a minute while a tab is open and focused, and when it is hidden.
-- One row per tab is updated in place, so the table doesn't grow with every beat.
create or replace function public.heartbeat(
  p_session uuid,
  p_page text default null,
  p_platform text default null,
  p_track text default null,
  p_left boolean default false
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if p_session is null then
    return;
  end if;
  p_page := left(nullif(btrim(p_page), ''), 80);
  if p_platform is null or p_platform not in ('windows', 'mac', 'ios', 'android', 'linux', 'other') then
    p_platform := 'other';
  end if;
  if p_track is not null and p_track not in ('lang', 'patente') then
    p_track := null;
  end if;

  -- A flood of new guest tabs (more than 500 in a minute) is ignored, so nobody can fill the table cheaply.
  if uid is null
     and not exists (select 1 from public.sessions where id = p_session)
     and (select count(*) from (
           select 1 from public.sessions
           where last_seen_at > now() - interval '1 minute' and user_id is null
           limit 501) recent) > 500 then
    return;
  end if;

  insert into public.sessions as s (id, user_id, page, platform, track, left_at)
  values (p_session, uid, p_page, p_platform, p_track, case when p_left then now() end)
  on conflict (id) do update
    set last_seen_at = now(),
        page = coalesce(excluded.page, s.page),
        platform = excluded.platform,
        track = coalesce(excluded.track, s.track),
        left_at = excluded.left_at,
        user_id = coalesce(s.user_id, excluded.user_id)
    -- A tab id can't be taken over by another account.
    where s.user_id is null or s.user_id = excluded.user_id;

  if uid is not null then
    insert into public.activity_days (user_id, day)
    values (uid, (now() at time zone 'utc')::date)
    on conflict do nothing;
  end if;
end;
$$;

revoke all on function public.heartbeat(uuid, text, text, text, boolean) from public;
grant execute on function public.heartbeat(uuid, text, text, text, boolean) to anon, authenticated;

-- Every night at 03:20 UTC: delete guest sessions older than 2 days and all sessions older than 90 days.
-- Uses Supabase's pg_cron extension; if it isn't available the rest still works (old rows just stay).
do $cleanup$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron with schema pg_catalog;
    perform cron.schedule(
      'lingora-clean-sessions',
      '20 3 * * *',
      $job$delete from public.sessions
           where last_seen_at < now() - interval '90 days'
              or (user_id is null and last_seen_at < now() - interval '2 days')$job$
    );
  else
    raise notice 'pg_cron is not available: old sessions are not deleted automatically';
  end if;
end;
$cleanup$;

-- Make the API see the function straight away.
notify pgrst, 'reload schema';
