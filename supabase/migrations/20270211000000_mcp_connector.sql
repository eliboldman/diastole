-- MCP connector (diastole.app/api/mcp/<token>): lets the coach's own Claude (claude.ai, Claude apps)
-- read the database and change workouts. Only sha256 hashes of tokens are stored; no policies, so
-- only the service role (the API route) can read this table.
create table public.mcp_tokens (
  id            uuid primary key default gen_random_uuid(),
  coach_id      uuid not null references public.profiles (id) on delete cascade,
  token_hash    text not null unique,
  label         text,
  created_at    timestamptz not null default now(),
  last_used_at  timestamptz,
  revoked_at    timestamptz
);
alter table public.mcp_tokens enable row level security;

-- Read-only SQL for the connector's query tool. It runs as mcp_reader: SELECT on public tables, every
-- row (policy below), nothing that holds device or push tokens.
do $$ begin
  if not exists (select from pg_roles where rolname = 'mcp_reader') then
    create role mcp_reader nologin;
  end if;
end $$;
grant usage on schema public to mcp_reader;
grant select on all tables in schema public to mcp_reader;
revoke select on public.mcp_tokens, public.push_tokens, public.device_links, public.device_pairings, public.user_secrets from mcp_reader;
grant mcp_reader to service_role;

do $$
declare t record;
begin
  for t in select c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
           where n.nspname = 'public' and c.relkind in ('r', 'p') and c.relrowsecurity
             and c.relname not in ('mcp_tokens', 'push_tokens', 'device_links', 'device_pairings', 'user_secrets')
  loop
    execute format('create policy mcp_read on public.%I for select to mcp_reader using (true)', t.relname);
  end loop;
end $$;

create or replace function public.mcp_read_sql(q text) returns jsonb
language plpgsql security invoker set search_path = public as $$
declare
  body text := regexp_replace(q, ';\s*$', '');
  r jsonb;
begin
  if body ~ ';' then raise exception 'One statement only.'; end if;
  set local role mcp_reader;
  set local statement_timeout = '15s';
  -- Wrapped as a subquery, so data-modifying statements (and WITH ... DELETE) can't run.
  execute format('select coalesce(jsonb_agg(t), ''[]''::jsonb) from (select * from (%s) s limit 500) t', body) into r;
  return r;
end $$;
revoke all on function public.mcp_read_sql(text) from public, anon, authenticated;
grant execute on function public.mcp_read_sql(text) to service_role;
