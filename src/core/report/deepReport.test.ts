import { describe, expect, it } from "vitest";
import { ATTRIBUTE_IDS } from "../attributes/attributes.js";
import { DEEP_TEXT } from "../i18n/deepInside.js";
import { deepTraitText } from "../i18n/deepInsideTraits.js";
import { QUIZ } from "../quiz/bank.js";
import { scoreQuiz } from "../quiz/scoring.js";
import { decodeResultToken } from "../quiz/serialize.js";
import { computeResultView } from "../results/resultView.js";
import { portraitMayBeShared } from "../sharing/shareCard.js";
import { DEEP_INSIDE_SAMPLE_ANSWERS } from "../../data/deepInsideSample.js";
import { GROWTH_THEMES } from "../../data/mentors.js";
import { SEED_PEOPLE } from "../../data/people/seed.js";
import { simulateQuizProfile } from "../../dev/simulate.js";
import { buildDeepReport, CHAPTERS, DEPTH_GATE, reportPassages, TENSIONS, type Block, type DeepReport } from "./deepReport.js";

const LOCALES = ["en-US", "ko-KR"] as const;
const SEEDS = Array.from({ length: 300 }, (_, i) => 940_000 + i);
const reports = SEEDS.map((seed) => buildDeepReport(simulateQuizProfile(seed), SEED_PEOPLE, GROWTH_THEMES, "en-US"));
const blocksOf = (r: DeepReport) => r.chapters.flatMap((c) => c.blocks);
const ofType = <T extends Block["type"]>(r: DeepReport, type: T) =>
  blocksOf(r).filter((b): b is Extract<Block, { type: T }> => b.type === type);

describe("Deep Inside: what the report promises", () => {
  it("has the ten chapters, in order, each with something in it", () => {
    for (const r of reports) {
      expect(r.chapters.map((c) => c.key)).toEqual([...CHAPTERS]);
      expect(r.chapters.every((c) => c.blocks.length > 0)).toBe(true);
    }
  });

  it("meets the depth gate for at least 90% of simulated visitors, and tells the rest", () => {
    expect(reports.filter((r) => r.meetsDepth).length / reports.length).toBeGreaterThanOrEqual(0.9);
    for (const r of reports) {
      expect(r.meetsDepth).toBe(r.depth >= DEPTH_GATE);
      expect(ofType(r, "text").some((b) => b.tone === "notice")).toBe(!r.meetsDepth);
    }
  });

  it("gives every moment a source listed in chapter 10, and lists no source that is not used", () => {
    for (const r of reports) {
      const cited = new Set<number>();
      for (const m of ofType(r, "moment")) {
        expect(m.cites.length).toBeGreaterThan(0);
        for (const n of m.cites) {
          expect(r.sources[n - 1]).toMatchObject({ n, usedFor: m.personName });
          cited.add(n);
        }
      }
      expect(cited.size).toBe(r.sources.length);
    }
  });

  it("tells no moment twice", () => {
    for (const r of reports) {
      const texts = ofType(r, "moment").map((m) => m.text);
      expect(new Set(texts).size).toBe(texts.length);
    }
  });

  it("writes about no living person", () => {
    for (const r of reports) expect(r.people.filter((p) => p.isLiving)).toEqual([]);
  });

  it("says so when the closest match of all is a living person it leaves out", () => {
    let seen = 0;
    SEEDS.forEach((seed, i) => {
      const living = computeResultView(simulateQuizProfile(seed), SEED_PEOPLE).results.ranked[0]!.person.isLiving;
      expect(ofType(reports[i]!, "text").some((b) => b.text === DEEP_TEXT["en-US"]["short.living"]), String(seed)).toBe(living);
      if (living) seen++;
    });
    expect(seen).toBeGreaterThan(0);
  });

  it("offers three mentors with three different plans", () => {
    for (const r of reports) expect(new Set(ofType(r, "plan").map((p) => p.theme)).size).toBe(3);
  });

  it("is deterministic and does not change the profile it reads", () => {
    const user = simulateQuizProfile(7);
    const before = JSON.stringify(user);
    const first = JSON.stringify(buildDeepReport(user, SEED_PEOPLE, GROWTH_THEMES, "ko-KR"));
    expect(JSON.stringify(buildDeepReport(user, SEED_PEOPLE, GROWTH_THEMES, "ko-KR"))).toBe(first);
    expect(JSON.stringify(user)).toBe(before);
  });

  it("has the same structure in both languages, and Korean text everywhere in Korean", () => {
    for (const seed of SEEDS.slice(0, 60)) {
      const [en, ko] = LOCALES.map((l) => buildDeepReport(simulateQuizProfile(seed), SEED_PEOPLE, GROWTH_THEMES, l));
      expect(blocksOf(ko!).map((b) => b.type)).toEqual(blocksOf(en!).map((b) => b.type));
      for (const b of blocksOf(ko!)) if (b.type === "text" || b.type === "moment") expect(b.text).toMatch(/[가-힣]/);
    }
  });
});

describe("Deep Inside: wording", () => {
  it("has the same text keys and the same {places} in both languages", () => {
    const [en, ko] = [DEEP_TEXT["en-US"], DEEP_TEXT["ko-KR"]] as Record<string, string>[];
    expect(Object.keys(ko!).sort()).toEqual(Object.keys(en!).sort());
    const places = (s: string) => [...new Set(s.match(/\{\w+\}/g) ?? [])].sort();
    for (const key of Object.keys(en!)) expect(places(ko![key]!), key).toEqual(places(en![key]!));
  });

  it("describes both sides of all 34 traits in both languages", () => {
    const texts = LOCALES.flatMap((l) => ATTRIBUTE_IDS.flatMap((id) => [deepTraitText(l, id, "high"), deepTraitText(l, id, "low")]));
    expect(new Set(texts).size).toBe(34 * 4);
    expect(texts.every((x) => x.length > 40)).toBe(true);
    expect(TENSIONS.length).toBe(14);
  });

  it("sells nothing and claims no diagnosis", () => {
    for (const l of LOCALES) {
      const text = [...Object.values(DEEP_TEXT[l]), ...ATTRIBUTE_IDS.flatMap((id) => [deepTraitText(l, id, "high"), deepTraitText(l, id, "low")])].join("\n");
      expect(text).not.toMatch(/\bbuy\b|\bprice|unlock|premium|subscri|구매|결제|구독|프리미엄|잠금/i);
      expect(text).not.toMatch(/disorder|clinically|scientifically proven|IQ|장애|과학적으로 입증/);
    }
  });
});

describe("Deep Inside: the public sample", () => {
  const answers = decodeResultToken(DEEP_INSIDE_SAMPLE_ANSWERS, QUIZ)!;
  const user = scoreQuiz({ quiz: QUIZ, responses: answers.responses, profileId: "sample", completedAt: new Date(0).toISOString() });
  const report = buildDeepReport(user, SEED_PEOPLE, GROWTH_THEMES, "en-US");

  it("meets the depth gate and leaves no space empty", () => {
    expect(report.meetsDepth).toBe(true);
    expect(reportPassages(report).join(" ")).not.toMatch(/no sourced moment to show|leave the space empty/);
  });

  it("shows only portraits that may be printed and passed on", () => {
    expect(report.people.filter((p) => !portraitMayBeShared(p)).map((p) => p.slug)).toEqual([]);
  });
});
