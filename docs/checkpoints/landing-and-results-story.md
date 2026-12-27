# Landing page and story-led Results (Phases 4B and 4C)

Built 2026-12-24 on `docs/beta-round-1`. Released with [Release Candidate 1](release-candidate-1.md), PR #107.

## What changed

- **Landing**: one promise, one main action, a labelled example result, what a
  visitor gets back, and five people from the match pool. The example is fixed
  data in `src/data/landingExample.ts`; its test replays the made-up answers
  through the real scoring and fails when a figure stops being true.
- **Results**: the closest match, one reason, the scores behind it and one
  sourced moment come first. Then what is shared, what differs, the visitor's own
  pattern, others close by, and one thing to try. Detail is folded: all 34 traits,
  the match per category, the explorer and the method. Greatness Potential keeps
  its name and score, lower on the page.
- **Compare** opens with the same traits Results led with, each with its moment.
- **Moments**: 44 new sourced moments and 46 existing sourced passages linked to
  a trait, in both languages, none about a living person.

## Rules added

- `src/core/results/storySelection.ts` chooses what to say about a finished
  match. It never changes a score or the order. A shared trait leads only when it
  is unusual for the visitor (0.75 standard deviations from the reference mean).
- `profileOnly` marks passages about violence, enslavement, illness, bereavement,
  addiction or private family matters (41 so far). They stay on the person's page
  and are never shown beside a visitor's score. A test looks for such wording in
  everything that can be shown.
- A missing moment is said to be missing.

## Measured

| Check | Target | Result |
|---|---|---|
| Lead reason has a moment (2,000 simulated visitors) | 62% | 64.3% |
| "Goes further" trait has a moment | 52% | 53.7% |
| Results on a phone, folded | at most 7.5 screens, 450 words, 5 percentages | met on the three test results, both languages |
| Pictures a phone loads before scrolling on Landing | at most 250 KB | met |
| Scoring baseline (2,000 answer sets, fingerprint, 114 eligible) | identical | identical |

Simulated visitors measure coverage only. They say nothing about whether people
like the pages.

## Still open

- A native Korean reader has not read the new Korean text.
- The owner reads a sample of the new moments before release.
- Warren Buffett is the largest gap in coverage. Moments about living people need
  the owner's approval, so none were written.
- Saved results keep their old layout, because snapshots do not change.
- A few text keys from the removed page parts are unused (`landing.eyebrow`,
  `landing.ai_disclaimer`, `landing.method.eyebrow`, `label.opposite_profile`,
  `result.opposite.framing`, `result.unexpected.framing`,
  `results.signature_trait.explain`, `results.unexpected.none.*`).
- No real phone, screen reader or Safari has been used.
