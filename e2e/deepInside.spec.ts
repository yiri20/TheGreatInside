import { expect, test } from "@playwright/test";
import { DEEP_INSIDE_SAMPLE_ANSWERS } from "../src/data/deepInsideSample";
import { assertNoHorizontalOverflow, captureConsole } from "./utils/visualChecks";

const T = {
  "en-US": { sample: "This is a sample", sale: "Nothing on this page is for sale", link: "Read a longer sample report" },
  "ko-KR": { sample: "이 보고서는 견본입니다", sale: "이 페이지에서 파는 것은 없고", link: "긴 견본 보고서 읽어 보기" },
} as const;

for (const locale of ["en-US", "ko-KR"] as const) {
  const w = T[locale];
  const url = `/${locale}/deep-inside`;

  test(`the sample is complete, labelled and free (${locale})`, async ({ page }) => {
    const seen = captureConsole(page);
    await page.goto(url);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main .tgi-chapter")).toHaveCount(10);
    await expect(page.getByRole("heading", { name: w.sample })).toBeVisible();
    await expect(page.getByText(w.sale)).toBeVisible();
    const html = await page.content();
    expect(html).not.toContain("quiz_v2");
    // Complete means nothing is folded away, blurred or behind a button.
    await expect(page.locator("main details, main form, main [aria-hidden=true] p")).toHaveCount(0);
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/[$€£₩]\s?\d|\d+\s?원\b/);
    expect(seen.errors).toEqual([]);
  });

  test(`every number leads to its source and every contents link to its chapter (${locale})`, async ({ page }) => {
    await page.goto(url);
    const broken = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="#"]')].map((a) => a.getAttribute("href")!).filter((h) => !document.getElementById(h.slice(1))),
    );
    expect(broken).toEqual([]);
    const moments = await page.locator("main .tgi-moment").count();
    expect(moments).toBeGreaterThanOrEqual(8);
    expect(await page.locator("main .tgi-moment:has(.tgi-report__cite)").count()).toBe(moments);
  });

  test(`at least 70% of the report is not in the free result for the same answers (${locale})`, async ({ page }) => {
    const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
    const lines = () =>
      page.evaluate(() => {
        document.querySelectorAll("main details").forEach((d) => ((d as HTMLDetailsElement).open = true));
        return document.querySelector("main")!.innerText.split(/\n|(?<=[.?!])\s/).map((s) => s.replace(/\[\d+\]/g, "").trim()).filter(Boolean);
      });
    await page.goto(`/${locale}/results?r=${DEEP_INSIDE_SAMPLE_ANSWERS}`);
    const free = new Set(await lines());
    await page.goto(url);
    const report = await lines();
    const fresh = report.filter((s) => !free.has(s));
    expect(words(fresh.join(" ")) / words(report.join(" "))).toBeGreaterThanOrEqual(0.7);
  });

  test(`fits 320 px, a phone, and text at 200% (${locale})`, async ({ page }) => {
    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(url);
      await assertNoHorizontalOverflow(page);
    }
    // A 1280 px window at 200% zoom has 640 px to lay out in.
    await page.setViewportSize({ width: 640, height: 400 });
    await page.goto(url);
    await page.addStyleTag({ content: "html{font-size:200%}" });
    await assertNoHorizontalOverflow(page);
  });

  test(`prints the report without the website around it (${locale})`, async ({ page }) => {
    await page.addInitScript(() => (window.print = () => ((window as unknown as { __printed: boolean }).__printed = true)));
    await page.goto(url);
    await page.locator(".tgi-report__screen button").first().click();
    await expect.poll(() => page.evaluate(() => (window as unknown as { __printed?: boolean }).__printed)).toBe(true);
    // Portraits far down the page are fetched before the print window opens.
    expect(await page.locator("main img").evaluateAll((is) => is.every((i) => (i as HTMLImageElement).naturalWidth > 0))).toBe(true);
    await page.emulateMedia({ media: "print" });
    await expect(page.locator("body > header")).toBeHidden();
    await expect(page.locator("footer")).toBeHidden();
    await expect(page.locator("main button")).toBeHidden();
    await expect(page.locator("main .tgi-chapter").last()).toBeVisible();
  });

  test(`Results and the theme list lead to the sample (${locale})`, async ({ page }) => {
    for (const from of [`/${locale}/results?r=${DEEP_INSIDE_SAMPLE_ANSWERS}`, `/${locale}/grow`]) {
      await page.goto(from);
      await page.getByRole("link", { name: w.link }).click();
      await expect(page).toHaveURL(new RegExp(`${url}$`));
    }
  });
}
