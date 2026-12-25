import { describe, expect, it } from "vitest";
import { ATTRIBUTES, ATTRIBUTE_IDS } from "../attributes/attributes.js";
import { editorialText } from "../i18n/editorial.js";
import { en } from "../i18n/en.js";
import { ko } from "../i18n/ko.js";
import { computeResultView } from "./resultView.js";
import { SEED_PEOPLE } from "../../data/people/seed.js";
import { simulateQuizProfile } from "../../dev/simulate.js";
import {
  momentSources,
  nearTies,
  selectGrowthThemes,
  selectMatchStory,
  selectOwnPattern,
  traitMoment,
  UNUSUAL_Z,
} from "./storySelection.js";
import { GROWTH_THEME_IDS } from "@data/mentors";

const cases = Array.from({ length: 150 }, (_, i) => {
  const user = simulateQuizProfile(41_000 + i);
  const { results } = computeResultView(user, SEED_PEOPLE);
  return { user, results, closest: results.closest!, story: selectMatchStory(user, results.closest!.person) };
});
const z = (id: (typeof ATTRIBUTE_IDS)[number], score: number) =>
  (score - ATTRIBUTES[id].reference.mean) / ATTRIBUTES[id].reference.sd;

describe("story selection", () => {
  it("gives the same story for the same answers, and leaves the match alone", () => {
    for (const { user, closest, story } of cases.slice(0, 25)) {
      expect(selectMatchStory(user, closest.person)).toEqual(story);
      expect(computeResultView(user, SEED_PEOPLE).results.closest).toEqual(closest);
    }
  });

  it("leads with a trait that is unusual for the visitor, unless there is none", () => {
    for (const { story } of cases) {
      const c = story.lead!.comparison;
      if (!story.leadIsOrdinary) {
        expect(Math.abs(z(c.attributeId, c.userScore))).toBeGreaterThanOrEqual(UNUSUAL_Z);
        expect(story.lead!.side).toBe(z(c.attributeId, c.userScore) > 0 ? "high" : "low");
      }
      // A sourced moment is never passed over for a trait without one.
      if (!story.lead!.moment) expect(story.shared.every((s) => !s.moment)).toBe(true);
    }
  });

  it("never presents one trait as two discoveries", () => {
    for (const { user, story } of cases) {
      const ids = [story.lead, ...story.shared, story.personFurther, story.userFurther].flatMap((s) =>
        s ? [s.comparison.attributeId] : [],
      );
      const all = [...ids, ...selectOwnPattern(user, new Set(ids)).map((d) => d.attributeId)];
      expect(new Set(all).size).toBe(all.length);
    }
  });

  it("never sets a passage about violence, illness or loss beside a visitor's score", () => {
    // Read and kept: the words appear, the passage is not about harm done to or by the person.
    const reviewed = new Set(["nelson-mandela-moment-3", "socrates-moment-2", "charles-darwin-turning-point-1", "aristotle-turning-point-1"]);
    const harm = /\babus|\bviolen|suicid|\benslaver|beaten|tortur|addict|\bcancer|execut(ed|ion)|\bkilled|paraly[sz]|\bmurder|\brape/i;
    const shown = SEED_PEOPLE.filter((p) => p.isMatchEligible).flatMap((p) => ATTRIBUTE_IDS.flatMap((id) => traitMoment(p, id) ?? []));
    expect(shown.length).toBeGreaterThan(200);
    expect(shown.filter((item) => item.profileOnly)).toEqual([]);
    expect(shown.filter((item) => !reviewed.has(item.id) && harm.test(editorialText("en-US", item.textKey)!)).map((item) => item.id)).toEqual([]);
  });

  it("names a source for every moment it shows", () => {
    for (const person of SEED_PEOPLE.filter((p) => p.isMatchEligible)) {
      for (const id of ATTRIBUTE_IDS) {
        const item = traitMoment(person, id);
        if (item) expect(momentSources(person, item).length, `${person.slug} ${id}`).toBeGreaterThan(0);
      }
    }
  });

  it("calls only equal percentages a tie, in ranked order", () => {
    for (const { results } of cases) {
      const ties = nearTies(results.ranked);
      expect(ties).toEqual(results.ranked.slice(1).filter((m) => m.overallMatch === results.ranked[0]!.overallMatch));
    }
    expect(nearTies([])).toEqual([]);
  });

  it("offers growth themes, starting with the difference just shown, without repeats", () => {
    for (const { user, story } of cases) {
      const first = story.personFurther?.comparison.attributeId;
      const themes = selectGrowthThemes(user, first, GROWTH_THEME_IDS);
      if (first && GROWTH_THEME_IDS.has(first)) expect(themes[0]).toBe(first);
      expect(new Set(themes).size).toBe(themes.length);
      expect(themes).toHaveLength(3);
      for (const id of themes) expect(GROWTH_THEME_IDS.has(id)).toBe(true);
    }
  });

  it("has a phrase for both sides of every trait in both languages", () => {
    for (const id of ATTRIBUTE_IDS) {
      for (const side of ["high", "low"] as const) {
        const key = `story.phrase.${id}.${side}` as keyof typeof en;
        expect(en[key], key).toBeTruthy();
        expect(ko[key], key).toBeTruthy();
        // Both fit inside "You both ...", so neither may bring its own full stop.
        expect(en[key].endsWith(".") || ko[key]!.endsWith("."), key).toBe(false);
      }
    }
  });
});
