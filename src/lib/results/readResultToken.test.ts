import { describe, expect, it } from "vitest";
import { QUIZ } from "@core/quiz/bank";
import { decodeResultToken } from "@core/quiz/serialize";
import { readResultToken } from "./readResultToken.js";
import { shouldReplaceLastResult } from "./lastResult.js";

const TOKEN = "quiz_v2.b243a33b346b7c411734b73347b14cc77a4542b1713b1a6467a2355733353415";

describe("readResultToken", () => {
  it("reads a complete link exactly as decodeResultToken does", () => {
    expect(readResultToken(TOKEN)).toEqual(decodeResultToken(TOKEN, QUIZ));
    expect(readResultToken(encodeURIComponent(TOKEN))).toEqual(decodeResultToken(TOKEN, QUIZ));
  });

  it("rejects every truncation of a link instead of scoring the missing answers", () => {
    for (let length = 0; length < TOKEN.length; length++) {
      expect(readResultToken(TOKEN.slice(0, length)), `first ${length} characters`).toBeUndefined();
    }
  });

  it("rejects a link with an unanswered or impossible answer", () => {
    expect(readResultToken(TOKEN.replace("b243", "-243"))).toBeUndefined();
    expect(readResultToken(TOKEN.replace("b243", "b943"))).toBeUndefined();
  });

  it("does not throw on malformed input", () => {
    for (const r of ["%", "%E0%A4%A", "", "quiz_v1.123", undefined, null, [TOKEN, TOKEN]]) {
      expect(readResultToken(r)).toBeUndefined();
    }
  });
});

describe("shouldReplaceLastResult", () => {
  it("keeps the visitor's own result when they open someone else's link", () => {
    expect(shouldReplaceLastResult("friend", "mine", ["mine"])).toBe(false);
  });

  it("otherwise stores the result being viewed", () => {
    expect(shouldReplaceLastResult("friend", null, [])).toBe(true);
    expect(shouldReplaceLastResult("mine", "mine", ["mine"])).toBe(true);
    expect(shouldReplaceLastResult("newer", "mine", ["mine", "newer"])).toBe(true);
    expect(shouldReplaceLastResult("other", "friend", ["mine"])).toBe(true);
  });
});
