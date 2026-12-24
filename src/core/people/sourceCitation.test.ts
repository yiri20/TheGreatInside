import { describe, expect, it } from "vitest";
import { SEED_PEOPLE } from "../../data/people/seed.js";
import { citationFromRecord, sourceCitation } from "./sourceCitation.js";
import { CITATION_OVERRIDES } from "./sourceCitationOverrides.js";

const SHOWN = SEED_PEOPLE.flatMap((person) =>
  person.sources.map((source) => ({ key: `${person.slug}/${source.id}`, record: source.title, shown: sourceCitation(person.slug, source) })),
);

/** Wording that belongs to the research record, never to a reader's source list. */
const WORKING_NOTES =
  /\bHTTP \d{3}\b|\bSHA-?1\b|bot[- ]?wall|WebFetch|wbgetentities|scored row|trait row|any scoring|sub-?agent|this batch|orientation only|read in full|verified live|full text downloaded/i;
const WORKING_LABELS = /\b(?:CANONICAL|ADVERSARIAL|INDEPENDENT|SELF)\b/;

describe("sourceCitation", () => {
  it("reads the citation and leaves the working notes", () => {
    expect(citationFromRecord("James Gleick, Genius (1992)")).toBe("James Gleick, Genius (1992)");
    expect(
      citationFromRecord("Noam Cohen, 'After Years of Abusive E-mails', The New Yorker, 19 September 2018 (read in full). ADVERSARIAL press."),
    ).toBe("Noam Cohen, 'After Years of Abusive E-mails', The New Yorker, 19 September 2018");
    expect(citationFromRecord("Albert Schweitzer, Memoirs (London: Allen, 1925; full text read) -- SELF source")).toBe(
      "Albert Schweitzer, Memoirs (London: Allen, 1925)",
    );
  });

  it("does not stop inside quoted titles, abbreviations or subtitles", () => {
    expect(citationFromRecord("Al Jazeera, ''Club of my life': Messi to stay', 4 September 2020 -- report")).toBe(
      "Al Jazeera, ''Club of my life': Messi to stay', 4 September 2020",
    );
    expect(citationFromRecord("Fridtjof Nansen, Farthest North, Vol. I (1897). Read for the Fram.")).toBe(
      "Fridtjof Nansen, Farthest North, Vol. I (1897)",
    );
    expect(citationFromRecord("A. Scott Berg, Lindbergh: A Life (1998); used for dates")).toBe("A. Scott Berg, Lindbergh: A Life (1998)");
  });

  it("names the encyclopedia for encyclopedia records", () => {
    expect(sourceCitation("x", { id: "s", kind: "wikidata", title: "Emil Zátopek (Q185143), verified live via wbgetentities" })).toBe(
      "Emil Zátopek — Wikidata",
    );
  });

  it("gives every source on the roster a clean, readable line", () => {
    expect(SHOWN.length).toBeGreaterThan(7000);
    expect(SHOWN.filter(({ shown }) => shown.length < 10 || shown.length > 240)).toEqual([]);
    expect(SHOWN.filter(({ shown }) => WORKING_NOTES.test(shown) || WORKING_LABELS.test(shown))).toEqual([]);
    expect(SHOWN.filter(({ shown }) => /[\s,;:(–—-]$/.test(shown))).toEqual([]);
    expect(SHOWN.filter(({ shown }) => (shown.match(/\(/g) ?? []).length !== (shown.match(/\)/g) ?? []).length)).toEqual([]);
  });

  it("keeps every override attached to a source that exists", () => {
    const keys = new Set(SHOWN.map(({ key }) => key));
    expect(Object.keys(CITATION_OVERRIDES).filter((key) => !keys.has(key))).toEqual([]);
  });
});
