import { expect, test, type Page } from "@playwright/test";
import { captureConsole } from "./utils/visualChecks";

/**
 * One visit from the landing page to the visitor's own report, in one browser
 * and without loading any step directly. Each step waits for the one before
 * it: a click sent while the quiz turns into Results can land on whatever is
 * in that place on the new page, such as a growth theme that it then closes.
 */
const T = {
  "en-US": { card: "Save as an image", save: "Save the image", grow: "/en-US/grow/" },
  "ko-KR": { card: "이미지로 저장", save: "이미지 저장", grow: "/ko-KR/grow/" },
} as const;

/** Different answers on each screen, so the profile is not flat. */
async function answerQuiz(page: Page): Promise<void> {
  await page.locator("main button.tgi-button").last().click();
  const progress = page.locator(".tgi-quiz-progress__labels span").first();
  for (let screen = 0; screen < 64; screen++) {
    const before = await progress.innerText();
    const groups = page.locator("main fieldset");
    for (let g = 0; g < (await groups.count()); g++) {
      const choices = groups.nth(g).locator("input");
      await choices.nth((screen * 7 + g * 3) % (await choices.count())).check({ force: true });
    }
    await page.locator("main button").last().click();
    await page.waitForFunction(
      (b) =>
        location.pathname.endsWith("/results") ||
        document.querySelector<HTMLElement>(".tgi-quiz-progress__labels span")?.innerText !== b,
      before,
    );
    if (new URL(page.url()).pathname.endsWith("/results")) return;
  }
  throw new Error("the quiz did not end");
}

for (const [locale, width] of [
  ["en-US", 390],
  ["ko-KR", 390],
  ["en-US", 1280],
] as const) {
  test(`from the landing page to a growth theme and the visitor's own report (${locale}, ${width} px)`, async ({ page }) => {
    test.setTimeout(120_000);
    const seen = captureConsole(page);
    const w = T[locale];
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/${locale}`);
    await page.locator("a.tgi-landing-cta-primary").click();
    await page.waitForURL("**/quiz");
    await page.waitForLoadState("load");
    await answerQuiz(page);
    await expect(page.locator("main .tgi-match").first()).toBeVisible();

    await page.getByRole("button", { name: w.card }).click();
    await expect(page.locator(".tgi-card-dialog__preview img")).toBeVisible({ timeout: 15_000 });
    await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: w.save }).click()]);
    await page.keyboard.press("Escape");
    await expect(page.locator(".tgi-card-dialog")).toBeHidden();

    // Every growth theme opens with one press, then leads to its page and back.
    const themes = page.locator(`main details:has(a[href*="${w.grow}"])`);
    expect(await themes.count()).toBeGreaterThan(0);
    for (let i = 0; i < (await themes.count()); i++) {
      if ((await themes.nth(i).getAttribute("open")) === null) await themes.nth(i).locator("> summary").click();
      await expect(themes.nth(i).locator(`a[href*="${w.grow}"]`).first()).toBeVisible();
    }
    await themes.first().locator(`a[href*="${w.grow}"]`).first().click();
    await page.waitForURL(`**${w.grow}*`);
    await expect(page.locator("main .tgi-moment").first()).toBeVisible();
    await page.goBack();
    await expect(page.locator("main .tgi-match").first()).toBeVisible();

    await page.locator(`main a[href="/${locale}/deep-inside/mine"]`).first().click();
    await expect(page.locator("main .tgi-chapter")).toHaveCount(10, { timeout: 20_000 });
    expect(page.url()).not.toContain("quiz_v2");
    expect(seen.errors).toEqual([]);
    expect(seen.pageErrors).toEqual([]);
  });
}
