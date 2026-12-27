import { expect, test, type Page, type Request } from "@playwright/test";

/**
 * Results and Compare carry the answers in their address. Nothing else may
 * repeat them: not the Referer header, not another header, not another address,
 * not a stored copy of the page.
 */
const TOKEN = "quiz_v2.b243a33b346b7c411734b73347b14cc77a4542b1713b1a6467a2355733353415";

/** Records every request that names a result anywhere but in the address of Results or Compare. */
function watch(page: Page) {
  const leaks: string[] = [];
  const checks: Promise<void>[] = [];
  page.on("request", (r: Request) => {
    const url = new URL(r.url());
    const where = `${r.method()} ${r.resourceType()} ${url.host}${url.pathname}`;
    const own = url.origin === new URL(page.url() === "about:blank" ? r.url() : page.url()).origin;
    if (r.url().includes("quiz_v2") && !(own && /^\/[a-z]{2}-[A-Z]{2}\/(results|compare\/[^/]+)$/.test(url.pathname))) leaks.push(`address: ${where}`);
    if (r.postData()?.includes("quiz_v2")) leaks.push(`body: ${where}`);
    checks.push(
      r.allHeaders().then(
        (h) => {
          for (const [name, value] of Object.entries(h)) {
            // ":path" is HTTP/2's own copy of the address.
            if (!name.startsWith(":") && decodeURIComponent(value.replace(/%(?![0-9a-f]{2})/gi, "")).includes("quiz_v2")) leaks.push(`${name}: ${where}`);
          }
        },
        () => undefined,
      ),
    );
  });
  return async () => {
    await page.waitForLoadState("networkidle");
    await Promise.all(checks);
    return [...new Set(leaks)];
  };
}

/** Finishes the quiz by clicking, which opens Results without a new document. */
async function finishQuiz(page: Page): Promise<void> {
  await page.goto("/en-US/quiz", { waitUntil: "networkidle" });
  await page.locator("main button.tgi-button").last().click();
  const progress = page.locator(".tgi-quiz-progress__labels span").first();
  for (let i = 0; i < 64 && !page.url().includes("/results"); i++) {
    const before = await progress.innerText();
    const groups = page.locator("main fieldset");
    for (let g = 0; g < (await groups.count()); g++) await groups.nth(g).locator("input").nth(1).check({ force: true });
    await page.locator("main button").last().click();
    await page.waitForFunction(
      (b) => location.pathname.endsWith("/results") || document.querySelector<HTMLElement>(".tgi-quiz-progress__labels span")?.innerText !== b,
      before,
    );
  }
  await expect(page.locator("main .tgi-match").first()).toBeVisible();
}

for (const path of ["results", "compare/marie-curie"]) {
  test(`no request made from /${path} names the address it came from`, async ({ page }) => {
    const leaks = watch(page);
    const response = await page.goto(`/en-US/${path}?r=${TOKEN}`, { waitUntil: "networkidle" });
    expect(response!.headers()["referrer-policy"]).toBe("strict-origin");
    await page.locator('main a[href="/en-US/quiz"]').first().click();
    await page.waitForURL("**/quiz");
    expect(await leaks()).toEqual([]);
  });
}

test("the same holds for a result reached by finishing the quiz", async ({ page }) => {
  test.setTimeout(90_000);
  const leaks = watch(page);
  await finishQuiz(page);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForLoadState("networkidle");
  await page.locator('main a[href*="/compare/"]').first().click();
  await page.waitForURL("**/compare/**");
  await page.goBack();
  await page.waitForURL("**/results?**");
  await page.locator('main a[href="/en-US/people"].tgi-button').first().click();
  await page.waitForURL("**/people");
  expect(await leaks()).toEqual([]);
});

test("every page sends the rule, since any page can lead to a result without a new document", async ({ request }) => {
  for (const path of ["/en-US", "/ko-KR/quiz", "/en-US/people/marie-curie", "/en-US/grow", "/en-US/deep-inside/mine", "/en-US/account", "/en-US/no-such-page"]) {
    expect((await request.get(path)).headers()["referrer-policy"], path).toBe("strict-origin");
  }
});

test("no browser or network cache keeps a page with a result in its address", async ({ page, request }) => {
  for (const path of ["results", "compare/marie-curie"]) {
    for (const headers of [{}, { rsc: "1" }] as Record<string, string>[]) {
      const response = await request.get(`/en-US/${path}?r=${TOKEN}`, { headers });
      expect(response.headers()["cache-control"], path).toContain("no-store");
    }
  }
  await page.goto(`/en-US/results?r=${TOKEN}`, { waitUntil: "networkidle" });
  expect(await page.evaluate(async () => [(await caches.keys()).length, (await navigator.serviceWorker.getRegistrations()).length])).toEqual([0, 0]);
  // Search engines and link previews get no copy of the address either.
  expect(await page.locator("head").innerHTML()).not.toContain("quiz_v2");
});
