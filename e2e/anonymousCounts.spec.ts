import { expect, test, type BrowserContext, type Page } from "@playwright/test";

/**
 * What the browser sends for anonymous counts, on a page that believes it is
 * the live site: the host name is mapped to the local server, and every request
 * to the endpoint is caught here, so nothing is stored.
 */
test.use({ launchOptions: { args: ["--host-resolver-rules=MAP thegreatinside.com 127.0.0.1"] } });

const FRIENDS = "quiz_v2.a444a44a444a4a444444a44444a44aa44a4444a4444a4a4444a4444444444444";

interface Sent {
  body: string;
  headers: Record<string, string>;
}

async function live(context: BrowserContext, baseURL: string, signals: { gpc?: boolean; dnt?: boolean } = {}) {
  const sent: Sent[] = [];
  await context.addInitScript((s) => {
    Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false });
    if (s.gpc) Object.defineProperty(Navigator.prototype, "globalPrivacyControl", { get: () => true });
    if (s.dnt) Object.defineProperty(Navigator.prototype, "doNotTrack", { get: () => "1" });
  }, signals);
  await context.route("**/api/count", async (route) => {
    const request = route.request();
    sent.push({ body: request.postData() ?? "", headers: await request.allHeaders() });
    await route.fulfill({ status: 204 });
  });
  return {
    sent,
    origin: `http://thegreatinside.com:${new URL(baseURL).port}`,
    events: () => sent.map((s) => (JSON.parse(s.body) as { event: string }).event),
  };
}

async function finishQuiz(page: Page): Promise<string> {
  await page.locator("main button.tgi-button").last().click();
  const progress = page.locator(".tgi-quiz-progress__labels span").first();
  for (let i = 0; i < 64; i++) {
    const before = await progress.innerText();
    const groups = page.locator("main fieldset");
    for (let g = 0; g < (await groups.count()); g++) await groups.nth(g).locator("input").nth(1).check({ force: true });
    await page.locator("main button").last().click();
    await page.waitForFunction(
      (b) =>
        location.pathname.endsWith("/results") ||
        document.querySelector<HTMLElement>(".tgi-quiz-progress__labels span")?.innerText !== b,
      before,
    );
    if (new URL(page.url()).pathname.endsWith("/results")) break;
  }
  await expect(page.locator("main .tgi-match").first()).toBeVisible();
  return new URL(page.url()).searchParams.get("r")!;
}

test("a whole visit sends only action, language and screen, each step once", async ({ context, page, baseURL }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 375, height: 812 });
  const { sent, origin, events } = await live(context, baseURL!);

  await page.goto(`${origin}/ko-KR`);
  await page.locator("a.tgi-landing-cta-primary").click();
  await page.waitForURL("**/quiz");
  await page.waitForLoadState("load");
  const token = await finishQuiz(page);
  await page.locator("details:has(#explore) > summary").click();
  await page.locator("#explore input[type=radio]").nth(2).check({ force: true });
  await page.locator("#explore input[type=radio]").nth(1).check({ force: true });
  await page.locator(".tgi-share button").first().click();
  await page.locator('main a[href*="/compare/"]').first().click();
  await page.waitForURL("**/compare/**");
  await page.waitForLoadState("load");
  await page.locator(".tgi-share button").first().click();

  await expect
    .poll(events)
    .toEqual([
      "visit_home",
      "quiz_opened",
      "quiz_started",
      "quiz_section_2",
      "quiz_section_3",
      "quiz_section_4",
      "quiz_section_5",
      "quiz_section_6",
      "quiz_finished",
      "result_explorer_used",
      "share_result",
      "result_compare_opened",
      "share_comparison",
    ]);
  for (const { body, headers } of sent) {
    expect(Object.keys(JSON.parse(body) as object).sort()).toEqual(["event", "locale", "screen"]);
    expect(JSON.parse(body)).toMatchObject({ locale: "ko-KR", screen: "phone" });
    // The answers are in the page address on Results and Compare.
    expect(headers.referer).toBeUndefined();
    expect(headers.cookie).toBeUndefined();
    expect(JSON.stringify({ body, headers })).not.toContain(token.slice(8, 30));
  }
});

test("leaving in section 3 and coming back does not count a section twice", async ({ context, page, baseURL }) => {
  const { origin, events } = await live(context, baseURL!);
  await page.goto(`${origin}/en-US/quiz`);
  await page.locator("main button.tgi-button").last().click();
  const label = page.locator(".tgi-quiz-progress__labels span").last();
  const answerAndNext = async () => {
    const before = await page.locator(".tgi-quiz-questions").getAttribute("aria-label");
    const groups = page.locator("main fieldset");
    for (let g = 0; g < (await groups.count()); g++) await groups.nth(g).locator("input").nth(1).check({ force: true });
    await page.locator("main button").last().click();
    await expect(page.locator(".tgi-quiz-questions")).not.toHaveAttribute("aria-label", before!);
  };
  while (!(await label.innerText()).startsWith("Section 3")) await answerAndNext();
  await answerAndNext();

  await page.reload();
  await page.locator("main button").first().click();
  // Back and forth inside section 3, then across its start.
  await page.getByRole("button", { name: "Back" }).click();
  await page.locator("main button").last().click();
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(label).toHaveText(/^Section 2/);
  await page.locator("main button").last().click();
  await expect(label).toHaveText(/^Section 3/);
  await expect
    .poll(events)
    .toEqual(["visit_other", "quiz_opened", "quiz_started", "quiz_section_2", "quiz_section_3", "quiz_resumed"]);
});

test("a picture, a theme and the visitor's own report count once each, and say nothing more", async ({ context, page, baseURL }) => {
  test.setTimeout(60_000);
  await page.addInitScript(() => (window.print = () => undefined));
  const { sent, origin, events } = await live(context, baseURL!);
  await page.goto(`${origin}/en-US/results?r=${FRIENDS}`);
  for (let i = 0; i < 2; i++) {
    await page.locator(".tgi-card-open").click();
    await expect(page.locator(".tgi-card-dialog__preview img")).toBeVisible({ timeout: 15_000 });
    await Promise.all([page.waitForEvent("download"), page.locator("a.tgi-card-keep").click()]);
    await page.keyboard.press("Escape");
    await expect(page.locator(".tgi-card-dialog")).toBeHidden();
  }
  await page.locator("main details:has(a[href*='/grow/'])").first().locator("> summary").click();
  await page.locator("main details[open] a[href*='/grow/']").first().click();
  await page.waitForURL("**/grow/*");
  const theme = new URL(page.url()).pathname.split("/").pop()!;
  await expect.poll(events).toContain("growth_theme_opened");
  await page.reload();
  await page.goto(`${origin}/en-US/deep-inside/mine`, { referer: `${origin}/en-US` });
  await expect(page.locator("main .tgi-chapter")).toHaveCount(10, { timeout: 15_000 });
  await expect.poll(events).toContain("deep_report_opened");
  await page.locator(".tgi-report-print").click();
  await expect.poll(events).toContain("deep_report_printed");
  await page.reload();
  await expect(page.locator("main .tgi-chapter")).toHaveCount(10, { timeout: 15_000 });
  // The sample is not the visitor's own report.
  await page.goto(`${origin}/en-US/deep-inside`, { referer: `${origin}/en-US` });
  await page.locator(".tgi-report-print").click();
  await page.waitForTimeout(500);

  expect(events()).toEqual([
    "visit_shared_result",
    "card_opened",
    "card_saved",
    "growth_theme_opened",
    "deep_report_opened",
    "deep_report_printed",
  ]);
  for (const { body, headers } of sent) {
    expect(Object.keys(JSON.parse(body) as object).sort()).toEqual(["event", "locale", "screen"]);
    expect(headers.referer).toBeUndefined();
    expect(headers.cookie).toBeUndefined();
    const all = JSON.stringify({ body, headers });
    expect(all).not.toContain(FRIENDS.slice(8, 30));
    expect(all).not.toContain(theme);
  }
});

test("a friend's link, then a return visit", async ({ context, page, baseURL }) => {
  const { origin, events } = await live(context, baseURL!);
  await page.goto(`${origin}/en-US/results?r=${FRIENDS}`);
  await page.locator(".tgi-shared-notice a").click();
  await page.waitForURL("**/quiz");
  await expect.poll(events).toEqual(["visit_shared_result", "shared_quiz_opened", "quiz_opened"]);

  // A new tab with no referrer is a new visit by a browser that holds a result.
  const again = await context.newPage();
  await again.goto(`${origin}/en-US`);
  await expect.poll(events).toEqual([
    "visit_shared_result",
    "shared_quiz_opened",
    "quiz_opened",
    "visit_home",
    "visit_returning",
  ]);
});

for (const [name, signals] of [
  ["Global Privacy Control", { gpc: true }],
  ["Do Not Track", { dnt: true }],
] as const) {
  test(`nothing is sent with ${name}`, async ({ context, page, baseURL }) => {
    const { origin, sent } = await live(context, baseURL!, signals);
    await page.goto(`${origin}/en-US/quiz`);
    await page.locator("main button.tgi-button").last().click();
    await expect(page.locator(".tgi-quiz-questions")).toBeVisible();
    await page.goto(`${origin}/en-US/results?r=${FRIENDS}`);
    await page.locator(".tgi-share button").first().click();
    await page.locator(".tgi-card-open").click();
    await page.goto(`${origin}/en-US/grow/curiosity`);
    await page.goto(`${origin}/en-US/deep-inside/mine`);
    await expect(page.locator("main .tgi-chapter")).toHaveCount(10, { timeout: 15_000 });
    await page.waitForTimeout(500);
    expect(sent).toEqual([]);
  });
}

test("nothing is sent from anywhere but the live site", async ({ context, page, baseURL }) => {
  const { sent } = await live(context, baseURL!);
  await page.goto("/en-US/quiz");
  await page.locator("main button.tgi-button").last().click();
  await page.waitForTimeout(500);
  expect(sent).toEqual([]);
});

test("the endpoint refuses anything outside the list", async ({ request }) => {
  const post = (data: unknown) => request.post("/api/count", { data: data as object }).then((r) => r.status());
  expect(await post({ event: "quiz_started", locale: "en-US", screen: "phone" })).toBe(204);
  expect(await post({ event: "quiz_started", locale: "en-US", screen: "phone", id: 1 })).toBe(400);
  expect(await post({ event: "anything", locale: "en-US", screen: "phone" })).toBe(400);
  expect((await request.get("/api/count")).status()).toBe(405);
});
