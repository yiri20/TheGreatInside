import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it, vi } from "vitest";
import { mayCount } from "./count";
import { COUNT_EVENTS, isRepeatView, parseCount, resultLinkEvent, visitEvents, type Count } from "./events";
import { handleCount } from "./handleCount";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const TOKEN = "quiz_v2.b243a33b346b7c411734b73347b14cc77a4542b1713b1a6467a2355733353415";
const VALID = { event: "quiz_started", locale: "ko-KR", screen: "phone" };

describe("the list of counts", () => {
  it("is the 27 approved names", () => {
    expect(COUNT_EVENTS).toHaveLength(27);
    expect(new Set(COUNT_EVENTS).size).toBe(27);
  });

  it.each([
    ["db/migrations/0005_daily_counts.sql", 22],
    ["db/migrations/0006_daily_counts_five_more.sql", 27],
    ["db/checks/0006_rehearsal.sql", 27],
    ["db/schema.sql", 27],
  ])("matches the last check constraint in %s", (file, names) => {
    const sql = readFileSync(resolve(root, file), "utf8");
    const list = [...sql.matchAll(/check \(event in \(([\s\S]*?)\)\)/g)].at(-1)![1]!;
    expect([...list.matchAll(/'([^']+)'/g)].map((m) => m[1])).toEqual(COUNT_EVENTS.slice(0, names));
  });
});

describe("the database change", () => {
  const read = (file: string) => readFileSync(resolve(root, file), "utf8").replace(/\r\n/g, "\n");
  const migration = read("db/migrations/0005_daily_counts.sql");
  const body = migration.slice(migration.indexOf("create table public.daily_counts")).trimEnd();
  const fiveMore = read("db/migrations/0006_daily_counts_five_more.sql");
  const fiveMoreBody = fiveMore.slice(fiveMore.indexOf("-- One statement")).trimEnd();

  it("is what the rehearsal runs, and what a fresh project gets", () => {
    expect(read("db/checks/0005_rehearsal.sql")).toContain(`-- >>> migration\n${body}\n-- <<< migration`);
    expect(read("db/checks/0006_rehearsal.sql")).toContain(`-- >>> migration\n${fiveMoreBody}\n-- <<< migration`);
    const schema = read("db/schema.sql").trimEnd();
    expect(schema).toContain(body);
    expect(schema.endsWith(fiveMoreBody)).toBe(true);
  });

  it("stores no column that could describe a visitor", () => {
    const table = /create table public\.daily_counts \(([\s\S]*?)\n\);/.exec(migration)![1]!;
    expect([...table.matchAll(/^ {2}([a-z]+) +(?:date|text|bigint)/gm)].map((m) => m[1])).toEqual([
      "day",
      "event",
      "locale",
      "screen",
      "total",
    ]);
  });
});

describe("parseCount", () => {
  it("accepts a valid count", () => expect(parseCount(VALID)).toEqual(VALID));

  it.each([
    ["an unknown action", { ...VALID, event: "quiz_answer" }],
    ["a result link as an action", { ...VALID, event: TOKEN }],
    ["an unknown language", { ...VALID, locale: "fr-FR" }],
    ["a language that is not live", { ...VALID, locale: "ja-JP" }],
    ["an unknown screen", { ...VALID, screen: "iPhone 15" }],
    ["any extra field", { ...VALID, r: TOKEN }],
    ["a missing field", { event: "quiz_started", locale: "ko-KR" }],
    ["a list", [VALID]],
    ["nothing", null],
  ])("refuses %s", (_name, value) => expect(parseCount(value)).toBeUndefined());
});

describe("handleCount", () => {
  const post = (body: string, headers: Record<string, string> = {}) =>
    new Request("https://thegreatinside.com/api/count", { method: "POST", body, headers });

  it("stores exactly the three fields, whatever else the request carries", async () => {
    const add = vi.fn<(count: Count) => Promise<void>>().mockResolvedValue();
    const request = post(JSON.stringify(VALID), { cookie: "sb-session=secret", "x-forwarded-for": "203.0.113.9", "user-agent": "X" });
    expect((await handleCount(request, { store: true, add })).status).toBe(204);
    expect(add.mock.calls).toEqual([[VALID]]);
  });

  it("stores nothing outside production", async () => {
    const add = vi.fn<(count: Count) => Promise<void>>();
    expect((await handleCount(post(JSON.stringify(VALID)), { store: false, add })).status).toBe(204);
    expect(add).not.toHaveBeenCalled();
  });

  it.each([
    ["text that is not JSON", "quiz_started", 400],
    ["an unknown action", JSON.stringify({ ...VALID, event: "x" }), 400],
    ["a long body", JSON.stringify({ ...VALID, r: TOKEN }), 413],
  ])("refuses %s", async (_name, body, status) => {
    const add = vi.fn<(count: Count) => Promise<void>>();
    expect((await handleCount(post(body), { store: true, add })).status).toBe(status);
    expect(add).not.toHaveBeenCalled();
  });

  it("refuses other sites", async () => {
    const add = vi.fn<(count: Count) => Promise<void>>();
    const request = post(JSON.stringify(VALID), { "sec-fetch-site": "cross-site" });
    expect((await handleCount(request, { store: true, add })).status).toBe(403);
    expect(add).not.toHaveBeenCalled();
  });

  it("answers normally when the database fails, and logs nothing about the visitor", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const add = vi.fn<(count: Count) => Promise<void>>().mockRejectedValue(new Error("add_daily_count returned 503"));
    expect((await handleCount(post(JSON.stringify(VALID), { "x-forwarded-for": "203.0.113.9" }), { store: true, add })).status).toBe(204);
    expect(log.mock.calls).toEqual([["[count] not stored:", "add_daily_count returned 503"]]);
    log.mockRestore();
  });
});

describe("mayCount", () => {
  const live = { hostname: "thegreatinside.com", globalPrivacyControl: false, doNotTrack: null, webdriver: false };
  it("counts on the live site", () => expect(mayCount(live)).toBe(true));
  it.each([
    ["Global Privacy Control", { globalPrivacyControl: true }],
    ["Do Not Track", { doNotTrack: "1" }],
    ["an automated browser", { webdriver: true }],
    ["a local build", { hostname: "localhost" }],
    ["a preview", { hostname: "the-great-inside-git-x-yiri20s-projects.vercel.app" }],
  ])("does not count with %s", (_name, change) => expect(mayCount({ ...live, ...change })).toBe(false));
});

describe("visitEvents", () => {
  const page = {
    pathname: "/en-US",
    resultToken: null,
    referrer: "",
    origin: "https://thegreatinside.com",
    navigationType: "navigate",
    knownTokens: [] as string[],
  };
  it.each([
    ["/en-US", null, ["visit_home"]],
    ["/ko-KR", null, ["visit_home"]],
    ["/en-US/results", TOKEN, ["visit_shared_result"]],
    ["/en-US/compare/benjamin-franklin", TOKEN, ["visit_shared_result"]],
    ["/en-US/people/benjamin-franklin", null, ["visit_profile"]],
    ["/en-US/people", null, ["visit_other"]],
    ["/en-US/quiz", null, ["visit_other"]],
  ])("%s", (pathname, resultToken, expected) => {
    expect(visitEvents({ ...page, pathname, resultToken })).toEqual(expected);
  });

  it("knows a returning browser, and does not call its own result shared", () => {
    expect(visitEvents({ ...page, knownTokens: [TOKEN] })).toEqual(["visit_home", "visit_returning"]);
    expect(visitEvents({ ...page, pathname: "/en-US/results", resultToken: TOKEN, knownTokens: [TOKEN] })).toEqual([
      "visit_other",
      "visit_returning",
    ]);
  });

  it("counts an arrival from elsewhere, not a move within the site", () => {
    expect(visitEvents({ ...page, referrer: "https://www.google.com/" })).toEqual(["visit_home"]);
    expect(visitEvents({ ...page, referrer: "https://thegreatinside.com/en-US/people" })).toEqual([]);
    expect(visitEvents({ ...page, referrer: "https://accounts.google.com/" })).toEqual([]);
    expect(visitEvents({ ...page, navigationType: "reload" })).toEqual([]);
    expect(visitEvents({ ...page, navigationType: "back_forward" })).toEqual([]);
  });
});

it("does not count a page that is only loaded again", () => {
  expect(["navigate", "reload", "back_forward", undefined].map(isRepeatView)).toEqual([false, true, true, false]);
});

describe("resultLinkEvent", () => {
  const current = new URL(`https://thegreatinside.com/en-US/results?r=${TOKEN}`);
  it.each([
    ["/en-US/people/frida-kahlo?why=match&trait=curiosity", "result_profile_opened"],
    [`/en-US/compare/frida-kahlo?r=${TOKEN}`, "result_compare_opened"],
    [`/en-US/results?r=${TOKEN}&scope=arts_culture`, "result_area_used"],
    ["#comparison", undefined],
    ["/en-US/people", undefined],
    ["/en-US/quiz", undefined],
    [`/ko-KR/results?r=${TOKEN}`, undefined],
    ["https://en.wikipedia.org/wiki/x", undefined],
  ])("%s", (href, expected) => expect(resultLinkEvent(href, current)).toBe(expected));
});
