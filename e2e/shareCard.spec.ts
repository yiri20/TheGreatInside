import { readFileSync } from "node:fs";
import { test, expect, type Page } from "@playwright/test";
import { assertNoHorizontalOverflow, captureConsole } from "./utils/visualChecks";

/** Made-up answers from `simulateResponses`, never a real visitor's. */
const CURIE = "quiz_v2.a442b54b424b4b344537b44467a47cc35b4444b4255a6b3445b4355345656453";
const BUFFETT = "quiz_v2.a445c64a445b4a353336a32341a44ca62a4255a3533b3b5254c4543434333735";

const T = {
  "en-US": { open: "Save as an image", save: "Save the image", share: "Share the image", copy: "Copy link to the public page", close: "Close", story: "Story (9:16)", words: "Words only", pct: "Show the match percentage" },
  "ko-KR": { open: "이미지로 저장", save: "이미지 저장", share: "이미지 공유", copy: "공개 페이지 링크 복사", close: "닫기", story: "스토리 (9:16)", words: "글만", pct: "일치도 표시" },
} as const;
type Loc = keyof typeof T;

const picture = (page: Page) => page.locator(".tgi-card-dialog__preview img");

async function openCard(page: Page, locale: Loc, token = CURIE) {
  await page.goto(`/${locale}/results?r=${token}`);
  await page.getByRole("button", { name: T[locale].open }).click();
  await expect(picture(page)).toBeVisible();
}

const naturalSize = (page: Page) => picture(page).evaluate((i: HTMLImageElement) => [i.naturalWidth, i.naturalHeight]);

for (const locale of ["en-US", "ko-KR"] as const) {
  const words = T[locale];

  test(`saves a 4:5 and a 9:16 picture under a name that says nothing (${locale})`, async ({ page }) => {
    const seen = captureConsole(page);
    await openCard(page, locale);
    expect(await naturalSize(page)).toEqual([1080, 1350]);
    for (const [format, size] of [["post", [1080, 1350]], ["story", [1080, 1920]]] as const) {
      if (format === "story") {
        await page.getByLabel(words.story).check();
        await expect.poll(() => naturalSize(page).catch(() => [])).toEqual(size);
      }
      const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: words.save }).click()]);
      expect(download.suggestedFilename()).toBe(`the-great-inside-${format}.png`);
      const bytes = readFileSync(await download.path());
      expect(bytes.subarray(1, 4).toString()).toBe("PNG");
      expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([...size]);
      // No text or location blocks, and no trace of the answers.
      for (const hidden of ["quiz_v2", "tEXt", "iTXt", "zTXt", "eXIf", CURIE.slice(8)]) expect(bytes.includes(hidden)).toBe(false);
    }
    expect(seen.errors).toEqual([]);
  });

  test(`hands the phone a picture and the public page, never the result (${locale})`, async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "canShare", { configurable: true, value: () => true });
      Object.defineProperty(navigator, "share", {
        configurable: true,
        value: (d: ShareData) => {
          (window as unknown as { __shared: unknown }).__shared = { url: d.url, title: d.title, text: d.text, files: d.files?.map((f) => [f.name, f.type]) };
          return Promise.resolve();
        },
      });
    });
    await openCard(page, locale);
    await page.getByRole("button", { name: words.share }).click();
    const shared = await page.evaluate(() => (window as unknown as { __shared: { url: string; files: string[][] } }).__shared);
    expect(shared.files).toEqual([["the-great-inside-post.png", "image/png"]]);
    expect(shared.url).toMatch(new RegExp(`/${locale}/people/marie-curie$`));
    expect(JSON.stringify(shared)).not.toContain("quiz_v2");
    // Saving stays available next to it.
    await expect(page.getByRole("link", { name: words.save })).toBeVisible();
  });

  test(`offers saving and a link when files cannot be shared (${locale})`, async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: (s: string) => ((window as unknown as { __copied: string }).__copied = s, Promise.resolve()) },
      });
    });
    await openCard(page, locale);
    await expect(page.getByRole("button", { name: words.share })).toHaveCount(0);
    await expect(page.getByRole("link", { name: words.save })).toBeVisible();
    await page.getByRole("button", { name: words.copy }).click();
    expect(await page.evaluate(() => (window as unknown as { __copied: string }).__copied)).toMatch(new RegExp(`/${locale}/people/marie-curie$`));
  });

  test(`fits a 320 px phone and closes back to its button (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await openCard(page, locale);
    await assertNoHorizontalOverflow(page);
    const box = await page.locator(".tgi-card-dialog").evaluate((d) => [d.scrollWidth, d.clientWidth]);
    expect(box[0]).toBeLessThanOrEqual(box[1]!);
    await page.keyboard.press("Escape");
    await expect(page.locator(".tgi-card-dialog")).not.toBeVisible();
    await expect(page.getByRole("button", { name: words.open })).toBeFocused();
  });
}

test("making a picture sends nothing about the result anywhere", async ({ page }) => {
  await page.goto(`/en-US/results?r=${CURIE}`, { waitUntil: "networkidle" });
  const sent: string[] = [];
  page.on("request", (r) => {
    if (!r.url().startsWith("blob:")) sent.push(`${r.method()} ${r.url()} ${r.postData() ?? ""}`);
  });
  await page.getByRole("button", { name: T["en-US"].open }).click();
  await expect(picture(page)).toBeVisible();
  await page.getByLabel(T["en-US"].story).check();
  await expect.poll(() => naturalSize(page).catch(() => [])).toEqual([1080, 1920]);
  await page.waitForTimeout(300);
  for (const s of sent) {
    expect(s).toMatch(/^GET /);
    expect(s).toMatch(/\/(portraits|_next\/static)\//);
    expect(s).not.toContain("quiz_v2");
  }
});

test("a living person's card has words only", async ({ page }) => {
  await openCard(page, "en-US", BUFFETT);
  await expect(page.getByLabel(T["en-US"].words)).toHaveCount(0);
  await expect(picture(page)).toHaveAttribute("alt", /Warren Buffett/);
});

test("the match percentage can be left off, and the picture's description follows", async ({ page }) => {
  await openCard(page, "en-US");
  await expect(picture(page)).toHaveAttribute("alt", /% profile match/);
  await page.getByLabel(T["en-US"].pct).uncheck();
  await expect(picture(page)).not.toHaveAttribute("alt", /%/);
});

test("still offers words when the portrait cannot load", async ({ page }) => {
  await page.route("**/portraits/**", (r) => r.abort());
  await openCard(page, "en-US");
  expect(await naturalSize(page)).toEqual([1080, 1350]);
});
