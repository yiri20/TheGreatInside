-- Rehearsal for db/migrations/0006_daily_counts_five_more.sql: changes nothing.
--
-- Runs the migration, tries it with the public role, then raises an error on
-- purpose. The error undoes everything and its text is the result. Success
-- reads "REHEARSAL PASSED". counts.test.ts checks that the two still match.
begin;

create temporary table before_0006 on commit drop as
  select count(*) as row_count, coalesce(sum(total), 0) as added from public.daily_counts;

-- >>> migration
-- One statement, so the table is never without the rule.
alter table public.daily_counts
  drop constraint daily_counts_event_check,
  add constraint daily_counts_event_check check (event in (
    'visit_home', 'visit_shared_result', 'visit_profile', 'visit_other', 'visit_returning',
    'quiz_opened', 'quiz_started', 'quiz_section_2', 'quiz_section_3', 'quiz_section_4',
    'quiz_section_5', 'quiz_section_6', 'quiz_finished', 'quiz_resumed',
    'result_area_used', 'result_explorer_used', 'result_profile_opened', 'result_compare_opened',
    'share_result', 'share_comparison', 'share_profile', 'shared_quiz_opened',
    'card_opened', 'card_saved', 'growth_theme_opened', 'deep_report_opened', 'deep_report_printed'
  ));
-- <<< migration

do $$
declare
  failures text[] := '{}';
  name text;
  rows_before bigint;
  added_before numeric;
  added_after numeric;
begin
  select row_count, added into rows_before, added_before from before_0006;
  if (select count(*) from public.daily_counts) <> rows_before then
    failures := failures || 'the migration changed the stored rows'::text;
  end if;

  execute 'set local role anon';
  foreach name in array array[
    'card_opened', 'card_saved', 'growth_theme_opened', 'deep_report_opened', 'deep_report_printed', 'visit_home'
  ] loop
    begin
      perform public.add_daily_count(name, 'ko-KR', 'phone');
    exception when others then
      failures := failures || format('%s was refused: %s', name, sqlerrm);
    end;
  end loop;
  begin
    perform public.add_daily_count('quiz_answer', 'ko-KR', 'phone');
    failures := failures || 'an unlisted action was accepted'::text;
  exception when check_violation then null;
  end;
  begin
    perform 1 from public.daily_counts;
    failures := failures || 'the public role can read the totals'::text;
  exception when insufficient_privilege then null;
  end;
  execute 'reset role';

  select sum(total) into added_after from public.daily_counts;
  if added_after - added_before <> 6 then
    failures := failures || format('expected 6 more, found %s', added_after - added_before);
  end if;

  if cardinality(failures) = 0 then
    raise exception 'REHEARSAL PASSED. Nothing was changed.';
  end if;
  raise exception 'REHEARSAL FAILED. Nothing was changed. %', array_to_string(failures, '; ');
end
$$;

rollback;
