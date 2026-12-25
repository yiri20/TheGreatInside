import { describe, expect, it } from "vitest";
import { SEED_PEOPLE } from "@data/people/seed";
import { ATTRIBUTE_IDS } from "../attributes/attributes.js";
import { t, type MessageKey } from "../i18n/index.js";
import { selectMatchStory } from "../results/storySelection.js";
import { simulateQuizProfile } from "../../dev/simulate.js";
import { LAUNCH_LOCALES } from "../types.js";
import { buildShareCard, inFirstPerson, portraitMayBeShared, shareCardFileName } from "./shareCard.js";

const POOL = SEED_PEOPLE.filter((p) => p.isMatchEligible);
const bySlug = (slug: string) => SEED_PEOPLE.find((p) => p.slug === slug)!;

describe("portraitMayBeShared", () => {
  it("never allows a living person's portrait, whatever its licence", () => {
    expect(SEED_PEOPLE.filter((p) => p.isLiving && portraitMayBeShared(p))).toEqual([]);
    expect(bySlug("warren-buffett").portrait?.license).toBe("Public Domain");
    expect(portraitMayBeShared(bySlug("warren-buffett"))).toBe(false);
  });

  it("allows only public domain and CC0", () => {
    for (const p of SEED_PEOPLE.filter(portraitMayBeShared)) {
      expect(p.portrait!.license).toMatch(/^(Public Domain|CC0)/i);
      expect(p.portrait!.license).not.toMatch(/CC BY|non-commercial/i);
    }
    expect(portraitMayBeShared(bySlug("nelson-mandela"))).toBe(false); // CC BY
    expect(portraitMayBeShared(bySlug("ibn-khaldun"))).toBe(false); // not a likeness
    expect(portraitMayBeShared(bySlug("rumi"))).toBe(false); // none
  });

  it("uses only portraits served by this site, so drawing one tells nobody else", () => {
    expect(POOL.filter(portraitMayBeShared).filter((p) => !p.portrait!.url.startsWith("/"))).toEqual([]);
  });
});

describe("inFirstPerson", () => {
  it("leaves no second person behind in any phrase", () => {
    for (const id of ATTRIBUTE_IDS)
      for (const side of ["high", "low"] as const) {
        const said = inFirstPerson(t("en-US", `story.phrase.${id}.${side}` as MessageKey));
        expect(said).not.toMatch(/\byou(r|rself)?\b/i);
        expect(said).not.toMatch(/\b(to|of|for|with) we\b/);
      }
  });

  it("chooses we, us and our correctly", () => {
    expect(inFirstPerson("accept real risk for something that matters to you")).toBe("accept real risk for something that matters to us");
    expect(inFirstPerson("stay with the concrete case in front of you rather than the general theory")).toContain("in front of us");
    expect(inFirstPerson("set high goals and measure yourself against them")).toBe("set high goals and measure ourselves against them");
  });
});

describe("buildShareCard", () => {
  const user = simulateQuizProfile(7);
  for (const locale of LAUNCH_LOCALES)
    it(`carries one sentence and no scores, trait names or token (${locale})`, () => {
      for (const person of POOL) {
        const card = buildShareCard({
          locale,
          person,
          story: selectMatchStory(user, person),
          heading: t(locale, "share.card.heading"),
          occupation: "x",
          lifespan: "1900–1950",
          match: "87%",
        });
        expect(Object.keys(card).sort()).toEqual(["heading", "line", "match", "meta", "name", "portrait"]);
        const said = JSON.stringify({ ...card, name: "", meta: "", portrait: undefined, match: "" });
        expect(said).not.toMatch(/\d|quiz_v|\{\w+\}/);
        expect(Boolean(card.portrait)).toBe(portraitMayBeShared(person));
      }
    });

  it("names the file after the format only", () => {
    expect([shareCardFileName("post"), shareCardFileName("story")]).toEqual(["the-great-inside-post.png", "the-great-inside-story.png"]);
  });
});
