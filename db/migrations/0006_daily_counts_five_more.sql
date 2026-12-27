-- =============================================================================
-- Five more anonymous daily counts, approved by the owner on 2026-12-26.
--
-- Adds five names to the list daily_counts accepts. No stored row, column,
-- privilege or function changes. Meanings: docs/reference/anonymous-counts.md.
--
-- Run db/checks/0006_rehearsal.sql first, then this, BEFORE releasing the app
-- that sends the new names. In the other order nothing breaks: the endpoint
-- logs one line for each count the table refuses, and that count is lost.
--
-- To undo: run the same statement with the list in 0005. It is refused while a
-- row uses one of the new names.
-- =============================================================================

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
