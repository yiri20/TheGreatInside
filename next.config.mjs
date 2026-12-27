/** @type {import('next').NextConfig} */
const nextConfig = {
  // Full SEO/perf tuning (image domains, redirects, headers) is Phase 10 scope.
  // Phase 3 only needs the app to build and serve the people explorer.

  // Next 16's dev server otherwise silently appends an "agent rules" block
  // to CLAUDE.md on every `next dev`/`next build` run (see
  // node_modules/next/dist/server/lib/generate-agent-files.js) — discovered
  // Phase 10D-1 when it showed up as an uncommitted diff to this project's
  // hand-curated decision record. That file is edited deliberately and
  // reviewed line by line (see its own header); an auto-injected block is
  // exactly the kind of change this project's own conventions guard against.
  agentRules: false,

  // src/core and src/ui import each other with explicit .js specifiers
  // pointing at .ts files (required for tsx/vitest's Node-native ESM
  // resolution, which 150+ tests and the dev tooling depend on). Next's
  // webpack build resolves this automatically; Turbopack (the Next 16
  // default) does not, and neither of the config knobs below was enough to
  // fix that on its own when tested against Turbopack directly. `dev`/`build`
  // therefore pass `--webpack` explicitly (see package.json) until Turbopack
  // supports this resolution pattern. Left here in case a future Turbopack
  // release picks either of these up.
  turbopack: {
    resolveExtensions: [".tsx", ".ts", ".jsx", ".js", ".mjs", ".json"],
  },
  experimental: {
    // app/global-not-found.tsx: a 404 page for addresses outside both root layouts.
    globalNotFound: true,
    extensionAlias: {
      ".js": [".ts", ".tsx", ".js"],
    },
  },

  // The address of Results and Compare contains the visitor's answers. Without
  // this, the browser repeats that address in the Referer header of later
  // requests to this site. It is sent for every page, not only those two: the
  // quiz opens Results without loading a new document, and the browser then
  // keeps the rule of the page it started from. The site's name alone is enough.
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "Referrer-Policy", value: "strict-origin" }] }];
  },

  // Stage B: `src/lib/og/font.ts` reads the OG-only Noto Serif KR subset via
  // `readFile(join(process.cwd(), "assets/og/..."))` — a runtime-constructed
  // path, not a static `import`/`require`, so Next's build-time file tracer
  // (`@vercel/nft`) does not discover it as a dependency of the two
  // `opengraph-image` routes. Confirmed directly: a production build's own
  // `.nft.json` for those routes listed next/og's bundled default font but
  // not this one, and the deployed Vercel function then threw ENOENT at
  // request time (a live 500, caught during Stage B closeout's production
  // smoke check) because `assets/og/` was never copied into the serverless
  // bundle. This explicitly re-includes it for every route's trace.
  outputFileTracingIncludes: {
    "/*": ["./assets/og/**/*"],
  },
};

export default nextConfig;
