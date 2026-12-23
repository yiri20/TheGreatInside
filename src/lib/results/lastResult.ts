/**
 * `tgi_last_result_v1`: the last result this browser VIEWED. It can be
 * someone else's (a shared link); only the pending queue proves a result was
 * completed here. See pendingOwnResults.ts.
 */
export const LAST_RESULT_KEY = "tgi_last_result_v1";

/** Whether viewing `token` should replace the stored last result. Opening a
 *  friend's link must not push out the visitor's own result, or every profile
 *  would go on to compare people with the friend's answers. */
export function shouldReplaceLastResult(
  token: string,
  stored: string | null,
  ownTokens: readonly string[],
): boolean {
  if (stored === null || stored === token) return true;
  return ownTokens.includes(token) || !ownTokens.includes(stored);
}
