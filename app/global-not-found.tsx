/**
 * The page for an address that matches no route (`/en-US/typo`) or names no
 * launch locale (`/people`, `/fr-FR`; `proxy.ts` sends those here). It cannot
 * know the visitor's language, so it shows both.
 * With two root layouts there is no shared one for a plain `not-found` to use,
 * so this file brings its own `<html>`. It sits outside the `[locale]` layout,
 * so these addresses are still not counted as visits
 * (docs/reference/anonymous-counts.md).
 */
import type { Metadata } from "next";
import { LAUNCH_LOCALES } from "@core/types";
import { t } from "@core/i18n/index";
import { notoSerifKR } from "@lib/fonts";
import { Button, Cluster, Heading, Stack, Text } from "@ui/index";
import "../src/ui/styles/tokens.css";
import "../src/ui/styles/components.css";

export const metadata: Metadata = {
  title: "Page not found — The Great Inside",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={notoSerifKR.variable}>
      <body className="tgi-root">
        <main className="tgi-container" style={{ paddingTop: "3rem", paddingBottom: "6rem" }}>
          <Stack gap={7}>
            {LAUNCH_LOCALES.map((locale, i) => (
              <div key={locale} lang={locale}>
                <Stack gap={4} className="tgi-measure-stack">
                  <Heading level={i === 0 ? 1 : 2} visualLevel={1}>
                    {t(locale, "error.not_found.title")}
                  </Heading>
                  <Text tone="secondary">{t(locale, "error.not_found.body")}</Text>
                  <Cluster gap={3}>
                    <Button href={`/${locale}/people`}>{t(locale, "error.not_found.browse")}</Button>
                    <Button href={`/${locale}`} variant="secondary">
                      {t(locale, "error.not_found.home")}
                    </Button>
                  </Cluster>
                </Stack>
              </div>
            ))}
          </Stack>
        </main>
      </body>
    </html>
  );
}
