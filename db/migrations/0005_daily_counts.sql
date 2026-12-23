-- =============================================================================
-- Anonymous daily counts (Phase 2 measurement).
--
-- One row per day, action, language and screen size, holding a total. No
-- visitor, session, account, address or time of day is stored, so a row cannot
-- be traced to a person. What is counted: docs/reference/anonymous-counts.md.
--
-- The table has row level security and no policy, and the API roles hold no
-- privilege on it: nobody can read or write it with the public key. The one
-- way in is add_daily_count, which can only add 1 to a listed action.
--
-- The names below must match src/lib/counts/events.ts (events.test.ts checks).
--
-- To stop counting at once, without a deployment:
--   revoke execute on function public.add_daily_count(text, text, text) from anon;
-- =============================================================================

create table public.daily_counts (
  day     date   not null,
  event   text   not null check (event in (
    'visit_home', 'visit_shared_result', 'visit_profile', 'visit_other', 'visit_returning',
    'quiz_opened', 'quiz_started', 'quiz_section_2', 'quiz_section_3', 'quiz_section_4',
    'quiz_section_5', 'quiz_section_6', 'quiz_finished', 'quiz_resumed',
    'result_area_used', 'result_explorer_used', 'result_profile_opened', 'result_compare_opened',
    'share_result', 'share_comparison', 'share_profile', 'shared_quiz_opened'
  )),
  locale  text   not null check (locale in ('en-US', 'ko-KR')),
  screen  text   not null check (screen in ('phone', 'larger')),
  total   bigint not null default 1 check (total > 0),
  primary key (day, event, locale, screen)
);

alter table public.daily_counts enable row level security;
revoke all on table public.daily_counts from public, anon, authenticated;

-- security definer: runs as the owner, so callers need no table privilege. The
-- empty search_path means every name inside must be written in full.
create function public.add_daily_count(p_event text, p_locale text, p_screen text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.daily_counts (day, event, locale, screen)
  values ((pg_catalog.now() at time zone 'utc')::date, p_event, p_locale, p_screen)
  on conflict (day, event, locale, screen)
  do update set total = public.daily_counts.total + 1;
$$;

revoke all on function public.add_daily_count(text, text, text) from public, anon, authenticated;
grant execute on function public.add_daily_count(text, text, text) to anon;

-- schema.sql creates the unused tables (analytics_events, people, quiz_* and
-- others) without row level security. The live project already had it on for
-- all of them (checked 2026-12-23), so there this changes nothing; it makes
-- sure of it in any other project. With security on and no policy, no row is
-- visible or writable with the public key. Foreign-key checks do not use row
-- level security, so saving a result still finds its quiz_versions row.
do $$
declare
  t text;
begin
  for t in
    select c.relname
    from pg_catalog.pg_class c
    where c.relnamespace = 'public'::regnamespace
      and c.relkind in ('r', 'p')
      and not c.relrowsecurity
  loop
    execute format('alter table public.%I enable row level security', t);
    raise notice 'row level security enabled on %', t;
  end loop;
end
$$;
