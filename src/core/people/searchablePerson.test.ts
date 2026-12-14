import { describe, expect, it } from "vitest";
import { SEED_PEOPLE } from "../../data/people/seed.js";
import { personDisplayName } from "../i18n/index.js";
import { searchPeople, toSearchablePerson } from "./explorer.js";

describe("toSearchablePerson", () => {
  const full = SEED_PEOPLE.filter((p) => p.isMatchEligible);
  const compact = full.map(toSearchablePerson);

  it("carries only the searched fields and the slug", () => {
    expect(Object.keys(compact[0]!).sort()).toEqual(
      ["aliases", "canonicalName", "fieldIds", "occupationIds", "slug", "tagIds"],
    );
  });

  it("finds the same people, in the same order, as the full records", () => {
    const queries = ["a", "mozart", "wolfgangamadeusmozart", "이순신", "모차르트".normalize("NFD"), "BR암베드카르", "physics"];
    for (const locale of ["en-US", "ko-KR"] as const) {
      for (const query of queries) {
        const slugs = (people: Parameters<typeof searchPeople>[0]) =>
          searchPeople(people, query, (p) => personDisplayName(locale, p)).map((p) => p.slug);
        expect(slugs(compact), `${locale} ${query}`).toEqual(slugs(full));
      }
    }
  });
});
