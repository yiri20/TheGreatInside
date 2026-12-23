# UX Phase 1: core journey and launch readiness (2026-12-23)

Released 2026-12-23: PR #101, merge `6a93a82`, from `main` at `9934aa4` (the live app before it
was the build of `37488d4`). No score, confidence, eligibility, question, formula,
calibration or saved-result format changed. Counts stay 1011 / 1010 / 114.

## Fixed

| | Problem | Evidence on the old build | Change |
|---|---|---|---|
| P0 | A cut-off result link was scored as if complete and shown as a real result | `?r=quiz_v2.` (no answers) returned a full results page | `readResultToken` needs all 64 answers; otherwise the existing "couldn't read this result" page |
| P0 | The quiz intro said nothing is sent to a server or saved to an account | Results are rendered on the server from a link holding the answers; signed-in results are saved automatically | Copy now says what happens, EN and KO |
| P1 | Broken percent-encoding in a link gave HTTP 500 on Results and Compare | `?r=%25` | Same helper, same page |
| P1 | A screen reader heard only "1" to "7" on every scale question | Accessibility tree; the end descriptions are `aria-hidden` | Options 1 and 7 carry the descriptions; the progress bar has a name |
| P1 | Every Next dropped keyboard focus to the top of the page (51 screens) | `document.activeElement` was `body` | Focus moves to the new questions, whose group is named "Question N of 64" |
| P1 | Muted text was below 4.5:1 in light mode | 3.88 to 4.48 on three backgrounds | `--tgi-ink-muted` `#7d766d` to `#6f685f` (4.75 to 5.50) |
| P1 | A friend's shared result read as the visitor's own, and offered a save that would save nothing | No notice; `Save your result` shown although only own completions are saved | `SharedResultNotice` on Results and Compare; no save offer there |
| P1 | A friend's link replaced the visitor's own stored result, so profiles compared people with the friend's answers | `tgi_last_result_v1` overwritten | `shouldReplaceLastResult` keeps the visitor's own |
| P1 | A finished result could be reached again only through browser history | No link on Landing, Quiz, Directory or profiles | `LastResultLink` on all four |
| P1 | Category cards show up to 99% beside a "closest match" of 91%, unexplained | Results, synthetic result | One sentence above the cards |
| P1 | A bare number beside each comparison was the gap, where score bars show the score | "Need for Autonomy 0" for two scores of 72 | "Gap 0" |
| P2 | Paired sections touched below 1280px | 0px between "What You Share" and the next heading | Section gap restored |
| P2 | Smaller copy and layout items | | Quiz length on Landing; "a few minutes" corrected to 10-15; "no accounts" to "no account needed"; a mistranslated Korean word; the Directory says matches come from a subset; larger language links; the "All Traits" arrow sits on its own line no longer |

## Checked, not a problem

- Directory and explorer filters after Back: lost under Playwright, which disables the
  back/forward cache; kept in Chromium with the cache on. Not tried in Safari.
- 336 page views (14 pages, EN and KO, light and dark, 320 to 1920px): no horizontal overflow,
  console error, failed request or broken image, before or after.

## Follow-up: the match first on Results

The owner chose to lead with the closest match. Results and Saved Result now run: title, closest
match, area links, Greatness Potential. On a 375 by 812 phone the match percentage moved from
1,359px to 757px (EN) and from 1,174px to 628px (KO), so it shows on the first screen. For someone
opening a friend's link, the notice on top still pushes it just below in English. Layout only.
Playwright 1,110 of 1,110, three of them new. Whether visitors prefer it has not been measured.

## Left for a decision

- Leaving a quiz screen with the browser's Back button goes to the previous page, not the
  previous question. Progress is kept.
- About 48 portrait credits show developer wording ("see licenseUrl for the ... original").
- 189 older people still show raw trait ids in editorial text (known debt).
- The 404 page is the framework default, without a way back.
- The privacy policy says one portrait loads from Wikimedia; none does any more.
- Directory: no "clear" control for search, era or region alone.
- The Compare page's link to Results is labelled "Your Closest Great Match".

## Limits

Emulated phones only, no physical device. Checks on names, focus and contrast were made from the
accessibility tree and computed styles, with no screen reader and no axe run. Sign-in, saving and
deletion were not exercised with an account. Whether the copy works is a question for real users.

## Validation

- Typecheck clean; Vitest 11,574 of 11,574; clean build, 2,046 static pages; Playwright
  1,107 of 1,107 with 4 workers.
- New: `readResultToken.test.ts` (6) and `e2e/coreJourney.spec.ts` (13). Of its first 11 tests,
  10 failed on the old build; the other is the "no result, no link" control.
- `UNEXPECTED_ABSENT_TOKEN` in `results.visual.spec.ts` was one character short (38 of 64
  answers). Replaced by a complete token with the same shape; assertions unchanged.
- On the live site after the release: `coreJourney.spec.ts` 13 of 13, 44 page views without errors
  or overflow, and one answer set ranks all 114 people exactly as before.
- 1,000 seeded answer sets give byte-identical scores, rankings, ids and selections before and
  after, and `SEED_PEOPLE` hashes the same. No file under scoring, matching or people changed.
