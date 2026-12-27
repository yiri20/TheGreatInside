import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { deepText, type DeepKey } from "@core/i18n/deepInside";
import { LAUNCH_LOCALES, type Locale } from "@core/types";
import { NOINDEX_FOLLOW } from "@lib/seo";
import { Button, Cluster, Eyebrow, Heading, Stack } from "@ui/index";
import { LastResultLink } from "../../LastResultLink";
import { OwnReport } from "./OwnReport";

interface PageParams {
  locale: string;
}

const localeOf = (param: string): Locale | undefined =>
  LAUNCH_LOCALES.includes(param as Locale) ? (param as Locale) : undefined;

/** The title is also the file name a browser suggests for the PDF. */
export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const locale = localeOf((await params).locale) ?? "en-US";
  return {
    title: deepText(locale, "mine.meta_title"),
    description: deepText(locale, "mine.lede"),
    robots: NOINDEX_FOLLOW,
  };
}

/**
 * A visitor's own long report. This page is the same for everyone and holds no
 * result; the report is built when the browser sends its last result.
 */
export default async function OwnReportPage({ params }: { params: Promise<PageParams> }) {
  const locale = localeOf((await params).locale);
  if (!locale) notFound();
  const say = (key: DeepKey, values?: Record<string, string | number>) => deepText(locale, key, values);
  return (
    <main className="tgi-container tgi-results tgi-report">
      <Stack gap={5}>
        <Stack gap={4}>
          <Eyebrow>{say("mine.eyebrow")}</Eyebrow>
          <Heading level={1}>{say("page.title")}</Heading>
          <p className="tgi-match__reason">{say("mine.lede")}</p>
        </Stack>
        <noscript>{say("mine.noscript")}</noscript>
        <OwnReport
          locale={locale}
          words={{
            building: say("mine.building"),
            made: say("mine.made", { date: "{date}" }),
            notOwn: say("mine.not_own"),
            empty: say("mine.empty"),
            emptyText: say("mine.empty_text"),
            invalid: say("mine.invalid"),
            invalidText: say("mine.invalid_text"),
            failed: say("mine.failed"),
            failedText: say("mine.failed_text"),
            retry: say("mine.retry"),
            quiz: say("page.quiz"),
            sample: say("mine.sample"),
          }}
        />
        <Cluster gap={3} className="tgi-report__screen">
          <LastResultLink locale={locale} />
          <Button variant="quiet" href={`/${locale}/grow`}>
            {say("page.themes")}
          </Button>
        </Cluster>
      </Stack>
    </main>
  );
}
