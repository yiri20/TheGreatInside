/**
 * Reads the `r` query param of a result link. Returns `undefined`, never
 * throws, for anything that is not a complete current-version result, so the
 * page can show its "couldn't read this result" state:
 *  - a missing or repeated param, or broken percent-encoding (`?r=%`), which
 *    `decodeURIComponent` would turn into a 500;
 *  - a link cut short in transit. `decodeResultToken` accepts missing answers
 *    by design, and scoring them would show a made-up profile as a real
 *    result. The quiz never finishes with a question unanswered, so a real
 *    link always carries every answer.
 */
import { QUIZ } from "@core/quiz/bank";
import { decodeResultToken, type DecodedResultToken } from "@core/quiz/serialize";

export function readResultToken(r: string | readonly string[] | null | undefined): DecodedResultToken | undefined {
  if (typeof r !== "string" || r === "") return undefined;
  let token: string;
  try {
    token = decodeURIComponent(r);
  } catch {
    return undefined;
  }
  const decoded = decodeResultToken(token, QUIZ);
  return decoded && decoded.responses.length === QUIZ.questions.length ? decoded : undefined;
}
