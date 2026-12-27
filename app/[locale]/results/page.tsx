import { Fragment, type ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ATTRIBUTES, ATTRIBUTES_BY_FACET, FACETS } from "@core/attributes/attributes";
import { LAUNCH_LOCALES, type Locale, type Person } from "@core/types";
import { personDisplayName, t, type MessageKey } from "@core/i18n/index";
import { editorialText } from "@core/i18n/editorial";
import { QUIZ } from "@core/quiz/bank";
import { scoreQuiz } from "@core/quiz/scoring";
import { growthTheme, GROWTH_THEME_IDS } from "@data/mentors";
import { SEED_PEOPLE } from "@data/people/seed";
import { computeResultView } from "@core/results/resultView";
import {
  momentSources,
  nearTies,
  selectGrowthThemes,
  selectMatchStory,
  selectOwnPattern,
  type MatchStory,
  type TraitStory,
} from "@core/results/storySelection";
import { bandForScore } from "@core/interpretation/development";
import { growthPlan, growthPlanText, mentorPair, resolveMentors } from "@core/growth/growthThemes";
import { attributeName } from "@core/interpretation/rules";
import { helpsWhenKey, selectDoNotCopy } from "@core/interpretation/targetComparison";
import { PROFESSION_CATEGORIES } from "@core/people/directoryTaxonomy";
import { parseInterestScope, selectInterestMatch, type InterestScope } from "@core/matching/interestScope";
import type { RankedMatch } from "@core/matching/similarity";
import { toMatchExplorerEntries } from "@core/matching/matchExplorer";
import { NOINDEX_FOLLOW } from "@lib/seo";
import { buildShareCard } from "@core/sharing/shareCard";
import { siteUrl } from "@lib/env";
import { CANONICAL_HOST } from "@lib/canonicalHost";
import { readResultToken } from "@lib/results/readResultToken";
import {
  Button,
  Cluster,
  ComparisonBar,
  ConfidenceIndicator,
  EvidenceMoment,
  Eyebrow,
  formatLifespan,
  formatMatch,
  formatPotential,
  Grid,
  GrowthPlanCard,
  Heading,
  IdentityHero,
  initialsFromName,
  PersonCard,
  ScoreBar,
  ShareButton,
  ShareCardButton,
  Stack,
  Text,
  TraitChip,
} from "@ui/index";
import { MatchExplorer } from "./MatchExplorer";
import { SaveLastResult } from "./SaveLastResult";
import { SharedResultNotice } from "./SharedResultNotice";
import { SignInCta } from "./SignInCta";

interface PageParams {
  locale: string;
}
interface PageSearchParams {
  r?: string;
  /** Optional interest-area viewing preference — deliberately separate from
   *  `r` (the actual serialized quiz result). Missing/invalid values safely
   *  behave as "all" — see core/matching/interestScope.ts. */
  scope?: string;
}

/** Builds a Results URL that preserves `r` exactly and represents the
 *  viewing scope as its own query param, omitted entirely for "all" so the
 *  default-flow URL is unchanged from before this feature existed. */
function resultsUrl(locale: Locale, token: string, scope: InterestScope): string {
  const scopeSuffix = scope !== "all" ? `&scope=${scope}` : "";
  return `/${locale}/results?r=${encodeURIComponent(token)}${scopeSuffix}`;
}

/**
 * POST-10D STAGE A: converted from a static English-only `metadata` export
 * to locale-aware `generateMetadata` — Results is user-specific (a `?r=`
 * token) and must never be indexed, but still deserves a sensible
 * localized browser-tab title/description (refinement 1: noindex, not
 * robots.txt, is what keeps it out of search — the page must stay fully
 * crawlable). No `alternates.canonical` — a canonical tag on a per-token
 * result page would incorrectly declare one arbitrary token's URL as "the"
 * canonical Results page, and Results carries no locale-only variant a
 * canonical/hreflang pairing would even make sense for.
 */
export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = LAUNCH_LOCALES.includes(localeParam as Locale) ? (localeParam as Locale) : "en-US";
  return {
    title: t(locale, "meta.results.title"),
    description: t(locale, "meta.results.description"),
    robots: NOINDEX_FOLLOW,
  };
}

/** PHASE 8: replaces the old `humanize(id)` placeholder (raw id with
 *  underscores swapped for spaces, always English regardless of locale) —
 *  every occupation actually rendered has a real `occupation.*` key
 *  (`missingOccupationCoverage()` in `core/people/explorer.ts` guards this
 *  against a future person introducing an unauthored one). */
function occupationLabel(locale: Locale, occupationId: string | undefined): string | undefined {
  return occupationId ? t(locale, `occupation.${occupationId}` as MessageKey) : undefined;
}

const storyLine = (locale: Locale, story: TraitStory) =>
  t(locale, "story.both", { phrase: t(locale, `story.phrase.${story.comparison.attributeId}.${story.side}` as MessageKey) });

function Moment({ locale, person, story }: { locale: Locale; person: Person; story: TraitStory }) {
  if (!story.moment) return <Text tone="muted">{t(locale, "story.no_moment")}</Text>;
  return (
    <EvidenceMoment
      locale={locale}
      person={personDisplayName(locale, person)}
      text={editorialText(locale, story.moment.textKey)!}
      sources={momentSources(person, story.moment)}
    />
  );
}

/** A moment waiting a tap away. The first screen has already told one in full. */
function FoldedMoment({ locale, person, story }: { locale: Locale; person: Person; story: TraitStory }) {
  return (
    <details className="tgi-fold">
      <summary>{t(locale, "story.evidence_label", { person: personDisplayName(locale, person) })}</summary>
      <div className="tgi-details-body">
        <Moment locale={locale} person={person} story={story} />
      </div>
    </details>
  );
}

function StoryBar({ locale, story, name }: { locale: Locale; story: TraitStory; name: string }) {
  return (
    <ComparisonBar
      label={attributeName(locale, story.comparison.attributeId)}
      userScore={story.comparison.userScore}
      personScore={story.comparison.personScore}
      personName={name}
      locale={locale}
    />
  );
}

/**
 * The match, one reason for it and the moment behind that reason. Used for the
 * global closest match and, when the visitor picked an area, for the closest
 * match in that area. `showShare` keeps the one Share action on whichever is
 * shown first.
 */
function FeaturedMatch({
  locale,
  r,
  scope,
  match,
  story,
  heading,
  cardHeading,
  first,
  ties,
  note,
}: {
  locale: Locale;
  r: string;
  scope: InterestScope;
  match: RankedMatch;
  story: MatchStory;
  heading: string;
  /** The same heading as the visitor would say it, for the picture they can save. */
  cardHeading: string;
  /** The page's own heading and its Share action belong to the first match only. */
  first: boolean;
  ties: readonly RankedMatch[];
  note?: string;
}) {
  const { person } = match;
  const name = personDisplayName(locale, person);
  const { lead } = story;
  const token = encodeURIComponent(r);
  return (
    <section className="tgi-stack tgi-stack--4">
      <Heading level={first ? 1 : 2} visualLevel={3}>
        {heading}
      </Heading>
      <div className="tgi-match">
        <Stack gap={4} className="tgi-match__who">
          <IdentityHero name={name} portraitWidth="7rem" {...(person.portrait ? { portraitUrl: person.portrait.url } : {})}>
            <Stack gap={1}>
              <Heading level={first ? 2 : 3} visualLevel={1} className="tgi-person-name">
                {name}
              </Heading>
              <Text tone="muted">
                {[occupationLabel(locale, person.occupationIds[0]), formatLifespan(person.birthYear, person.deathYear, person.isLiving)]
                  .filter(Boolean)
                  .join(" · ")}
              </Text>
              <div>
                <span className="tgi-personcard__match-value tgi-numeric">{formatMatch(match.overallMatch)}</span>{" "}
                <span className="tgi-text--muted">{t(locale, "label.profile_match")}</span>
              </div>
            </Stack>
          </IdentityHero>
          {lead ? (
            <Stack gap={2}>
              {story.leadIsOrdinary ? null : <p className="tgi-match__reason">{storyLine(locale, lead)}</p>}
              <Text tone="secondary">
                {story.leadIsOrdinary
                  ? t(locale, "story.lead.ordinary", { trait: attributeName(locale, lead.comparison.attributeId) })
                  : t(locale, lead.moment ? "story.lead.moment" : "story.lead.none", { person: name })}
              </Text>
            </Stack>
          ) : null}
        </Stack>
        {lead ? (
          <Stack gap={4} className="tgi-match__why">
            <StoryBar locale={locale} story={lead} name={name} />
            {lead.moment ? <Moment locale={locale} person={person} story={lead} /> : null}
          </Stack>
        ) : null}
        <Stack gap={3} className="tgi-match__act">
          <Cluster gap={3}>
            <Button href={`/${locale}/compare/${person.slug}?r=${token}`}>{t(locale, "results.cta.full_comparison")}</Button>
            <Button
              variant="quiet"
              href={`/${locale}/people/${person.slug}${lead ? `?why=match&trait=${lead.comparison.attributeId}` : ""}`}
            >
              {t(locale, "results.cta.view_profile")}
            </Button>
          </Cluster>
          {/* Two ways to share, the private one first. The picture's props are
              the finished card and the public page: never the result token. */}
          {first ? (
            <>
              <div>
                <ShareCardButton
                  locale={locale}
                  content={buildShareCard({
                    locale,
                    person,
                    story,
                    heading: cardHeading,
                    occupation: occupationLabel(locale, person.occupationIds[0]),
                    lifespan: formatLifespan(person.birthYear, person.deathYear, person.isLiving),
                    match: formatMatch(match.overallMatch),
                  })}
                  profileUrl={`${siteUrl()}/${locale}/people/${person.slug}`}
                  siteHost={CANONICAL_HOST}
                />
              </div>
              <Stack gap={1}>
                <Text tone="muted">{t(locale, "share.disclosure.results")}</Text>
                <div>
                  <ShareButton
                    locale={locale}
                    label={t(locale, "share.results.label")}
                    shareTitle={t(locale, "meta.results.title")}
                    url={`${siteUrl()}${resultsUrl(locale, r, scope)}`}
                  />
                </div>
              </Stack>
            </>
          ) : null}
          {ties.length > 0 ? (
            <Text tone="secondary">
              {t(locale, "story.near_tie")}{" "}
              {ties.map((m, i) => (
                <span key={m.personId}>
                  {i > 0 ? ", " : ""}
                  <a href={`/${locale}/compare/${m.person.slug}?r=${token}`}>{personDisplayName(locale, m.person)}</a>
                </span>
              ))}
            </Text>
          ) : null}
          {note ? <Text tone="secondary">{note}</Text> : null}
        </Stack>
      </div>
    </section>
  );
}

function PersonRow({ locale, r, match, label }: { locale: Locale; r: string; match: RankedMatch; label?: string }) {
  const { person } = match;
  const name = personDisplayName(locale, person);
  return (
    <a className="tgi-person-row" href={`/${locale}/compare/${person.slug}?r=${encodeURIComponent(r)}`}>
      {person.portrait ? (
        // eslint-disable-next-line @next/next/no-img-element -- same licence-attributed portraits as PersonCard
        <img className="tgi-person-row__img" src={person.portrait.url} alt="" loading="lazy" />
      ) : (
        <span className="tgi-person-row__img" aria-hidden="true">
          {initialsFromName(name)}
        </span>
      )}
      <span>
        {label ? <span className="tgi-person-row__meta">{label}</span> : null}
        <span className="tgi-person-row__name">{name}</span>
        <span className="tgi-person-row__meta">{occupationLabel(locale, person.occupationIds[0])}</span>
      </span>
      <span className="tgi-personcard__match-value tgi-numeric">{formatMatch(match.overallMatch)}</span>
    </a>
  );
}

/**
 * Compact Results-only control (section H): explore another interest area
 * without retaking the quiz. Plain URL navigation — preserves `r` exactly,
 * changes only `scope` — so it works with browser back/forward and needs no
 * client-side state. Always rendered (even at scope "all") so a user who
 * ignored the quiz-intro picker can still reach a category view afterward.
 */
function InterestScopeSwitcher({ locale, r, current }: { locale: Locale; r: string; current: InterestScope }) {
  const options: { id: InterestScope; label: string }[] = [
    { id: "all", label: t(locale, "people.directory.all") },
    ...PROFESSION_CATEGORIES.map((c) => ({ id: c.id, label: t(locale, c.labelKey) })),
  ];
  return (
    <nav aria-label={t(locale, "results.interest_switcher_label")}>
      <Cluster gap={3}>
        {options.map((opt) =>
          opt.id === current ? (
            <Text key={opt.id} tone="secondary">
              <strong aria-current={true}>{opt.label}</strong>
            </Text>
          ) : (
            <Button key={opt.id} variant="quiet" href={resultsUrl(locale, r, opt.id)}>
              {opt.label}
            </Button>
          ),
        )}
      </Cluster>
    </nav>
  );
}

export default async function ResultsPage({
  params,
  searchParams,
}: {
  params: Promise<PageParams>;
  searchParams: Promise<PageSearchParams>;
}) {
  const { locale: localeParam } = await params;
  if (!LAUNCH_LOCALES.includes(localeParam as Locale)) notFound();
  const locale = localeParam as Locale;

  const { r, scope: rawScope } = await searchParams;
  const decoded = readResultToken(r);
  const interestScope = parseInterestScope(rawScope);

  if (!decoded) {
    return (
      <main className="tgi-container" style={{ paddingTop: "5rem", paddingBottom: "6rem" }}>
        <Stack gap={5} className="tgi-measure-stack">
          <Eyebrow>{t(locale, "site.name")}</Eyebrow>
          <Heading level={1}>{t(locale, "results.invalid.title")}</Heading>
          <Text tone="secondary">{t(locale, "results.invalid.body")}</Text>
          <div>
            <Button size="lg" href={`/${locale}/quiz`}>
              {t(locale, "results.invalid.cta")}
            </Button>
          </div>
        </Stack>
      </main>
    );
  }

  const user = scoreQuiz({
    quiz: QUIZ,
    responses: decoded.responses,
    profileId: `web_${r}`,
    completedAt: new Date(0).toISOString(),
  });

  // Shared with buildResultSnapshot.ts, so a saved result and this page never disagree.
  const { results, greatness, highlights } = computeResultView(user, SEED_PEOPLE);
  const closest = results.closest;
  const peopleById = new Map(SEED_PEOPLE.map((p) => [p.id, p]));

  // Interest-area viewing preference: a pure post-hoc filter over the
  // already-computed, already-honest `results.ranked` — never a second
  // matching calculation. See core/matching/interestScope.ts.
  const interestCategory = PROFESSION_CATEGORIES.find((c) => c.id === interestScope);
  const interestMatch = interestCategory ? selectInterestMatch(results.ranked, interestScope) : undefined;
  const interestIsGlobalClosest = Boolean(interestMatch && closest && interestMatch.personId === closest.personId);
  const areaMatch = interestIsGlobalClosest ? undefined : interestMatch;

  // Everything below only chooses what to say about a finished match; see storySelection.ts.
  const story = closest ? selectMatchStory(user, closest.person) : undefined;
  const closestName = closest ? personDisplayName(locale, closest.person) : "";
  const used = new Set(
    story
      ? [story.lead, ...story.shared, story.personFurther, story.userFurther].flatMap((s) => (s ? [s.comparison.attributeId] : []))
      : [],
  );
  const ownPattern = selectOwnPattern(user, used);
  const dontCopy = closest ? selectDoNotCopy(closest.person, user.scores, 1)[0] : undefined;
  const themes = selectGrowthThemes(user, story?.personFurther?.comparison.attributeId, GROWTH_THEME_IDS);
  // Each theme shows people the visitor has not met yet on this page, where it can.
  const met = new Set(closest ? [closest.person.slug] : []);
  const growth = themes.map((id) => {
    const mentors = mentorPair(resolveMentors(growthTheme(id)!, SEED_PEOPLE), met);
    if (mentors[0]) met.add(mentors[0].person.slug);
    return { id, mentors };
  });
  const others = [
    ...results.ranked
      .filter((m) => m.personId !== closest?.personId && m.personId !== results.unexpected?.personId)
      .slice(0, results.unexpected ? 2 : 3)
      .map((match) => ({ match, label: undefined as string | undefined })),
    ...(results.unexpected ? [{ match: results.unexpected, label: t(locale, "label.unexpected_match") }] : []),
  ];

  const chapters: { key: string; heading: string; body: ReactNode; after?: ReactNode }[] = [];
  if (closest && story) {
    if (story.shared.length > 0) {
      chapters.push({
        key: "share",
        heading: t(locale, "results.share.heading", { person: closestName }),
        body: (
          <Stack gap={4}>
            <Text tone="secondary">{t(locale, "results.share.intro", { person: closestName })}</Text>
            <div className="tgi-pair">
              {story.shared.map((s, i) => (
                <Stack gap={3} key={s.comparison.attributeId}>
                  <StoryBar locale={locale} story={s} name={closestName} />
                  <Text tone="secondary">{storyLine(locale, s)}</Text>
                  {i === 0 && s.moment ? <FoldedMoment locale={locale} person={closest.person} story={s} /> : null}
                </Stack>
              ))}
            </div>
          </Stack>
        ),
      });
    }
    chapters.push({
      key: "differ",
      heading: t(locale, "results.differ.heading"),
      body: (
        <Stack gap={5}>
          <div className="tgi-pair">
            {story.personFurther ? (
              <Stack gap={3}>
                <Heading level={3}>{t(locale, "results.comparison.person_higher", { person: closestName })}</Heading>
                <StoryBar locale={locale} story={story.personFurther} name={closestName} />
                {story.personFurther.moment ? (
                  <FoldedMoment locale={locale} person={closest.person} story={story.personFurther} />
                ) : (
                  <Moment locale={locale} person={closest.person} story={story.personFurther} />
                )}
              </Stack>
            ) : null}
            {story.userFurther ? (
              <Stack gap={3}>
                <Heading level={3}>{t(locale, "label.your_advantage")}</Heading>
                <StoryBar locale={locale} story={story.userFurther} name={closestName} />
                <Text tone="secondary">{t(locale, helpsWhenKey(story.userFurther.comparison.attributeId) as MessageKey)}</Text>
              </Stack>
            ) : null}
          </div>
          {dontCopy ? (
            <details className="tgi-fold">
              <summary>{t(locale, "compare.section.dont_copy")}</summary>
              <Text tone="secondary" className="tgi-details-body">
                {t(locale, (dontCopy.tradeoffKey ?? dontCopy.key) as MessageKey, {
                  trait: dontCopy.attributeId ? attributeName(locale, dontCopy.attributeId) : "",
                  person: closestName,
                  score: Math.round(dontCopy.score ?? 0),
                })}
              </Text>
            </details>
          ) : null}
          {results.opposite ? (
            <Text tone="muted">
              <a href={`/${locale}/compare/${results.opposite.person.slug}?r=${encodeURIComponent(r!)}`}>
                {t(locale, "results.differ.opposite", { person: personDisplayName(locale, results.opposite.person) })}
              </a>
            </Text>
          ) : null}
        </Stack>
      ),
      // Signed-out visitors can save here: after everything about their match, before the rest.
      after: <SignInCta locale={locale} resultToken={r!} />,
    });
  }
  chapters.push({
    key: "pattern",
    heading: t(locale, "results.pattern.heading"),
    body: (
      <Stack gap={5}>
        <div className="tgi-pair">
          {ownPattern.map((d) => (
            <Stack gap={2} key={d.attributeId}>
              <p className="tgi-match__reason">
                {t(locale, "story.you", { phrase: t(locale, `story.phrase.${d.attributeId}.${d.z >= 0 ? "high" : "low"}` as MessageKey) })}
              </p>
              <ScoreBar label={attributeName(locale, d.attributeId)} score={d.score} locale={locale} />
            </Stack>
          ))}
        </div>
        <Stack gap={1}>
          <Heading level={3}>{t(locale, "label.greatness_potential")}</Heading>
          <p className="tgi-potential tgi-numeric">{formatPotential(greatness.score)}</p>
          <Text tone="secondary">{t(locale, `greatness.band.${greatness.bandId}` as MessageKey)}</Text>
          <Text tone="muted">{t(locale, "result.greatness.short")}</Text>
        </Stack>
        <details className="tgi-fold">
          <summary>{t(locale, "results.trait_profile.all")}</summary>
          <Stack gap={6} className="tgi-details-body">
            <Text tone="muted">{t(locale, "results.section.trait_profile.intro")}</Text>
            <Cluster gap={2}>
              {highlights.map((h) => (
                <TraitChip key={h.attributeId} label={attributeName(locale, h.attributeId)} score={h.score} locale={locale} />
              ))}
            </Cluster>
            {FACETS.map((facet) => {
              const ids = [...ATTRIBUTES_BY_FACET[facet]].sort((a, b) => {
                const za = Math.abs((user.scores[a] - ATTRIBUTES[a].reference.mean) / ATTRIBUTES[a].reference.sd);
                const zb = Math.abs((user.scores[b] - ATTRIBUTES[b].reference.mean) / ATTRIBUTES[b].reference.sd);
                return zb - za;
              });
              return (
                <Stack gap={3} key={facet}>
                  <Heading level={3}>{t(locale, `facet.${facet}` as MessageKey)}</Heading>
                  {ids.map((id) => (
                    <ScoreBar
                      key={id}
                      label={attributeName(locale, id)}
                      score={user.scores[id]}
                      locale={locale}
                      trailing={<ConfidenceIndicator confidence={user.confidence[id]} locale={locale} showLabel={false} />}
                    />
                  ))}
                </Stack>
              );
            })}
          </Stack>
        </details>
      </Stack>
    ),
  });
  if (closest) {
    chapters.push({
      key: "others",
      heading: t(locale, "results.others.heading"),
      body: (
        <Stack gap={4}>
          <div>
            {others.map(({ match, label }) => (
              <PersonRow key={match.personId} locale={locale} r={r!} match={match} {...(label ? { label } : {})} />
            ))}
          </div>
          <div>
            <details className="tgi-fold" open={interestScope !== "all"}>
              <summary>{t(locale, "results.interest_switcher_label")}</summary>
              <div className="tgi-details-body">
                <InterestScopeSwitcher locale={locale} r={r!} current={interestScope} />
              </div>
            </details>
            <details className="tgi-fold">
              <summary>{t(locale, "results.section.category_matches")}</summary>
              <Stack gap={4} className="tgi-details-body">
                <Text tone="muted">{t(locale, "results.section.category_matches.intro")}</Text>
                <Grid min="14rem" className="tgi-results-discovery-grid">
                  {FACETS.map((facet) => {
                    const cm = results.categoryMatches.find((c) => c.facet === facet);
                    const p = cm ? peopleById.get(cm.personId) : undefined;
                    if (!cm || !p) return null;
                    return (
                      <PersonCard
                        key={facet}
                        name={personDisplayName(locale, p)}
                        subtitle={t(locale, `facet.match.${facet}` as MessageKey)}
                        href={`/${locale}/people/${p.slug}`}
                        match={cm.match}
                        locale={locale}
                        {...(p.portrait ? { portraitUrl: p.portrait.url } : {})}
                      />
                    );
                  })}
                </Grid>
              </Stack>
            </details>
            {/* The whole eligible ranking, filterable. Only the compact projection
                crosses to the browser — see core/matching/matchExplorer.ts. Open
                when the visitor has already asked for an area. */}
            <details className="tgi-fold" open={interestScope !== "all"}>
              <summary>{t(locale, "results.others.explore", { count: results.ranked.length })}</summary>
              <div className="tgi-details-body">
                <MatchExplorer
                  key={interestScope}
                  locale={locale}
                  token={r!}
                  entries={toMatchExplorerEntries(results.ranked)}
                  initialScope={interestScope}
                />
              </div>
            </details>
          </div>
        </Stack>
      ),
    });
  }
  if (themes.length > 0) {
    chapters.push({
      key: "growth",
      heading: t(locale, "results.growth.heading"),
      body: (
        <Stack gap={3}>
          <Text tone="secondary">{t(locale, "results.growth.intro")}</Text>
          <div>
            {growth.map(({ id, mentors: [mentor, another] }) => {
              const plan = growthPlan(locale, id, bandForScore(user.scores[id]));
              return (
                <details className="tgi-fold" key={id}>
                  <summary>{attributeName(locale, id)}</summary>
                  <Stack gap={3} className="tgi-details-body">
                    {mentor ? (
                      <EvidenceMoment
                        locale={locale}
                        person={personDisplayName(locale, mentor.person)}
                        text={editorialText(locale, mentor.moment.textKey)!}
                        sources={momentSources(mentor.person, mentor.moment)}
                      />
                    ) : null}
                    <Heading level={3}>{t(locale, "results.growth.try")}</Heading>
                    <GrowthPlanCard
                      locale={locale}
                      plan={plan}
                      copyText={growthPlanText(locale, id, plan, `${siteUrl()}/${locale}/grow/${id}`)}
                    />
                    {another ? (
                      <Text tone="secondary">
                        {t(locale, "growth.else")}{" "}
                        <a href={`/${locale}/people/${another.person.slug}`}>{personDisplayName(locale, another.person)}</a>
                      </Text>
                    ) : null}
                    <a href={`/${locale}/grow/${id}`}>{t(locale, "growth.more")}</a>
                  </Stack>
                </details>
              );
            })}
          </div>
          <a href={`/${locale}/grow`}>{t(locale, "growth.all")}</a>
        </Stack>
      ),
    });
  }
  // The match itself is chapter one.
  const total = chapters.length + 1;

  return (
    <main className="tgi-container tgi-results">
      {/* Remembers this result in the browser, so a person page can offer a
          comparison later — see SaveLastResult.tsx. Renders nothing. */}
      <SaveLastResult token={r!} />
      <SharedResultNotice locale={locale} token={r!} />
      <Stack gap={7}>
        {closest && story ? (
          <>
            {/* A chosen area shows its own closest match first; the overall
                closest match always follows unless it is the same person. */}
            {areaMatch && interestCategory ? (
              <FeaturedMatch
                locale={locale}
                r={r!}
                scope={interestScope}
                match={areaMatch}
                story={selectMatchStory(user, areaMatch.person)}
                heading={t(locale, "results.interest_heading", { category: t(locale, interestCategory.labelKey) })}
                cardHeading={t(locale, "share.card.heading_area", { category: t(locale, interestCategory.labelKey) })}
                first
                ties={[]}
              />
            ) : null}
            <FeaturedMatch
              locale={locale}
              r={r!}
              scope={interestScope}
              match={closest}
              story={story}
              heading={
                areaMatch
                  ? t(locale, "results.interest_heading_global")
                  : interestIsGlobalClosest && interestCategory
                    ? t(locale, "results.interest_heading", { category: t(locale, interestCategory.labelKey) })
                    : t(locale, "results.story.heading")
              }
              cardHeading={t(locale, "share.card.heading")}
              first={!areaMatch}
              ties={nearTies(results.ranked).slice(0, 3)}
              {...(interestIsGlobalClosest ? { note: t(locale, "results.interest_duplicate_note") } : {})}
            />
          </>
        ) : (
          <Heading level={1}>{t(locale, "results.hero.title")}</Heading>
        )}

        {chapters.map((c, i) => (
          <Fragment key={c.key}>
            <section className="tgi-chapter" id={c.key === "differ" ? "comparison" : undefined} aria-labelledby={`chapter-${c.key}`}>
              <div>
                <p className="tgi-chapter__n">{t(locale, "results.chapter", { n: i + 2, total })}</p>
                <Heading level={2} id={`chapter-${c.key}`}>
                  {c.heading}
                </Heading>
              </div>
              {c.body}
            </section>
            {c.after}
          </Fragment>
        ))}

        {/* The links carry no result: the report page reads it from this browser. */}
        <section className="tgi-deep-cta" aria-labelledby="deep-inside">
          <Stack gap={3}>
            <Eyebrow>Deep Inside</Eyebrow>
            <Heading level={2} id="deep-inside">
              {t(locale, "results.deep.heading")}
            </Heading>
            <Text tone="secondary">{t(locale, "results.deep.body")}</Text>
            <Cluster gap={3}>
              <Button href={`/${locale}/deep-inside/mine`}>{t(locale, "results.deep.open")}</Button>
              <Button variant="quiet" href={`/${locale}/deep-inside`}>
                {t(locale, "results.deep_sample")}
              </Button>
            </Cluster>
          </Stack>
        </section>

        <details className="tgi-fold">
          <summary>{t(locale, "results.method.toggle")}</summary>
          <Stack gap={3} className="tgi-details-body tgi-measure-stack">
            <Text tone="secondary">{t(locale, "results.method.intro")}</Text>
            <Stack gap={2} as="ul">
              {([1, 2, 3, 4, 5] as const).map((n) => (
                <li key={n}>
                  <Text tone="secondary">{t(locale, `results.method.step${n}`)}</Text>
                </li>
              ))}
            </Stack>
            <Text tone="secondary">
              {t(locale, "result.greatness.explainer")} {t(locale, "result.greatness.how")}
            </Text>
          </Stack>
        </details>

        <Cluster gap={3}>
          <Button variant="secondary" href={`/${locale}/quiz`}>
            {t(locale, "results.cta.retake")}
          </Button>
          <Button variant="quiet" href={`/${locale}/people`}>
            {t(locale, "person.back_to_people")}
          </Button>
        </Cluster>
      </Stack>
    </main>
  );
}
