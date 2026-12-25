import { describe, expect, it } from "vitest";
import { editorialText } from "../core/i18n/editorial.js";
import { QUIZ } from "../core/quiz/bank.js";
import { scoreQuiz } from "../core/quiz/scoring.js";
import { decodeResultToken } from "../core/quiz/serialize.js";
import { computeResultView } from "../core/results/resultView.js";
import { selectMatchStory } from "../core/results/storySelection.js";
import { LAUNCH_LOCALES } from "../core/types.js";
import { LANDING_EXAMPLE, LANDING_PEOPLE } from "./landingExample.js";
import { SEED_PEOPLE } from "./people/seed.js";

describe("landing page example", () => {
  it("is exactly what the site shows for its made-up answers", () => {
    const { responses } = decodeResultToken(LANDING_EXAMPLE.token, QUIZ)!;
    const user = scoreQuiz({ quiz: QUIZ, responses, profileId: "example", completedAt: new Date(0).toISOString() });
    const closest = computeResultView(user, SEED_PEOPLE).results.closest!;
    const { lead } = selectMatchStory(user, closest.person);
    expect({
      personSlug: closest.person.slug,
      match: closest.overallMatch,
      attributeId: lead!.comparison.attributeId,
      userScore: Math.round(lead!.comparison.userScore),
      personScore: Math.round(lead!.comparison.personScore),
      momentId: lead!.moment!.id,
      side: lead!.side,
    }).toEqual({
      personSlug: LANDING_EXAMPLE.personSlug,
      match: LANDING_EXAMPLE.match,
      attributeId: LANDING_EXAMPLE.attributeId,
      userScore: LANDING_EXAMPLE.userScore,
      personScore: LANDING_EXAMPLE.personScore,
      momentId: LANDING_EXAMPLE.momentId,
      side: "high",
    });
    for (const locale of LAUNCH_LOCALES) expect(editorialText(locale, lead!.moment!.textKey)).toBeTruthy();
  });

  it("only shows people a visitor could match, with public-domain portraits", () => {
    for (const slug of [LANDING_EXAMPLE.personSlug, ...LANDING_PEOPLE]) {
      const person = SEED_PEOPLE.find((p) => p.slug === slug)!;
      expect(person.isMatchEligible, slug).toBe(true);
      expect(person.isLiving, slug).toBe(false);
      expect(person.portrait?.license, slug).toMatch(/public domain|cc0/i);
    }
  });
});
