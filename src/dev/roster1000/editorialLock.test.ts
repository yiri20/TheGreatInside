import { describe, expect, it } from "vitest";
import type { PersonEditorial } from "../../core/types.js";
import { compareDraftsWithWired, contentHash, diffLock, type WiredEditorial } from "./editorialLock.js";
import { buildEditorialArtifacts, type CandidateFacts, type EditorialDraft } from "./wireRosterCore.js";

const draft: EditorialDraft = {
  slug: "example-person",
  achievements: [{ en: "Built the first example.", ko: "첫 번째 예시를 만들었습니다.", sourceIds: ["src_a"] }],
  moments: [
    {
      en: "Revised the example twice.",
      ko: "예시를 두 번 고쳤습니다.",
      interpretationEn: "This is consistent with persistence.",
      interpretationKo: "끈기와 부합합니다.",
      attributeId: "persistence",
      sourceIds: ["src_b"],
    },
  ],
};

const facts = new Map<string, CandidateFacts>([
  ["example-person", { slug: "example-person", sourceIds: ["src_a", "src_b"], rowAttributeIds: ["persistence"], koreanName: "예시 인물" }],
]);

/** The app text exactly as wiring would write it for `draft`. */
function wiredFrom(source: EditorialDraft): { en: Record<string, string>; ko: Record<string, string>; persons: Record<string, PersonEditorial>; koreanName: WiredEditorial["koreanName"] } {
  const art = buildEditorialArtifacts([source], facts);
  const person: PersonEditorial = {
    achievements: [{ id: "example-person-achievement-1", textKey: "example-person.achievement.1", sourceIds: ["src_a"] }],
    moments: [
      {
        id: "example-person-moment-1",
        textKey: "example-person.moment.1",
        interpretationKey: "example-person.interpretation.moment.1",
        attributeId: "persistence",
        sourceIds: ["src_b"],
      },
    ],
    turningPoints: [],
  };
  return {
    en: Object.fromEntries(art.en.map((e) => [e.key, e.text])),
    ko: Object.fromEntries(art.ko.map((e) => [e.key, e.text])),
    persons: { "example-person": person },
    koreanName: () => "예시 인물",
  };
}

describe("compareDraftsWithWired", () => {
  it("reports nothing when the wired text, sources and name equal the locked draft", () => {
    expect(compareDraftsWithWired([draft], facts, wiredFrom(draft))).toEqual([]);
  });

  it("catches prose revised after wiring, in either language", () => {
    const wired = wiredFrom(draft);
    const revised: EditorialDraft = { ...draft, achievements: [{ ...draft.achievements[0]!, en: "Built the second example." }] };
    expect(compareDraftsWithWired([revised], facts, wired)).toEqual(["en example-person.achievement.1: wired text differs from the draft"]);
    wired.ko["example-person.moment.1"] = "다른 문장입니다.";
    expect(compareDraftsWithWired([draft], facts, wired)).toEqual(["ko example-person.moment.1: wired text differs from the draft"]);
  });

  it("catches a changed source reference and a changed Korean name", () => {
    const moved: EditorialDraft = { ...draft, achievements: [{ ...draft.achievements[0]!, sourceIds: ["src_b"] }] };
    expect(compareDraftsWithWired([moved], facts, wiredFrom(draft))).toEqual(["example-person achievements[0]: wired entry differs from the draft"]);
    expect(compareDraftsWithWired([draft], facts, { ...wiredFrom(draft), koreanName: () => "다른 이름" })).toHaveLength(1);
  });

  it("catches an item dropped from, or left over beyond, the draft", () => {
    const wired = wiredFrom(draft);
    const shorter: EditorialDraft = { ...draft, moments: [] };
    const problems = compareDraftsWithWired([shorter], facts, wired);
    expect(problems).toContain("en example-person.moment.1: wired but not in the draft");
    expect(problems).toContain("example-person moments[0]: wired entry differs from the draft");
  });

  it("accepts only the extra keys named as deliberate", () => {
    const wired = wiredFrom(draft);
    wired.en["example-person.complexities.1"] = "A documented complication.";
    wired.ko["example-person.complexities.1"] = "기록된 논란입니다.";
    expect(compareDraftsWithWired([draft], facts, wired)).toHaveLength(2);
    expect(compareDraftsWithWired([draft], facts, wired, new Set(["example-person.complexities.1"]))).toEqual([]);
  });
});

describe("diffLock", () => {
  const original = Buffer.from('{\n "a": 1\n}\n');
  const entries = [{ path: "data/x.json", sha256: contentHash(original, true) }];

  it("ignores line-ending style in text files", () => {
    expect(diffLock(entries, () => Buffer.from('{\r\n "a": 1\r\n}\r\n'))).toEqual([]);
  });

  it("reports a changed or missing file", () => {
    expect(diffLock(entries, () => Buffer.from('{\n "a": 2\n}\n'))).toEqual(["locked file changed: data/x.json"]);
    expect(diffLock(entries, () => null)).toEqual(["locked file is missing: data/x.json"]);
  });

  it("hashes binary files byte for byte", () => {
    expect(contentHash(Buffer.from("a\r\n"), false)).not.toBe(contentHash(Buffer.from("a\n"), false));
  });
});
