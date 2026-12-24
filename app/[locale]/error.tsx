"use client";

/** Shown inside the normal header and footer when a page fails to render. */
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { LAUNCH_LOCALES, type Locale } from "@core/types";
import { t } from "@core/i18n/index";
import { Button, Cluster, Heading, Stack, Text } from "@ui/index";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const param = useParams<{ locale?: string }>()?.locale;
  const locale: Locale = LAUNCH_LOCALES.includes(param as Locale) ? (param as Locale) : "en-US";
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="tgi-container" style={{ paddingTop: "3rem", paddingBottom: "6rem" }}>
      <Stack gap={4} className="tgi-measure-stack">
        <Heading level={1}>{t(locale, "error.unexpected.title")}</Heading>
        <Text tone="secondary">{t(locale, "error.unexpected.body")}</Text>
        <Cluster gap={3}>
          <Button onClick={reset}>{t(locale, "error.unexpected.retry")}</Button>
          <Button href={`/${locale}`} variant="secondary">
            {t(locale, "error.not_found.home")}
          </Button>
        </Cluster>
      </Stack>
    </main>
  );
}
