import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { growthPlan, growthPlanText, resolveMentors, type Mentor } from "@core/growth/growthThemes";
import { editorialText } from "@core/i18n/editorial";
import { personDisplayName, t, type MessageKey } from "@core/i18n/index";
import type { ScoreBand } from "@core/interpretation/development";
import { attributeName } from "@core/interpretation/rules";
import { helpsWhenKey } from "@core/interpretation/targetComparison";
import { momentSources } from "@core/results/storySelection";
import { LAUNCH_LOCALES, type Locale } from "@core/types";
import { growthTheme, GROWTH_THEMES } from "@data/mentors";
import { SEED_PEOPLE } from "@data/people/seed";
import { siteUrl } from "@lib/env";
import { localizedAlternates } from "@lib/seo";
import {
  Button,
  Cluster,
  EvidenceMoment,
  Eyebrow,
  formatLifespan,
  GrowthPlanPicker,
  Heading,
  IdentityHero,
  PortraitCredit,
  Stack,
  Text,
} from "@ui/index";

interface PageParams {
  locale: string;
  trait: string;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return GROWTH_THEMES.map(({ attributeId }) => ({ trait: attributeId }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { locale: param, trait } = await params;
  const locale = LAUNCH_LOCALES.includes(param as Locale) ? (param as Locale) : "en-US";
  const theme = growthTheme(trait);
  if (!theme) return {};
  const name = attributeName(locale, theme.attributeId);
  const people = resolveMentors(theme, SEED_PEOPLE)
    .slice(0, 2)
    .map((m) => personDisplayName(locale, m.person))
    .join(", ");
  return {
    title: t(locale, "meta.growth_theme.title", { theme: name }),
    description: t(locale, "meta.growth_theme.description", { theme: name, people }),
    alternates: localizedAlternates(locale, `/grow/${theme.attributeId}`),
  };
}

const lifeLine = (locale: Locale, { person }: Mentor) =>
  [
    person.occupationIds[0] ? t(locale, `occupation.${person.occupationIds[0]}` as MessageKey) : undefined,
    formatLifespan(person.birthYear, person.deathYear, person.isLiving),
  ]
    .filter(Boolean)
    .join(" · ");

function MentorMoment({ locale, mentor: { person, moment } }: { locale: Locale; mentor: Mentor }) {
  return (
    <EvidenceMoment
      locale={locale}
      person={personDisplayName(locale, person)}
      text={editorialText(locale, moment.textKey)!}
      sources={momentSources(person, moment)}
    />
  );
}

/**
 * One theme: the idea, one person, one sourced moment, a two-week experiment
 * with a caution, then others who did the same. A public page that knows nothing
 * about the visitor: it takes no result and shows no scores.
 */
export default async function GrowthThemePage({ params }: { params: Promise<PageParams> }) {
  const { locale: param, trait } = await params;
  const theme = growthTheme(trait);
  if (!LAUNCH_LOCALES.includes(param as Locale) || !theme) notFound();
  const locale = param as Locale;
  const id = theme.attributeId;
  const [lead, ...others] = resolveMentors(theme, SEED_PEOPLE);
  if (!lead) notFound();
  const leadName = personDisplayName(locale, lead.person);
  const url = `${siteUrl()}/${locale}/grow/${id}`;
  const forBand = (band: ScoreBand) => {
    const plan = growthPlan(locale, id, band);
    return { plan, copyText: growthPlanText(locale, id, plan, url) };
  };

  return (
    <main className="tgi-container tgi-results tgi-theme">
      <Stack gap={7}>
        <Stack gap={3}>
          <Eyebrow>{t(locale, "growth.eyebrow")}</Eyebrow>
          <Heading level={1}>{attributeName(locale, id)}</Heading>
          <p className="tgi-match__reason">{t(locale, `attribute.description.${id}` as MessageKey)}</p>
          <Text tone="secondary">{t(locale, helpsWhenKey(id) as MessageKey)}</Text>
        </Stack>

        <section className="tgi-chapter" aria-labelledby="grow-person">
          <Heading level={2} id="grow-person">
            {t(locale, "growth.person.heading")}
          </Heading>
          <Stack gap={4}>
            <IdentityHero
              name={leadName}
              portraitWidth="7rem"
              {...(lead.person.portrait ? { portraitUrl: lead.person.portrait.url } : {})}
            >
              <Stack gap={1}>
                <Heading level={3} visualLevel={2} className="tgi-person-name">
                  <a href={`/${locale}/people/${lead.person.slug}`}>{leadName}</a>
                </Heading>
                <Text tone="muted">{lifeLine(locale, lead)}</Text>
              </Stack>
            </IdentityHero>
            <MentorMoment locale={locale} mentor={lead} />
            {lead.person.portrait ? <PortraitCredit locale={locale} portrait={lead.person.portrait} /> : null}
          </Stack>
        </section>

        <section className="tgi-chapter" aria-labelledby="grow-plan">
          <Heading level={2} id="grow-plan">
            {t(locale, "growth.plan.heading")}
          </Heading>
          <GrowthPlanPicker locale={locale} plans={{ low: forBand("low"), medium: forBand("medium"), high: forBand("high") }} />
        </section>

        <section className="tgi-chapter" aria-labelledby="grow-others">
          <Heading level={2} id="grow-others">
            {t(locale, "growth.others.heading")}
          </Heading>
          <div>
            {others.map((mentor) => (
              <details className="tgi-fold" key={mentor.person.slug}>
                <summary>
                  {personDisplayName(locale, mentor.person)} <span className="tgi-text--muted">{lifeLine(locale, mentor)}</span>
                </summary>
                <Stack gap={3} className="tgi-details-body">
                  <MentorMoment locale={locale} mentor={mentor} />
                  <a href={`/${locale}/people/${mentor.person.slug}`}>
                    {t(locale, "growth.profile", { person: personDisplayName(locale, mentor.person) })}
                  </a>
                </Stack>
              </details>
            ))}
          </div>
        </section>

        <Stack gap={2}>
          <Heading level={2} visualLevel={3}>
            {t(locale, "growth.limits.heading")}
          </Heading>
          <Text tone="secondary">{t(locale, "growth.limits.text")}</Text>
        </Stack>
        <Cluster gap={3}>
          <Button variant="secondary" href={`/${locale}/grow`}>
            {t(locale, "growth.all")}
          </Button>
          <Button variant="quiet" href={`/${locale}/quiz`}>
            {t(locale, "growth.quiz")}
          </Button>
        </Cluster>
      </Stack>
    </main>
  );
}
