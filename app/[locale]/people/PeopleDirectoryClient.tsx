"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { ATTRIBUTES, type AttributeId } from "@core/attributes/attributes";
import type { Era, Locale } from "@core/types";
import { personDisplayName, t, type MessageKey } from "@core/i18n/index";
// Compact, client-safe projection of SEED_PEOPLE — never the full dataset
// (sources, doNotCopyKeys, explanation keys, ...) in this client bundle.
// See src/core/people/personIndex.ts for the full architectural reasoning.
import { PEOPLE_INDEX } from "@data/people/peopleIndex.generated";
import { expandPeopleIndex } from "@core/people/personIndex";
import {
  availableFilterOptions,
  countDirectoryListable,
  explorePeople,
  type PeopleFilter,
  type PeopleSortKey,
} from "@core/people/explorer";
import {
  DIRECTORY_TRAIT_MIN_CONFIDENCE,
  DIRECTORY_TRAIT_MIN_Z,
  PERSONALITY_TAXONOMY,
  PROFESSION_CATEGORIES,
} from "@core/people/directoryTaxonomy";
import {
  Cluster,
  Eyebrow,
  formatLifespan,
  Grid,
  Heading,
  PersonCard,
  Select,
  Stack,
  Text,
  TextField,
  VisuallyHidden,
} from "@ui/index";
import { LastResultLink } from "../LastResultLink";

const SORT_KEYS: readonly PeopleSortKey[] = [
  "name_asc",
  "name_desc",
  "birth_year_asc",
  "birth_year_desc",
  "confidence_desc",
];

const ALL_VALUE = "";

/** How long the result count must stay unchanged before it is announced, so
 *  typing a query produces one announcement rather than one per keystroke. */
const COUNT_ANNOUNCE_DELAY_MS = 800;

type DirectoryPerson = ReturnType<typeof expandPeopleIndex>[number];

// Memoized per card: a sort only moves cards and clearing a filter only adds
// the missing ones, so neither has to re-render the cards already on screen.
const DirectoryCard = memo(function DirectoryCard({ person, locale }: { person: DirectoryPerson; locale: Locale }) {
  return (
    <PersonCard
      name={personDisplayName(locale, person)}
      subtitle={[
        person.occupationIds[0] ? t(locale, `occupation.${person.occupationIds[0]}` as MessageKey) : undefined,
        t(locale, `era.${person.era}` as MessageKey),
      ]
        .filter(Boolean)
        .join(" · ")}
      lifespan={formatLifespan(person.birthYear, person.deathYear, person.isLiving)}
      href={`/${locale}/people/${person.slug}`}
      locale={locale}
      {...(person.portraitUrl ? { portraitUrl: person.portraitUrl } : {})}
    />
  );
});

/** Cards drawn at once when the list changes (more than any first screen),
 *  and how many are appended after each following frame. */
const FIRST_BATCH = 48;
const NEXT_BATCH = 96;

// Rebuilding about a thousand cards in one go blocks a slow phone for up to a
// second or more, so a changed list is drawn in frame-sized batches. Every card
// still ends up in the DOM, so scrolling, tab order and find-in-page are those
// of one long list. The first mount (server HTML, hydration, back navigation)
// draws everything. `content-visibility: auto` on the cards was tried and
// dropped: it made scrolling on a throttled phone profile about 1.5 to 3 times
// slower.
const DirectoryGrid = memo(function DirectoryGrid({
  people,
  locale,
}: {
  people: readonly DirectoryPerson[];
  locale: Locale;
}) {
  const [drawn, setDrawn] = useState({ people, count: people.length });
  // Adjusted during render, not in an effect: a new list must never be drawn
  // in full once before being cut back to the first batch. A search that
  // returns the same people in the same order (a trailing space, say) has
  // nothing to redraw.
  if (drawn.people !== people) {
    const unchanged =
      drawn.people.length === people.length && people.every((person, i) => person === drawn.people[i]);
    setDrawn({ people, count: unchanged ? drawn.count : FIRST_BATCH });
  }

  useEffect(() => {
    if (drawn.count >= drawn.people.length) return;
    // A timeout inside the frame callback, so the previous batch paints first.
    let timer: ReturnType<typeof setTimeout>;
    const frame = requestAnimationFrame(() => {
      timer = setTimeout(() => setDrawn({ people: drawn.people, count: drawn.count + NEXT_BATCH }));
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [drawn]);

  // The empty message is rendered here, not by the caller, so this component
  // stays mounted through it and the list that follows is batched too.
  if (people.length === 0) return <Text tone="muted">{t(locale, "people.directory.empty")}</Text>;

  return (
    <Grid min="14rem" className="tgi-results-discovery-grid tgi-directory-grid">
      {people.slice(0, drawn.count).map((person) => (
        <DirectoryCard key={person.id} person={person} locale={locale} />
      ))}
    </Grid>
  );
});

/** One entry per selected taxonomy chip, for the selected-filter summary
 *  row (Part G) — carries enough to render a label and to remove itself. */
interface SelectedChip {
  key: string;
  labelKey: MessageKey;
  onRemove: () => void;
}

/**
 * POST-10D STAGE A: extracted from `page.tsx` unchanged (interactive
 * search/filter/sort state can't live in a Server Component) so `page.tsx`
 * can become a thin Server Component that owns `generateMetadata` —
 * `export const metadata`/`generateMetadata` are only legal in Server
 * Components, which a `"use client"` page structurally can never be. `locale`
 * is now a prop instead of `useParams()`, since the server parent already
 * resolves and validates it. No UI, behavior, or route-shape change.
 *
 * DIRECTORY TAXONOMY REDESIGN (2026-08, `directory_taxonomy_v1`): the old
 * single flat `tagIds` checklist (hidden in a `<details>` dropdown) was
 * replaced by two sections driven by `src/core/people/directoryTaxonomy.ts`
 * — Profession/Activity (grouped `fieldIds`) and Personality/Trait (grouped
 * canonical attributes). See that module's doc comment for the full
 * derivation rationale. `tagIds` itself is untouched and still powers
 * search.
 *
 * PROGRESSIVE DISCLOSURE (2026-08 follow-up): those two sections rendered
 * fully expanded by default, pushing the results grid far down the page.
 * Each is now its own native `<details>`, collapsed by default — same
 * zero-JS accessible pattern already used for the all-traits/how-it-was-
 * calculated disclosures on the Results page (see components.css's shared
 * `details > summary` chevron rule). Filter STATE (`fieldIds`/`traitIds`)
 * lives in this component regardless of a section's open/closed DOM state,
 * so collapsing/reopening never loses a selection. A collapsed section
 * that still has an active selection says so in its own heading (e.g.
 * "Personality & Traits · 2 selected") rather than hiding that fact.
 */
export function PeopleDirectoryClient({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState("");
  const [era, setEra] = useState<string>(ALL_VALUE);
  const [region, setRegion] = useState<string>(ALL_VALUE);
  const [sort, setSort] = useState<PeopleSortKey>("name_asc");
  const [fieldIds, setFieldIds] = useState<readonly string[]>([]);
  const [traitIds, setTraitIds] = useState<readonly AttributeId[]>([]);

  // Expands the compact, tuple-encoded PEOPLE_INDEX (small on the wire) back
  // into the object-shaped attributes explorer.ts's existing, already-tested
  // logic expects — once per mount, never per keystroke. See
  // src/core/people/personIndex.ts's doc comment for the full reasoning.
  const people = useMemo(() => expandPeopleIndex(PEOPLE_INDEX), []);

  const options = useMemo(() => availableFilterOptions(people), [people]);
  // The index carries every production person, including ones the Directory
  // never lists, so `people.length` is not the total to count results out of.
  const listableTotal = useMemo(() => countDirectoryListable(people), [people]);

  // Selected personality chips OR within the facet they belong to, AND
  // across different facets: partition the flat selection by
  // ATTRIBUTES[id].facet (the canonical facet assignment — not a second,
  // directory-specific grouping) into one traitScoreGroups entry per
  // facet that has >=1 selection. A single-facet selection reproduces
  // plain OR; multiple facets is what makes it AND across them.
  const traitScoreGroups = useMemo(() => {
    if (traitIds.length === 0) return [];
    const byFacet = new Map<string, AttributeId[]>();
    for (const id of traitIds) {
      const facet = ATTRIBUTES[id].facet;
      const group = byFacet.get(facet);
      if (group) group.push(id);
      else byFacet.set(facet, [id]);
    }
    return [...byFacet.values()].map((attributeIds) => ({
      attributeIds,
      minZ: DIRECTORY_TRAIT_MIN_Z,
      minConfidence: DIRECTORY_TRAIT_MIN_CONFIDENCE,
    }));
  }, [traitIds]);

  const filter: PeopleFilter = useMemo(
    () => ({
      // Directory default visibility is governed by `isDirectoryVisible`
      // alone (`directoryVisibleOnly` stays at its own default-true), not by
      // match eligibility — a fully published, honestly-scored profile can
      // be directory-visible while not match-eligible (see
      // docs/checkpoints/profile-publication-vs-match-eligibility.md).
      // Explicitly lifting this separate gate is what makes that possible;
      // it does not by itself expose any *additional* profile today (every
      // current profile's `isDirectoryVisible` still mirrors
      // `isMatchEligible`), it only stops conflating the two concepts.
      matchEligibleOnly: false,
      ...(era !== ALL_VALUE ? { eras: [era as Era] } : {}),
      ...(region !== ALL_VALUE ? { regionCodes: [region] } : {}),
      ...(fieldIds.length > 0 ? { fieldIds } : {}),
      ...(traitScoreGroups.length > 0 ? { traitScoreGroups } : {}),
    }),
    [era, region, fieldIds, traitScoreGroups],
  );

  // Directory cards render `personDisplayName(locale, person)` (see the
  // PersonCard `name` prop below) — sorting must use that same resolved
  // string, never the hidden `canonicalName`, or a Korean-locale Directory
  // would visually show Korean names ordered by their invisible English
  // identity. Search matches the same resolved name, so typing what a card
  // shows finds it. See explorer.ts's `NameSortContext` doc comment.
  const nameSort = useMemo(
    () => ({ locale, displayNameFor: (person: (typeof people)[number]) => personDisplayName(locale, person) }),
    [locale],
  );

  const results = useMemo(
    () => explorePeople(people, { query, filter, sort, nameSort }),
    [people, query, filter, sort, nameSort],
  );

  const isFiltered =
    query.trim() !== "" || era !== ALL_VALUE || region !== ALL_VALUE || fieldIds.length > 0 || traitIds.length > 0;

  const countText = isFiltered
    ? t(locale, "people.directory.count_filtered", { count: results.length, total: listableTotal })
    : t(locale, "people.directory.count", { count: results.length });

  // Screen readers hear the count from a separate live region, only once it
  // has settled, and not on first load.
  const initialCountText = useRef(countText);
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnnouncement((current) => (current === "" && countText === initialCountText.current ? "" : countText));
    }, COUNT_ANNOUNCE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [countText]);

  function toggleField(id: string) {
    setFieldIds((current) => (current.includes(id) ? current.filter((f) => f !== id) : [...current, id]));
  }

  function toggleTrait(id: AttributeId) {
    setTraitIds((current) => (current.includes(id) ? current.filter((t) => t !== id) : [...current, id]));
  }

  function clearAll() {
    setQuery("");
    setEra(ALL_VALUE);
    setRegion(ALL_VALUE);
    setFieldIds([]);
    setTraitIds([]);
  }

  // Only taxonomy chip selections appear in the summary row — era/region
  // already show their own state in their own <select>, and the search box
  // shows its own text; repeating them here would be redundant, not helpful.
  const selectedChips: SelectedChip[] = [
    ...fieldIds.map(
      (id): SelectedChip => ({
        key: `field-${id}`,
        labelKey: `field.${id}` as MessageKey,
        onRemove: () => toggleField(id),
      }),
    ),
    ...traitIds.map(
      (id): SelectedChip => ({
        key: `trait-${id}`,
        labelKey: `attribute.${id}` as MessageKey,
        onRemove: () => toggleTrait(id),
      }),
    ),
  ];

  const visibleFieldIds = new Set(options.fieldIds);
  const visibleAttributeIds = useMemo(
    () => new Set(people.flatMap((p) => p.attributes.map((a) => a.attributeId))),
    [people],
  );

  return (
    <main className="tgi-container tgi-directory-main">
      <Stack gap={7} className="tgi-directory-shell">
        <Stack gap={3}>
          <Eyebrow>The Great Inside</Eyebrow>
          <Heading level={1}>{t(locale, "people.directory.title")}</Heading>
          <Text tone="secondary">{t(locale, "people.directory.intro")}</Text>
          <Text tone="muted">{t(locale, "people.directory.matching_note")}</Text>
          <LastResultLink locale={locale} className="tgi-directory-result-link" />
        </Stack>

        <Stack gap={5} className="tgi-directory-filters">
          <Cluster gap={3} className="tgi-filter-bar">
            <TextField
              value={query}
              onChange={setQuery}
              placeholder={t(locale, "people.directory.search_placeholder")}
              ariaLabel={t(locale, "people.directory.search_placeholder")}
              className="tgi-field--grow"
            />
            <Select
              value={era}
              onChange={setEra}
              ariaLabel={t(locale, "people.directory.era_label")}
              options={[
                { value: ALL_VALUE, label: `${t(locale, "people.directory.era_label")}: ${t(locale, "people.directory.all")}` },
                ...options.eras.map((e) => ({ value: e, label: t(locale, `era.${e}` as MessageKey) })),
              ]}
            />
            <Select
              value={region}
              onChange={setRegion}
              ariaLabel={t(locale, "people.directory.region_label")}
              options={[
                {
                  value: ALL_VALUE,
                  label: `${t(locale, "people.directory.region_label")}: ${t(locale, "people.directory.all")}`,
                },
                ...options.regionCodes.map((r) => ({ value: r, label: t(locale, `region.${r}` as MessageKey) })),
              ]}
            />
            <Select
              value={sort}
              onChange={setSort}
              ariaLabel={t(locale, "people.directory.sort_label")}
              options={SORT_KEYS.map((key) => ({ value: key, label: t(locale, `sort.${key}` as MessageKey) }))}
            />
          </Cluster>

          <div className="tgi-taxonomy-columns">
            <details className="tgi-taxonomy-disclosure">
              <summary>
                <Heading level={2} visualLevel={3} className="tgi-inline-heading">
                  {t(locale, "people.directory.section.profession")}
                  {fieldIds.length > 0
                    ? ` · ${t(locale, "people.directory.section_selected_count", { count: fieldIds.length })}`
                    : null}
                </Heading>
              </summary>
              <div className="tgi-taxonomy-section tgi-details-body">
                {PROFESSION_CATEGORIES.filter((category) =>
                  category.fieldIds.some((id) => visibleFieldIds.has(id)),
                ).map((category) => (
                  <div className="tgi-taxonomy-category" key={category.id}>
                    <Text tone="muted" className="tgi-taxonomy-category__heading">
                      {t(locale, category.labelKey)}
                    </Text>
                    <Cluster gap={2} className="tgi-taxonomy-chip-row">
                      {category.fieldIds
                        .filter((id) => visibleFieldIds.has(id))
                        .map((id) => {
                          const inputId = `field-filter-${id}`;
                          return (
                            <div className="tgi-taxonomy-chip" key={id}>
                              <input
                                id={inputId}
                                type="checkbox"
                                checked={fieldIds.includes(id)}
                                onChange={() => toggleField(id)}
                                className="tgi-taxonomy-chip__input"
                              />
                              <label htmlFor={inputId} className="tgi-taxonomy-chip__label">
                                <span className="tgi-taxonomy-chip__check" aria-hidden="true">
                                  ✓
                                </span>
                                <span>{t(locale, `field.${id}` as MessageKey)}</span>
                              </label>
                            </div>
                          );
                        })}
                    </Cluster>
                  </div>
                ))}
              </div>
            </details>

            <details className="tgi-taxonomy-disclosure">
              <summary>
                <Heading level={2} visualLevel={3} className="tgi-inline-heading">
                  {t(locale, "people.directory.section.personality")}
                  {traitIds.length > 0
                    ? ` · ${t(locale, "people.directory.section_selected_count", { count: traitIds.length })}`
                    : null}
                </Heading>
              </summary>
              <div className="tgi-taxonomy-section tgi-details-body">
                {PERSONALITY_TAXONOMY.filter((group) =>
                  group.attributeIds.some((id) => visibleAttributeIds.has(id)),
                ).map((group) => (
                  <div className="tgi-taxonomy-category" key={group.facet}>
                    <Text tone="muted" className="tgi-taxonomy-category__heading">
                      {t(locale, group.labelKey)}
                    </Text>
                    <Cluster gap={2} className="tgi-taxonomy-chip-row">
                      {group.attributeIds
                        .filter((id) => visibleAttributeIds.has(id))
                        .map((id) => {
                          const inputId = `trait-filter-${id}`;
                          return (
                            <div className="tgi-taxonomy-chip" key={id}>
                              <input
                                id={inputId}
                                type="checkbox"
                                checked={traitIds.includes(id)}
                                onChange={() => toggleTrait(id)}
                                className="tgi-taxonomy-chip__input"
                              />
                              <label htmlFor={inputId} className="tgi-taxonomy-chip__label">
                                <span className="tgi-taxonomy-chip__check" aria-hidden="true">
                                  ✓
                                </span>
                                <span>{t(locale, `attribute.${id}` as MessageKey)}</span>
                              </label>
                            </div>
                          );
                        })}
                    </Cluster>
                  </div>
                ))}
              </div>
            </details>
          </div>

          {selectedChips.length > 0 && (
            <Cluster gap={2} className="tgi-selected-filters">
              <Text tone="muted" className="tgi-taxonomy-category__heading">
                {t(locale, "people.directory.selected_label")}
              </Text>
              {selectedChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  className="tgi-selected-chip"
                  onClick={chip.onRemove}
                  aria-label={t(locale, "people.directory.remove_filter", { label: t(locale, chip.labelKey) })}
                >
                  <span>{t(locale, chip.labelKey)}</span>
                  <span className="tgi-selected-chip__x" aria-hidden="true">
                    ×
                  </span>
                </button>
              ))}
              <button type="button" className="tgi-selected-clear-all" onClick={clearAll}>
                {t(locale, "people.directory.clear_all")}
              </button>
            </Cluster>
          )}

          <Text tone="secondary" className="tgi-directory-count">
            {countText}
          </Text>
          <div role="status" aria-atomic="true" className="tgi-visually-hidden">
            {announcement}
          </div>
        </Stack>

        <VisuallyHidden>
          <Heading level={2}>{t(locale, "people.directory.results_heading")}</Heading>
        </VisuallyHidden>

        <DirectoryGrid people={results} locale={locale} />
      </Stack>
    </main>
  );
}
