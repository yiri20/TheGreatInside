"use client";

/**
 * The production quiz flow (Phase 6; screen grouping added Phase 6.6 Stage
 * 10A). Answers are kept in React state and mirrored to localStorage so a
 * refresh or accidental navigation doesn't lose progress. Finishing encodes
 * the answers into a single URL token (`src/core/quiz/serialize.ts`) and
 * navigates to `/${locale}/results?r=...` — no account, no server
 * round-trip: the results page recomputes everything from that token alone.
 *
 * STRICT BOUNDARY: this file only collects a value per question and renders
 * it. `scoreQuiz` (called on the results page) is the only place answers are
 * interpreted into trait scores. The 64 questions, their order, wording, and
 * mappings are entirely unchanged by Stage 10A — `buildQuizScreens`
 * (`@ui/lib/quizScreens`) only decides how many of them appear on one
 * screen at a time; the flat answer list this page produces is identical
 * either way.
 *
 * POST-10D STAGE A: extracted from `page.tsx` unchanged (interactive quiz
 * state can't live in a Server Component) so `page.tsx` can become a thin
 * Server Component owning `generateMetadata` — see the matching comment on
 * `people/PeopleDirectoryClient.tsx`. `locale` is now a prop instead of
 * `useParams()`. No UI, behavior, or route-shape change.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@core/types";
import { t, type MessageKey } from "@core/i18n/index";
import { orderedQuestions, QUIZ, QUIZ_VERSION } from "@core/quiz/bank";
import { encodeResultToken } from "@core/quiz/serialize";
import type { QuizQuestion, QuizResponse } from "@core/quiz/types";
import { PROFESSION_CATEGORIES } from "@core/people/directoryTaxonomy";
import { parseInterestScope, type InterestScope } from "@core/matching/interestScope";
import { buildQuizScreens } from "@ui/lib/quizScreens";
import { enqueuePendingOwnResult } from "@lib/results/pendingOwnResults";
import { count } from "@lib/counts/count";
import type { CountEvent } from "@lib/counts/events";
import { processPendingResults } from "@lib/results/processPendingResults";
// Compact, client-safe projection — see src/core/people/personIndex.ts.
import { PEOPLE_INDEX } from "@data/people/peopleIndex.generated";
import { expandPeopleIndex } from "@core/people/personIndex";
import { LastResultLink } from "../LastResultLink";
import { saveCompletedResultAction } from "../../actions/results.js";
import {
  Button,
  Card,
  ChoiceGroup,
  Cluster,
  Divider,
  Eyebrow,
  Heading,
  LikertScale,
  QuizProgress,
  quizProgressLabel,
  Stack,
  Text,
} from "@ui/index";

/** Section-grouped display order — see `orderedQuestions`'s doc comment in
 *  bank.ts for why this must not be `QUIZ.questions` (raw authoring order). */
const ORDERED_QUESTIONS = orderedQuestions(QUIZ);
const QUESTIONS_BY_ID = new Map(ORDERED_QUESTIONS.map((q) => [q.id, q]));
/** 1-indexed flat position of each question, for the "Question N of 64" /
 *  "Questions N–M of 64" progress label — independent of screen grouping. */
const QUESTION_POSITION = new Map(ORDERED_QUESTIONS.map((q, i) => [q.id, i + 1]));
/** Presentation-only grouping (Stage 10A) — see quizScreens.ts. Computed
 *  once at module load, same as ORDERED_QUESTIONS above. */
const SCREENS = buildQuizScreens(QUIZ);
/** Expanded once at module load (not per quiz completion) — see
 *  src/core/people/personIndex.ts's doc comment for why PEOPLE_INDEX
 *  itself is tuple-encoded and needs this expansion before
 *  enqueuePendingOwnResult (via personDataFingerprint) can read it. */
const FINGERPRINTABLE_PEOPLE = expandPeopleIndex(PEOPLE_INDEX);

/** Optional interest-area picker on the intro screen — "all" plus the
 *  existing four broad Directory categories, no second taxonomy. Purely a
 *  viewing/surfacing preference; see core/matching/interestScope.ts's own
 *  doc comment for why this can never feed into scoring/matching. */
const INTEREST_SCOPE_OPTIONS: { id: InterestScope; labelKey: MessageKey }[] = [
  { id: "all", labelKey: "quiz.intro.interest_all" },
  ...PROFESSION_CATEGORIES.map((c) => ({ id: c.id, labelKey: c.labelKey })),
];

const DRAFT_KEY = "tgi_quiz_draft_v1";

interface Draft {
  quizVersion: string;
  responses: QuizResponse[];
  /** Optional viewing preference, not part of scoring — see
   *  core/matching/interestScope.ts. Always a valid `InterestScope` after
   *  `loadDraft()` (missing/invalid values are parsed down to "all"), so
   *  callers never need to re-validate it themselves. */
  interestScope: InterestScope;
}

function loadDraft(): Draft | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as Partial<Draft>;
    // Deliberately does not read/require a stored `index`/`screenIndex` —
    // resume position is derived from `responses` alone (see
    // `screenIndexForResume` below), so an old-format draft (which also had
    // an `index` field, from before Stage 10A) still loads correctly: the
    // extra field is simply ignored, not a compatibility break. A draft
    // saved under a DIFFERENT quizVersion (e.g. a stale quiz_v1 draft) is
    // rejected here exactly as before. `interestScope` is newer still and
    // deliberately NOT part of this version check: an old draft that
    // predates the field entirely (no `interestScope` key at all) still
    // loads normally, just with `parseInterestScope(undefined)` -> "all".
    if (parsed.quizVersion !== QUIZ_VERSION || !Array.isArray(parsed.responses)) return undefined;
    return {
      quizVersion: parsed.quizVersion,
      responses: parsed.responses,
      interestScope: parseInterestScope(parsed.interestScope),
    };
  } catch {
    return undefined;
  }
}

function saveDraft(draft: Draft): void {
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Private-browsing/quota failures are non-fatal: progress just won't
    // survive a refresh this session. Nothing else depends on this write.
  }
}

function clearDraft(): void {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    // see saveDraft
  }
}

/** First screen (in authored order) with at least one unanswered question —
 *  derived purely from `responses`, never from a stored position pointer.
 *  This is what "resume remains answer-based" (Stage 10A rule 8) means
 *  concretely: immune to a future regrouping changing what a stored screen
 *  index would even mean. */
function screenIndexForResume(responses: readonly QuizResponse[]): number {
  const answeredIds = new Set(responses.map((r) => r.questionId));
  const idx = SCREENS.findIndex((s) => s.questionIds.some((id) => !answeredIds.has(id)));
  return idx === -1 ? Math.max(0, SCREENS.length - 1) : idx;
}

type Stage = "loading" | "resume" | "intro" | "question";

export function QuizClient({ locale }: { locale: Locale }) {
  const router = useRouter();

  const [stage, setStage] = useState<Stage>("loading");
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [screenIndex, setScreenIndex] = useState(0);
  const [pendingDraft, setPendingDraft] = useState<Draft | undefined>(undefined);
  // Optional viewing preference (default "all") — see INTEREST_SCOPE_OPTIONS
  // and core/matching/interestScope.ts. Never read by scoreQuiz/encodeResultToken.
  const [interestScope, setInterestScope] = useState<InterestScope>("all");

  // Resolve initial stage from any saved draft. Runs once, client-only —
  // localStorage does not exist during SSR/the first paint, so this cannot
  // run during render without a hydration mismatch.
  useEffect(() => {
    const draft = loadDraft();
    if (draft && draft.responses.length > 0) {
      setPendingDraft(draft);
      setStage("resume");
    } else {
      setStage("intro");
    }
  }, []);

  // Changing screens replaces the questions and disables the button that was
  // just pressed, which dropped focus to the top of the document: a keyboard
  // user had to pass the whole header again on every screen, and a screen
  // reader announced nothing.
  const questionsRef = useRef<HTMLDivElement>(null);
  const screenChanged = useRef(false);
  useEffect(() => {
    if (stage !== "question" || !screenChanged.current) return;
    screenChanged.current = false;
    questionsRef.current?.focus({ preventScroll: true });
  }, [stage, screenIndex]);

  function showScreen(index: number) {
    screenChanged.current = true;
    setScreenIndex(index);
    setStage("question");
    window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    if (stage === "intro") count("quiz_opened");
  }, [stage]);

  /** Counts a section the first time it is reached. An answer on this screen or
   *  a later one means it was reached before, so nothing extra is stored. (By
   *  screen, not by section: some screens hold questions from two sections.) */
  const furthestSection = useRef(0);
  function countSection(nextScreen: number) {
    const sectionOf = (questionId: string | undefined) =>
      QUIZ.sections.findIndex((s) => s.id === QUESTIONS_BY_ID.get(questionId ?? "")?.sectionId);
    const next = sectionOf(SCREENS[nextScreen]?.questionIds[0]);
    if (next <= sectionOf(screen?.questionIds[0]) || next <= furthestSection.current) return;
    furthestSection.current = next;
    if (SCREENS.slice(nextScreen).some((s) => s.questionIds.some((id) => responseMap.has(id)))) return;
    count(`quiz_section_${next + 1}` as CountEvent);
  }

  const total = ORDERED_QUESTIONS.length;
  const screen = SCREENS[screenIndex];
  const screenQuestions: QuizQuestion[] = screen
    ? screen.questionIds.map((id) => QUESTIONS_BY_ID.get(id)!).filter(Boolean)
    : [];
  const responseMap = useMemo(() => new Map(responses.map((r) => [r.questionId, r.value])), [responses]);
  const firstQuestion = screenQuestions[0];
  const section = firstQuestion ? QUIZ.sections.find((s) => s.id === firstQuestion.sectionId) : undefined;
  const sectionIndex = section ? QUIZ.sections.findIndex((s) => s.id === section.id) : -1;

  function persist(nextResponses: QuizResponse[], nextInterestScope: InterestScope = interestScope) {
    saveDraft({ quizVersion: QUIZ_VERSION, responses: nextResponses, interestScope: nextInterestScope });
  }

  function selectInterestScope(raw: string) {
    const scope = parseInterestScope(raw);
    setInterestScope(scope);
    // Only meaningful once a draft actually exists (first answer written) —
    // harmless no-op otherwise, since persist() only writes when called.
    if (responses.length > 0) persist(responses, scope);
  }

  function setAnswer(questionId: string, value: string | number) {
    const next = [...responses.filter((r) => r.questionId !== questionId), { questionId, value }];
    setResponses(next);
    persist(next);
  }

  function goNext() {
    if (screenIndex + 1 >= SCREENS.length) {
      count("quiz_finished");
      const token = encodeResultToken(responses, QUIZ);
      // The ONE place in the app where "this browser actually completed
      // the quiz" is true — see pendingOwnResults.ts's module doc for why
      // this must not be conflated with tgi_last_result_v1 (last result
      // VIEWED, which may belong to someone else via a shared link).
      enqueuePendingOwnResult(token, FINGERPRINTABLE_PEOPLE);
      // Covers "already signed in, just finished the quiz" — the OTHER
      // real trigger (post-sign-in migration) never reaches this file at
      // all; see PendingResultsSync.tsx. Fire-and-forget: this is
      // background housekeeping, never something the quiz-completion flow
      // waits on or surfaces an error for — but a thrown error must still
      // be caught, not left as a silent unhandled rejection (2026-08 fix).
      processPendingResults(saveCompletedResultAction).catch((err: unknown) => {
        console.error(
          "[quiz/goNext] processPendingResults threw before completing:",
          err instanceof Error ? err.message : String(err),
        );
      });
      clearDraft();
      // The optional interest-area viewing preference travels as its own
      // `scope` query param, deliberately separate from `r` — `r` stays
      // exactly the serialized quiz result, `scope` is only how the user
      // currently wants to explore it (see core/matching/interestScope.ts).
      // Omitted entirely for "all" so the default-flow URL is unchanged.
      const scopeSuffix = interestScope !== "all" ? `&scope=${interestScope}` : "";
      router.push(`/${locale}/results?r=${encodeURIComponent(token)}${scopeSuffix}`);
      return;
    }
    countSection(screenIndex + 1);
    showScreen(screenIndex + 1);
  }

  function goBack() {
    if (screenIndex === 0) return;
    showScreen(screenIndex - 1);
  }

  if (stage === "loading") return null;

  if (stage === "resume" && pendingDraft) {
    return (
      <main className="tgi-container" style={{ paddingTop: "4rem", paddingBottom: "5rem" }}>
        <Stack gap={5} className="tgi-measure-stack">
          <Eyebrow>{t(locale, "site.name")}</Eyebrow>
          <Heading level={1}>{t(locale, "quiz.resume.title")}</Heading>
          <Text tone="secondary">
            {t(locale, "quiz.resume.body", { count: pendingDraft.responses.length, total })}
          </Text>
          <Cluster gap={3}>
            <Button
              size="lg"
              onClick={() => {
                count("quiz_resumed");
                setResponses(pendingDraft.responses);
                setInterestScope(pendingDraft.interestScope);
                showScreen(screenIndexForResume(pendingDraft.responses));
              }}
            >
              {t(locale, "quiz.resume.continue")}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => {
                clearDraft();
                setResponses([]);
                setInterestScope("all");
                setScreenIndex(0);
                setStage("intro");
              }}
            >
              {t(locale, "quiz.resume.restart")}
            </Button>
          </Cluster>
        </Stack>
      </main>
    );
  }

  if (stage === "intro") {
    return (
      <main className="tgi-container" style={{ paddingTop: "4rem", paddingBottom: "5rem" }}>
        <Stack gap={5} className="tgi-measure-stack">
          <Eyebrow>{t(locale, "quiz.intro.eyebrow")}</Eyebrow>
          <Heading level={1}>{t(locale, "quiz.intro.title")}</Heading>
          <Text tone="secondary">{t(locale, "quiz.intro.body")}</Text>
          <Text tone="muted">{t(locale, "quiz.intro.privacy")}</Text>
          {/* Optional interest-area viewing preference — pre-selected to
              "all", so a user who ignores this entirely gets today's exact
              behavior. Set apart in its own sunken card so it reads as a
              secondary, skippable choice rather than one more required quiz
              question; Start remains the single primary CTA below. */}
          <Card variant="sunken">
            <Stack gap={3}>
              <Text tone="secondary">
                <strong>{t(locale, "quiz.intro.interest_prompt")}</strong>
              </Text>
              <Text tone="muted">{t(locale, "quiz.intro.interest_helper")}</Text>
              <ChoiceGroup
                questionId="quiz-interest-scope"
                prompt={t(locale, "quiz.intro.interest_prompt")}
                value={interestScope}
                onChange={selectInterestScope}
                options={INTEREST_SCOPE_OPTIONS.map((o) => ({ id: o.id, label: t(locale, o.labelKey) }))}
              />
            </Stack>
          </Card>
          <Stack gap={2}>
            <div>
              <Button size="lg" onClick={() => {
                count("quiz_started");
                showScreen(0);
              }}>
                {t(locale, "quiz.intro.start")}
              </Button>
            </div>
            <Text tone="muted">{t(locale, "quiz.intro.meta", { count: total })}</Text>
            <LastResultLink locale={locale} className="tgi-quiz-result-link" />
          </Stack>
        </Stack>
      </main>
    );
  }

  if (screenQuestions.length === 0) return null;

  const sectionLabel =
    section && sectionIndex >= 0
      ? t(locale, "quiz.progress.section", {
          index: sectionIndex + 1,
          sectionTotal: QUIZ.sections.length,
          name: t(locale, section.titleKey as never),
        })
      : "";

  const positions = screenQuestions.map((q) => QUESTION_POSITION.get(q.id) ?? 0);
  const from = Math.min(...positions);
  const to = Math.max(...positions);
  const allAnswered = screenQuestions.every((q) => responseMap.get(q.id) !== undefined);

  return (
    <main className="tgi-container" style={{ paddingTop: "2.5rem", paddingBottom: "6rem" }}>
      <Stack gap={6} className="tgi-measure-stack">
        <QuizProgress from={from} to={to} total={total} sectionLabel={sectionLabel} locale={locale} />

        <div
          ref={questionsRef}
          tabIndex={-1}
          role="group"
          aria-label={quizProgressLabel(locale, from, to, total)}
          className="tgi-stack tgi-stack--6 tgi-quiz-questions"
        >
          {screenQuestions.map((question, i) => {
            const prompt = t(locale, question.promptKey as never);
            const currentValue = responseMap.get(question.id);
            return (
              <Stack gap={5} key={question.id}>
                {i > 0 ? <Divider /> : null}
                <Heading level={2}>{prompt}</Heading>
                {question.format === "likert7" ? (
                  <LikertScale
                    questionId={question.id}
                    prompt={prompt}
                    value={typeof currentValue === "number" ? currentValue : undefined}
                    onChange={(value) => setAnswer(question.id, value)}
                    locale={locale}
                    leftAnchor={question.leftAnchorKey ? t(locale, question.leftAnchorKey as never) : undefined}
                    rightAnchor={question.rightAnchorKey ? t(locale, question.rightAnchorKey as never) : undefined}
                  />
                ) : (
                  <ChoiceGroup
                    questionId={question.id}
                    prompt={prompt}
                    value={typeof currentValue === "string" ? currentValue : undefined}
                    onChange={(value) => setAnswer(question.id, value)}
                    options={(question.options ?? []).map((o) => ({
                      id: o.id,
                      label: t(locale, o.labelKey as never),
                    }))}
                  />
                )}
              </Stack>
            );
          })}
        </div>

        <Stack gap={2}>
          <Cluster gap={3} between>
            <Button variant="secondary" onClick={goBack} disabled={screenIndex === 0}>
              {t(locale, "quiz.nav.back")}
            </Button>
            <Button onClick={goNext} disabled={!allAnswered}>
              {screenIndex + 1 >= SCREENS.length ? t(locale, "quiz.nav.see_results") : t(locale, "quiz.nav.next")}
            </Button>
          </Cluster>
          {!allAnswered ? <Text tone="muted">{t(locale, "quiz.nav.required")}</Text> : null}
        </Stack>
      </Stack>
    </main>
  );
}
