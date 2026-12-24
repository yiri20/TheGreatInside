# Launch readiness (Phase 3A, 2026-12-23)

From `main` at `3a630ec`. No score, question, match rule, pool member, result format or counted
action changed: 1,000 generated answer sets give the same rankings as `main` once the display-only
portrait and editorial fields are left out. Counts stay 1011 / 1010 / 114.

## Fixed

| Problem | Evidence | Change |
|---|---|---|
| Every page failed for visitors who block site data | Reading `window.localStorage` throws there; the layout did it unguarded on every page | `browserStorage()` returns `undefined` |
| Three portraits were restricted by their holder | The BnF's own records say "restricted use" for Fanny Bullock Workman, Oscar Niemeyer and Pina Bausch | Replaced: Library of Congress / Maull & Fox; Agência Brasil CC BY 3.0 BR; Fernando Suels CC BY-SA 4.0 |
| Portraits from Gallica lacked the source line it asks for | Gallica's terms, archived copy of 2026-12-22 | "Source gallica.bnf.fr / Bibliothèque nationale de France" and the commercial-reuse condition on every Gallica portrait |
| The image source page was recorded but never shown; 77 records had none | `attributionUrl` was not rendered | "Image source" link; 77 source pages added, each checked live |
| Credits showed long research notes, checksums and notes to reviewers | Up to 2,722 characters | One short line; the rest opens under "Full image credit"; internal wording removed |
| Wrong or overstated licence text | Holder and Commons records | Kuroda Seiki, Zaha Hadid, John von Neumann, and 20 bare Commons template codes |
| The privacy policy said finished results are "offered" for saving after sign-in | They are saved automatically | Corrected, EN and KO |
| It did not say that opening a result link sends the token to the host | `?r=` is part of the address | Stated, with what Vercel receives |
| "Phone or larger screen" read as device detection | `matchMedia("(max-width: 640px)")` | "Phone-width or wider", window width only |
| The terms said Wikimedia material is embedded | All portraits are hosted copies | Corrected; one Korean mistranslation too |
| Raw trait ids in 480 texts of 189 people | `collectRawIdLeaks` | The site's own trait names; the guard now allows none. 29 uses of "row" for a trait became "score" |
| The 404 page was the framework's, in English, without a way on | | `not-found.tsx`, `global-not-found.tsx`, `error.tsx`. `proxy.ts` sends an address whose first part is no launch locale (`/people`) to the global page: rendering our page from inside the `[locale]` layout left it blank in 2 of 12 visits with slow stylesheets. Addresses that get the global page are not counted as visits |
| Trait score bars had no accessible name | axe 4.14.1, `aria-progressbar-name` | `aria-label` |
| No visible keyboard focus on person cards outside the explorer | Computed styles while tabbing | The explorer's card ring now applies to every person card |

## Portrait rules learned

- For a BnF image read `dc:rights` in the item's OAI record. "Domaine public" and "restricted use"
  both occur, and Commons shows public-domain tags on both.
  `http://oai.bnf.fr/oai2/OAIHandler?verb=GetRecord&metadataPrefix=oai_dc&identifier=oai:bnf.fr:gallica/ark:/12148/<id>`
- Gallica's terms: non-commercial reuse is free with the source line; commercial reuse needs a licence.

## Open

- **Before any monetization**: 20 portraits come from Gallica. No replacement was found for Alice
  Milliat or Florence Mills.
- 30 portraits claim public domain in the United States only; 16 say "presumed" or "treated as".
- 343 source titles on 254 profiles still hold research notes ("not used for any scored row",
  "returned HTTP 403").
- 13 of 2,450 sampled external source links are dead.
- `x-default` points to `/` on every page, by an earlier decision; for profiles the English page
  would fit better.
- Search Console (read 2026-12-23): 863 pages indexed, 1,005 crawled and not indexed, 290 found and
  not crawled. No technical block was found.
- No physical phone, Safari, Firefox or screen reader was used. Sign-in, saving and deletion were
  not exercised.
