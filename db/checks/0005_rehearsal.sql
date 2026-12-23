-- Rehearsal for db/migrations/0005_daily_counts.sql: changes nothing.
--
-- Runs the migration, tries it with the public role, then raises an error on
-- purpose. The error undoes everything and its text is the result. Success
-- reads "REHEARSAL PASSED". Generated from the migration; counts.test.ts
-- checks that the two still match.
begin;

-- >>> migration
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
-- <<< migration

do $$
declare
  failures text[] := '{}';
  n bigint;
begin
  -- The public role can add, and adding twice makes one row of 2.
  execute 'set local role anon';
  perform public.add_daily_count('quiz_started', 'ko-KR', 'phone');
  perform public.add_daily_count('quiz_started', 'ko-KR', 'phone');

  begin
    perform public.add_daily_count('quiz_answer', 'ko-KR', 'phone');
    failures := failures || 'an unlisted action was accepted'::text;
  exception when check_violation then null;
  end;
  begin
    perform public.add_daily_count('quiz_started', 'xx', 'phone');
    failures := failures || 'an unlisted language was accepted'::text;
  exception when check_violation then null;
  end;
  begin
    perform 1 from public.daily_counts;
    failures := failures || 'the public role can read the totals'::text;
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.daily_counts (day, event, locale, screen) values (current_date, 'visit_home', 'en-US', 'phone');
    failures := failures || 'the public role can write a row directly'::text;
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.analytics_events (name) values ('x');
    failures := failures || 'the public role can still write to analytics_events'::text;
  exception when insufficient_privilege then null;
  end;
  execute 'reset role';

  select count(*) into n from public.daily_counts;
  if n <> 1 then failures := failures || format('expected 1 row, found %s', n); end if;
  select total into n from public.daily_counts limit 1;
  if n is distinct from 2 then failures := failures || format('expected a total of 2, found %s', n); end if;

  select count(*) into n
  from pg_catalog.pg_class c
  where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'p') and not c.relrowsecurity;
  if n <> 0 then failures := failures || format('%s tables still without row level security', n); end if;

  -- Saved results keep their own rule.
  select count(*) into n from pg_catalog.pg_policies where schemaname = 'public' and tablename = 'user_profiles';
  if n < 1 then failures := failures || 'user_profiles has no policy'::text; end if;

  if cardinality(failures) = 0 then
    raise exception 'REHEARSAL PASSED. Nothing was changed.';
  end if;
  raise exception 'REHEARSAL FAILED. Nothing was changed. %', array_to_string(failures, '; ');
end
$$;

rollback;
