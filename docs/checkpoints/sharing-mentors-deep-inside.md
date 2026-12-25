# Sharing cards, growth themes and Deep Inside (Phases 4D, 4E and 4F)

Built 2026-12-25 on `docs/beta-round-1`. **Local only: not pushed, not merged, not live.**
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
  take any finished profile. No visitor's own report is offered yet.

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
- Results shows at most two moments unfolded; the shared one is a tap away.
- Long report wording lives in `src/core/i18n/deepInside.ts` and
  `deepInsideTraits.ts`. Never import them into a client component: every
  visitor would download them.

## Measured

| Check | Target | Result |
|---|---|---|
| Visitors offered three themes (2,000 simulated) | 99% | 100% |
| Reports with three or more sourced shared traits | 90% | 92.8-95.4% in five runs of 500-700 |
| Report text not on the free result (30 simulated, each language) | 70% | 84% at the lowest |
| Lead reason has a moment (2,000 simulated) | 72% | 77.0% |
| "Goes further" trait has a moment | 65% | 65.2% |
| Scoring baseline (2,000 answer sets) | identical | identical |
| Results at most 450 words on a phone | test results | met; 44 of 60 simulated visitors, median 431, most 528 |

Simulated visitors measure coverage only. They say nothing about whether people
like the pages.

## Still open

- Whether visitors get a Deep Inside report from their own answers, and on what terms.
- A native Korean reader has not read the Korean text. The review of moments was
  done by AI against the sources.
- Moments about living people (Warren Buffett is the largest gap).
- No real phone, screen reader, Safari or Firefox has been used.
- Opening someone else's result link shifts the page when `SharedResultNotice`
  appears (layout shift 0.21 on a phone). This is on the live site too.
