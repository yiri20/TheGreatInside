import { test, expect, type Page } from "@playwright/test";
import { assertNoClippedElements, assertNoHorizontalOverflow, captureConsole } from "./utils/visualChecks";

/**
 * "Explore Your Matches" on Results. The filtering rules themselves are unit
 * tested (core/matching/matchExplorer.test.ts); this covers the page: what is
 * rendered, the controls, the links and the phone layout.
 */
// The same synthetic `neutral` fixture as interestAreaMatching.spec.ts.
const TOKEN = "quiz_v2.a444a44a444a4a444444a44444a44aa44a4444a4444a4a4444a4444444444444";
const resultsUrl = (locale: string, scope?: string) =>
  `/${locale}/results?r=${encodeURIComponent(TOKEN)}${scope ? `&scope=${scope}` : ""}`;

const explorer = (page: Page) => page.locator("#explore");
const cards = (page: Page) => explorer(page).locator(".tgi-personcard");
const names = (page: Page) => explorer(page).locator(".tgi-personcard__name").allTextContents();
const status = (page: Page) => explorer(page).getByRole("status");
/** The explorer is folded until asked for; opening it is the visitor's first step. */
const openExplorer = async (page: Page, url: string) => {
  await page.goto(url, { waitUntil: "networkidle" });
  const fold = page.locator("details:has(#explore)");
  if ((await fold.getAttribute("open")) === null) await fold.locator("> summary").click();
};
const count = async (page: Page) => (await status(page).textContent())!.match(/\d+/g)!.map(Number);

async function showAll(page: Page) {
  const more = explorer(page).locator(".tgi-explorer__more");
  while (await more.count()) await more.click();
}

const COPY = {
  "en-US": { heading: "Explore Your Matches", reset: "Clear filters", empty: "No match fits these filters." },
  "ko-KR": { heading: "나와 닮은 인물 탐색", reset: "필터 초기화", empty: "조건에 맞는 인물이 없습니다." },
} as const;

for (const locale of ["en-US", "ko-KR"] as const) {
  test(`lists the whole eligible ranking, best first (${locale})`, async ({ page }) => {
    await openExplorer(page, resultsUrl(locale));
    await expect(explorer(page).getByRole("heading", { name: COPY[locale].heading })).toBeVisible();
    await expect(cards(page)).toHaveCount(6);
    const [total] = await count(page);
    expect(total).toBeGreaterThan(100);

    await showAll(page);
    await expect(cards(page)).toHaveCount(total!);
    const percentages = (await explorer(page).locator(".tgi-personcard__match-value").allTextContents()).map((s) =>
      Number(s.replace(/[^\d.]/g, "")),
    );
    expect(percentages).toEqual([...percentages].sort((a, b) => b - a));
    expect(new Set(await names(page)).size).toBe(total);

    // The first entry is the page's own closest match, with the same percentage.
    const closest = page.locator(".tgi-identity-hero").first();
    await expect(cards(page).first()).toContainText((await page.locator(".tgi-person-name").first().textContent())!);
    await expect(closest.locator(".tgi-personcard__match-value")).toHaveText(
      (await cards(page).first().locator(".tgi-personcard__match-value").textContent())!,
    );
  });

  test(`filters, searches, empties and resets (${locale})`, async ({ page }) => {
    const console_ = captureConsole(page);
    await openExplorer(page, resultsUrl(locale));
    const [total] = await count(page);
    const firstPage = await names(page);
    const url = page.url();

    await explorer(page).locator('input[value="arts_culture"]').check();
    const [arts, outOf] = locale === "en-US" ? await count(page) : (await count(page)).reverse();
    expect(outOf).toBe(total);
    expect(arts).toBeLessThan(total!);

    await explorer(page).locator("select").first().selectOption("20th_century");
    await showAll(page);
    const narrowed = await cards(page).count();
    expect(narrowed).toBeLessThanOrEqual(arts!);
    const region = await explorer(page).locator("select").nth(1).locator("option").nth(1).getAttribute("value");
    await explorer(page).locator("select").nth(1).selectOption(region!);
    expect(await cards(page).count()).toBeLessThanOrEqual(narrowed);

    await explorer(page).locator("input[type=search]").fill("zzzz");
    await expect(explorer(page).getByText(COPY[locale].empty)).toBeVisible();
    await expect(cards(page)).toHaveCount(0);

    await explorer(page).getByRole("button", { name: COPY[locale].reset }).click();
    await expect(cards(page)).toHaveCount(6);
    expect(await names(page)).toEqual(firstPage);
    await expect(explorer(page).locator('input[value="all"]')).toBeChecked();
    // Filtering never navigates, so the token and scope are as they were.
    expect(page.url()).toBe(url);
    expect(console_.errors).toEqual([]);
    expect(console_.pageErrors).toEqual([]);
  });

  test(`fits a 375px phone (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await openExplorer(page, resultsUrl(locale, "science_knowledge"));
    await assertNoHorizontalOverflow(page);
    await showAll(page);
    await assertNoHorizontalOverflow(page);
    expect(await assertNoClippedElements(page)).toEqual([]);
    for (const control of ["input[type=search]", "select", ".tgi-explorer__compare"]) {
      const box = await explorer(page).locator(control).first().boundingBox();
      expect(box!.height, control).toBeGreaterThanOrEqual(43.5);
    }
    await explorer(page).screenshot({ path: `test-artifacts/screenshots/results/${locale}/explorer-375.png` });
  });
}

test("searches Korean names, precomposed and decomposed", async ({ page }) => {
  await openExplorer(page, resultsUrl("ko-KR"));
  const name = (await names(page))[3]!;
  const search = explorer(page).locator("input[type=search]");
  for (const query of [name, name.normalize("NFD")]) {
    await search.fill(query);
    await expect(cards(page).first().locator(".tgi-personcard__name")).toHaveText(name);
  }
});

test("starts from the page's interest scope", async ({ page }) => {
  await openExplorer(page, resultsUrl("en-US", "building_discovery"));
  await expect(explorer(page).locator('input[value="building_discovery"]')).toBeChecked();
  const spotlight = await page.locator(".tgi-person-name").first().textContent();
  await expect(cards(page).first().locator(".tgi-personcard__name")).toHaveText(spotlight!);
});

test("Compare opens with the exact result token", async ({ page }) => {
  await openExplorer(page, resultsUrl("en-US"));
  const card = cards(page).nth(2);
  const name = (await card.locator(".tgi-personcard__name").textContent())!;
  const link = card.getByRole("link", { name: `Compare With ${name}` });
  const href = (await link.getAttribute("href"))!;
  expect(href).toMatch(/^\/en-US\/compare\/[a-z0-9-]+\?r=/);
  expect(new URL(href, "http://x").searchParams.get("r")).toBe(TOKEN);
  // The card's stretched name link must not swallow this click.
  await link.click();
  await page.waitForURL(/\/compare\//);
  await expect(page.locator("main")).toContainText(name);
});

test("works from the keyboard", async ({ page }) => {
  await openExplorer(page, resultsUrl("en-US"));
  const all = explorer(page).locator('input[value="all"]');
  await all.focus();
  await page.keyboard.press("ArrowRight");
  await expect(explorer(page).locator('input[value="science_knowledge"]')).toBeChecked();
  await expect(explorer(page).locator('input[value="science_knowledge"]')).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(all).toBeChecked();

  // "Clear filters" removes itself, so focus moves to the choice it restores.
  await page.keyboard.press("ArrowRight");
  await explorer(page).locator(".tgi-explorer__reset").focus();
  await page.keyboard.press("Enter");
  await expect(all).toBeChecked();
  await expect(all).toBeFocused();

  // Focus stays on "Show more" while it remains, then moves to the first new card.
  const more = explorer(page).locator(".tgi-explorer__more");
  const [total] = await count(page);
  await more.focus();
  await page.keyboard.press("Enter");
  await expect(cards(page)).toHaveCount(18);
  await expect(more).toBeFocused();
  let shown = 18;
  while (total! - shown > 12) {
    await page.keyboard.press("Enter");
    shown += 12;
  }
  await page.keyboard.press("Enter");
  await expect(more).toHaveCount(0);
  await expect(explorer(page).locator(".tgi-personcard__link").nth(shown)).toBeFocused();
});

for (const [width, columns] of [[768, 3], [1280, 6]] as const) {
  test(`fills whole rows at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await openExplorer(page, resultsUrl("en-US"));
    const tops = await cards(page).evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
    for (let i = 0; i < tops.length; i += columns) expect(new Set(tops.slice(i, i + columns)).size).toBe(1);
    expect(new Set(tops).size).toBe(tops.length / columns);
    await assertNoHorizontalOverflow(page);
    expect(await assertNoClippedElements(page)).toEqual([]);
    await explorer(page).screenshot({ path: `test-artifacts/screenshots/results/en-US/explorer-${width}.png` });
  });
}
