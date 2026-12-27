# Sharing cards, growth themes and Deep Inside (Phases 4D to 4G)

Built 2026-12-25 on `docs/beta-round-1`. Released with [Release Candidate 1](release-candidate-1.md), PR #107.
Follows [Landing and story-led Results](landing-and-results-story.md).

## What changed

- **Sharing cards (4D)**: a visitor can save a 4:5 or 9:16 picture in English or
  Korean. It is drawn in the browser and holds one sentence, a name and, if left
  on, the match figure. No answers, result link or account detail is in it.
- **Growth themes (4E)**: `/grow` lists 21 themes. Each has five people from
  `src/data/mentors.ts`, an existing sourced moment for each, a two-week
  experiment and a caution. The pages know nothing about the visitor.
- **Deep Inside (4F)**: `/deep-inside` is one complete, free, ten-chapter sample
  built from made-up answers. `src/core/report/deepReport.ts` is pure and can
  take any finished profile.
- **A visitor's own report (4G)**: `/deep-inside/mine` reads the last result from
  the browser and sends it in a request body to `actions.tsx`, which returns the
  finished report. Nothing is stored. The token is in no address or header.

## Rules added

- A portrait may leave the site in a picture or a printed report only when
  `portraitMayBeShared` says so: public domain or CC0, a real likeness, not a
  living person. Everyone else gets a text-only card.
- Living people get no mentor role, no place in Deep Inside and no new moments.
  When a closer match is living, the report says one was left out.
- A mentor entry must point to an existing moment that shows the trait. A theme
  needs five people from three fields, two eras and three regions.
- The report numbers a source for every moment, tells no moment twice, says where
  one is missing, and says on its first page when its depth is below three.
- Results shows one moment unfolded. More moments, the area switcher and "What Not
  to Copy" are a tap away.
- Results and Compare hold the answers in their address, so `next.config.mjs` sends
  `Referrer-Policy: strict-origin` for every page. A rule for those two alone misses a
  visitor who arrives from the quiz without a new document (`e2e/resultAddress.spec.ts`).
- `SharedResultNotice` is part of the first paint. A script hides it before that
  when the result was finished in this browser. Do not show it from an effect.
- Korean templates write both particle forms ("이(가)"); `t()` picks one after a
  Hangul name.
- A moment without a stronger source than Wikipedia is `profileOnly`.
- Long report wording lives in `src/core/i18n/deepInside.ts` and
  `deepInsideTraits.ts`. Never import them into a client component: every
  visitor would download them.

## Measured

| Check | Target | Result |
|---|---|---|
| Visitors offered three themes (2,000 simulated) | 99% | 100% |
| Reports with three or more sourced shared traits | 90% | 92.3-94.0% in two runs of 400 |
| Report text not on the free result (30 simulated, each language) | 70% | 84% at the lowest |
| Lead reason has a moment (2,000 simulated) | 72% | 76.3% |
| "Goes further" trait has a moment | 65% | 65.0% |
| Scoring baseline (2,000 answer sets) | identical | identical |
| Results at most 450 words on a phone | test results | all 60 simulated visitors, both languages; most 440 |
| Page movement when a shared link opens | 0.1 | 0.002 (was 0.21) |
| Usable moments resting on Wikipedia alone | none | 0 (were 81) |

Simulated visitors measure coverage only. They say nothing about whether people
like the pages.

## Still open

- Decided on 2026-12-26 and built in [RC1](release-candidate-1.md): [five more counts](../reference/anonymous-counts.md)
  and [a new name for Greatness Potential](../reference/greatness-potential-name.md).
- A native Korean reader has not read the Korean text. The review of moments was
  done by AI against the sources.
- Moments about living people stay deferred by owner decision (Warren Buffett is the largest gap).
- Firefox and Playwright's WebKit pass (`playwright.browsers.config.ts`). No Apple
  device, real phone, screen reader or paper printer has been used.
