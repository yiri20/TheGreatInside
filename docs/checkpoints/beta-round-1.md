# Controlled beta, setup (Phase 4, 2026-12-24)

On `main` at `800d70a`. No application file changed: documentation only.

The invitations, feedback form, round table and problem list are in the private reports repository, not
here. No feedback goes into this public repository except as a described, reproducible defect.

## Checked

| Check | Kind | Result |
|---|---|---|
| Whole journey in EN and KO: start, leave and return, close the browser and continue, refresh, finish, share sheet, profile, phone back button, compare, search with the keyboard, trait card, sideways phone | Real Chrome 149 on a **virtual** Android 17 phone, touch input, local production build | 29 of 29 in each language |
| Journey, sharing, blocked storage, bad links, saved-result pages, counting | Playwright, Chromium | 108 of 108 |
| Counting, saved results, sign-in return, matching | Vitest | 268 of 268 |
| Signed-out access to saved results; tampered sign-in return cookie | Requests to the live site | Nothing returned; always stays on the site |

Not tested: Safari or any iPhone, a physical phone, a screen reader, real Google sign-in and saving.

## Testing on a virtual Android phone

- The site does not count on `localhost`, so test a local build: `adb reverse tcp:3177 tcp:3177`, then
  drive Chrome through `adb forward tcp:9333 localabstract:chrome_devtools_remote`. Do not use the live
  site for this: Chrome driven this way may not mark itself as automated, so it could be counted.
- Use a new temporary virtual phone. The existing `Pixel_7` one has a damaged data partition and
  restarts in a loop.
- Chrome's own first-use prompts cover the page and swallow the back button. Grant
  `android.permission.POST_NOTIFICATIONS` first, and take a real screenshot before blaming the site.
- The system font size did not reach the page in this setup, so large text remains untested.

## Rules during the measurement period

Quiz, results and landing pages change only for a verified P0 or P1 defect. First report: 2027-01-20 or
100 quiz starts, whichever is later.
