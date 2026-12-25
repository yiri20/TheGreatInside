import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LAUNCH_LOCALES, type Locale } from "@core/types";
import { t, type MessageKey } from "@core/i18n/index";
import { attributeName } from "@core/interpretation/rules";
import { GROWTH_THEMES } from "@data/mentors";
import { localizedAlternates } from "@lib/seo";
import { Button, Heading, Stack, Text } from "@ui/index";

interface PageParams {
  locale: string;
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { locale: param } = await params;
  const locale = LAUNCH_LOCALES.includes(param as Locale) ? (param as Locale) : "en-US";
  return {
    title: t(locale, "meta.growth.title"),
    description: t(locale, "meta.growth.description"),
    alternates: localizedAlternates(locale, "/grow"),
  };
}

/** Every theme in one list. It reads nothing about the visitor. */
export default async function GrowthIndexPage({ params }: { params: Promise<PageParams> }) {
  const { locale: param } = await params;
  if (!LAUNCH_LOCALES.includes(param as Locale)) notFound();
  const locale = param as Locale;
  return (
    <main className="tgi-container tgi-results">
      <Stack gap={6}>
        <Stack gap={3}>
          <Heading level={1}>{t(locale, "growth.index.heading")}</Heading>
          <Text tone="secondary">{t(locale, "growth.index.intro")}</Text>
        </Stack>
        <ul className="tgi-theme-list">
          {GROWTH_THEMES.map(({ attributeId }) => (
            <li key={attributeId}>
              <a href={`/${locale}/grow/${attributeId}`}>
                <span className="tgi-theme-list__name">{attributeName(locale, attributeId)}</span>
                <span className="tgi-theme-list__idea">{t(locale, `attribute.description.${attributeId}` as MessageKey)}</span>
              </a>
            </li>
          ))}
        </ul>
        <div>
          <Button variant="secondary" href={`/${locale}/quiz`}>
            {t(locale, "growth.quiz")}
          </Button>
        </div>
        <a href={`/${locale}/deep-inside`}>{t(locale, "results.deep_sample")}</a>
      </Stack>
    </main>
  );
}
