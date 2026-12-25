import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LAUNCH_LOCALES, type Locale } from "@core/types";
import { personDisplayName, t, type MessageKey } from "@core/i18n/index";
import { editorialText } from "@core/i18n/editorial";
import { attributeName } from "@core/interpretation/rules";
import { momentSources, traitMoment } from "@core/results/storySelection";
import { LANDING_EXAMPLE, LANDING_PEOPLE } from "@data/landingExample";
import { SEED_PEOPLE } from "@data/people/seed";
import { localizedAlternates } from "@lib/seo";
import { QUIZ } from "@core/quiz/bank";
import { LastResultLink } from "./LastResultLink";
import {
  Button,
  ComparisonBar,
  Display,
  EvidenceMoment,
  formatLifespan,
  formatMatch,
  Heading,
  IdentityHero,
  Stack,
  Text,
} from "@ui/index";

interface PageParams {
  locale: string;
}

/**
 * POST-10D STAGE A: Landing had no `generateMetadata` at all before this —
 * it inherited only the generic `app/(default)/layout.tsx` title/
 * description. Self canonical + hreflang alternates via `localizedAlternates`
 * (pathSuffix `""`, since Landing's URL is exactly `/{locale}`).
 */
export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = LAUNCH_LOCALES.includes(localeParam as Locale) ? (localeParam as Locale) : "en-US";
  return {
    title: t(locale, "meta.landing.title"),
    description: t(locale, "meta.landing.description"),
    alternates: localizedAlternates(locale, ""),
  };
}

const personBySlug = (slug: string) => SEED_PEOPLE.find((p) => p.slug === slug)!;

/** A fixed, labelled example of what a visitor gets back. Checked against the engine by landingExample.test.ts. */
function ExampleResult({ locale }: { locale: Locale }) {
  const person = personBySlug(LANDING_EXAMPLE.personSlug);
  const name = personDisplayName(locale, person);
  const moment = traitMoment(person, LANDING_EXAMPLE.attributeId)!;
  return (
    <section className="tgi-landing-example" aria-labelledby="landing-example">
      <Stack gap={4}>
        <Heading level={2} visualLevel={3} id="landing-example">
          {t(locale, "landing.example.label")}
        </Heading>
        <IdentityHero name={name} portraitWidth="6.5rem" portraitUrl={person.portrait!.url}>
          <Stack gap={1}>
            <p className="tgi-landing-example__name tgi-person-name">{name}</p>
            <Text tone="muted">
              {t(locale, `occupation.${person.occupationIds[0]}` as MessageKey)} ·{" "}
              {formatLifespan(person.birthYear, person.deathYear, person.isLiving)}
            </Text>
            <div>
              <span className="tgi-personcard__match-value tgi-numeric">{formatMatch(LANDING_EXAMPLE.match)}</span>{" "}
              <span className="tgi-text--muted">{t(locale, "label.profile_match")}</span>
            </div>
          </Stack>
        </IdentityHero>
        <p className="tgi-match__reason">
          {t(locale, "story.both", { phrase: t(locale, `story.phrase.${LANDING_EXAMPLE.attributeId}.high` as MessageKey) })}
        </p>
        <ComparisonBar
          label={attributeName(locale, LANDING_EXAMPLE.attributeId)}
          userScore={LANDING_EXAMPLE.userScore}
          personScore={LANDING_EXAMPLE.personScore}
          personName={name}
          locale={locale}
        />
        <EvidenceMoment locale={locale} person={name} text={editorialText(locale, moment.textKey)!} sources={momentSources(person, moment)} />
        <Text tone="muted">{t(locale, "landing.example.note")}</Text>
      </Stack>
    </section>
  );
}

/**
 * Landing: one promise, one action, and a real example that shows what the
 * promise means. Phone order is headline, action, example; from 1024px the
 * example sits beside the headline. Everything below explains or widens it.
 */
export default async function LandingPage({ params }: { params: Promise<PageParams> }) {
  const { locale: localeParam } = await params;
  if (!LAUNCH_LOCALES.includes(localeParam as Locale)) notFound();
  const locale = localeParam as Locale;
  const matchable = SEED_PEOPLE.filter((p) => p.isMatchEligible).length;
  const readable = SEED_PEOPLE.filter((p) => p.isDirectoryVisible && !p.isMatchEligible).length;

  return (
    <main className="tgi-container tgi-landing">
      <div className="tgi-landing-hero">
        <Stack gap={4}>
          <Display className="tgi-landing-headline">{t(locale, "landing.title")}</Display>
          <Text tone="secondary" className="tgi-landing-lede">
            {t(locale, "landing.subtitle", { count: QUIZ.questions.length })}
          </Text>
          <Stack gap={2} className="tgi-landing-cta-stack">
            <Button href={`/${locale}/quiz`} size="lg" className="tgi-landing-cta-primary">
              {t(locale, "landing.cta_primary")}
            </Button>
            <Text tone="muted">{t(locale, "landing.meta")}</Text>
            <Button href={`/${locale}/people`} variant="quiet" className="tgi-landing-cta-secondary">
              <span className="tgi-landing-cta-secondary__label">
                {t(locale, "landing.cta_secondary")}
                <span aria-hidden="true" className="tgi-landing-cta-secondary__arrow">
                  →
                </span>
              </span>
            </Button>
            <LastResultLink locale={locale} className="tgi-landing-cta-secondary" />
          </Stack>
        </Stack>
        <ExampleResult locale={locale} />
      </div>

      <section className="tgi-chapter" aria-labelledby="landing-back">
        <Heading level={2} id="landing-back">
          {t(locale, "landing.back.heading")}
        </Heading>
        <Stack gap={4}>
          {(["reason", "source", "same"] as const).map((k) => (
            <p className="tgi-landing-point" key={k}>
              <strong>{t(locale, `landing.back.${k}.title`)}</strong> {t(locale, `landing.back.${k}.body`)}
            </p>
          ))}
        </Stack>
      </section>

      <section className="tgi-landing-people" aria-labelledby="landing-people">
        <Stack gap={4}>
          <Heading level={2} id="landing-people">
            {t(locale, "landing.people.heading", { count: matchable })}
          </Heading>
          <ul className="tgi-landing-people__list">
            {LANDING_PEOPLE.map((slug) => {
              const person = personBySlug(slug);
              return (
                <li key={slug}>
                  <a href={`/${locale}/people/${slug}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- same self-hosted portraits as PersonCard */}
                    <img src={person.portrait!.url} alt="" loading="lazy" />
                    <span className="tgi-person-name">{personDisplayName(locale, person)}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <Text tone="muted">{t(locale, "landing.people.note", { count: readable })}</Text>
        </Stack>
      </section>
    </main>
  );
}
