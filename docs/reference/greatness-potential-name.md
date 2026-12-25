# Should "Greatness Potential" keep its name?

**Status: evaluated 2026-12-25. No rename made; the owner decides.** The calculation is described in
[matching.md](matching.md) and stays as it is under every option.

## What the number is

It describes the shape of a visitor's answers, not their worth or their future:

| Part | Weight | Meaning |
|---|---|---|
| Fit with achievement patterns | 50% | How near the traits come to the two best-fitting of ten patterns, such as "scientific explorer" |
| Distinctiveness | 22% | Whether the profile has pronounced tendencies at all |
| Coherence | 13% | Whether opposite tendencies are both claimed at their strongest |
| Common traits | 15% | Traits that support nearly every pattern, with a ceiling |

Everyone in the database is notable. There is nobody to compare them with, so the number cannot say
how likely anything is.

## The problem with the name

- "Potential" means what someone could become. The number does not measure that, so each place that
  shows it must take the name back in the next sentence.
- A low score reads as a verdict on the person. 40 / 100 for "Greatness Potential" is unkind in a way
  that 40 / 100 for a pattern is not, and it means only that the answers were even.
- In Korean the English words stay untranslated, so many readers will not know what is being scored.

What speaks for it: it is memorable, echoes the site's name, and appears in saved results.

## Options

| Name (EN / KO) | True to the calculation | Low score reads kindly | Clear in both languages | Memorable |
|---|---|---|---|---|
| Greatness Potential / same | No | No | No | Yes |
| **Pattern Strength / 패턴의 뚜렷함** | Mostly | Yes: "even", not "poor" | Yes | Fairly |
| Achievement Pattern Fit / 성취 패턴 일치도 | Yes, the closest | Fairly | Yes, but near "Profile Match" | No |
| Shared Pattern / 닮은 패턴 | Partly | Yes | Easily taken for the match itself | Fairly |
| Inner Signature / 나만의 결 | No: says nothing about a scale | Yes | Vague | Yes |

## Recommendation

Rename it to **Pattern Strength / 패턴의 뚜렷함**, with the line "How clearly your answers form a pattern
seen among the people here." It is the plainest name that a low score does not turn into an insult.
"Achievement Pattern Fit" is more exact, but two "fit" numbers on one page invite confusion.

This is a judgement from reading, not from visitors. Show both names to a few people, including Korean
readers, and ask what a score of 40 would tell them.

If approved, the change is text only: `label.greatness_potential`, the `result.greatness.*` lines, the
Terms in `legal.ts`, and the band names, where Korean "정렬" is also a literal translation ("뚜렷한 패턴"
and "형성 중인 패턴" already read well). The ids, versions, saved results and number do not change.

Until then, Results shows one short line under the number, and the full explanation is in "How this was
calculated".
