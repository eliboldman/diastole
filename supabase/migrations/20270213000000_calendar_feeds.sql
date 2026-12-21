-- Calendar feeds (diastole.app/api/calendar/<token>/<sport>.ics): an athlete's plan as an iCal
-- subscription for Skylight, Google, Apple or Outlook calendars. One secret link per athlete.
-- Unlike device tokens the token is kept as written, because the athlete copies the links again
-- later (one per sport); resetting makes a new token and the old links stop working. The athlete
-- can read only their own row; the server writes it.
create table public.calendar_feeds (
  athlete_id       uuid primary key references public.profiles (id) on delete cascade,
  token            text not null unique,
  created_at       timestamptz not null default now(),
  last_fetched_at  timestamptz
);
alter table public.calendar_feeds enable row level security;

create policy calendar_feeds_own on public.calendar_feeds for select to authenticated using (athlete_id = auth.uid());
revoke insert, update, delete on public.calendar_feeds from anon, authenticated;
revoke all on public.calendar_feeds from anon;
do $$ begin
  if exists (select from pg_roles where rolname = 'mcp_reader') then
    revoke all on public.calendar_feeds from mcp_reader;
  end if;
end $$;
