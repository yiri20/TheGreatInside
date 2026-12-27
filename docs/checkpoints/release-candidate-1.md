# Release Candidate 1

Prepared 2026-12-26 on `docs/beta-round-1`, from `main` at `800d70a`. Migration 0006 ran that day. On
2026-12-27 the owner chose to release through PR #107 **without the hand checks below, so everything in that list
is unverified**. The checks of the live site and the release time are in reports issue 22. Beta invitations stay
paused.

## What it contains

| Phase | For visitors | Record |
|---|---|---|
| 4B, 4C | New Landing page; Results led by one reason and one sourced moment | [Landing and Results](landing-and-results-story.md) |
| 4D | Pictures to save or share, made in the browser | [Sharing, themes, Deep Inside](sharing-mentors-deep-inside.md) |
| 4E | 21 growth themes with five sourced lives each | same |
| 4F, 4G | Deep Inside sample, and each visitor's own report, free during the beta | same |
| RC1 | The fixes and owner decisions below | this file |

Unchanged: quiz, scoring, matching, eligibility, the 114-person pool, rankings, saved results and research
records. For 2,000 made-up answer sets the output is identical to `main`.

## What RC1 changed

- **The referrer repeated the answers to our own site.** Other sites never got them. A browser keeps the rule of the page it loaded
  first, so a visitor who went from the quiz to Results was not covered by a rule set only for Results. Every
  page now sends `Referrer-Policy: strict-origin`.
- **Two log lines could hold answers**: a failed save printed the database's message, which can quote the row,
  and a skipped result printed its token. Both now print only a code or a reason.
- **Name**: Greatness Potential is now Profile Pattern Index / 성향 패턴 지표, with its four parts and limits
  explained. The calculation and ids did not change ([why](../reference/greatness-potential-name.md)).
- **Five more anonymous counts** and the matching privacy text ([meanings](../reference/anonymous-counts.md)).
- **Historical evidence**: 97 usable moments rested on books alone. The 60 most visible were checked against
  public sources: 49 were reworded or qualified, 49 gained a source that can be opened, and 7 now show only on
  the person's own page. 44 still rest on books alone, 37 of them not rechecked; each is rare on Results.
- **Growth themes "sometimes not opening"** (found in 4G) was a fault in the test script, which pressed again
  while the quiz turned into Results. `e2e/wholeVisit.spec.ts` now makes the whole visit in one browser.

What cannot be avoided: the address of Results and Compare holds the answers, so the host's own request logs see
it. The privacy policy says that the address is sent.

## Release order

1. Done 2026-12-26: `db/checks/0006_rehearsal.sql` in the Supabase SQL editor, "REHEARSAL PASSED".
2. Done 2026-12-26: `db/migrations/0006_daily_counts_five_more.sql`. The rule holds 27 names, the 22 stored rows
   did not change, and the public role still cannot read the table.
3. Done 2026-12-26: branch pushed, PR #107 opened, preview checked.
4. Merge, approved by the owner on 2026-12-27. Vercel publishes `main`.
5. Check the live site: both languages, one full quiz, Results, a picture, a theme, the own report, the
   `Referrer-Policy` header, the privacy date, sign-in, and that the new counts arrive.
6. Note the release time. Landing and Results change, so daily counts before and after are not one series.

Storage: 3.05 of 10 GB on 2026-12-27, before the last push and the merge, which add about 1.24 GB.

**Going back**: promote the previous deployment (`800d70a`) in Vercel, or revert the merge. Leave migration 0006 in
place: the old app works with it. Saved results are not affected in either direction.

## For the owner to check by hand

**None of this was done before the release.** Automatic tests do not replace it. About 40 minutes on the live
site. Use a test account, not your own saved results. Sign-in and shared links could not be tested on the preview:
both lead to the live site.

**iPhone (Safari) and an Android phone (Chrome)**
- [ ] Take the quiz in Korean, leave halfway, come back, and finish.
- [ ] Results: read to the end. Open one growth theme, go back, and open your own report.
- [ ] Turn the phone sideways and set large system text. Nothing is cut off.

**Sharing**
- [ ] Save a 4:5 and a 9:16 picture. Both arrive in Photos and look sharp.
- [ ] Share a picture to one chat app. The link goes to the person's page, not to your result.
- [ ] Share your result link and open it on another phone. It says that the result may not be yours.

**Sign-in**
- [ ] Sign in from Results with Google. You return to the same result, and it is saved once.
- [ ] Open the saved result, sign out, sign in again, then use "Delete all saved results" on the test account.

**Printing**
- [ ] Save your own report as a PDF from the iPhone and from a computer. Every picture and page is there.
- [ ] Print two pages on paper. The text and source numbers are readable.

**Accessibility**
- [ ] VoiceOver or TalkBack: answer three questions, then hear your match and its reason on Results.
- [ ] On a computer without a mouse: quiz, picture window, Escape, one theme.

**Korean, read by a native speaker**
- [ ] Landing, Results, one theme, your own report, Privacy. Mark anything that sounds translated.
- [ ] Is "성향 패턴 지표" clear, and does a low number feel like a judgement?
- [ ] Buttons and sharing texts use 해요, most pages use 합니다. Privacy says 설문 where the site says 퀴즈. Keep or change?

Release blockers: answers in a shared picture or link you did not choose, a lost or doubled saved result, a quiz
that cannot be finished, or text that is false or insulting. Other points can wait.

## Tests

This table is for the build at `f8dc1ef`. Afterwards only the spoken label of the comparison bars changed, which
ended in English on Korean pages (`3ed7ccb`). That build was tested in full again on 2026-12-27; results are in
reports issue 22.

| Check | Result |
|---|---|
| `tsc --noEmit`; `next build --webpack` | Clean; 2,095 static pages |
| Unit tests | 11,682 of 11,682 |
| Chromium, first full run | 1,176 of 1,178. Two tests looked for Korean wording that the evidence review had corrected |
| Chromium, second full run, those two tests updated | 1,178 of 1,178, no retries |
| Firefox; WebKit (not Safari) | 229 of 229; 228 of 228, one skipped by design |
| Whole visit, on an earlier build of the same day | 9 of 9 in Chromium, 6 of 6 in Firefox and WebKit |
| Scoring baseline, 2,000 answer sets | Identical to `main`; pool 114 |
| Results on a phone, 30 made-up visitors in each language | At most 440 words; page movement 0.002 |
| Results with a moment for the lead reason; for "goes further"; report depth met (two runs of 600) | 74.0% and 77.2%; 65.7%; 93.0% and 93.7% |
| Contrast, names, headings, focus, overflow on 9 pages, two widths, two languages | No problem found |
| Server log after all browser tests | No answers in it |

## Pull request text

> **Story-led Results, sharing pictures, growth themes and Deep Inside (RC1)**
>
> New Landing and Results, pictures to share, 21 growth themes, a free Deep Inside sample and each visitor's own
> report, in English and Korean. Keeps quiz answers out of referrers and logs, renames Greatness Potential to
> Profile Pattern Index and adds five anonymous counts with the privacy text.
>
> Quiz, scoring, matching, the 114-person pool and saved results are unchanged.
>
> Migration 0006 has already run. Details: `docs/checkpoints/release-candidate-1.md`.
