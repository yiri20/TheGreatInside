# Proposal: five more anonymous counts

**Status: proposed 2026-12-25, not approved, not active.** No code, table or policy has changed.
It would extend [anonymous-counts.md](anonymous-counts.md) and keeps every rule there: one daily
total per action, language and screen size, and nothing about the visitor.

## The five names

| Action | Added when | The question it answers |
|---|---|---|
| `card_opened` | "Save as an image" is pressed on Results, once per page | Do people want a picture at all? |
| `card_saved` | "Save image" or "Share image" is pressed, once per page | Do they keep it after seeing it? |
| `growth_theme_opened` | A theme page (`/grow/<theme>`) is shown | Do mentor pages get read? |
| `deep_report_opened` | A visitor's own Deep Inside report has loaded | Is the long report wanted? |
| `deep_report_printed` | "Print or save as PDF" is pressed on the visitor's own report, once per page | Is it worth keeping? |

Read in pairs: saved out of opened, printed out of opened, and reports opened out of the existing
`quiz_finished`. These are actions, not people: one visitor can add several.

## Deliberately left out

- Which theme, mentor, match, card style or chapter. Small numbers per person or theme could point
  to one visitor, and no decision needs them yet.
- How strong the evidence in a report was, how long it was read and how far it was scrolled. The
  first depends on the answers.
- The sample report. `deep_report_opened` answers the question that matters.
- Anything that needs an id, a cookie, a session or another company's service.

## What a release would need, together

1. The owner's approval of the names above.
2. `src/lib/counts/events.ts`: the five names. `AnonymousCounts.tsx`: two buttons, one page and one
   print button. The own-report page calls `count` after the report has loaded. The endpoint needs
   no change, since it accepts exactly the listed names.
3. A migration, **run before the app is released**, because the table refuses unknown names:

   ```sql
   -- Outline only. Rehearse first, as db/checks/0005_rehearsal.sql did.
   begin;
   alter table public.daily_counts drop constraint daily_counts_event_check;
   alter table public.daily_counts add constraint daily_counts_event_check check (event in (
     /* the 22 names in 0005_daily_counts.sql */
     'card_opened', 'card_saved', 'growth_theme_opened', 'deep_report_opened', 'deep_report_printed'
   ));
   commit;
   ```

   It changes no stored row. To undo it, restore the old list once no row uses a new name.
4. The policy's "Anonymous usage counts" section in the same release. Proposed additions:
   - EN: "saving or sharing a picture of your result; opening a growth theme; and opening or printing
     your own Deep Inside report. We do not count which theme you opened or what your report said."
   - KO: "결과 이미지를 저장하거나 공유하기, 성장 주제 열기, 내 Deep Inside 보고서를 열거나 인쇄하기. 어떤
     주제를 열었는지, 보고서에 어떤 내용이 있었는지는 세지 않습니다."
5. The existing tests, extended: names match between code and migration, nothing is sent under Do Not
   Track or Global Privacy Control, and the request carries no cookie, referrer or result.

## When to read them

With 100 reports opened, a measured 50% printed means 40% to 60%. Below about 100, read the totals as
"some" or "none", not as a rate.
