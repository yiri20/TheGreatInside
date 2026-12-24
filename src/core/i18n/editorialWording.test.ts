import { describe, expect, it } from "vitest";
import { allEditorialKeys, editorialText } from "./editorial.js";

/** Working vocabulary of the research process. A profile is written for its reader. */
const INTERNAL = {
  "en-US": /\b(?:roster|cohort|this batch|sub-?agent|dual_edged|risk impact|scored (?:directly|dual|on the)|being scored|more flattering profile)\b/i,
  "ko-KR": /이 배치 안|이 데이터셋|로스터|채점되|더 나은 인상을 위해|직접 반영되어 있다/,
} as const;

describe("editorial wording", () => {
  for (const locale of ["en-US", "ko-KR"] as const) {
    it(`does not mention how the research was run (${locale})`, () => {
      const found = allEditorialKeys().filter((key) => INTERNAL[locale].test(editorialText(locale, key) ?? ""));
      expect(found).toEqual([]);
    });
  }
});
