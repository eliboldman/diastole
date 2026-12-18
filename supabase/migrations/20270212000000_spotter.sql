-- Spotter: the athlete's training assistant. Athletes say what's going on in plain words; Spotter
-- changes their own calendar inside guardrails the server enforces, and the coach is told after
-- the fact (one notification per athlete per hour) and can revert any change in one tap.

-- The coach decides how much Spotter may do for each athlete. No row = 'suggest'.
--   off: Spotter is turned off for this athlete
--   suggest: Spotter proposes, the athlete confirms each change, the coach is told
--   auto: allowed changes apply right away (the athlete can undo), the coach is told
alter table public.athlete_coaching
  add column spotter_mode text not null default 'suggest' check (spotter_mode in ('off', 'suggest', 'auto'));
-- A coach can set the mode before writing any notes.
alter table public.athlete_coaching alter column notes set default '';

-- Every change Spotter proposes or makes: the audit trail and the undo record. Written only by the
-- server (service role). The athlete and their coach read their own rows.
create table public.spotter_changes (
  id             uuid primary key default gen_random_uuid(),
  athlete_id     uuid not null references public.profiles (id) on delete cascade,
  coach_id       uuid references public.profiles (id) on delete set null,
  workout_id     uuid references public.planned_workouts (id) on delete set null,
  batch_id       uuid not null,                          -- one answer from Spotter
  kind           text not null check (kind in ('move', 'easier', 'harder', 'shorter', 'longer', 'replace', 'remove', 'add')),
  summary        text not null check (length(summary) <= 200),
  why            text not null default '' check (length(why) <= 600),
  evidence       jsonb not null default '[]' check (jsonb_typeof(evidence) = 'array'),
  request        text not null default '' check (length(request) <= 800),
  before         jsonb,                                  -- the workout as it was (null for an add)
  after          jsonb not null,                         -- what the change does
  minutes_delta  integer not null default 0,
  load_delta     integer not null default 0,
  week_start     date not null,
  status         text not null default 'proposed'
                 check (status in ('proposed', 'applied', 'pending_coach', 'blocked', 'reverted', 'dismissed', 'declined')),
  reasons        text[] not null default '{}',           -- guardrails that sent it to the coach or blocked it
  plan_change_id uuid references public.plan_changes (id) on delete set null,
  created_at     timestamptz not null default now(),
  applied_at     timestamptz,
  reverted_at    timestamptz,
  reverted_by    uuid references public.profiles (id) on delete set null
);
create index spotter_changes_athlete on public.spotter_changes (athlete_id, created_at desc);
create index spotter_changes_week on public.spotter_changes (athlete_id, week_start) where status = 'applied';
create index spotter_changes_plan_change on public.spotter_changes (plan_change_id) where plan_change_id is not null;
alter table public.spotter_changes enable row level security;
create policy "spotter changes: athlete or coach reads" on public.spotter_changes for select to authenticated
  using (athlete_id = auth.uid() or public.is_coach_of(athlete_id));
grant select on public.spotter_changes to authenticated;
create policy mcp_read on public.spotter_changes for select to mcp_reader using (true);
grant select on public.spotter_changes to mcp_reader;

-- Changes that need the coach go through the existing "Plan changes" approval card.
alter table public.plan_changes drop constraint plan_changes_reason_check;
alter table public.plan_changes add constraint plan_changes_reason_check
  check (reason in ('minutes', 'feeling_off', 'missed', 'cant_today', 'return', 'spotter'));

-- Usage, billed to the athlete's coach like meal estimates.
alter table public.ai_usage drop constraint ai_usage_trigger_check;
alter table public.ai_usage add constraint ai_usage_trigger_check check (trigger in (
  'cron', 'manual', 'test', 'form', 'why', 'brief', 'build', 'meal', 'plan', 'swap', 'ask', 'story', 'spotter'));

-- The coach's hourly digest of what Spotter changed.
alter table public.notifications drop constraint notifications_kind_check;
alter table public.notifications add constraint notifications_kind_check check (kind in (
  'workout_sent', 'workout_updated', 'workout_removed', 'pod_invite', 'pod_props', 'ai_suggestion', 'form_insight',
  'athlete_joined', 'pod_answer', 'garmin_disconnected', 'message', 'checkin_pain', 'briefs_ready', 'safety_note',
  'zones_updated', 'weekly_digest', 'workout_pack', 'workout_shoes', 'pod_challenge', 'workout_recap', 'monthly_digest',
  'workout_request', 'workout_declined', 'workout_recovery', 'plan_change', 'workout_changed',
  'zone_suggestion', 'session_missed', 'bedtime_recap', 'swim_video',
  'boss_suggested', 'boss', 'baton', 'campfire', 'storyline', 'poster', 'refuel', 'refuel_staff',
  'device_stale', 'device_stale_coach', 'autocoach', 'weight_goal', 'spotter'));

create or replace function private.notify_group(p_kind text, p_meta jsonb)
returns text
language sql immutable set search_path = ''
as $$
  select case
    when p_kind = 'pod_props' and coalesce((p_meta ->> 'comment')::boolean, false) then 'comments'
    when p_kind = 'pod_props' then 'props'
    when p_kind = 'message' then 'messages'
    when p_kind in ('pod_invite', 'pod_answer', 'pod_challenge', 'baton', 'campfire', 'storyline') then 'pods'
    when p_kind in ('ai_suggestion', 'form_insight', 'athlete_joined', 'checkin_pain', 'briefs_ready', 'safety_note', 'zones_updated', 'weekly_digest', 'monthly_digest', 'workout_request', 'plan_change', 'zone_suggestion', 'session_missed', 'boss_suggested', 'device_stale_coach', 'autocoach', 'spotter') then 'coaching'
    when p_kind = 'bedtime_recap' then 'sleep'
    when p_kind in ('refuel', 'refuel_staff', 'weight_goal') then 'fuel'
    when p_kind like 'workout\_%' then 'workouts'
    else null end;
$$;
