/**
 * Portrait credit block for the Person detail page hero — Portrait
 * Completion Phase 2D-1.
 *
 * Extracted out of `app/[locale]/people/[slug]/page.tsx` (the only current
 * caller) purely so this small piece of i18n-aware presentation logic has
 * somewhere to live that vitest can reach directly (test include is
 * `src/**\/*.test.ts`; nothing under `app/` is discovered). Deliberately
 * NOT added to `layout.tsx` — that file's own doc comment declares itself
 * `src/core`-import-free, which this component (it calls `t()`) cannot be.
 * `data.tsx` already crosses that same boundary for `PersonCard`, so this
 * sits alongside it instead.
 *
 * `kind === "editorial_nonlikeness"` gets one extra standalone line above
 * the existing attribution/license caption: see `PersonPortrait.kind`'s doc
 * comment in `core/types.ts` for the full three-value provenance contract.
 * `historical_depiction` and unclassified (`undefined`) portraits render
 * exactly what this block already rendered before this component existed —
 * no visible change for either.
 *
 * The visible line stays short: attribution (one line), a short source and a
 * short licence name, plus a link to the image's source page, which CC
 * licences ask for. Many records also hold a long provenance note. That goes
 * into a native `<details>`, which also unclamps the attribution when open.
 */
import type { ReactElement } from "react";
import type { Locale, PersonPortrait } from "../../core/types.js";
import { t } from "../../core/i18n/index.js";
import { Stack, Text } from "./primitives.js";

/** A source text longer than this is a provenance note, not a caption. */
const SHORT_SOURCE_LIMIT = 80;

/** The licence's name without its explanation: "Public domain (published 1905)" -> "Public domain". */
export function shortLicense(license: string): string {
  const name = license.split(/ \(|[:;,]/)[0]!.trim();
  // "Dual-licensed: CC BY-SA 3.0 ..." names no licence before the colon.
  return name === "" || name === "Dual-licensed" ? license : name;
}

export function PortraitCredit({ locale, portrait }: { locale: Locale; portrait: PersonPortrait }): ReactElement {
  const license = shortLicense(portrait.license);
  const sourceIsShort = portrait.source.length <= SHORT_SOURCE_LIMIT;
  const hasMore = !sourceIsShort || license !== portrait.license;
  return (
    <Stack gap={1} className="tgi-portrait-credit-block">
      {portrait.kind === "editorial_nonlikeness" ? (
        <Text className="tgi-portrait-credit__nonlikeness">{t(locale, "portrait.editorial_nonlikeness")}</Text>
      ) : null}
      <Text tone="muted" className="tgi-portrait-credit">
        {portrait.attribution ? (
          <span className="tgi-portrait-credit__prose" title={portrait.attribution}>
            {portrait.attribution}
          </span>
        ) : null}
        <span>
          {portrait.attribution ? " · " : ""}
          {sourceIsShort ? <>{portrait.source} · </> : null}
          {portrait.licenseUrl ? (
            <a href={portrait.licenseUrl} target="_blank" rel="noreferrer">
              {license}
            </a>
          ) : (
            license
          )}
          {portrait.attributionUrl && portrait.attributionUrl !== portrait.licenseUrl ? (
            <>
              {" · "}
              <a href={portrait.attributionUrl} target="_blank" rel="noreferrer">
                {t(locale, "portrait.source_page")}
              </a>
            </>
          ) : null}
        </span>
      </Text>
      {hasMore ? (
        <details className="tgi-portrait-credit__details">
          <summary className="tgi-text tgi-text--muted">{t(locale, "portrait.details")}</summary>
          {sourceIsShort ? null : <Text tone="muted">{portrait.source}</Text>}
          {license === portrait.license ? null : <Text tone="muted">{portrait.license}</Text>}
        </details>
      ) : null}
    </Stack>
  );
}
