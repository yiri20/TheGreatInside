import { expect, test, type Page, type Request } from "@playwright/test";
import { assertNoClippedElements, assertNoHorizontalOverflow, captureConsole } from "./utils/visualChecks";

/**
 * A visitor's own Deep Inside report: made from the last result in this
 * browser, without the answers reaching an address, the page or another site.
 */
const TOKEN = "quiz_v2.b243a33b346b7c411734b73347b14cc77a4542b1713b1a6467a2355733353415";
const LAST_RESULT_KEY = "tgi_last_result_v1";

const T = {
  "en-US": { print: "Print or save as PDF", notOwn: "We cannot tell whether this result is yours", empty: "There is no result in this browser yet", invalid: "We could not read the saved result", failed: "Your report did not load", retry: "Try again", open: "Open my Deep Inside report", free: "free during our beta" },
  "ko-KR": { print: "인쇄하거나 PDF로 저장", notOwn: "이 결과가 본인의 것인지는 저희가 알 수 없습니다", empty: "이 브라우저에는 아직 결과가 없습니다", invalid: "저장된 결과를 읽지 못했습니다", failed: "보고서를 불러오지 못했습니다", retry: "다시 시도", open: "내 Deep Inside 보고서 열기", free: "베타 기간 동안 무료입니다" },
} as const;

const keep = (page: Page, token: string) =>
  page.addInitScript(([k, v]) => localStorage.setItem(k!, v!), [LAST_RESULT_KEY, token] as const);
const chapters = (page: Page) => page.locator("main .tgi-chapter");
/** The report is written on request, which takes longer while many tests share one server. */
const ready = (page: Page) => expect(chapters(page)).toHaveCount(10, { timeout: 15_000 });

for (const locale of ["en-US", "ko-KR"] as const) {
  const w = T[locale];
  const url = `/${locale}/deep-inside/mine`;

  test(`the report is complete, free and made from this browser's result (${locale})`, async ({ page }) => {
    const seen = captureConsole(page);
    await keep(page, TOKEN);
    await page.goto(url);
    await ready(page);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByText(w.free)).toBeVisible();
    // This browser did not complete that result, so the page says it cannot know whose it is.
    await expect(page.getByText(w.notOwn)).toBeVisible();
    await expect(page.locator("main details, main form")).toHaveCount(0);
    const moments = await page.locator("main .tgi-moment").count();
    expect(moments).toBeGreaterThanOrEqual(5);
    expect(await page.locator("main .tgi-moment:has(.tgi-report__cite)").count()).toBe(moments);
    const broken = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="#"]')].map((a) => a.getAttribute("href")!).filter((h) => !document.getElementById(h.slice(1))),
    );
    expect(broken).toEqual([]);
    expect(await page.locator("main").innerText()).not.toMatch(/undefined|NaN|\{\w+\}|[$€£₩]\s?\d/);
    expect(seen.errors).toEqual([]);
    expect(seen.pageErrors).toEqual([]);
  });

  test(`the answers stay out of addresses, headers, the report and other sites (${locale})`, async ({ page, baseURL }) => {
    const requests: Request[] = [];
    page.on("request", (r) => requests.push(r));
    await page.goto(`/${locale}/results?r=${TOKEN}`, { waitUntil: "networkidle" });
    requests.length = 0;
    // Read on the way in: the browser drops an answer once the page has used it.
    let answer = "";
    await page.route("**/deep-inside/mine", async (route) => {
      if (route.request().method() !== "POST") return route.fallback();
      const response = await route.fetch();
      answer = await response.text();
      await route.fulfill({ response, body: answer });
    });
    await page.getByRole("link", { name: w.open }).click();
    await ready(page);
    await page.waitForLoadState("networkidle");
    expect(page.url()).toBe(baseURL + url);
    const site = new URL(baseURL!).origin;
    for (const r of requests) {
      expect(r.url()).not.toContain("quiz_v2");
      const headers = await r.allHeaders();
      expect(Object.values(headers).join(" ")).not.toContain("quiz_v2");
    }
    const carrying = requests.filter((r) => r.postData()?.includes("quiz_v2"));
    expect(carrying.map((r) => [r.method(), new URL(r.url()).origin, new URL(r.url()).pathname])).toEqual([["POST", site, url]]);
    // Portraits are the only thing fetched from elsewhere.
    const outside = requests.filter((r) => new URL(r.url()).origin !== site && r.resourceType() !== "image" && !r.url().startsWith("data:"));
    expect(outside.map((r) => r.url())).toEqual([]);
    // The answer from the server holds the report, not the token that made it.
    expect(answer).toContain("tgi-chapter");
    expect(answer).not.toContain("quiz_v2");
    await expect(page.locator("main .tgi-chapter").first()).not.toContainText("quiz_v2");
    expect(await page.evaluate(() => Object.keys(sessionStorage).length + document.cookie.indexOf("quiz_v2"))).toBe(-1);
  });

  test(`says so when there is no result, a broken one, or no connection (${locale})`, async ({ page }) => {
    await page.goto(url);
    await expect(page.getByRole("heading", { name: w.empty })).toBeVisible();
    await expect(page.locator(`main a[href="/${locale}/quiz"]`)).toBeVisible();
    await page.evaluate(([k, v]) => localStorage.setItem(k!, v!), [LAST_RESULT_KEY, TOKEN.slice(0, 30)]);
    await page.reload();
    await expect(page.getByRole("heading", { name: w.invalid })).toBeVisible();
    await page.evaluate(([k, v]) => localStorage.setItem(k!, v!), [LAST_RESULT_KEY, TOKEN]);
    await page.route("**/deep-inside/mine", (route) => (route.request().method() === "POST" ? route.abort() : route.fallback()));
    await page.reload();
    await expect(page.getByRole("heading", { name: w.failed })).toBeVisible();
    await page.unroute("**/deep-inside/mine");
    await page.getByRole("button", { name: w.retry }).click();
    await ready(page);
  });

  test(`fits 320 px, a phone, a desktop, and text at 200% (${locale})`, async ({ page }) => {
    await keep(page, TOKEN);
    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(url);
      await ready(page);
      await assertNoHorizontalOverflow(page);
      expect(await assertNoClippedElements(page)).toEqual([]);
    }
    await page.setViewportSize({ width: 640, height: 400 });
    await page.addStyleTag({ content: "html{font-size:200%}" });
    await assertNoHorizontalOverflow(page);
  });

  test(`prints the report alone, with every picture (${locale})`, async ({ page }) => {
    await page.addInitScript(() => (window.print = () => ((window as unknown as { __printed: boolean }).__printed = true)));
    await keep(page, TOKEN);
    await page.goto(url);
    await page.getByRole("button", { name: w.print }).click();
    await expect.poll(() => page.evaluate(() => (window as unknown as { __printed?: boolean }).__printed)).toBe(true);
    expect(await page.locator("main img").evaluateAll((is) => is.every((i) => (i as HTMLImageElement).naturalWidth > 0))).toBe(true);
    await page.emulateMedia({ media: "print" });
    for (const hidden of ["body > header", "footer", "main button", `main a[href="/${locale}/grow"]`]) await expect(page.locator(hidden)).toBeHidden();
    // Whose answers these are stays on paper too.
    await expect(page.getByText(w.notOwn)).toBeVisible();
    await expect(chapters(page).last()).toBeVisible();
  });
}

test("a result finished in this browser gets no doubt about whose it is, and is not indexed", async ({ page }) => {
  await page.goto("/en-US/deep-inside/mine");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await page.route("**/*", (route) => route.fallback());
  await page.evaluate(
    ([k, token]) => {
      localStorage.setItem(k!, token!);
      const provenance = Object.fromEntries(
        ["quiz", "scoring", "taxonomy", "reference", "dispersion", "greatnessScoring", "archetypes", "matching", "calibration", "interpretation", "eligibility"].map((n) => [`${n}Version`, "x"]),
      );
      localStorage.setItem("tgi_pending_own_results_v1", JSON.stringify([{ resultToken: token, completedAt: new Date().toISOString(), provenance, personDataVersion: "x" }]));
    },
    [LAST_RESULT_KEY, TOKEN],
  );
  await page.reload();
  await ready(page);
  await expect(page.getByText(T["en-US"].notOwn)).toHaveCount(0);

  // On Results the shared-link notice is hidden before the first paint, so nothing moves.
  await page.addInitScript(() => {
    (window as unknown as { __shift: number }).__shift = 0;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries() as (PerformanceEntry & { value: number })[]) (window as unknown as { __shift: number }).__shift += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto(`/en-US/results?r=${TOKEN}`, { waitUntil: "networkidle" });
  await expect(page.locator(".tgi-shared-notice")).toBeHidden();
  expect(await page.evaluate(() => (window as unknown as { __shift: number }).__shift)).toBeLessThan(0.05);
});

for (const path of ["results", "compare/marie-curie"]) {
  test(`someone else's link explains itself without moving the page (${path})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => {
      (window as unknown as { __shift: number }).__shift = 0;
      new PerformanceObserver((l) => {
        for (const e of l.getEntries() as (PerformanceEntry & { value: number })[]) (window as unknown as { __shift: number }).__shift += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(`/en-US/${path}?r=${TOKEN}`, { waitUntil: "networkidle" });
    await expect(page.locator(".tgi-shared-notice")).toBeVisible();
    expect(await page.evaluate(() => (window as unknown as { __shift: number }).__shift)).toBeLessThan(0.05);
  });
}
