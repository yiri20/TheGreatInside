import { expect, test, type Page } from "@playwright/test";
import { assertNoHorizontalOverflow, captureConsole } from "./utils/visualChecks";

/**
 * UX Phase 1: broken links, keyboard/screen-reader use of the quiz, someone
 * else's shared result, and the way back to a finished result.
 */
const MINE = "quiz_v2.b243a33b346b7c411734b73347b14cc77a4542b1713b1a6467a2355733353415";
const FRIENDS = "quiz_v2.a444a44a444a4a444444a44444a44aa44a4444a4444a4a4444a4444444444444";
const LAST_RESULT_KEY = "tgi_last_result_v1";

const COPY = {
  "en-US": { invalid: "We couldn't read this result", returnLink: "Return to the last result you opened", own: "Take the Quiz Yourself", save: "Save your result" },
  "ko-KR": { invalid: undefined, returnLink: "마지막으로 본 결과로 돌아가기", own: "나도 설문 해보기", save: undefined },
} as const;
const LOCALES = ["en-US", "ko-KR"] as const;

/** Answers every question on the current screen, then presses Next. */
async function answerScreen(page: Page): Promise<void> {
  const groups = page.locator("main fieldset");
  for (let i = 0; i < (await groups.count()); i++) await groups.nth(i).locator("input").first().check({ force: true });
  await page.locator("main button").last().click();
}

async function finishQuiz(page: Page, locale: string): Promise<string> {
  await page.goto(`/${locale}/quiz`);
  await page.locator("main button.tgi-button").last().click();
  const progress = page.locator(".tgi-quiz-progress__labels span").first();
  for (let i = 0; i < 64; i++) {
    const before = await progress.innerText();
    await answerScreen(page);
    await page.waitForFunction(
      (b) =>
        location.pathname.endsWith("/results") ||
        document.querySelector<HTMLElement>(".tgi-quiz-progress__labels span")?.innerText !== b,
      before,
    );
    if (new URL(page.url()).pathname.endsWith("/results")) break;
  }
  await expect(page.locator("#explore")).toBeVisible();
  return new URL(page.url()).searchParams.get("r")!;
}

test.describe("result links that cannot be read", () => {
  for (const [name, r] of [
    ["broken percent-encoding", "%25"],
    ["no answers", "quiz_v2."],
    ["a link cut in half", MINE.slice(0, 40)],
    ["a link missing its last answer", MINE.slice(0, -1)],
  ] as const) {
    test(`${name}: Results and Compare say so instead of crashing or inventing a result`, async ({ page }) => {
      const results = await page.goto(`/en-US/results?r=${r}`);
      expect(results!.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(COPY["en-US"].invalid);
      expect(await page.evaluate((k) => localStorage.getItem(k), LAST_RESULT_KEY)).toBeNull();

      const compare = await page.goto(`/en-US/compare/benjamin-franklin?r=${r}`);
      expect(compare!.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toContainText("Take the Quiz to Compare");
    });
  }
});

test.describe("quiz for keyboard and screen-reader users", () => {
  test("focus moves to the new questions on Start, Next and Back", async ({ page }) => {
    await page.goto("/en-US/quiz");
    await page.locator("main button.tgi-button").last().click();
    const group = page.locator(".tgi-quiz-questions");
    await expect(group).toBeFocused();
    await expect(group).toHaveAttribute("aria-label", "Question 1 of 64");

    await page.keyboard.press("Tab");
    await expect(page.locator("main fieldset input").first()).toBeFocused();
    await page.keyboard.press("Space");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(group).toHaveAttribute("aria-label", /^Questions? 2/);
    await expect(group).toBeFocused();

    await page.getByRole("button", { name: "Back" }).click();
    await expect(group).toHaveAttribute("aria-label", "Question 1 of 64");
    await expect(group).toBeFocused();
  });

  for (const locale of LOCALES) {
    test(`the ends of a 1-7 scale are named after what they mean (${locale})`, async ({ page }) => {
      await page.goto(`/${locale}/quiz`);
      await page.locator("main button.tgi-button").last().click();
      const scale = page.locator(".tgi-likert").first();
      for (let i = 0; i < 6 && !(await scale.count()); i++) await answerScreen(page);
      const anchors = await scale.locator(".tgi-likert__anchor").allInnerTexts();
      await expect(scale.getByRole("radio", { name: `1, ${anchors[0]}`, exact: true })).toHaveCount(1);
      await expect(scale.getByRole("radio", { name: `7, ${anchors[1]}`, exact: true })).toHaveCount(1);
    });
  }
});

for (const locale of LOCALES) {
  test(`own result: no shared notice, a way back from every page, and kept after a friend's link (${locale})`, async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await page.setViewportSize({ width: 375, height: 812 });
    const console_ = captureConsole(page);
    const own = await finishQuiz(page, locale);
    const copy = COPY[locale];
    if (copy.save) await expect(page.getByText(copy.save)).toBeVisible();
    await expect(page.getByText(copy.own)).toHaveCount(0);

    // A friend's link shows the notice, offers no save, and does not replace
    // the visitor's own result.
    await page.goto(`/${locale}/results?r=${FRIENDS}`);
    await expect(page.getByRole("link", { name: copy.own })).toBeVisible();
    if (copy.save) await expect(page.getByText(copy.save)).toHaveCount(0);
    await assertNoHorizontalOverflow(page);

    for (const path of ["", "/quiz", "/people", "/people/benjamin-franklin"]) {
      await page.goto(`/${locale}${path}`);
      const link = page.getByRole("link", { name: copy.returnLink });
      await expect(link, path).toHaveAttribute("href", `/${locale}/results?r=${encodeURIComponent(own)}`);
      await assertNoHorizontalOverflow(page);
    }
    expect(console_.errors).toEqual([]);
    expect(console_.pageErrors).toEqual([]);
  });
}

test("a visitor without a result sees no return link", async ({ page }) => {
  await page.goto("/en-US");
  await expect(page.locator("a.tgi-landing-cta-primary")).toBeVisible();
  await expect(page.getByRole("link", { name: COPY["en-US"].returnLink })).toHaveCount(0);
});

test("stacked comparison sections keep a gap below 1280px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(`/en-US/compare/benjamin-franklin?r=${MINE}`);
  const gap = await page.locator(".tgi-compare-share-differ").evaluate((el) => {
    const [a, b] = [...el.children].map((c) => c.getBoundingClientRect());
    return b!.top - a!.bottom;
  });
  expect(gap).toBeGreaterThanOrEqual(40);
});

for (const locale of LOCALES) {
  test(`header stays on one row at 320px with full-size language links (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(`/${locale}`);
    await expect(page.locator(".tgi-header__controls button")).toBeVisible();
    const brand = (await page.locator(".tgi-header__brand").boundingBox())!;
    for (const link of await page.locator(".tgi-locale-switcher__link").all()) {
      const box = (await link.boundingBox())!;
      expect(box.width).toBeGreaterThanOrEqual(24);
      expect(box.height).toBeGreaterThanOrEqual(43);
      expect(Math.abs(box.y + box.height / 2 - (brand.y + brand.height / 2))).toBeLessThan(10);
    }
    await assertNoHorizontalOverflow(page);
  });
}

for (const locale of LOCALES) {
  test(`the closest match comes first and shows on a phone's first screen (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await finishQuiz(page, locale);
    const bottom = async (selector: string) => {
      const box = (await page.locator(selector).first().boundingBox())!;
      return box.y + box.height + (await page.evaluate(() => window.scrollY));
    };
    const match = await bottom("main .tgi-personcard__match-value");
    expect(await bottom("main h3.tgi-person-name")).toBeLessThan(match);
    expect(match).toBeLessThan(812);
    expect(await bottom(".tgi-hero-score__value")).toBeGreaterThan(match);
  });
}

test("Greatness Potential lines up with the match above it on a tablet", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 1200 });
  await page.goto(`/en-US/results?r=${MINE}`);
  const title = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
  const score = (await page.getByRole("heading", { level: 2, name: "Greatness Potential" }).boundingBox())!;
  expect(Math.abs(score.x - title.x)).toBeLessThan(2);
});
