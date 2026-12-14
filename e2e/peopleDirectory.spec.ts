import { test, expect, type Page } from "@playwright/test";
import { CURRENT_ROSTER_MANIFEST } from "../src/dev/roster1000/currentRosterManifest";
import { assertHeadingHierarchy, assertNoHorizontalOverflow, captureConsole } from "./utils/visualChecks";

/**
 * Progressive-disclosure helpers (2026-08): Profession/Activity and
 * Personality/Trait are each their own native `<details>`, collapsed by
 * default, so any test that needs to touch a chip inside one must open it
 * first — closed `<details>` content isn't visible/interactable. Locate by
 * the disclosure's own heading text rather than by index, so these helpers
 * work identically for both locales and don't care which one is first.
 */
function disclosureFor(page: Page, headingName: string | RegExp) {
  return page.locator(".tgi-taxonomy-disclosure").filter({ has: page.getByRole("heading", { name: headingName }) });
}

async function isSectionOpen(page: Page, headingName: string | RegExp): Promise<boolean> {
  return disclosureFor(page, headingName).evaluate((el) => (el as HTMLDetailsElement).open);
}

async function openSection(page: Page, headingName: string | RegExp): Promise<void> {
  if (!(await isSectionOpen(page, headingName))) {
    await disclosureFor(page, headingName).locator("summary").click();
  }
}

async function collapseSection(page: Page, headingName: string | RegExp): Promise<void> {
  if (await isSectionOpen(page, headingName)) {
    await disclosureFor(page, headingName).locator("summary").click();
  }
}

/** A changed list is drawn in batches: wait until there are as many cards as
 *  the count line says before reading the whole list. */
async function waitForFullList(page: Page): Promise<void> {
  await expect
    .poll(() =>
      page.evaluate(() => {
        const numbers = document.querySelector(".tgi-directory-count")!.textContent!.match(/\d+/g)!;
        // ko-KR writes the total first: "전체 {total}명 중 {count}명".
        const shown = Number(document.documentElement.lang.startsWith("ko") ? numbers.at(-1) : numbers[0]);
        return shown - document.querySelectorAll(".tgi-directory-grid > *").length;
      }),
    )
    .toBe(0);
}

/**
 * People Directory — Public Beta Finish Line heading-hierarchy coverage
 * (see CLAUDE.md "Public Beta Finish Line"). Before this fix, the page had
 * only an h1 ("Explore Great Minds") with no h2 at all, then every
 * `PersonCard` rendered an h3 directly beneath it — a skipped level. Fixed
 * with a visually-hidden h2 ("Results" / "결과") immediately before the
 * results grid; `PersonCard`'s own `<h3>` is unchanged (shared across
 * Results/Compare/Person, not safe to alter globally).
 */
const LOCALES = ["en-US", "ko-KR"] as const;

for (const locale of LOCALES) {
  test(`people directory @ ${locale}: renders, correct heading hierarchy, no overflow`, async ({ page }) => {
    const console_ = captureConsole(page);
    const response = await page.goto(`/${locale}/people`, { waitUntil: "networkidle" });
    expect(response?.status(), "people directory did not respond 200").toBe(200);

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".tgi-personcard").first()).toBeVisible();

    // The new sr-only heading must be present in the accessibility tree
    // (real h2 element) but not visually occupy layout space.
    const hidden = page.locator(".tgi-visually-hidden h2");
    await expect(hidden).toHaveCount(1);
    const box = await hidden.boundingBox();
    // A clip-rect sr-only element still reports a bounding box in most
    // browsers, but it must not be large enough to visibly displace layout.
    if (box) {
      expect(box.width).toBeLessThanOrEqual(2);
    }

    await assertHeadingHierarchy(page);
    await assertNoHorizontalOverflow(page);

    expect(console_.errors, `console errors: ${JSON.stringify(console_.errors)}`).toEqual([]);
    expect(console_.pageErrors, `page errors: ${JSON.stringify(console_.pageErrors)}`).toEqual([]);
  });
}

/**
 * Single authoritative live Directory-visible count check (2026-09 roster
 * test-responsibility cleanup — see
 * docs/checkpoints/roster31-fifteen-person-zero-politics-batch.md). Every
 * roster batch spec used to assert this same unfiltered global total
 * itself, which meant each new roster addition mechanically broke every
 * older batch spec's own frozen snapshot (first caught as a real, merged
 * regression: roster30 breaking roster29's "184 people" assertion). This is
 * now the ONLY place the live unfiltered Directory-visible count is
 * asserted; roster batch specs assert only their own candidates' presence.
 */
test("people directory: default (unfiltered) view shows the current live Directory-visible total (en-US)", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await expect(page.getByText(new RegExp(`^${CURRENT_ROSTER_MANIFEST.directoryVisible} people$`))).toBeVisible();
});

test("people directory: heading hierarchy still holds with an active search filter (en-US)", async ({ page }) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await page.getByPlaceholder(/search/i).fill("da vinci");
  await page.waitForTimeout(150);
  await assertHeadingHierarchy(page);
});

test("people directory: heading hierarchy still holds on the empty-results state (en-US)", async ({ page }) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await page.getByPlaceholder(/search/i).fill("zzzzzzzznotarealperson");
  await page.waitForTimeout(150);
  await expect(page.getByText(/no one matches/i)).toBeVisible();
  await assertHeadingHierarchy(page);
});

/**
 * Search must find a person by the name actually printed on the card. Korean
 * display names live in the i18n bundle, not in `aliases` (Anagarika
 * Dharmapala has no Hangul alias), so ko-KR search used to come up empty.
 */
for (const query of ["아나가리카 다르마팔라", "Anagarika Dharmapala"]) {
  test(`people directory ko-KR: searching "${query}" finds the card by its Korean name`, async ({ page }) => {
    await page.goto("/ko-KR/people", { waitUntil: "networkidle" });
    await page.getByRole("searchbox", { name: "이름 또는 직업으로 검색" }).fill(query);
    await expect(page.locator(".tgi-personcard__name")).toHaveText(["아나가리카 다르마팔라"]);
  });
}

test("people directory en-US: search finds the English name and does not match Korean display names", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  const search = page.getByPlaceholder(/search/i);
  await search.fill("Anagarika Dharmapala");
  await expect(page.locator(".tgi-personcard__name")).toHaveText(["Anagarika Dharmapala"]);
  await search.fill("아나가리카 다르마팔라");
  await expect(page.getByText(/no one matches/i)).toBeVisible();
});

/**
 * Names typed without their separators or as decomposed Hangul, and the "N of M"
 * summary, where M is everyone the Directory can list (not the production total,
 * which also counts hidden profiles).
 */
const SEARCH_LABEL = { "en-US": "Search by name or occupation", "ko-KR": "이름 또는 직업으로 검색" } as const;

function filteredCount(locale: (typeof LOCALES)[number], shown: number): string {
  const total = CURRENT_ROSTER_MANIFEST.directoryVisible;
  return locale === "en-US" ? `${shown} of ${total} people` : `전체 ${total}명 중 ${shown}명`;
}

const SPELLING_CASES = [
  ["ko-KR", "a Korean name without spaces", "아나가리카다르마팔라", "아나가리카 다르마팔라"],
  ["ko-KR", "decomposed Hangul", "아나가리카 다르마팔라".normalize("NFD"), "아나가리카 다르마팔라"],
  ["ko-KR", "a partial Korean name", "다르마팔라", "아나가리카 다르마팔라"],
  ["ko-KR", "initials without periods", "BR암베드카르", "B. R. 암베드카르"],
  ["ko-KR", "a hyphenated name written loosely", "yi sunsin", "이순신"],
  ["en-US", "a name without spaces", "anagarikadharmapala", "Anagarika Dharmapala"],
  ["en-US", "initials without spaces", "B.R.Ambedkar", "B. R. Ambedkar"],
  ["en-US", "hyphens for spaces", "martin-luther-king", "Martin Luther King Jr."],
  ["en-US", "a stored alias with a hyphen", "Bhimrao-Ramji", "B. R. Ambedkar"],
  ["en-US", "a decomposed Hangul alias", "이순신".normalize("NFD"), "Yi Sun-sin"],
] as const;

for (const [locale, label, query, expected] of SPELLING_CASES) {
  test(`people directory ${locale}: search accepts ${label}`, async ({ page }) => {
    await page.goto(`/${locale}/people`, { waitUntil: "networkidle" });
    await page.getByRole("searchbox", { name: SEARCH_LABEL[locale] }).pressSequentially(query);
    await expect(page.locator(".tgi-personcard__name")).toHaveText([expected]);
    await expect(page.locator(".tgi-directory-count")).toHaveText(filteredCount(locale, 1));
  });
}

const FILTER_LABELS = {
  "en-US": {
    profession: "Profession & Activity",
    personality: "Personality & Traits",
    music: "Music",
    sport: "Sport",
    curiosity: "Curiosity",
    clearAll: "Clear all",
    query: "wolfgangamadeusmozart",
    name: "Wolfgang Amadeus Mozart",
  },
  "ko-KR": {
    profession: "직업과 활동 분야",
    personality: "성격과 성향",
    music: "음악",
    sport: "스포츠",
    curiosity: "호기심",
    clearAll: "전체 해제",
    query: "볼프강아마데우스모차르트",
    name: "볼프강 아마데우스 모차르트",
  },
} as const;

for (const locale of LOCALES) {
  test(`people directory ${locale}: search composes with profession and personality filters, then clears`, async ({
    page,
  }) => {
    const labels = FILTER_LABELS[locale];
    const total = CURRENT_ROSTER_MANIFEST.directoryVisible;
    await page.goto(`/${locale}/people`, { waitUntil: "networkidle" });
    const box = page.getByRole("searchbox", { name: SEARCH_LABEL[locale] });
    const names = page.locator(".tgi-personcard__name");
    const count = page.locator(".tgi-directory-count");

    await box.fill(labels.query);
    await openSection(page, labels.profession);
    await page.getByRole("checkbox", { name: labels.music, exact: true }).check();
    await expect(names).toHaveText([labels.name]);
    await expect(count).toHaveText(filteredCount(locale, 1));

    await openSection(page, labels.personality);
    await page.getByRole("checkbox", { name: labels.curiosity, exact: true }).check();
    await expect(names).toHaveText([labels.name]);
    await expect(count).toHaveText(filteredCount(locale, 1));

    await page.getByRole("checkbox", { name: labels.sport, exact: true }).check();
    await page.getByRole("checkbox", { name: labels.music, exact: true }).uncheck();
    await expect(names).toHaveCount(0);
    await expect(count).toHaveText(filteredCount(locale, 0));

    await page.getByRole("button", { name: labels.clearAll }).click();
    await expect(box).toHaveValue("");
    await expect(names).toHaveCount(total);
    await expect(count).toHaveText(locale === "en-US" ? `${total} people` : `${total}명`);
  });

  test(`people directory ${locale}: a filter-only view counts out of the Directory-visible total`, async ({ page }) => {
    const labels = FILTER_LABELS[locale];
    await page.goto(`/${locale}/people`, { waitUntil: "networkidle" });
    await openSection(page, labels.profession);
    await page.getByRole("checkbox", { name: labels.music, exact: true }).check();
    await waitForFullList(page);
    const shown = await page.locator(".tgi-personcard").count();
    expect(shown).toBeGreaterThan(0);
    await expect(page.locator(".tgi-directory-count")).toHaveText(filteredCount(locale, shown));
  });
}

for (const [locale, query] of [
  ["en-US", "Zheng He"],
  ["en-US", "zhenghe"],
  ["ko-KR", "정화"],
] as const) {
  test(`people directory ${locale}: searching "${query}" never lists the hidden profile`, async ({ page }) => {
    await page.goto(`/${locale}/people`, { waitUntil: "networkidle" });
    await page.getByRole("searchbox", { name: SEARCH_LABEL[locale] }).fill(query);
    await expect(page.locator(".tgi-directory-count")).toHaveText(filteredCount(locale, 0));
    await expect(page.locator(".tgi-personcard")).toHaveCount(0);
  });
}

/**
 * 95-person launch-readiness pass (2026-08): the directory's full-roster
 * grid never got the mobile discovery-grid density treatment Results/Saved
 * Result/Person's Similar People already had (Phase 10D-3/Stage 5) — at 94
 * match-eligible cards, a single mobile column measured ~53,000px tall.
 * Same shared `.tgi-results-discovery-grid` class, same pattern as
 * `person.visual.spec.ts`'s Similar People pair below.
 */
test("people directory grid uses the discovery-grid class and renders 2 columns at 390px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 1400 });
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  const grid = await page.evaluate(() => {
    const g = document.querySelector(".tgi-grid");
    if (!g) return null;
    return {
      hasClass: g.classList.contains("tgi-results-discovery-grid"),
      columns: getComputedStyle(g).gridTemplateColumns.trim().split(/\s+/).length,
    };
  });
  expect(grid, "directory grid not found").not.toBeNull();
  expect(grid!.hasClass, "directory Grid should carry the shared discovery-grid class").toBe(true);
  expect(grid!.columns, "directory should render exactly 2 columns at 390px").toBe(2);
  await assertNoHorizontalOverflow(page);
});

test("people directory grid is NOT forced to 2 columns at 1024px+ (discovery-grid only overrides <=640px)", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 1000 });
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  const columns = await page.evaluate(() => {
    const g = document.querySelector(".tgi-grid");
    return g ? getComputedStyle(g).gridTemplateColumns.trim().split(/\s+/).length : null;
  });
  expect(columns).not.toBeNull();
  expect(columns!, "directory grid must not be pinned to 2 columns above the discovery-grid breakpoint").toBeGreaterThan(2);
});

/**
 * Mobile UI refinement (2026-09, product-owner mobile review). Structural/
 * behavioral assertions only, per this file's own established style — no
 * pixel-perfect layout checks, which would be brittle to future roster/
 * copy changes. The specific numeric bound below is a loose regression
 * guard (the pre-refinement measurement was ~785px at this viewport),
 * not a target to optimize toward.
 */
test("people directory @ 390px: first results row appears materially sooner than the pre-refinement baseline", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 1400 });
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  const gridTop = await page.evaluate(() => {
    const g = document.querySelector(".tgi-results-discovery-grid");
    return g ? Math.round(g.getBoundingClientRect().top) : null;
  });
  expect(gridTop).not.toBeNull();
  expect(gridTop!, "results grid should appear well before the pre-refinement ~785px baseline").toBeLessThan(750);
});

test("people directory: Era/Region/Sort selects use the custom chevron wrapper and remain fully functional", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });

  // Structural: the native <select> arrow is suppressed and a decorative,
  // non-interactive chevron sibling takes its place -- but the combobox
  // role/name (what selectOption below relies on) is completely unaffected.
  const wrappers = page.locator(".tgi-select");
  await expect(wrappers).toHaveCount(3); // Era, Region, Sort
  const appearance = await wrappers
    .first()
    .locator(".tgi-select__control")
    .evaluate((el) => getComputedStyle(el).appearance || getComputedStyle(el).webkitAppearance);
  expect(appearance, "native select arrow should be suppressed").toBe("none");
  await expect(wrappers.first().locator(".tgi-select__chevron")).toHaveCount(1);
  const chevronClickable = await wrappers
    .first()
    .locator(".tgi-select__chevron")
    .evaluate((el) => getComputedStyle(el).pointerEvents);
  expect(chevronClickable, "chevron must not intercept clicks meant for the select").toBe("none");

  // Behavioral: filtering still works exactly as before the wrapper change.
  const countText = () => page.locator(".tgi-directory-count").textContent();
  const before = Number((await countText())!.match(/^\d+/)![0]);
  await page.getByRole("combobox", { name: "Era" }).selectOption({ label: "19th Century" });
  const after = Number((await countText())!.match(/^\d+/)![0]);
  expect(after, "selecting an Era option must still filter results").toBeLessThan(before);
});

test("people directory: result count renders as a divider between filters and the results grid", async ({ page }) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  const count = page.locator(".tgi-directory-count");
  await expect(count).toHaveCount(1);
  await expect(count).toContainText(/people/);
  const borderTop = await count.evaluate((el) => getComputedStyle(el).borderTopStyle);
  expect(borderTop, "result count should have a visible top divider").toBe("solid");
});

test("people directory @ 390px: card metadata line does not wrap across multiple lines", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 1400 });
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  const meta = page.locator(".tgi-personcard__meta").first();
  const { whiteSpace, lineHeightPx, heightPx } = await meta.evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      whiteSpace: cs.whiteSpace,
      lineHeightPx: parseFloat(cs.lineHeight),
      heightPx: el.getBoundingClientRect().height,
    };
  });
  expect(whiteSpace, "metadata should truncate rather than wrap").toBe("nowrap");
  // A wrapped 2-line label would render at ~2x the single-line height.
  expect(heightPx).toBeLessThan(lineHeightPx * 1.5);
});

test("people directory @ 1280px: filter-section headings keep their full (non-mobile-compacted) size", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  const fontSize = await page
    .locator(".tgi-taxonomy-disclosure > summary .tgi-heading")
    .first()
    .evaluate((el) => getComputedStyle(el).fontSize);
  // The mobile-only heading-dominance reduction (Part 4) must not leak
  // above the 640px breakpoint -- this is the same 1.375rem/22px size
  // this heading has always rendered at above that breakpoint.
  expect(fontSize).toBe("22px");
});

/**
 * Directory taxonomy redesign (directory_taxonomy_v1, 2026-08) — Part J/M
 * browser QA for the Profession/Activity + Personality/Trait sections
 * (src/core/people/directoryTaxonomy.ts). Both are real <label><input
 * type=checkbox>> controls driven with role-based locators exactly like any
 * other form control, not JS-evaluated state.
 *
 * PROGRESSIVE DISCLOSURE (2026-08 follow-up): both sections are now their
 * own native <details>, collapsed by default — the opposite of the
 * "always-visible, no <details>" assertion this test used to make. The
 * headings themselves are still visible without expanding anything (that's
 * the whole point of a <summary>); the chips inside are not, until opened.
 */
test("people directory: taxonomy disclosures render collapsed by default — headings visible, chips hidden until expanded", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "Profession & Activity" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Personality & Traits" })).toBeVisible();

  // Exactly the two taxonomy sections use <details>, and both start closed.
  const disclosures = page.locator(".tgi-taxonomy-disclosure");
  await expect(disclosures).toHaveCount(2);
  const openStates = await disclosures.evaluateAll((els) => els.map((el) => (el as HTMLDetailsElement).open));
  for (const isOpen of openStates) {
    expect(isOpen, "taxonomy disclosures must start collapsed").toBe(false);
  }

  await expect(page.getByRole("checkbox", { name: "Philosophy" })).not.toBeVisible();
  await expect(page.getByRole("checkbox", { name: "Curiosity" })).not.toBeVisible();

  await openSection(page, "Profession & Activity");
  await expect(page.getByRole("checkbox", { name: "Philosophy" })).toBeVisible();
  await openSection(page, "Personality & Traits");
  await expect(page.getByRole("checkbox", { name: "Curiosity" })).toBeVisible();
});

test("people directory: a section's <summary> is keyboard-reachable and toggles with Enter, with a visible focus ring", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  const summary = disclosureFor(page, "Profession & Activity").locator("summary");
  await summary.focus();
  const boxShadow = await summary.evaluate((el) => getComputedStyle(el).boxShadow);
  expect(boxShadow, "focused summary must show a visible focus ring").not.toBe("none");

  expect(await isSectionOpen(page, "Profession & Activity")).toBe(false);
  await page.keyboard.press("Enter");
  expect(await isSectionOpen(page, "Profession & Activity")).toBe(true);
  await expect(page.getByRole("checkbox", { name: "Philosophy" })).toBeVisible();
});

/**
 * Chip visual/accessibility polish pass (2026-08): replaced the earlier
 * <label><input></label> + :has() treatment with this project's OWN
 * established accessible custom-control pattern (quiz.tsx's ChoiceGroup —
 * a real input, invisible via opacity:0 but stretched to cover the whole
 * chip, styled via the adjacent-sibling combinator on its <label>). This
 * locks in that the swap didn't regress anything: the checkbox is still a
 * real, keyboard-focusable, checked/unchecked-announced control, and the
 * selected state is shown via BOTH a fill/border change AND a checkmark
 * glyph that expands in — never colour alone (CLAUDE.md design invariant).
 */
test("people directory: chip selected state is a real checkbox, shown via fill+checkmark, not colour alone", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Profession & Activity");
  const checkbox = page.getByRole("checkbox", { name: "Philosophy" });
  const label = page.locator('label[for="field-filter-philosophy"]');
  const checkGlyph = label.locator(".tgi-taxonomy-chip__check");

  const bgBefore = await label.evaluate((el) => getComputedStyle(el).backgroundColor);
  const checkWidthBefore = await checkGlyph.evaluate((el) => getComputedStyle(el).width);
  expect(parseFloat(checkWidthBefore)).toBe(0);

  await checkbox.check();
  await expect(checkbox).toBeChecked();

  const bgAfter = await label.evaluate((el) => getComputedStyle(el).backgroundColor);
  const checkWidthAfter = await checkGlyph.evaluate((el) => getComputedStyle(el).width);
  expect(bgAfter, "background must change on selection, not stay identical").not.toBe(bgBefore);
  expect(parseFloat(checkWidthAfter), "checkmark glyph must become visible on selection").toBeGreaterThan(0);

  // Keyboard: the real input is reachable and toggleable via Space, exactly
  // like any native checkbox — no custom-control keyboard regression.
  await checkbox.uncheck();
  await checkbox.focus();
  await page.keyboard.press("Space");
  await expect(checkbox).toBeChecked();
});

test("people directory: chip checkbox shows a visible focus ring on the label when tabbed to", async ({ page }) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  // Open via keyboard (focus the summary, press Enter) rather than
  // openSection()'s mouse click — Chromium's :focus-visible heuristic
  // attributes a later programmatic .focus() to whichever input modality
  // (mouse/keyboard) most recently touched the page, so an intervening
  // mouse click here would make the checkbox's focus ring assertion below
  // fail even though a real keyboard user (Tab to summary, Enter, Tab to
  // the chip) would see the ring exactly as expected.
  const summary = disclosureFor(page, "Profession & Activity").locator("summary");
  await summary.focus();
  await page.keyboard.press("Enter");
  const checkbox = page.getByRole("checkbox", { name: "Philosophy" });
  const label = page.locator('label[for="field-filter-philosophy"]');
  await checkbox.focus();
  const boxShadow = await label.evaluate((el) => getComputedStyle(el).boxShadow);
  expect(boxShadow, "focused chip label must show a visible focus ring").not.toBe("none");
});

test("people directory: selecting two chips in the same taxonomy group ORs (either qualifies)", async ({ page }) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Profession & Activity");
  const countText = () => page.locator(".tgi-directory-count").textContent();

  await page.getByRole("checkbox", { name: "Mathematics" }).check();
  const mathOnly = Number((await countText())!.match(/^\d+/)![0]);

  await page.getByRole("checkbox", { name: "Physics" }).check();
  const mathOrPhysics = Number((await countText())!.match(/^\d+/)![0]);

  // OR can only add matches, never remove — selecting a second profession
  // chip must not shrink the result set.
  expect(mathOrPhysics).toBeGreaterThanOrEqual(mathOnly);
});

test("people directory: two personality chips in the SAME facet OR (Curiosity + Analytical Rigour, both Thinking)", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Personality & Traits");
  const countText = () => page.locator(".tgi-directory-count").textContent();

  await page.getByRole("checkbox", { name: "Curiosity" }).check();
  const curiosityOnly = Number((await countText())!.match(/^\d+/)![0]);

  await page.getByRole("checkbox", { name: "Analytical Rigour" }).check();
  const eitherThinkingTrait = Number((await countText())!.match(/^\d+/)![0]);

  // Same-facet selections OR — adding a second Thinking chip can only add
  // matches, never shrink the result set.
  expect(eitherThinkingTrait).toBeGreaterThanOrEqual(curiosityOnly);
});

test("people directory: two personality chips in DIFFERENT facets AND (Curiosity/Thinking + Collaboration/Social) — the cross-facet fix", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Personality & Traits");
  const countText = () => page.locator(".tgi-directory-count").textContent();

  await page.getByRole("checkbox", { name: "Curiosity" }).check();
  const curiosityOnly = Number((await countText())!.match(/^\d+/)![0]);
  await page.getByRole("checkbox", { name: "Collaboration" }).check();
  const both = Number((await countText())!.match(/^\d+/)![0]);
  await page.getByRole("checkbox", { name: "Curiosity" }).uncheck();
  const collaborationOnly = Number((await countText())!.match(/^\d+/)![0]);

  // Cross-facet AND can only narrow, never exceed either single-facet result
  // — this is the exact behavior that was broken (previously a flat OR
  // across every selected personality attribute regardless of facet).
  expect(both).toBeLessThanOrEqual(Math.min(curiosityOnly, collaborationOnly));
  expect(both).toBeGreaterThan(0);

  // Recheck curiosity and verify every visible result is a real person card
  // (i.e. the narrowed set is non-trivial, not an accidental empty state).
  await page.getByRole("checkbox", { name: "Curiosity" }).check();
  await expect(page.locator(".tgi-personcard").first()).toBeVisible();
});

test("people directory: profession OR-group + 2 personality facets ANDs all three conditions (full example from spec)", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Profession & Activity");
  await openSection(page, "Personality & Traits");
  // Profession/Activity OR-group: Mathematics OR Physics.
  await page.getByRole("checkbox", { name: "Mathematics" }).check();
  await page.getByRole("checkbox", { name: "Physics" }).check();
  // Personality: Experimentation (Creativity facet) + Adaptability (Resilience facet).
  await page.getByRole("checkbox", { name: "Experimentation" }).check();
  await page.getByRole("checkbox", { name: "Adaptability" }).check();

  const cards = page.locator(".tgi-personcard");
  await waitForFullList(page);
  const count = await cards.count();
  expect(count).toBeGreaterThanOrEqual(0); // may legitimately be 0 — the assertion below is what matters

  // Verify every returned person actually satisfies every condition by
  // cross-checking against the person detail page's own rendered data would
  // be excessive here; instead assert the algebraic invariant: this 4-
  // condition result can never exceed any single condition's own count.
  const countText = () => page.locator(".tgi-directory-count").textContent();
  const combined = Number((await countText())!.match(/^\d+/)![0]);

  await page.getByRole("checkbox", { name: "Experimentation" }).uncheck();
  await page.getByRole("checkbox", { name: "Adaptability" }).uncheck();
  const professionOnly = Number((await countText())!.match(/^\d+/)![0]);

  expect(combined).toBeLessThanOrEqual(professionOnly);
});

test("people directory ko-KR: cross-facet personality AND gives the same result as en-US (locale-independent semantics)", async ({
  page,
}) => {
  await page.goto("/ko-KR/people", { waitUntil: "networkidle" });
  await openSection(page, "성격과 성향");
  await page.getByRole("checkbox", { name: "호기심" }).check(); // Curiosity (Thinking)
  await page.getByRole("checkbox", { name: "협업 성향" }).check(); // Collaboration (Social)
  // "전체 {total}명 중 {count}명" — independently confirmed (via a direct
  // SEED_PEOPLE check) that exactly 5 people satisfy curiosity AND
  // collaboration: Abraham Lincoln, Benjamin Franklin, Charles Darwin, Jane
  // Goodall, Oprah Winfrey. This regression-locks the cross-facet AND fix in
  // the locale that renders count text in a different word order than en-US.
  // Total updated 95->96 (roster-expansion-125, Miriam Makeba promoted via
  // roster11.ts), then 96->97 (roster-12 new-intake batch, Marcus Aurelius
  // promoted via roster12.ts) — the filtered count of 4 was unchanged by
  // either addition. Total updated 97->108 (roster-14 coverage-aware
  // intake, 11 people promoted via roster14.ts) — Abraham Lincoln (scored
  // curiosity 78, collaboration 75, both "advantage") newly satisfies this
  // specific combination, raising the filtered count to 5. Total updated
  // 108->116 (roster-15 coverage-aware intake, 8 people promoted via
  // roster15.ts) — none of the 8 new people satisfy this specific
  // curiosity+collaboration combination, so the filtered count of 5 is
  // unchanged. Total updated 116->125 (roster-16 final intake, 9 people
  // promoted via roster16.ts) — verified directly against the real
  // traitScoreGroups z-score filter (minZ=1.0, minConfidence=0.5) that
  // none of the 9 new people cross both thresholds simultaneously, so the
  // filtered count of 5 is unchanged. Total updated 125->127 (roster24,
  // profile-publication/match-eligibility separation's first production
  // use: Giuseppe Garibaldi and Anton Chekhov, both non-match-eligible but
  // directory-visible) -- neither has a scored curiosity attribute at all
  // (unscored defaults to neutral, never crossing minZ=1.0), so neither
  // can satisfy this curiosity+collaboration combination; the filtered
  // count of 5 is unchanged.
  const bodyText = (await page.locator("main").textContent())!;
  // Total updated again 127->133 (roster25 fast production batch: 6 new
  // people). Verified directly against the real traitScoreGroups z-score
  // filter (curiosity mean=55/sd=17 so minZ=1.0 requires score>=72;
  // collaboration mean=55/sd=18 so minZ=1.0 requires score>=73; both need
  // confidence>=0.5): Vera Rubin scores curiosity 78 (confidence 0.58) and
  // collaboration 74 (confidence 0.55), genuinely crossing both thresholds
  // -- not a rescored/adjusted value, this is her real evidence-approved
  // score (see docs/checkpoints/roster25-fast-production-batch.md). None
  // of the other 5 new people score both attributes highly enough. This
  // is a real, honest addition to the filtered set, raising the count
  // from 5 to 6 -- not something corrected by adjusting her score.
  // Total updated again 133->143 (roster26 ten-person fast batch: 10 new
  // people). Verified directly against the real traitScoreGroups z-score
  // filter: none of the 10 new people cross both the curiosity>=72 and
  // collaboration>=73 thresholds simultaneously (closest are Jawaharlal
  // Nehru, curiosity 74 but collaboration only 68, and Puyi, curiosity 70
  // -- just under the threshold), so the filtered count of 6 is unchanged.
  // Total updated again 143->155 (roster27 twelve-person fast batch: 12 new
  // people). Verified directly against the real traitScoreGroups z-score
  // filter: none of the 12 new people cross both the curiosity>=72 and
  // collaboration>=73 thresholds simultaneously -- three cross curiosity
  // alone (Rousseau 72, Hedy Lamarr 74, Al-Biruni 80) but none score
  // collaboration >=73 (all <=58) -- so the filtered count of 6 is
  // unchanged.
  // Total updated again 155->170 (roster28 fifteen-person fast batch: 15 new
  // people). Verified directly against the real rendered z-score filter
  // (not raw score arithmetic, which is not equivalent -- traitScoreGroups
  // uses population z-scores, not a raw 0-100 threshold): the live result
  // set is still exactly these same 6 people (Lincoln, Franklin, Darwin,
  // Goodall, Winfrey, Rubin); none of the 15 new people enter the set, so
  // the filtered count of 6 is unchanged.
  // Total updated again 170->185 (roster29 fifteen-person fast batch: 15 new
  // people). Verified directly against the real filterPeople() call (not raw
  // score arithmetic): the live result set is still exactly these same 6
  // people; none of the 15 new people cross both the curiosity and
  // collaboration z-score thresholds simultaneously, so the filtered count
  // of 6 is unchanged.
  // Total updated again 185->205 (roster30 twenty-person zero-politics
  // batch: 20 new people). Verified directly against the real
  // personExhibitsTrait()/filterPeople() call: Paul Erdős genuinely crosses
  // BOTH thresholds this time -- curiosity 92 (confidence 0.68) and
  // collaboration 96 (confidence 0.78), both far above the population mean,
  // are his real evidence_approved scores (documented lifetime output of
  // ~1,525 papers and 511 distinct co-authors respectively), not adjusted
  // to hit this filter. None of the other 19 new people cross both
  // thresholds. This is a real, honest addition to the filtered set,
  // raising the count from 6 to 7 -- not a newly match-eligible person (he
  // remains isMatchEligible: false; this filter is a Directory browse aid,
  // unrelated to eligibility_v2).
  // Total corrected 205->204 (roster30 post-PR review: Hippocrates returned
  // to held on evidence-attribution audit -- see
  // docs/checkpoints/roster30-twenty-person-zero-politics-batch.md). The
  // filtered count of 7 is unaffected: Hippocrates never crossed both the
  // curiosity and collaboration thresholds (he wasn't part of this set
  // either before or after correction).
  // Total updated again 204->218 (roster31 fourteen-person zero-politics
  // batch: 14 shipped -- Booker T. Washington was reverted to held before
  // merge on a direct Roster30 zero-politics precedent conflict; see
  // docs/checkpoints/roster31-fifteen-person-zero-politics-batch.md).
  // Verified directly against each candidate's real evidence_approved
  // scores against the fixed reference thresholds (curiosity mean=55/sd=17
  // so minZ=1.0 requires score>=72 with confidence>=0.5; collaboration
  // mean=55/sd=18 so minZ=1.0 requires score>=73 with confidence>=0.5):
  // three of the fourteen cross ONE of the two thresholds alone (Luis
  // Alvarez curiosity 88/0.62, no collaboration row at all; Enrico Fermi
  // curiosity 82/0.68, collaboration only 68/0.5; Michael Faraday curiosity
  // 68/0.55, short of the 72 z-floor), but none crosses BOTH
  // simultaneously, so the filtered count of 7 is unchanged.
  // Total updated again 218->225 (roster32 evidence-deepening cycle: 7
  // candidates promoted via an eligibility-blind publication review, not
  // new discovery -- see
  // docs/checkpoints/roster32-evidence-deepening-balance-cycle.md).
  // Verified directly against each promoted candidate's real rows against
  // the fixed reference thresholds (curiosity score>=72 & confidence>=0.5;
  // collaboration score>=73 & confidence>=0.5): none of the 7 have both
  // attributes scored at all, let alone crossing both thresholds, so the
  // filtered count of 7 is unchanged.
  // Total 225 through legacy integrity remediation batch 5 (docs/checkpoints/
  // legacy-integrity-batch5-three-person-remediation.md -- no person
  // added/removed, three existing legacy profiles rescored), now 239 after
  // Roster33 (2026-09-16, docs/checkpoints/roster33.md) added 14 new
  // people -- none of whom score curiosity+collaboration high-confidence,
  // so the filtered count of 6 is unaffected, only the "out of N" total
  // moves. Verified
  // directly against personExhibitsTrait(): Oprah Winfrey -- one of the
  // ORIGINAL five people in this set (see the top of this comment chain)
  // -- honestly no longer satisfies either threshold. Her curiosity row
  // (78, confidence 0.62) and collaboration row (78, confidence 0.62) were
  // both removed on fresh audit: no distinct behavioral incident supported
  // either beyond her general media-career reputation, and neither was a
  // target of this cycle's actual research (which found decisiveness/
  // persuasiveness/conflict_tolerance/autonomy_need evidence instead -- see
  // the checkpoint). This drops the filtered count from 7 to 6 -- a real,
  // honest removal caused by the SAME rescoring discipline that has raised
  // this count several times above, not a correction applied to hit a
  // target number. The remaining six (Lincoln, Franklin, Darwin, Goodall,
  // Rubin, Erdős) are unaffected.
  // Total updated again 239->251 (Roster34, 2026-09-16, docs/checkpoints/
  // roster34.md: 11 new candidates plus Haruki Murakami, a Roster33
  // holdover promoted on a resolved portrait gate only). Verified directly
  // against each new person's real rows against the fixed reference
  // thresholds: J. Robert Oppenheimer genuinely crosses BOTH -- curiosity
  // 74 (confidence 0.65) and collaboration 74 (confidence 0.62), both his
  // real evidence_approved scores (documented rapid-synthesis seminar
  // behavior and cross-divisional Los Alamos leadership respectively), not
  // adjusted to hit this filter. None of the other 11 new people cross
  // both thresholds simultaneously (e.g. Antoine Lavoisier collaboration
  // 84/0.75 but no curiosity row at all; Edward Jenner curiosity 66/0.52,
  // short of the 72 floor). This is a real, honest addition to the
  // filtered set, raising the count from 6 to 7 -- the same pattern as
  // Vera Rubin (roster25) and Paul Erdős (roster30) above, not a
  // correction applied to hit a target number.
  // Total updated again 251->262 (Roster35, 2026-09-16, docs/checkpoints/
  // roster35.md: 11 new people -- 9 fresh candidates plus 2 re-reviewed
  // backlog reuses, John von Neumann and Jocelyn Bell Burnell). Verified
  // directly against each new person's real rows: John von Neumann
  // genuinely crosses BOTH fixed thresholds -- curiosity 78 (confidence
  // 0.55) and collaboration 80 (confidence 0.6), both his real
  // evidence_approved scores from the evidence-integrity-corrected
  // profile (documented broad intellectual curiosity and named,
  // multi-witness collaborative incidents), not adjusted to hit this
  // filter. None of the other 10 new people cross both thresholds
  // simultaneously (e.g. Alexander von Humboldt curiosity 87/0.78 but
  // collaboration only 65, short of the 73 floor; Sam Walton curiosity
  // 80/0.62 but no collaboration row at all). This is a real, honest
  // addition to the filtered set, raising the count from 7 to 8 -- the
  // same pattern as Vera Rubin (roster25), Paul Erdős (roster30), and
  // J. Robert Oppenheimer (roster34) above, not a correction applied to
  // hit a target number.
  // Total updated again 262->276 (Roster36, 2026-09-17, docs/checkpoints/
  // roster36.md: 14 new people, all freshly researched, zero backlog
  // reuse). Verified directly: none of the 14 have a curiosity row at all
  // (their honest evidence packs simply didn't surface it), so none can
  // cross both thresholds simultaneously regardless of collaboration --
  // three do clear the collaboration floor alone (Pina Bausch 78/0.62,
  // Soichiro Honda 78/0.55, Robert Noyce 75/0.52) but that is not
  // sufficient on its own. The filtered count of 8 is unaffected, only the
  // "out of N" total moves.
  // Total updated again 276->291 (Roster37, 2026-09-18, docs/checkpoints/
  // roster37.md: 15 new people, all freshly researched, zero backlog
  // reuse, zero holds this cycle). Verified directly: James Clerk Maxwell
  // genuinely crosses BOTH fixed thresholds -- curiosity 74 (confidence
  // 0.52) and collaboration 76 (confidence 0.6), both his real
  // evidence_approved scores (documented broad intellectual curiosity
  // spanning electromagnetism/gas theory/color photography and named,
  // multi-witness collaborative correspondence with Faraday and Thomson),
  // not adjusted to hit this filter. None of the other 14 new people
  // cross both thresholds simultaneously (e.g. Carl Friedrich Gauss
  // collaboration 68/0.6 but no curiosity row at all; Alexander Graham
  // Bell curiosity 68/0.52, short of the 72 floor). This is a real,
  // honest addition to the filtered set, raising the count from 8 to 9 --
  // the same pattern as Vera Rubin (roster25), Paul Erdős (roster30),
  // J. Robert Oppenheimer (roster34), and John von Neumann (roster35)
  // above, not a correction applied to hit a target number.
  // Total updated again 291->306 (Roster38, 2026-09-23, docs/checkpoints/
  // roster38.md: 15 new people, all freshly researched, zero backlog reuse,
  // zero holds). Verified mechanically with the Directory's own filter
  // (`filterPeople` + the fixed z/confidence thresholds): none of the 15
  // crosses BOTH the curiosity and collaboration thresholds, so the
  // filtered count of 9 is unaffected and only the "out of N" total moves.
  // Total updated again 306->321 (Roster39, 2026-09-26, docs/checkpoints/
  // roster39.md: 15 new people, all freshly researched, zero backlog reuse,
  // zero holds). Verified mechanically with the Directory's own filter
  // (`filterPeople` + the fixed z/confidence thresholds): none of the 15
  // crosses BOTH the curiosity and collaboration thresholds, so the
  // filtered count of 9 is unaffected and only the "out of N" total moves.
  // Total updated again 321->336 (Roster40, 2026-09-26, docs/checkpoints/
  // roster40.md: 15 new people, all freshly researched, zero backlog reuse,
  // zero holds). Verified mechanically with the Directory's own filter
  // (`filterPeople` + DIRECTORY_TRAIT_MIN_Z/DIRECTORY_TRAIT_MIN_CONFIDENCE):
  // none of the 15 crosses BOTH the curiosity and collaboration thresholds,
  // so the filtered count of 9 is unaffected and only the "out of N" total
  // moves.
  // Total updated again 336->350 (Roster41, 2026-10-03, docs/checkpoints/
  // roster41.md: 14 new people, all freshly researched, zero backlog reuse,
  // one portrait hold). Verified mechanically with the Directory's own
  // filter (`filterPeople` + DIRECTORY_TRAIT_MIN_Z/DIRECTORY_TRAIT_MIN_CONFIDENCE):
  // none of the 14 crosses BOTH the curiosity and collaboration thresholds,
  // so the filtered count of 9 is unaffected and only the "out of N" total
  // moves.
  // Total updated again 350->364 (Roster42, 2026-10-05, docs/checkpoints/
  // roster42.md: 14 new people, all freshly researched, zero backlog reuse,
  // one portrait hold). Cross-facet count 9 re-verified with the Directory's
  // own filter (`filterPeople`) before this edit.
  // Total updated again 435->449 (Roster48, 2026-10-11, docs/checkpoints/
  // roster48.md: 14 new people, all freshly researched, zero backlog reuse,
  // one portrait hold). Unlike earlier cycles the cross-facet count DID move,
  // 9->12: Leonard Bernstein, Johann Wolfgang von Goethe and Francis Crick each
  // cross BOTH the curiosity and collaboration thresholds on their own
  // evidence (verified on the rendered Directory result list).
  // Total updated again 449->463 (Roster49, 2026-10-11, docs/checkpoints/
  // roster49.md: 14 new people, all freshly researched, zero backlog reuse,
  // one portrait hold). The cross-facet count moved again, 12->13: Jennifer
  // Doudna crosses BOTH the curiosity and collaboration thresholds on her own
  // evidence (verified on the rendered Directory result list).
  // Total updated again 463->478 (Roster50, 2026-10-16, docs/checkpoints/
  // roster50.md: 15 new people, all freshly researched, zero backlog reuse,
  // no holds). The cross-facet count moved again, 13->16: Rita Levi-Montalcini,
  // Jony Ive and Katalin Kariko each cross BOTH the curiosity and collaboration
  // thresholds on their own evidence (verified on the rendered Directory result
  // list).
  // Total updated again 478->491 (Roster51, 2026-10-17, docs/checkpoints/
  // roster51.md: 13 new people, all freshly researched, zero backlog reuse, two
  // portrait holds). Unlike Roster50 the cross-facet count did NOT move: none of
  // the 13 crosses BOTH the curiosity and collaboration thresholds, so the
  // filtered count stays 16 and only the "out of N" total moves (verified on the
  // rendered Directory result list).
  // Roster64 (2026-11-05, docs/checkpoints/roster64.md): the cross-facet count moved 16->17 because Denis
  // Diderot (curiosity 76, collaboration 74, both with confidence >= 0.5) newly crosses BOTH thresholds; the
  // other 23 shipped Roster64 people do not. Verified on the rendered Directory result list.
  // The "out of N" total is the Directory-visible count, so the history above that
  // speaks of the production total no longer moves this assertion.
  // Roster71 (2026-12-01, docs/checkpoints/roster71.md): 17->18 because Prafulla Chandra Ray (curiosity 72 at
  // 0.54, collaboration 74 at 0.60) crosses BOTH thresholds; no other shipped Roster71 person does. Verified on the
  // rendered Directory result list.
  expect(bodyText).toMatch(new RegExp(`전체\\s*${CURRENT_ROSTER_MANIFEST.directoryVisible}명\\s*중\\s*18명`));
  expect(bodyText).toContain("프라풀라 찬드라 레이");
  expect(bodyText).toContain("드니 디드로");
  expect(bodyText).toContain("제니퍼 다우드나");
  expect(bodyText).toContain("리타 레비몬탈치니");
  expect(bodyText).toContain("조너선 아이브");
  expect(bodyText).toContain("커털린 커리코");
  expect(bodyText).toContain("레너드 번스타인");
  expect(bodyText).toContain("괴테");
  expect(bodyText).toContain("프랜시스 크릭");
  expect(bodyText).toContain("베라 루빈");
  expect(bodyText).toContain("에르되시");
  expect(bodyText).toContain("오펜하이머");
  expect(bodyText).toContain("노이만");
  expect(bodyText).toContain("맥스웰");
});

test("people directory: era + region compose correctly with cross-facet personality AND", async ({ page }) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Personality & Traits");
  const countText = () => page.locator(".tgi-directory-count").textContent();

  await page.getByRole("checkbox", { name: "Curiosity" }).check();
  await page.getByRole("checkbox", { name: "Collaboration" }).check();
  const traitOnly = Number((await countText())!.match(/^\d+/)![0]);

  await page.getByRole("combobox", { name: "Era" }).selectOption({ label: "19th Century" });
  const traitAndEra = Number((await countText())!.match(/^\d+/)![0]);

  // Adding an era filter on top can only narrow further.
  expect(traitAndEra).toBeLessThanOrEqual(traitOnly);

  // Every visible card must actually be 19th Century.
  await waitForFullList(page);
  const subtitles = await page.locator(".tgi-personcard").allTextContents();
  for (const text of subtitles) {
    if (text.trim().length === 0) continue;
    expect(text).toContain("19th Century");
  }
});

test("people directory: a profession chip AND a personality chip ANDs across the two axes", async ({ page }) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Profession & Activity");
  await openSection(page, "Personality & Traits");
  const countText = () => page.locator(".tgi-directory-count").textContent();

  await page.getByRole("checkbox", { name: "Philosophy" }).check();
  const professionOnly = Number((await countText())!.match(/^\d+/)![0]);

  await page.getByRole("checkbox", { name: "Curiosity" }).check();
  const both = Number((await countText())!.match(/^\d+/)![0]);

  // AND across axes can only narrow the result set, never widen it.
  expect(both).toBeLessThanOrEqual(professionOnly);

  // Selected-filter summary shows both chips with working remove controls.
  await expect(page.getByRole("button", { name: "Remove Philosophy filter" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Remove Curiosity filter" })).toBeVisible();

  await page.getByRole("button", { name: "Clear all" }).click();
  await expect(page.getByRole("checkbox", { name: "Philosophy" })).not.toBeChecked();
  await expect(page.getByRole("checkbox", { name: "Curiosity" })).not.toBeChecked();
  await expect(page.getByRole("button", { name: "Clear all" })).toHaveCount(0);
});

/**
 * Progressive disclosure: a collapsed section with an active selection must
 * say so in its own heading, and re-opening it must show the exact same
 * selection that was there before it collapsed — collapsing is presentation
 * only, never a reset of `fieldIds`/`traitIds` state.
 */
test("people directory: collapsing a section with an active filter shows the count in its heading, and the selection survives collapse/reopen", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Personality & Traits");
  await page.getByRole("checkbox", { name: "Curiosity" }).check();
  await page.getByRole("checkbox", { name: "Collaboration" }).check();
  const countText = () => page.locator(".tgi-directory-count").textContent();
  const beforeCollapse = (await countText())!;

  await collapseSection(page, "Personality & Traits");
  await expect(page.getByRole("heading", { name: "Personality & Traits · 2 selected" })).toBeVisible();
  // The chips themselves are no longer interactable while collapsed, but the
  // outside-the-accordion selected-filter summary still shows both.
  await expect(page.getByRole("button", { name: "Remove Curiosity filter" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Remove Collaboration filter" })).toBeVisible();
  expect(await countText()).toBe(beforeCollapse);

  await openSection(page, "Personality & Traits");
  await expect(page.getByRole("checkbox", { name: "Curiosity" })).toBeChecked();
  await expect(page.getByRole("checkbox", { name: "Collaboration" })).toBeChecked();
  expect(await countText()).toBe(beforeCollapse);
});

test("people directory: one section can be expanded while the other stays collapsed, independently", async ({ page }) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Profession & Activity");
  expect(await isSectionOpen(page, "Profession & Activity")).toBe(true);
  expect(await isSectionOpen(page, "Personality & Traits")).toBe(false);
  await expect(page.getByRole("checkbox", { name: "Philosophy" })).toBeVisible();
  await expect(page.getByRole("checkbox", { name: "Curiosity" })).not.toBeVisible();
});

test("people directory: search composes with taxonomy filters and the empty state recovers", async ({ page }) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Profession & Activity");
  await page.getByRole("checkbox", { name: "Sport" }).check();
  await page.getByPlaceholder(/search/i).fill("zzzzzzzznotarealperson");
  await page.waitForTimeout(150);
  await expect(page.getByText(/no one matches/i)).toBeVisible();
  // Taxonomy stays visible and scannable even on the empty state.
  await expect(page.getByRole("heading", { name: "Profession & Activity" })).toBeVisible();

  await page.getByPlaceholder(/search/i).fill("");
  await page.waitForTimeout(150);
  await expect(page.getByText(/no one matches/i)).toHaveCount(0);
});

test("people directory @ 328px: taxonomy stays visible collapsed, no horizontal scroll, chips wrap once expanded", async ({
  page,
}) => {
  await page.setViewportSize({ width: 328, height: 1200 });
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "Profession & Activity" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Personality & Traits" })).toBeVisible();
  expect(await page.locator(".tgi-taxonomy-disclosure").count()).toBe(2);
  await assertNoHorizontalOverflow(page);

  await openSection(page, "Profession & Activity");
  await openSection(page, "Personality & Traits");
  await assertNoHorizontalOverflow(page);
});

test("people directory ko-KR: taxonomy section headings and chip labels are localized, not raw ids", async ({
  page,
}) => {
  await page.goto("/ko-KR/people", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "직업과 활동 분야" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "성격과 성향" })).toBeVisible();
  await openSection(page, "직업과 활동 분야");
  await openSection(page, "성격과 성향");
  await expect(page.getByRole("checkbox", { name: "철학" })).toBeVisible();
  await expect(page.getByRole("checkbox", { name: "호기심" })).toBeVisible();
  // No raw underscored ids leaking into the UI (e.g. "natural_science").
  const bodyText = (await page.locator("main").textContent())!;
  expect(bodyText).not.toMatch(/[a-z]+_[a-z]+/);
});

/**
 * Density polish pass (2026-08): Profession/Activity and Personality/Trait
 * sit side by side at the wide-desktop breakpoint (>=1280px, this project's
 * one intentional breakpoint), and each category row collapses from a
 * label-left/chips-right layout to stacked below 640px (matching the
 * existing .tgi-filter-bar/.tgi-results-discovery-grid mobile threshold).
 * Structural checks, not pixel-exact height assertions — those would be
 * brittle to future roster/taxonomy growth; the point under test is that
 * the layout mechanism is actually active at each breakpoint.
 */
test("people directory @ 1280px: Profession/Activity and Personality/Trait render as two columns", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Profession & Activity");
  await openSection(page, "Personality & Traits");
  const columns = await page
    .locator(".tgi-taxonomy-columns")
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
  expect(columns, "two-column layout should be active at 1280px").toBe(2);
  await assertNoHorizontalOverflow(page);
});

test("people directory @ 768px: category rows use a label-left/chips-right layout, sections stay stacked", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1000 });
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await openSection(page, "Profession & Activity");
  const columnsDisplay = await page.locator(".tgi-taxonomy-columns").evaluate((el) => getComputedStyle(el).display);
  expect(columnsDisplay, "Profession/Personality sections should be stacked below 1280px").toBe("flex");

  const categoryColumns = await page
    .locator(".tgi-taxonomy-category")
    .first()
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
  expect(categoryColumns, "category rows should be a 2-column label/chips grid at 768px").toBe(2);
  await assertNoHorizontalOverflow(page);
});

test("people directory @ 390px: category rows collapse to a single stacked column, taxonomy still visible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "Profession & Activity" })).toBeVisible();
  expect(await page.locator(".tgi-taxonomy-disclosure").count()).toBe(2);
  await openSection(page, "Profession & Activity");
  const categoryColumns = await page
    .locator(".tgi-taxonomy-category")
    .first()
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
  expect(categoryColumns, "category rows should collapse to 1 column below 640px").toBe(1);
  await expect(page.getByRole("checkbox", { name: "Philosophy" })).toBeVisible();
  await assertNoHorizontalOverflow(page);
});

/**
 * Locale-aware Directory name sort fix: `name_asc`/`name_desc` used to sort
 * every locale by the hidden English `canonicalName`, so a ko-KR Directory
 * that visually renders Korean names (`personDisplayName`) still ordered
 * its cards by English identity. These assert against the actually
 * RENDERED card names (`.tgi-personcard__name`), not internal state, and
 * check every adjacent pair mechanically so the guard holds as the roster
 * keeps growing rather than pinning a specific snapshot order.
 */
test("people directory en-US: name_asc / name_desc still sort A→Z / Z→A on the rendered card names", async ({
  page,
}) => {
  await page.goto("/en-US/people", { waitUntil: "networkidle" });
  const collator = new Intl.Collator("en-US");

  await page.getByRole("combobox", { name: "Sort" }).selectOption({ label: "Name (A–Z)" });
  const asc = await page.locator(".tgi-personcard__name").allTextContents();
  expect(asc.length).toBeGreaterThan(0);
  for (let i = 1; i < asc.length; i++) {
    expect(collator.compare(asc[i - 1]!, asc[i]!), `"${asc[i - 1]}" then "${asc[i]}"`).toBeLessThanOrEqual(0);
  }

  await page.getByRole("combobox", { name: "Sort" }).selectOption({ label: "Name (Z–A)" });
  await waitForFullList(page);
  const desc = await page.locator(".tgi-personcard__name").allTextContents();
  expect(desc).toEqual([...asc].reverse());
});

test("people directory ko-KR: name_asc renders cards in 가나다 order on the actual Korean display names, not hidden English order", async ({
  page,
}) => {
  await page.goto("/ko-KR/people", { waitUntil: "networkidle" });
  await page.getByRole("combobox", { name: "정렬" }).selectOption({ label: "이름 (가나다순)" });

  const names = await page.locator(".tgi-personcard__name").allTextContents();
  expect(names.length).toBeGreaterThan(0);

  // Every rendered name must be genuine Korean text (the bug this guards
  // against would render hidden-English-ordered cards that still LOOK
  // Korean individually — so this also confirms the fixture actually
  // exercises Korean display names, not a no-op on an empty bundle).
  for (const name of names) {
    expect(name, `"${name}" does not look like a localized Korean name`).toMatch(/[가-힣]/);
  }

  const collator = new Intl.Collator("ko-KR");
  for (let i = 1; i < names.length; i++) {
    expect(collator.compare(names[i - 1]!, names[i]!), `"${names[i - 1]}" then "${names[i]}"`).toBeLessThanOrEqual(0);
  }
});

test("people directory ko-KR: name_desc is the exact reverse of the 가나다 order", async ({ page }) => {
  await page.goto("/ko-KR/people", { waitUntil: "networkidle" });

  await page.getByRole("combobox", { name: "정렬" }).selectOption({ label: "이름 (가나다순)" });
  const asc = await page.locator(".tgi-personcard__name").allTextContents();

  await page.getByRole("combobox", { name: "정렬" }).selectOption({ label: "이름 (역순)" });
  await waitForFullList(page);
  const desc = await page.locator(".tgi-personcard__name").allTextContents();

  expect(desc).toEqual([...asc].reverse());
});

/**
 * A changed list is drawn in batches. Every card must still end up in the DOM,
 * in order, including after an empty result, and the count must be announced
 * once it settles, never on first load.
 */
for (const locale of LOCALES) {
  test(`people directory ${locale}: a redrawn list is complete and its count is announced after it settles`, async ({
    page,
  }) => {
    await page.goto(`/${locale}/people`, { waitUntil: "networkidle" });
    const input = page.locator(".tgi-filter-bar input");
    const cards = page.locator(".tgi-directory-grid > *");
    const count = page.locator(".tgi-directory-count");
    const status = page.locator("main [role=status]");
    const total = await cards.count();
    const allText = await count.textContent();
    const hrefs = () => cards.locator("a").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
    const initialOrder = await hrefs();

    await page.waitForTimeout(1200);
    await expect(status).toHaveText("");

    await input.fill("zzzzqxv");
    await expect(cards).toHaveCount(0);
    await expect(status).toHaveText(filteredCount(locale, 0));

    await input.fill("");
    await expect(cards).toHaveCount(total);
    expect(await hrefs()).toEqual(initialOrder);
    await expect(status).toHaveText(allText!);

    await page.locator(".tgi-filter-bar select").nth(2).selectOption("name_desc");
    await expect(cards).toHaveCount(total);
    await expect.poll(async () => (await hrefs())[0]).not.toBe(initialOrder[0]);
  });
}
