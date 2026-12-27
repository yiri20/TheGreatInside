# Anonymous counts

The site keeps its own daily totals to show where visitors get stuck. Each count adds one to a row
holding a day (UTC), an action, a language and a screen size. Nothing about the visitor is sent or
stored: no answers, result link, person, id, address or time. Approved by the owner on 2026-12-23, with
five more actions on 2026-12-26;
the privacy policy section "Anonymous usage counts" describes it to visitors. **Adding an action, a split or
any other field needs the owner's approval and a policy change in the same release.**

## Where things are

| Part | File |
|---|---|
| The 27 names, and the rules for visits and links | `src/lib/counts/events.ts` |
| Browser: when to count, and sending | `app/[locale]/AnonymousCounts.tsx`, `QuizClient.tsx`, `deep-inside/mine/OwnReport.tsx`, `src/lib/counts/count.ts` |
| Endpoint `/api/count` | `app/api/count/route.ts`, `src/lib/counts/handleCount.ts` |
| Table and function | `db/migrations/0005_daily_counts.sql`; five more names: `db/migrations/0006_daily_counts_five_more.sql`. Rehearsals that change nothing: `db/checks/` |

## Rules the tests hold

- Only the live site counts, and only production stores. Previews, local builds and tests do not.
- Nothing is sent under Global Privacy Control or Do Not Track, or from an automated browser.
- The request carries no cookie and no referrer. The referrer matters: on Results and Compare the
  page address contains the quiz answers.
- The endpoint and the database both refuse anything outside the fixed names and values.
- The names in the migration match the names in the code.

## What each action means

| Action | When |
|---|---|
| `visit_home`, `visit_shared_result`, `visit_profile`, `visit_other` | First page reached from outside the site. A shared result is one this browser neither completed nor had opened before |
| `visit_returning` | Also added when the browser already held a result |
| `quiz_opened` | The quiz introduction is shown |
| `quiz_started`, `quiz_resumed` | Start or Continue pressed |
| `quiz_section_2` to `quiz_section_6` | First screen of that section reached with Next |
| `quiz_finished` | See My Results pressed |
| `result_area_used`, `result_explorer_used`, `result_profile_opened`, `result_compare_opened` | On Results, once per page |
| `share_result`, `share_comparison`, `share_profile` | Share pressed; not proof that anything was sent |
| `shared_quiz_opened` | "Take the Quiz Yourself" pressed |
| `card_opened` | "Save as an image" pressed on Results, once per page |
| `card_saved` | "Save the image" or "Share the image" pressed, once per page |
| `growth_theme_opened` | A theme page is shown. Which theme is not counted |
| `deep_report_opened` | The visitor's own report has loaded. The sample does not count |
| `deep_report_printed` | "Print or save as PDF" pressed on the visitor's own report, once per page |

These are actions, not people. A reload is not a new visit, but opening the site twice is.

Left out on purpose: which theme, mentor, match or card style; how long a report was read; and how strong
its evidence was. Small numbers for one person or theme could point to one visitor.

Migration 0006 ran on production on 2026-12-26, before the app that sends the five newer names. For later
additions keep that order: rehearsal, migration, app. Otherwise the new counts are refused and lost.

## Reading the totals

The table cannot be read with the public key. In the Supabase SQL editor:

```sql
-- Totals for the last 28 days
select event, locale, screen, sum(total) as total
from daily_counts
where day > (now() at time zone 'utc')::date - 28
group by event, locale, screen
order by event, locale, screen;

-- Quiz steps, each as a share of the quizzes started
select event, sum(total) as total,
       round(100.0 * sum(total) / nullif((select sum(total) from daily_counts
         where event = 'quiz_started' and day > (now() at time zone 'utc')::date - 28), 0)) as percent
from daily_counts
where (event like 'quiz_section_%' or event in ('quiz_started', 'quiz_finished'))
  and day > (now() at time zone 'utc')::date - 28
group by event
order by total desc;
```

With 100 quizzes started, a measured 50% means 40% to 60%; with 400, 45% to 55%. Read the newer actions in
pairs in the same way: saved out of opened, printed out of opened, reports opened out of `quiz_finished`.

## Stopping it

At once, without a deployment:

```sql
revoke execute on function public.add_daily_count(text, text, text) from anon;
```

Pages keep working; the endpoint logs a line for each count it could not store. To remove it
properly, take out the code, the policy section and the table in one release.
