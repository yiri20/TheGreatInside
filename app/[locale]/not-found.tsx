"use client";

/**
 * Shown inside the normal header and footer when a page under a launch locale
 * calls `notFound()`, such as a profile address that does not exist.
 * A client component because Next.js passes no params to `not-found`.
 * Addresses that match no route, or whose first part is not a launch locale
 * (`/people`, sent on by `proxy.ts`), get `app/global-not-found.tsx`.
 */
import { useParams } from "next/navigation";
import { LAUNCH_LOCALES, type Locale } from "@core/types";
import { t } from "@core/i18n/index";
import { Button, Cluster, Heading, Stack, Text } from "@ui/index";

export default function NotFound() {
  const param = useParams<{ locale?: string }>()?.locale;
  const locale: Locale = LAUNCH_LOCALES.includes(param as Locale) ? (param as Locale) : "en-US";
  return (
    <main className="tgi-container" style={{ paddingTop: "3rem", paddingBottom: "6rem" }}>
      <Stack gap={4} className="tgi-measure-stack">
        <Heading level={1}>{t(locale, "error.not_found.title")}</Heading>
        <Text tone="secondary">{t(locale, "error.not_found.body")}</Text>
        <Cluster gap={3}>
          <Button href={`/${locale}/people`}>{t(locale, "error.not_found.browse")}</Button>
          <Button href={`/${locale}`} variant="secondary">
            {t(locale, "error.not_found.home")}
          </Button>
        </Cluster>
      </Stack>
    </main>
  );
}
