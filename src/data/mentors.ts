/**
 * HISTORICAL MENTORS — which people stand beside which growth theme.
 *
 * Each entry names one sourced moment that already exists in
 * `people/editorial.ts` and is linked to the theme's trait. Every one was read
 * against its source before it was listed (2026-12-25). `mentors.test.ts` holds
 * the rules: people who have died, at least five per theme, from at least three
 * fields, two eras and three world regions, and no score of any kind.
 *
 * The order is the order of appearance; the first person leads the theme page.
 * Being listed here changes nothing about matching or eligibility.
 */
import type { AttributeId } from "../core/attributes/attributes.js";
import type { GrowthTheme } from "../core/growth/growthThemes.js";

export const GROWTH_THEMES: readonly GrowthTheme[] = [
  {
    attributeId: "curiosity",
    mentors: [
      { personSlug: "leonardo-da-vinci", momentId: "leonardo-da-vinci-moment-4" },
      { personSlug: "ibn-sina", momentId: "ibn-sina-moment-4" },
      { personSlug: "charles-darwin", momentId: "charles-darwin-moment-7" },
      { personSlug: "katherine-johnson", momentId: "katherine-johnson-moment-5" },
      { personSlug: "cv-raman", momentId: "cv-raman-turning-point-1" },
    ],
  },
  {
    attributeId: "analytical_rigor",
    mentors: [
      { personSlug: "ada-lovelace", momentId: "ada-lovelace-moment-3" },
      { personSlug: "galileo-galilei", momentId: "galileo-galilei-moment-5" },
      { personSlug: "averroes", momentId: "averroes-achievement-2" },
      { personSlug: "wilbur-wright", momentId: "wilbur-wright-moment-7" },
      { personSlug: "katherine-johnson", momentId: "katherine-johnson-achievement-1" },
    ],
  },
  {
    attributeId: "systems_abstraction",
    mentors: [
      { personSlug: "ibn-khaldun", momentId: "ibn-khaldun-achievement-1" },
      { personSlug: "wangari-maathai", momentId: "wangari-maathai-achievement-1" },
      { personSlug: "alan-turing", momentId: "alan-turing-achievement-1" },
      { personSlug: "leonardo-da-vinci", momentId: "leonardo-da-vinci-moment-3" },
      { personSlug: "aristotle", momentId: "aristotle-moment-4" },
    ],
  },
  {
    attributeId: "independent_thinking",
    mentors: [
      { personSlug: "jane-goodall", momentId: "jane-goodall-moment-3" },
      { personSlug: "ibn-khaldun", momentId: "ibn-khaldun-moment-3" },
      { personSlug: "catherine-the-great", momentId: "catherine-the-great-moment-3" },
      { personSlug: "rabindranath-tagore", momentId: "rabindranath-tagore-turning-point-1" },
      { personSlug: "ruth-bader-ginsburg", momentId: "ruth-bader-ginsburg-moment-3" },
    ],
  },
  {
    attributeId: "belief_updating",
    mentors: [
      { personSlug: "charles-darwin", momentId: "charles-darwin-moment-6" },
      { personSlug: "augustine-of-hippo", momentId: "augustine-of-hippo-moment-2" },
      { personSlug: "nishida-kitaro", momentId: "nishida-kitaro-moment-2" },
      { personSlug: "frederick-douglass", momentId: "frederick-douglass-turning-point-2" },
      { personSlug: "bertrand-russell", momentId: "bertrand-russell-moment-3" },
    ],
  },
  {
    attributeId: "creative_originality",
    mentors: [
      { personSlug: "ada-lovelace", momentId: "ada-lovelace-moment-5" },
      { personSlug: "duke-ellington", momentId: "duke-ellington-achievement-1" },
      { personSlug: "utagawa-hiroshige", momentId: "utagawa-hiroshige-moment-1" },
      { personSlug: "wolfgang-amadeus-mozart", momentId: "wolfgang-amadeus-mozart-achievement-2" },
      { personSlug: "machado-de-assis", momentId: "machado-de-assis-turning-point-1" },
    ],
  },
  {
    attributeId: "experimentation",
    mentors: [
      { personSlug: "marie-curie", momentId: "marie-curie-moment-3" },
      { personSlug: "umm-kulthum", momentId: "umm-kulthum-moment-2" },
      { personSlug: "charles-darwin", momentId: "charles-darwin-moment-8" },
      { personSlug: "cv-raman", momentId: "cv-raman-moment-2" },
      { personSlug: "leonardo-da-vinci", momentId: "leonardo-da-vinci-achievement-3" },
    ],
  },
  {
    attributeId: "discipline",
    mentors: [
      { personSlug: "yi-sun-sin", momentId: "yi-sun-sin-moment-3" },
      { personSlug: "benjamin-franklin", momentId: "benjamin-franklin-moment-4" },
      { personSlug: "ruth-bader-ginsburg", momentId: "ruth-bader-ginsburg-moment-5" },
      { personSlug: "cv-raman", momentId: "cv-raman-moment-3" },
      { personSlug: "immanuel-kant", momentId: "immanuel-kant-moment-4" },
    ],
  },
  {
    attributeId: "deep_focus",
    mentors: [
      { personSlug: "rosalind-franklin", momentId: "rosalind-franklin-moment-8" },
      { personSlug: "confucius", momentId: "confucius-moment-3" },
      { personSlug: "aristotle", momentId: "aristotle-moment-3" },
      { personSlug: "maimonides", momentId: "maimonides-moment-7" },
      { personSlug: "wolfgang-amadeus-mozart", momentId: "wolfgang-amadeus-mozart-moment-2" },
    ],
  },
  {
    attributeId: "perfectionism",
    mentors: [
      { personSlug: "marie-curie", momentId: "marie-curie-moment-8" },
      { personSlug: "titian", momentId: "titian-moment-1" },
      { personSlug: "ernest-hemingway", momentId: "ernest-hemingway-moment-1" },
      { personSlug: "pyotr-ilyich-tchaikovsky", momentId: "pyotr-ilyich-tchaikovsky-moment-2" },
      { personSlug: "paul-cezanne", momentId: "paul-cezanne-moment-1" },
    ],
  },
  {
    attributeId: "execution_speed",
    mentors: [
      { personSlug: "wolfgang-amadeus-mozart", momentId: "wolfgang-amadeus-mozart-moment-3" },
      { personSlug: "kawanabe-kyosai", momentId: "kawanabe-kyosai-moment-1" },
      { personSlug: "benjamin-franklin", momentId: "benjamin-franklin-moment-13" },
      { personSlug: "fyodor-dostoevsky", momentId: "fyodor-dostoevsky-moment-1" },
      { personSlug: "galileo-galilei", momentId: "galileo-galilei-moment-3" },
    ],
  },
  {
    attributeId: "persistence",
    mentors: [
      { personSlug: "wangari-maathai", momentId: "wangari-maathai-moment-4" },
      { personSlug: "yi-sun-sin", momentId: "yi-sun-sin-moment-2" },
      { personSlug: "elizabeth-cady-stanton", momentId: "elizabeth-cady-stanton-achievement-2" },
      { personSlug: "t-e-lawrence", momentId: "t-e-lawrence-moment-4" },
      { personSlug: "jane-goodall", momentId: "jane-goodall-moment-2" },
    ],
  },
  {
    attributeId: "adaptability",
    mentors: [
      { personSlug: "ibn-sina", momentId: "ibn-sina-moment-5" },
      { personSlug: "joseph-haydn", momentId: "joseph-haydn-turning-point-1" },
      { personSlug: "marlene-dietrich", momentId: "marlene-dietrich-achievement-1" },
      { personSlug: "sadayakko", momentId: "sadayakko-turning-point-1" },
      { personSlug: "benjamin-franklin", momentId: "benjamin-franklin-moment-12" },
    ],
  },
  {
    attributeId: "risk_tolerance",
    mentors: [
      { personSlug: "simon-bolivar", momentId: "simon-bolivar-moment-3" },
      { personSlug: "elizabeth-i", momentId: "elizabeth-i-moment-4" },
      { personSlug: "niels-bohr", momentId: "niels-bohr-moment-6" },
      { personSlug: "elizabeth-cady-stanton", momentId: "elizabeth-cady-stanton-moment-4" },
      { personSlug: "vincent-van-gogh", momentId: "vincent-van-gogh-turning-point-1" },
    ],
  },
  {
    attributeId: "decisiveness",
    mentors: [
      { personSlug: "alan-turing", momentId: "alan-turing-moment-4" },
      { personSlug: "akio-morita", momentId: "akio-morita-achievement-2" },
      { personSlug: "isambard-kingdom-brunel", momentId: "isambard-kingdom-brunel-moment-2" },
      { personSlug: "ulysses-s-grant", momentId: "ulysses-s-grant-turning-point-1" },
      { personSlug: "emilio-segre", momentId: "emilio-segre-moment-1" },
    ],
  },
  {
    attributeId: "collaboration",
    mentors: [
      { personSlug: "wilbur-wright", momentId: "wilbur-wright-moment-4" },
      { personSlug: "charles-darwin", momentId: "charles-darwin-moment-5" },
      { personSlug: "nelson-mandela", momentId: "nelson-mandela-moment-6" },
      { personSlug: "akio-morita", momentId: "akio-morita-moment-2" },
      { personSlug: "niels-bohr", momentId: "niels-bohr-moment-4" },
    ],
  },
  {
    attributeId: "leadership_drive",
    mentors: [
      { personSlug: "ernest-shackleton", momentId: "ernest-shackleton-moment-4" },
      { personSlug: "maimonides", momentId: "maimonides-achievement-3" },
      { personSlug: "alexander-hamilton", momentId: "alexander-hamilton-moment-3" },
      { personSlug: "cv-raman", momentId: "cv-raman-achievement-2" },
      { personSlug: "catherine-the-great", momentId: "catherine-the-great-moment-4" },
    ],
  },
  {
    attributeId: "persuasiveness",
    mentors: [
      { personSlug: "benjamin-franklin", momentId: "benjamin-franklin-moment-2" },
      { personSlug: "nelson-mandela", momentId: "nelson-mandela-moment-5" },
      { personSlug: "akio-morita", momentId: "akio-morita-moment-4" },
      { personSlug: "ruth-bader-ginsburg", momentId: "ruth-bader-ginsburg-achievement-2" },
      { personSlug: "wilbur-wright", momentId: "wilbur-wright-turning-point-1" },
    ],
  },
  {
    attributeId: "mastery_orientation",
    mentors: [
      { personSlug: "rabindranath-tagore", momentId: "rabindranath-tagore-moment-2" },
      { personSlug: "leonardo-da-vinci", momentId: "leonardo-da-vinci-moment-2" },
      { personSlug: "t-e-lawrence", momentId: "t-e-lawrence-moment-3" },
      { personSlug: "aristotle", momentId: "aristotle-moment-6" },
      { personSlug: "wilbur-wright", momentId: "wilbur-wright-moment-5" },
    ],
  },
  {
    attributeId: "achievement_drive",
    mentors: [
      { personSlug: "marie-curie", momentId: "marie-curie-moment-11" },
      { personSlug: "nellie-melba", momentId: "nellie-melba-moment-2" },
      { personSlug: "roberto-clemente", momentId: "roberto-clemente-moment-2" },
      { personSlug: "octavia-butler", momentId: "octavia-butler-moment-1" },
      { personSlug: "christiaan-barnard", momentId: "christiaan-barnard-turning-point-1" },
    ],
  },
  {
    attributeId: "impact_motivation",
    mentors: [
      { personSlug: "wangari-maathai", momentId: "wangari-maathai-moment-6" },
      { personSlug: "sor-juana-ines-de-la-cruz", momentId: "sor-juana-ines-de-la-cruz-achievement-3" },
      { personSlug: "marie-curie", momentId: "marie-curie-moment-9" },
      { personSlug: "theodore-roosevelt", momentId: "theodore-roosevelt-moment-3" },
      { personSlug: "jane-goodall", momentId: "jane-goodall-moment-5" },
    ],
  },
];

export const GROWTH_THEME_IDS: ReadonlySet<AttributeId> = new Set(GROWTH_THEMES.map((theme) => theme.attributeId));

export const growthTheme = (id: string): GrowthTheme | undefined => GROWTH_THEMES.find((theme) => theme.attributeId === id);

/** Themes that show a moment from this person, in theme order. */
export const themesOfPerson = (slug: string): AttributeId[] =>
  GROWTH_THEMES.filter((theme) => theme.mentors.some((m) => m.personSlug === slug)).map((theme) => theme.attributeId);
