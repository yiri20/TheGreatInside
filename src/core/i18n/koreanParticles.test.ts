import { describe, expect, it } from "vitest";
import { koreanParticles, t } from "./index.js";

describe("Korean particles after a name", () => {
  it("follow the last sound of a Hangul name", () => {
    expect(koreanParticles("마리 퀴리이(가) 더 높은 점")).toBe("마리 퀴리가 더 높은 점");
    expect(koreanParticles("벤저민 프랭클린이(가) 더 높은 점")).toBe("벤저민 프랭클린이 더 높은 점");
    expect(koreanParticles("공자은(는)")).toBe("공자는");
    expect(koreanParticles("끈기을(를)")).toBe("끈기를");
    expect(koreanParticles("몰입을(를)")).toBe("몰입을");
    expect(koreanParticles("마리 퀴리와(과) 비교하기")).toBe("마리 퀴리와 비교하기");
    expect(koreanParticles("월레 소잉카와(과), 앨런 튜링와(과)")).toBe("월레 소잉카와, 앨런 튜링과");
  });

  it("stay in both forms where the reading is unknown, and are applied to every message", () => {
    expect(koreanParticles("BTS이(가), 3은(는)")).toBe("BTS이(가), 3은(는)");
    expect(t("ko-KR", "results.comparison.person_higher", { person: "마리 퀴리" })).toBe("마리 퀴리가 더 높은 점");
    expect(t("ko-KR", "compare.cta.from_results", { person: "앨런 튜링" })).toBe("앨런 튜링과 비교하기");
  });
});
