import { test, expect } from "@playwright/test";
import { assertNoHorizontalOverflow, captureConsole } from "./utils/visualChecks";

/** Made-up answers from `simulateResponses`, never a real visitor's. */
const CURIE = "quiz_v2.a442b54b424b4b344537b44467a47cc35b4444b4255a6b3445b4355345656453";

const T = {
  "en-US": { all: "All growth themes", more: "More people for this theme", copy: "Copy my plan", copied: "Plan copied. It is not saved here.", failed: "Copying did not work. You can select the text instead.", isNew: "This is new to me", advice: "not medical, psychological, financial or career advice", week: "First week" },
  "ko-KR": { all: "모든 성장 주제", more: "이 주제의 다른 사람들", copy: "내 계획 복사", copied: "계획을 복사했습니다. 이 사이트에는 저장되지 않습니다.", failed: "복사하지 못했습니다. 글을 직접 선택해 복사해 주세요.", isNew: "아직 낯설어요", advice: "의학, 심리, 재무, 진로에 관한 조언이 아닙니다", week: "첫째 주" },
} as const;

const catchCopy = () => {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: (s: string) => ((window as unknown as { __copied: string }).__copied = s, Promise.resolve()) },
  });
};

for (const locale of ["en-US", "ko-KR"] as const) {
  const w = T[locale];

  test(`every theme opens without a result and fits a small phone (${locale})`, async ({ page }) => {
    const seen = captureConsole(page);
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(`/${locale}/grow`);
    await assertNoHorizontalOverflow(page);
    const links = await page.locator(".tgi-theme-list a").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    expect(links.length).toBeGreaterThanOrEqual(20);
    for (const href of links) {
      await page.goto(href);
      await expect(page.locator("h1")).toHaveCount(1);
      expect(await page.locator(".tgi-moment").count()).toBeGreaterThanOrEqual(5);
      await expect(page.getByText(w.advice)).toBeVisible();
      const html = await page.content();
      expect(html).not.toContain("quiz_v2");
      expect(await page.locator("main").innerText()).not.toMatch(/\d+%/);
      await page.locator("main details").evaluateAll((ds) => ds.forEach((d) => ((d as HTMLDetailsElement).open = true)));
      await assertNoHorizontalOverflow(page);
    }
    expect(seen.errors).toEqual([]);
  });

  test(`the plan follows the starting point and copies without being sent (${locale})`, async ({ page }) => {
    await page.addInitScript(catchCopy);
    await page.goto(`/${locale}/grow/curiosity`);
    const sent: string[] = [];
    page.on("request", (r) => sent.push(r.method() + r.url()));
    const plan = page.locator(".tgi-plan");
    const before = await plan.innerText();
    await page.getByLabel(w.isNew).check();
    await expect(plan).not.toHaveText(before, { useInnerText: true });
    await page.getByRole("button", { name: w.copy }).click();
    await expect(page.getByText(w.copied)).toBeVisible();
    const copied = await page.evaluate(() => (window as unknown as { __copied: string }).__copied);
    expect(copied).toContain(w.week);
    expect(copied).toContain(`/${locale}/grow/curiosity`);
    expect(sent.filter((s) => !s.startsWith("GET"))).toEqual([]);
    expect(await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }))).not.toContain("curiosity");
  });

  test(`Results offers three themes with a person, a plan and a way on (${locale})`, async ({ page }) => {
    await page.addInitScript(catchCopy);
    await page.goto(`/${locale}/results?r=${CURIE}`);
    const chapter = page.locator("section[aria-labelledby='chapter-growth']");
    const themes = chapter.locator("details");
    await expect(themes).toHaveCount(3);
    await themes.first().locator("summary").click();
    await expect(themes.first().locator(".tgi-moment")).toBeVisible();
    await themes.first().getByRole("button", { name: w.copy }).click();
    const copied = await page.evaluate(() => (window as unknown as { __copied: string }).__copied);
    expect(copied).not.toContain("quiz_v2");
    const href = await themes.first().getByRole("link", { name: w.more }).getAttribute("href");
    expect(href).toMatch(new RegExp(`^/${locale}/grow/[a-z_]+$`));
    await expect(chapter.getByRole("link", { name: w.all })).toHaveAttribute("href", `/${locale}/grow`);
  });
}

test("says so when copying is refused", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: () => Promise.reject(new Error("no")) } });
  });
  await page.goto("/en-US/grow/persistence");
  await page.getByRole("button", { name: T["en-US"].copy }).click();
  await expect(page.getByText(T["en-US"].failed)).toBeVisible();
});

test("an unknown theme is a normal not-found page", async ({ page }) => {
  expect((await page.goto("/en-US/grow/ambiguity_tolerance"))!.status()).toBe(404);
});
