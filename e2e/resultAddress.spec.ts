import { expect, test } from "@playwright/test";

/** Results and Compare carry the answers in their address, so they must not repeat it to anyone. */
const TOKEN = "quiz_v2.b243a33b346b7c411734b73347b14cc77a4542b1713b1a6467a2355733353415";

for (const path of ["results", "compare/marie-curie"]) {
  test(`no request made from /${path} names the address it came from`, async ({ page }) => {
    const leaks: string[] = [];
    let after = false;
    const checks: Promise<void>[] = [];
    page.on("request", (r) => {
      checks.push(
        r.allHeaders().then((h) => {
          if (h["referer"]?.includes("quiz_v2")) leaks.push(`${r.resourceType()} ${new URL(r.url()).pathname}${after ? " (after leaving)" : ""}`);
        }, () => undefined),
      );
    });
    const response = await page.goto(`/en-US/${path}?r=${TOKEN}`, { waitUntil: "networkidle" });
    expect(response!.headers()["referrer-policy"]).toBe("strict-origin");
    after = true;
    await page.locator('main a[href="/en-US/quiz"]').first().click();
    await page.waitForURL("**/quiz");
    await page.waitForLoadState("networkidle");
    await Promise.all(checks);
    expect(leaks).toEqual([]);
  });
}
