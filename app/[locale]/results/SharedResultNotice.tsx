/**
 * Shown on Results and Compare when this browser did not complete the result
 * being viewed: usually a friend's link, on a page that says "you" throughout.
 * It can also be the visitor's own link on another device, so the wording
 * does not claim to know. Signed-in visitors never see it: saving empties the
 * pending queue, so for them absence from it means nothing. A session cookie
 * is enough to tell; nothing is protected by this notice.
 *
 * It is part of the page from the first paint, so nothing moves when it is
 * needed. When it is not, `SharedNoticeCard` hides it before the first paint.
 */
import { cookies } from "next/headers";
import type { Locale } from "@core/types";
import { SharedNoticeCard } from "./SharedNoticeCard";

export async function SharedResultNotice({ locale, token }: { locale: Locale; token: string }) {
  const signedIn = (await cookies()).getAll().some(({ name }) => /^sb-.+-auth-token(\.\d+)?$/.test(name));
  return signedIn ? null : <SharedNoticeCard locale={locale} token={token} />;
}
