/**
 * Launch readiness (2026-12-23): pages for wrong addresses, visitors who block
 * site data, visible keyboard focus on person cards, and the image credit.
 */
import { expect, test } from "@playwright/test";

const RESULT = "quiz_v2.a111a11a111a1a111111a11111a11aa11a1111a1111a1a1111a1111111111111";

test("an unknown profile address gives a 404 in the page's own language, with ways on", async ({ page }) => {
  const response = await page.goto("/ko-KR/people/nobody-by-this-name");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("페이지를 찾을 수 없습니다");
  await expect(page).toHaveTitle("페이지를 찾을 수 없습니다 — The Great Inside");
  await expect(page.locator("header.tgi-header")).toBeVisible();
  await page.getByRole("link", { name: "모든 인물 둘러보기" }).click();
  await expect(page).toHaveURL(/\/ko-KR\/people$/);
});

for (const path of ["/people", "/people/marie-curie", "/fr-FR", "/fr-FR/people", "/en-US/not-a-page"]) {
  test(`an address that matches no page gives a 404 in both languages (${path})`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "We couldn't find that page" })).toBeVisible();
    await expect(page.locator('[lang="ko-KR"]').getByRole("heading")).toHaveText("페이지를 찾을 수 없습니다");
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
    await expect(page.locator('main a[href="/en-US"]')).toBeVisible();
    await expect(page.locator('main a[href="/ko-KR"]')).toBeVisible();
  });
}

test("the site works when the visitor's browser blocks site data", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("The operation is insecure.", "SecurityError");
      },
    });
  });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of ["/en-US", "/en-US/quiz", `/en-US/results?r=${RESULT}`, "/en-US/people", "/en-US/people/marie-curie"]) {
    await page.goto(path);
    await expect(page.locator("footer")).toBeVisible();
    await expect(page.getByText("This page couldn’t load")).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test("a person card shows where keyboard focus is", async ({ page }) => {
  await page.goto("/en-US/people/marie-curie");
  const link = page.locator(".tgi-personcard__link").first();
  await link.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  expect(await link.evaluate((el) => getComputedStyle(el, "::after").boxShadow)).toContain("inset");
});

test("trait score bars have a name", async ({ page }) => {
  await page.goto("/en-US/people/marie-curie");
  await expect(page.getByRole("progressbar", { name: "Persistence", exact: true }).first()).toBeAttached();
});

test("the image credit is short, links its source and opens in full", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en-US/people/florence-mills");
  const credit = page.locator(".tgi-portrait-credit-block");
  await expect(credit.locator(".tgi-portrait-credit__prose")).toContainText("Source gallica.bnf.fr");
  await expect(credit.getByRole("link", { name: "Image source" })).toHaveAttribute("href", /gallica\.bnf\.fr/);
  await expect(credit.getByText("charge for commercial reuse")).toBeHidden();
  await credit.getByText("Full image credit").click();
  await expect(credit.getByText("charge for commercial reuse")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
