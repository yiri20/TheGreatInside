import { describe, expect, it } from "vitest";
import { growthPlan, growthPlanText, mentorPair, resolveMentors } from "@core/growth/growthThemes";
import { editorialText } from "@core/i18n/editorial";
import { computeResultView } from "@core/results/resultView";
import { momentSources, selectGrowthThemes, selectMatchStory } from "@core/results/storySelection";
import { LAUNCH_LOCALES } from "@core/types";
import { simulateQuizProfile } from "../dev/simulate";
import { GROWTH_THEMES, GROWTH_THEME_IDS, themesOfPerson } from "./mentors";
import { SEED_PEOPLE } from "./people/seed";

const distinct = <T,>(items: T[]) => new Set(items).size;
/** Published nowhere until a cultural-permission question is settled. */
const HELD = ["david-unaipon"];

describe("historical mentors", () => {
  it("covers each theme with enough different people, fields, eras and regions", () => {
    expect(GROWTH_THEMES.length).toBeGreaterThanOrEqual(20);
    expect(GROWTH_THEME_IDS.size).toBe(GROWTH_THEMES.length);
    for (const theme of GROWTH_THEMES) {
      const people = resolveMentors(theme, SEED_PEOPLE).map((m) => m.person);
      expect(people, theme.attributeId).toHaveLength(theme.mentors.length);
      expect(distinct(people.map((p) => p.slug)), theme.attributeId).toBeGreaterThanOrEqual(5);
      expect(distinct(people.map((p) => p.fieldIds[0])), theme.attributeId).toBeGreaterThanOrEqual(3);
      expect(distinct(people.map((p) => p.era)), theme.attributeId).toBeGreaterThanOrEqual(2);
      expect(distinct(people.map((p) => p.regionCode)), theme.attributeId).toBeGreaterThanOrEqual(3);
    }
  });

  it("uses only people who have died, with a linked and sourced moment in both languages", () => {
    for (const theme of GROWTH_THEMES)
      for (const { person, moment } of resolveMentors(theme, SEED_PEOPLE)) {
        const where = `${theme.attributeId}/${person.slug}`;
        expect(person.isLiving, where).toBe(false);
        expect(HELD, where).not.toContain(person.slug);
        expect(moment.attributeId, where).toBe(theme.attributeId);
        expect(momentSources(person, moment).length, where).toBeGreaterThan(0);
        for (const locale of LAUNCH_LOCALES) expect(editorialText(locale, moment.textKey), where).toBeTruthy();
      }
  });

  it("shows readers a citation, never the research note behind it", () => {
    for (const theme of GROWTH_THEMES)
      for (const { person, moment } of resolveMentors(theme, SEED_PEOPLE))
        for (const { label } of momentSources(person, moment)) {
          expect(label.length, label).toBeLessThanOrEqual(260);
          expect(label, label).not.toMatch(/CANONICAL|read in full|not relied/i);
        }
  });

  it("gives every simulated visitor three themes, each with two people", () => {
    for (let i = 0; i < 300; i++) {
      const user = simulateQuizProfile(60_000 + i);
      const closest = computeResultView(user, SEED_PEOPLE).results.closest!;
      const first = selectMatchStory(user, closest.person).personFurther?.comparison.attributeId;
      const themes = selectGrowthThemes(user, first, GROWTH_THEME_IDS);
      expect(themes).toHaveLength(3);
      for (const id of themes) {
        const pair = mentorPair(resolveMentors(GROWTH_THEMES.find((th) => th.attributeId === id)!, SEED_PEOPLE), new Set([closest.person.slug]));
        expect(pair).toHaveLength(2);
        expect(pair[0]!.person.slug).not.toBe(closest.person.slug);
        expect(pair[0]!.person.fieldIds[0]).not.toBe(pair[1]!.person.fieldIds[0]);
      }
    }
  });

  it("copies a complete plan that holds no result, score or percentage", () => {
    for (const locale of LAUNCH_LOCALES)
      for (const { attributeId } of GROWTH_THEMES)
        for (const band of ["low", "medium", "high"] as const) {
          const plan = growthPlan(locale, attributeId, band);
          const text = growthPlanText(locale, attributeId, plan, `https://example.test/${locale}/grow/${attributeId}`);
          for (const part of Object.values(plan)) expect(text).toContain(part);
          expect(text).not.toMatch(/quiz_v|[?&]r=|\{\w+\}/);
          expect(text).not.toContain("undefined");
        }
  });

  it("lists the themes of a mentor and none for others", () => {
    expect(themesOfPerson("marie-curie").length).toBeGreaterThan(0);
    expect(themesOfPerson("nobody")).toEqual([]);
  });
});
