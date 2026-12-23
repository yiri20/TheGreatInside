import { addDailyCount } from "@lib/counts/addDailyCount";
import { handleCount } from "@lib/counts/handleCount";

/** Receives anonymous counts. See docs/reference/anonymous-counts.md. */
export async function POST(request: Request): Promise<Response> {
  return handleCount(request, { store: process.env.VERCEL_ENV === "production", add: addDailyCount });
}
