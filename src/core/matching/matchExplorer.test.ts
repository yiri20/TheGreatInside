import { describe, expect, it } from "vitest";
import { SEED_PEOPLE } from "../../data/people/seed.js";
import { personDisplayName } from "../i18n/index.js";
import { PROFESSION_CATEGORIES } from "../people/directoryTaxonomy.js";
import { QUIZ } from "../quiz/bank.js";
import { decodeResultToken } from "../quiz/serialize.js";
import { scoreQuiz } from "../quiz/scoring.js";
import { selectInterestMatch } from "./interestScope.js";
import {
  filterMatches,
  isMatchFilterActive,
  matchFilterOptions,
  NO_MATCH_FILTER,
  toMatchExplorerEntries,
  type MatchExplorerEntry,
  type MatchExplorerFilter,
} from "./matchExplorer.js";
import { buildResultSet } from "./selectors.js";

const TOKEN = "quiz_v2.a444a44a444a4a444444a44444a44aa44a4444a4444a4a4444a4444444444444";
const user = scoreQuiz({
  quiz: QUIZ,
  responses: decodeResultToken(TOKEN, QUIZ)!.responses,
  profileId: "test",
  completedAt: new Date(0).toISOString(),
});
const { ranked } = buildResultSet(user, SEED_PEOPLE);
const entries = toMatchExplorerEntries(ranked);
const personBySlug = new Map(SEED_PEOPLE.map((p) => [p.slug, p]));

const nameIn = (locale: "en-US" | "ko-KR") => (e: MatchExplorerEntry) => personDisplayName(locale, e);
const filtered = (patch: Partial<MatchExplorerFilter>, locale: "en-US" | "ko-KR" = "en-US") =>
  filterMatches(entries, { ...NO_MATCH_FILTER, ...patch }, nameIn(locale));
const slugs = (list: readonly MatchExplorerEntry[]) => list.map((e) => e.slug);
const inRankOrder = (list: readonly MatchExplorerEntry[]) =>
  list.every((e, i) => i === 0 || entries.indexOf(list[i - 1]!) < entries.indexOf(e));

describe("toMatchExplorerEntries", () => {
  it("is the whole eligible population, in the engine's rank order", () => {
    expect(entries).toHaveLength(SEED_PEOPLE.filter((p) => p.isMatchEligible).length);
    expect(slugs(entries)).toEqual(ranked.map((m) => m.person.slug));
    expect(entries.every((e) => personBySlug.get(e.slug)!.isMatchEligible)).toBe(true);
  });

  it("passes each match percentage through unchanged, never ascending", () => {
    expect(entries.map((e) => e.match)).toEqual(ranked.map((m) => m.overallMatch));
    expect(entries.every((e, i) => i === 0 || entries[i - 1]!.match >= e.match)).toBe(true);
  });

  it("sends only the fields the explorer shows or filters by", () => {
    const allowed = [
      "aliases", "birthYear", "canonicalName", "categoryIds", "deathYear", "era",
      "isLiving", "match", "occupationId", "portraitUrl", "regionCode", "slug",
    ];
    const seen = new Set(entries.flatMap((e) => Object.keys(e)));
    expect([...seen].sort()).toEqual(allowed);
  });
});

describe("filterMatches", () => {
  it("returns everyone when nothing is set", () => {
    expect(slugs(filtered({}))).toEqual(slugs(entries));
    expect(isMatchFilterActive(NO_MATCH_FILTER)).toBe(false);
  });

  it("puts a person in a category exactly when their fields say so", () => {
    for (const category of PROFESSION_CATEGORIES) {
      const expected = ranked
        .filter((m) => m.person.fieldIds.some((f) => category.fieldIds.includes(f)))
        .map((m) => m.person.slug);
      expect(slugs(filtered({ scope: category.id })), category.id).toEqual(expected);
      // Agrees with the interest-area spotlight card above the explorer.
      expect(filtered({ scope: category.id })[0]?.slug).toBe(selectInterestMatch(ranked, category.id)?.person.slug);
    }
  });

  it("finds English names, ignoring case and separators", () => {
    const target = entries.find((e) => e.slug === "leonardo-da-vinci")!;
    for (const query of ["Leonardo da Vinci", "leonardodavinci", "DA VINCI", "da-vinci"]) {
      expect(slugs(filtered({ query })), query).toContain(target.slug);
    }
  });

  it("finds the Korean display name, precomposed or decomposed, and aliases", () => {
    const korean = entries.find((e) => personDisplayName("ko-KR", e) !== e.canonicalName)!;
    const name = personDisplayName("ko-KR", korean);
    for (const query of [name, name.normalize("NFD"), name.replace(/\s/g, "")]) {
      expect(slugs(filtered({ query }, "ko-KR")), query).toContain(korean.slug);
    }
    const aliased = entries.find((e) => e.aliases.length > 0)!;
    expect(slugs(filtered({ query: aliased.aliases[0]! }))).toContain(aliased.slug);
  });

  it("searches names only, not occupations or fields", () => {
    const hits = filtered({ query: "mathematics" });
    expect(hits).toEqual([]);
  });

  it("combines every filter and keeps rank order", () => {
    const sample = entries.find((e) => e.categoryIds.length > 0)!;
    const patch = {
      scope: sample.categoryIds[0]!,
      era: sample.era,
      regionCode: sample.regionCode,
      query: sample.canonicalName,
    };
    const result = filtered(patch);
    expect(slugs(result)).toContain(sample.slug);
    expect(result.every((e) => e.era === sample.era && e.regionCode === sample.regionCode)).toBe(true);
    for (const single of [{ era: sample.era }, { regionCode: sample.regionCode }, { scope: patch.scope }]) {
      const list = filtered(single);
      expect(list.length).toBeGreaterThanOrEqual(result.length);
      expect(inRankOrder(list)).toBe(true);
      expect(isMatchFilterActive({ ...NO_MATCH_FILTER, ...single })).toBe(true);
    }
  });

  it("can match nobody, and resetting restores the whole list", () => {
    expect(filtered({ query: "zzzz nobody" })).toEqual([]);
    expect(filtered(NO_MATCH_FILTER)).toHaveLength(entries.length);
  });
});

describe("matchFilterOptions", () => {
  it("offers only eras and regions that someone in the ranking has", () => {
    const options = matchFilterOptions(entries);
    for (const era of options.eras) expect(filtered({ era }).length).toBeGreaterThan(0);
    for (const regionCode of options.regionCodes) expect(filtered({ regionCode }).length).toBeGreaterThan(0);
    expect(new Set(options.eras)).toEqual(new Set(entries.map((e) => e.era)));
    expect(new Set(options.regionCodes)).toEqual(new Set(entries.map((e) => e.regionCode)));
  });
});
