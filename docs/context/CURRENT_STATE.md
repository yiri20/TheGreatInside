# Current state

**Authority**: git, the code and live tools are the source of truth, not the
figures here. Re-run the tool if a task depends on an exact number. Overwrite
values in this file; do not append session notes (history goes to
`docs/archive/` or `docs/checkpoints/`).

Last verified: **2026-12-26**, on `docs/beta-round-1` (local). `main` is at `800d70a`.

## Production

- `main` is production. Vercel deploys it automatically to
  `https://thegreatinside.com`.
- Latest checked app release: content and beta readiness (PR #106, merge
  `800d70a`, live 2026-12-24 06:59 UTC; `docs/checkpoints/content-beta-readiness.md`).
  Before it: launch readiness (PR #105, `1c431ee`), anonymous daily counts (PR
  #104, `3a630ec`), UX Phase 1 and the match-first Results order (PRs #101,
  #103). Latest roster: Roster74 (PR #91, `139cbed`).
- Beta: set up on 2026-12-24, then paused by the owner until the enhancement
  roadmap is done; no invitations sent (`docs/checkpoints/beta-round-1.md`).
- Built, not released, local only on `docs/beta-round-1`: the new Landing page and
  story-led Results (`docs/checkpoints/landing-and-results-story.md`), then
  sharing cards, growth themes and Deep Inside, sample and own report
  (`docs/checkpoints/sharing-mentors-deep-inside.md`). Packaged with fixes as **Release
  Candidate 1**; release steps and manual checks: `docs/checkpoints/release-candidate-1.md`.
- **Standing merge blocker: none.** (The former one, mobile quiz Likert
  wrapping, is fixed and guarded by `e2e/quizLikert.spec.ts`.)

## Counts

| Figure | Value |
|---|---|
| Production people | 1011 |
| Directory-visible | 1010 (only `zheng-he` is hidden) |
| Match-eligible | 114 |
| Candidate JSON files | 1207 |
| Portraits | 1005 local, 0 remote, 6 without |
| People with editorial content | 945 |

| Directory category | Production | Match-eligible |
|---|---|---|
| Science & Knowledge | 421 | 50 |
| Arts & Culture | 388 | 43 |
| Leadership & Society | 250 | 42 |
| Building & Discovery | 307 | 15 |

A person can be in more than one category. The pinned roster counts live in
`src/dev/roster1000/currentRosterManifest.ts`.

Versions: `quiz_v2` (64 items), `taxonomy_v1.1`, `matching_v2`,
`eligibility_v2`, `directory_taxonomy_v1`.

## Open items and holds

Owner's decisions:

- **Approval**: every merge, and the next roster, need the owner's go-ahead.
  Roster75 has not been started.
- **David Unaipon** stays held on Indigenous cultural permission. The State
  Library Victoria permission question is drafted and unsent, as is the Deutsche
  Fotothek online-use notice for Hikmet (`docs/checkpoints/roster70.md`).
- **Portrait rights**, to settle before any monetization: 20 portraits come from
  Gallica, whose terms charge for commercial reuse (no replacement found for
  Alice Milliat and Florence Mills); 13 rest on the expired copyright of printed
  works scanned by the Internet Archive (`docs/checkpoints/launch-readiness.md`).
- **Six people have no portrait**: Coco Chanel, Bruce Lee, Zheng He, Rumi, Umm
  Kulthum, Fela Kuti.
- Held candidates and unpublished complexity notes are listed in each
  `docs/checkpoints/rosterNN.md`.
- **Measurement**: the site keeps anonymous daily totals
  (`docs/reference/anonymous-counts.md`): 22 actions live, 27 in RC1 once migration
  0006 has run. First reading after four weeks or 100
  quiz starts, whichever is later. Vercel Web Analytics (PRs #27, #48) was
  closed unmerged by owner decision.
- **Decided 2026-12-26**: Deep Inside stays free during the beta; no new moments about
  living people; Greatness Potential is shown as Profile Pattern Index / 성향 패턴 지표.
- Vercel Deployment Storage read 2.44 of 10 GB on 2026-12-26. Each build adds about
  0.62 GB; do not push above 8.5 GB.

Known debt and limits:

- One dead source link has no known copy (Pablo Neruda, ASK Rare Books).
- Safari and a real sign-in, save and delete have not been tested. Android was
  checked only on a virtual phone (`docs/checkpoints/beta-round-1.md`).
- No Oceania region value exists, which blocks Oceania nationals.
- Results' match explorer does not keep filters in the URL.
- The Directory's full list redraws more slowly since batching (PR #94).
- No real screen reader or physical phone has been used.
- Smaller production gaps: `docs/checkpoints/production.md`.

## Matching pool

**Closed at 114 by owner decision, 2026-12-23.** Do not score people for match
eligibility, add anyone to the pool or rescore the 114 unless the owner reopens
it. People can still be published as profiles that are not matchable.

Why: under the current scoring instructions the same evidence scores lower than
in the live profiles, so new people would not be comparable with the 114. Four
scoring setups were then tested on 8 people against marks fixed in advance; none
gave stable enough scores (the closest reached 0.80 on match scores, 0.85
needed). Nothing found so far shows that the 114 give bad matches. No score,
threshold or matching rule changed.

If it is reopened: keep the review steps, combine at least three scoring runs,
fix a minimum amount of evidence in advance, and check for scorer drift first.

Background: 897 of the 1011 people cannot be matched or compared. The read-only
diagnostic (`docs/checkpoints/match-pool-eligibility-diagnostic-1011.md`) puts
this mostly on the research procedure and recommends no threshold change. A
yield test (`docs/checkpoints/match-pool-yield-test-2026-12.md`) made 4 of 8
sampled people eligible with deeper research; a repeat scoring also gave 4, but
two verdicts changed, so by its own rule it cannot support a decision. None of
its scores are in production.

## Portrait rules in force

- A generic Commons public-domain template is not enough when the holding
  institution shows a conflicting copyright notice, or author or source is
  unknown: reconcile with concrete facts, choose another image, or hold.
- Read the holder's terms of use in preflight; unread or ambiguous terms lower
  the grade.
- An Internet Archive scan is not by itself a rights basis.

## Branches

- `feat/monetization-v1`: frozen and unmerged; no live payment infrastructure.
  Do not read or touch it outside monetization work.
- Also unmerged: the two Vercel Analytics branches (closed PRs #27, #48) and two
  superseded `fix/yayoi-kusama-portrait*` branches.
- Merged branches are kept; delete them only on the owner's say-so.
- Branch new work from `main`.

## Test baseline

2026-12-25, on `docs/beta-round-1` (local, unreleased):

- `tsc --noEmit` clean; Vitest **11,678 / 11,678** (120 files).
- `next build --webpack` clean, 2,095 static pages.
- Playwright, Chromium, three shards of 3 workers: 1,171 tests; 6 failed under load
  and passed alone. Firefox 223 / 223, WebKit 222 / 222 (`playwright.browsers.config.ts`).

What to run for which change: [`TESTING.md`](TESTING.md).

## Next checkpoint

The portrait-rights points above remain, before any monetization. No further
expansion is scheduled. Owner's decisions from UX Phase 1: `docs/checkpoints/ux-phase-1.md`.

## History

Everything this file used to hold:
[`current-state-history-through-2026-12.md`](../archive/current-state-history-through-2026-12.md).
Open it only for a named historical question.
