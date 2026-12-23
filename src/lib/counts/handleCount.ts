/**
 * The endpoint's logic, kept apart from the route so tests can run it without
 * a server. It looks at the request body only: never cookies, addresses or
 * headers that describe the visitor, and it logs nothing about them.
 */
import { parseCount, type Count } from "./events";

/** Longer than the longest valid count, far shorter than a result link. */
const MAX_BODY = 120;

export interface CountDeps {
  /** False on previews, local builds and test runs: accepted, never stored. */
  store: boolean;
  add: (count: Count) => Promise<void>;
}

export async function handleCount(request: Request, deps: CountDeps): Promise<Response> {
  // Browsers say where a request comes from; other sites have no business here.
  const site = request.headers.get("sec-fetch-site");
  if (site !== null && site !== "same-origin") return new Response(null, { status: 403 });

  const body = await request.text();
  if (body.length > MAX_BODY) return new Response(null, { status: 413 });
  let value: unknown;
  try {
    value = JSON.parse(body);
  } catch {
    return new Response(null, { status: 400 });
  }
  const count = parseCount(value);
  if (!count) return new Response(null, { status: 400 });

  if (deps.store) {
    try {
      await deps.add(count);
    } catch (err) {
      // A lost count is not the visitor's problem.
      console.error("[count] not stored:", err instanceof Error ? err.message : String(err));
    }
  }
  return new Response(null, { status: 204 });
}
