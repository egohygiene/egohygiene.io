# Store verification

The mock-store journey suite uses the built website and the versioned preview catalog: heartburst artwork alongside explicitly fictional product examples. It never sends a request to a checkout provider or payment service. Adding a real product is a separate release step: update the fixture assumptions and qualify the selected provider before enabling its purchase link.

## Responsive store and Intelligence review · #70 · 2026-12-29

The production suite now covers 17 route and breakpoint combinations on
`/intelligence/`, `/intelligence/dashboard/`, `/roadmap/` and `/store/incompris`.
Each runs at the media-query boundary and one CSS pixel on either side, then
at 2560 × 1440 and 320 × 256. The document may grow by up to one rounding pixel.
The overview tab strip can scroll independently. Home and End must reveal
the focused tab, and a repository filter must survive a viewport change.
A separate 200% root-font test checks the graph control at 768 × 1024.

The touch journey opens the fictional Static Bloom Mug viewer, rotates
the viewport from 390 × 844 to 844 × 390, then presses Escape and checks
focus restoration, the preview label and absence of a checkout link.
Playwright attaches portrait and landscape captures at 2× pixel density.
On the graph-to-roadmap journey the old exact heading failed in Chromium.
The assertion now matches the English “Organization roadmap” heading before
and after reload, preserving the canonical URL check.

```sh
pnpm build
pnpm exec playwright test -c playwright.store.config.ts --browser=all \
  -g 'production reflow across|Intelligence keyboard tabs|artwork, focus and purchase state|integrated Intelligence'
```

The local preview used a copy of the normal build from `dfb0923` on a
separate loopback port. Chromium 151.0.7922.34, Firefox 153.0 and WebKit
26.5 on Linux ran the seven cases each. The first pass had 20 passes and
one Firefox timeout while changing tabs. The isolated Firefox rerun passed
with reduced motion configured through Playwright's context options.
The runner supplied the installed WebKit executable and supplemental
system libraries locally. The matrix allowed 55 seconds per case.

On the integrated build from `3e8a735`, all 18 new cases passed. The
graph journey intermittently timed out in WebKit after focusing the SVG.
Centering the tab with instant scrolling before Playwright clicks it
prevents a race with the focus scroll. The test still presses ArrowRight,
checks the graph viewBox and follows the Roadmap link after a real click.
It passed twice per engine in a single run with default motion and
without retries. The application scroll behavior is unchanged.

Physical devices, native text resizing, browser zoom and assistive
technology remain in #115. A scaled root font or CSS viewport does not
establish native behavior.

## Storefront readiness batch — 2026-12-12

Local Linux evidence for #29, #37, #49, #52 and #70. Base
`2f2b8df`, validation and discovery changes through `b62d54e`. Node 24.21.0,
pnpm 11.28.5. Install the locked dependencies and Playwright browsers first.

- **#29 and #37** — The production suite passed 129/129 in Chromium
  (`pnpm test:store`, after updating the graph journey for the current tabs).
  Separate demo studio tests passed 2/2 on the development server with
  `node scripts/store-environment.mjs run exec playwright test --config playwright.store-studio.config.ts`.
  The studio profile now participates in discovery and browser qualification.
  Its test drafts never represent a provider account or durable owner storage.
- **#49** — At 320 × 568, both artist tabs and the results text registered
  a minimum 5.93 to 1 contrast. The keyboard outline was solid, at least
  3 CSS pixels wide and at least 7.17 to 1 against the surrounding surface.
  Light, dark and high contrast all passed with reduced motion requested.
  The attachments record computed samples in both views.
- **#52 and #70** — At 390 CSS pixels and device scale factors 1 and 2,
  all three engines selected the existing 192-pixel image without a request
  for the 161,290-byte 512-pixel file. At 3× and desktop 1280 / 1×, all
  retained the larger image. The smaller asset is 36,806 bytes. This change
  affects requests, not the requirement to ship both assets. The scanner now
  checks responsive candidates, including those outside the current viewport.
- **#37 and #70** — The production checks include a direct song deep link
  with a synthetic SoundCloud source parameter. The collection remains empty.
  Resource Timing attachments cover local page entry through font readiness,
  not actual SoundCloud referrals or deployed performance.

After a normal build, run the focused matrix with no Chromium path override.

```sh
pnpm exec playwright test -c playwright.store.config.ts --browser=all \
  -g 'shop identity|direct storefront entry|artist song navigation|store surfaces reflow at (320|768|1280|2560)|artist view and search survive'
```

45/45 passed on Chromium 151.0.7922.34, Firefox 153.0 and WebKit 26.5.
The Linux runner used local supplemental WebKit libraries with Playwright's
host dependency precheck skipped. All three browser engines actually ran.
This selection overlaps the production suite. It covers 320, 768, 1280
and 2560 CSS pixel reflow samples alongside the focused artist and image cases.
The visual review covered 390 × 844, with no horizontal document overflow in
the nine captures. Browser tests used the cost-instrumented public build
from the responsive image changes. Dev-server discovery changes were
checked separately.

### Reproduction and open gates

`pnpm report:costs` produced the tested public build and exited nonzero on
size. `pnpm ci:check` on b62d54e independently produced identical SHA-256
digests for all 65 paths. It passed 15 stages including 177 catalog checks,
159 tooling tests, 408 units, four semantic checks, one component test,
three smoke tests and inspection of 45 HTML pages. Lint reported 208 warnings.
Discovery included all 15 browser specs. The separate
`node scripts/store-environment.mjs build` and `pnpm test:store:preview`
passed six Chromium journeys with synthetic artist and Fourthwall data.

Stage 16 failed on eight unchanged aggregate limits. Each cell gives measured
bytes / limit. These totals cover the complete output across routes.

| Group | Raw | Gzip |
| --- | ---: | ---: |
| JavaScript | 666,043 / 500,000 | 181,837 / 150,000 |
| CSS | 113,005 / 60,000 | 21,035 / 12,000 |
| Documents | 702,162 / 20,000 | 170,985 / 10,000 |
| Total | 1,972,437 / 1,140,000 | 859,654 / 722,000 |

The store catalog HTML alone exceeds the document ceiling. The CSS and
JavaScript limits fail independently. Review route costs and aggregate
storage separately before any policy change. The runner stopped before
Storybook. No full browser profile, hosted CI, dependency review, device,
native zoom, assistive technology, live checkout or deployment result is
claimed. The historical writer remains unidentified. Keep the five issues
open for their remaining criteria.

## Website essentials added to final qualification — 2026-10-22

[#90 C](../design/website-essentials-90c.md) retains nine new browser definitions in
`tests/e2e/site.spec.ts`, already selected by `playwright.store.config.ts` and the
existing final qualification runner. Six direct/reload cases cover `/help`,
`/about`, `/accessibility`, `/store/help`, `/privacy` and `/terms`; a hub journey
preserves language links; desktop/narrow keyboard journeys use Tab/Enter and
inspect public-feedback boundaries without following external reporting links.

Types and discovery passed; **zero C browser journeys executed**. Keep actual
keyboard/layout/AT review under #49/#70/#37, raw HTML/canonicals/sitemap under #91
and actual-host checks under #89. The C receipt has the focused later-run command
and remaining manual matrix. No extra runner or Taskfile command was introduced.

## Qualification profile — established 2026-10-19 UTC

Run `node scripts/qualify-store.mjs` with the pinned runtime and an installed
Chromium. It requires fresh normal/preview builds and runs the selected contract,
unit, browser, handoff, synthetic layout and artifact checks as one fail-fast
profile. [The #37 review](qualification-37.md) records its 13 passing steps at
`5e148843998a44ce7c7923c0fd27cf944dce5187`, exact counts/commands, retained
captures, proposed size ceilings and the upstream gaps keeping #37 open.

The dated sections below preserve earlier evidence rather than claim current
coverage counts. In particular, image-failure, first-image, handoff, selected
contrast and broader viewport checks have since advanced. Native zoom, assistive
technology, actual migration/locale-fallback features and eventual host/provider
qualification remain explicit in the current review. The older all-app
existence-only smoke profile is not this website qualification command.

## Local commands

From the repository root, after the pinned workspace install:

```sh
pnpm exec playwright install chromium
pnpm build
pnpm exec playwright test --config playwright.store.config.ts
```

The suite starts the production preview on `http://127.0.0.1:4173` and requires that port to be free. It does not reuse a possibly stale development server. No GitHub Actions run is needed. Browser installation is a one-time setup on each machine.

## Historical journey coverage — 18-case baseline

| Journey | Evidence |
| --- | --- |
| Preview storefront | Visible concept disclosure, eight browsable entries, preview/unavailable labels, page title, no browser exceptions |
| Browse and search | Combined text/type/story filtering, persisted URL state after reload, announced result count, invalid-story fallback, reset preserving unrelated query parameters |
| Connected catalog | Collection → product → shared design → collection → catalog |
| Discovery pathways | Entrance → collection → product and entrance → standalone design at desktop and mobile widths |
| Artwork viewer | Native modal state, inert background, Escape/close button, focus and scroll restoration, responsive artwork |
| Direct entry | Product, design, and collection URLs load and reload through the production SPA server |
| Scroll and history | Detail navigation begins at the top, Back restores the catalog position, and direct section links land on their target |
| Missing entry | Unknown or wrong-kind slugs show recovery links |
| Purchase safety | All three mock products have explicit non-purchasable states and no purchase action or external link |
| Keyboard and motion | Filters reachable by Tab, visible focus, Space activation, reduced-motion hover behavior |
| Mobile | Collapsible primary navigation, search/filter/product journey, no horizontal overflow |
| Themes and layout | Light, dark, and high-contrast modes; narrow product, design, and collection layouts |

Eighteen tests provide bounded regression coverage: thirteen catalog journeys plus five theme startup/resolution regressions. The suite attaches full-page desktop and mobile screenshots and artwork-viewer captures; failed tests retain a trace and screenshot under ignored `test-results/store/`. These are local debugging evidence, not pixel-baseline assertions.

Catalog contract and authoring tests remain separate (`pnpm catalog:test`). They exercise invalid data, references, visibility, provider boundaries, and the add-entry workflow before browser rendering.

Image rendering also has component coverage: an approved image, load-error fallback, recovery when the image source changes, the placeholder's accessible label, and consistent study selection across hero/card/gallery views. Gallery tests cover multiple-design selection, reordered/removed designs, modal selection, focus and scroll cleanup, and an empty gallery. Story-filter tests exercise inherited contexts, standalone entries, search/type composition, and draft exclusion. The production catalog now includes the heartburst display image alongside placeholder examples. Existing desktop/mobile pathway journeys verify image decoding and its enlarged viewer; the direct-link journey also reloads its route.

## Heartburst artwork checkpoint — 2026-10-12

The production build passed with nine public records (eight browsable entries) and one verified image file. Visual DNA passed its version 1 JSON Schema, and its stable ID/revision and empty song associations matched the catalog. Application/catalog typechecking, the four changed JSON/TypeScript files' Biome checks and `git diff --check` passed. No dependencies, runtime components or catalog schemas changed.

All 18 store/theme browser journeys passed in 27.0 seconds using the existing Chromium 153.0.8010.0 fallback with Node 24.21.0 and pnpm 11.28.5. The standalone pathway now opens heartburst on desktop and mobile, confirms its decoded 1200px image and artwork viewer, and confirms that no objects are attached. Its direct route survives reload. Fictional product availability checks still pass.

Additional local image/layout spot checks passed at 320 × 568, 390 × 844, 768 × 1024 and 1440 × 1000 in light mode, plus 390 × 844 in dark and high-contrast modes: no horizontal overflow, image decode failures, page exceptions, purchase links or external requests. These are bounded Chromium checks; the complete browser, zoom, locale and device matrix remains #70.

Reviewed screenshots: [storefront](reviews/heartburst/storefront.webp), [desktop design](reviews/heartburst/desktop.webp), [mobile design](reviews/heartburst/mobile.webp). The artwork and text fit their layouts and the mobile enlarged viewer retains the whole design. Screenshots are review evidence, not pixel baselines or production-print approval. The public derivative and provenance are documented in [the asset notes](../../assets/designs/heartburst/README.md).

## Verified checkpoint — 2026-10-10

The production build passed catalog validation (eight entries) and Vite compilation. All ten browser journeys passed in 26.7 seconds using Playwright 1.62.1 with Chromium **153.0.8010.0**, Node **24.21.0**, and pnpm **11.28.5**. The initial run exposed a reduced-motion CSS specificity defect; the final run verified its fix along with scroll restoration and direct section links.

Desktop and mobile full-page screenshots were captured and visually inspected. The header, hero, catalog controls, cards, collection feature, and footer fit their layouts without overlapping or horizontally clipped content. The two screenshot-producing journeys were rerun successfully after changing attachments to persist local PNG files. This inspection is not a contrast audit or pixel-baseline approval.

This constrained runner could not install Playwright's bundled Chromium 151 because the browser CDN returned an invalid archive. Verification instead used an independently installed Chromium 153 executable through the optional `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` environment variable, with system font configuration. The normal command still defaults to Playwright's managed browser when that variable is absent. A run against the bundled browser remains a compatibility check for an environment where that download works; the passing result above does not claim that exact browser build was tested.

## Local Fourthwall preview checks

The isolated demo has its own build and browser suite. After installing the browser as above:

```sh
task build:store
node scripts/store-environment.mjs run test:store:preview
task test:store:tooling
node scripts/store-environment.mjs run catalog:test
node scripts/store-environment.mjs run test:unit apps/egohygiene.io/src/features/fourthwall-preview
```

The preview suite serves `dist-preview` at **http://127.0.0.1:4174** and requires that port to be free. It verifies the entry link, direct-route reload, initial disabled action, unavailable size, variant/quantity selection, illustrative subtotal, clearing stale selections, and return to the canonical product. Desktop and mobile tests block external requests and assert that none occur; they also check page errors and horizontal overflow. Screenshots live under ignored `test-results/store-preview/`.

`task fourthwall:check` is an optional manual diagnostic, not part of browser testing. With no credentials it provides setup guidance and sends no request. CLI tests use injected responses, including authentication failures and unexpected response shapes. No live Fourthwall shop has been queried for this checkpoint.

## Verified preview checkpoint — 2026-10-11

- `task build:store` passed its frozen installation, eight-entry catalog validation, and isolated Vite build. The full `task preview:store` command served `/store` with HTTP 200 on an explicit alternate port and was stopped after verification. `task fourthwall:check` passed its no-credential path.
- All **15 production store/theme browser tests** and **2 local Fourthwall browser tests** passed with the same Chromium 153/Playwright 1.62.1 environment described above. Denied storage access/read/write, invalid values, manual themes, and system updates remain usable.
- **19 focused theme tests**, **6 Fourthwall component/contract tests**, **31 catalog/provider/CLI tests**, and **10 environment-helper tests** passed. Application/catalog typechecking and the theme package typecheck passed.
- The broader `tsconfig.vitest.json` check still reports existing test alias, throwing-component, and optional-property errors tracked by #50/#52. The new Fourthwall tests have no reported errors after correcting two Testing Library query options. This is not a claim that every repository gate is green.
- Production output contains no local route, fixture marker, or Fourthwall demo chunk. The preview adds a lazy-loaded demo (7.03 kB JS / 2.55 kB gzip and 4.51 kB CSS / 1.24 kB gzip); its main JS is 401.34 kB / 122.77 kB gzip versus 400.61 kB / 122.50 kB gzip for the normal build. No dependency or lockfile change was needed.
- Desktop/mobile screenshots were inspected for the demo's typography, art panel, size/quantity controls, and responsive layout. This uses fictional artwork and does not establish real garment appearance or broad accessibility compliance.

The [adoption decision](../architecture/decisions/0004-adapt-fourthwall-for-local-store-preview.md) and [Fourthwall setup guide](fourthwall-local-setup.md) describe the retained catalog, adapted commerce contracts, and remaining live integration work.

## Verified visual upgrade — 2026-10-11

- The normal build and isolated `task build:store` passed catalog validation and compilation. Application/catalog typechecking passed. The production bundle is 406.32 kB JS / 123.71 kB gzip; the isolated preview is 407.04 kB / 123.99 kB gzip plus its existing lazy Fourthwall demo. No dependencies or lockfile changes were required.
- All **18 production store/theme browser tests** passed in 47.1 seconds; both **Fourthwall preview browser tests** passed. These use the same Chromium 153 environment described above.
- All **16 focused store component/helper tests** passed: five artwork-renderer checks, six gallery checks, and five story-filter checks. Existing unrelated test-profile limitations remain as documented in the earlier checkpoint.
- Desktop/mobile screenshots were inspected for the refreshed entrance, discovery tiles, filters/cards, and enlarged artwork viewer. Inspection caught and removed a hero glow overlapping the art. A renderer regression now keeps the same design study when promoted to the hero.
- Modal verification checks native `:modal` state, blocked focus on the underlying page, return from browser-chrome keyboard traversal, Escape, close, and restored focus/scroll. It does not impose a custom focus trap on native dialog behavior.

This advances #62. Alan's visual feedback, first real artwork, expanded/localized text review, and broader assistive-technology/device qualification remain follow-up work.

## Public catalog build boundary — 2026-10-12

Issue #55 moves authoring discovery, validation, and public projection into `scripts/vite-store-catalog.mts`. Normal builds, isolated previews, and component tests import the same virtual public catalog. No raw authoring JSON enters that browser module.

Verified locally with Node **24.21.0**, pnpm **11.28.5**, Vite **8.2.0**, and Vitest **4.1.11**:

- The **4 focused build/dev integration tests** in `tests/store/public-build.test.ts` passed. Synthetic fixtures cover all four draft entry kinds, a public live product with its reviewed route, a draft live product, and an unused route for a public preview product. Emitted HTML/JS/JSON/source maps are scanned for draft and unused-route markers with positive public controls. Two builds produce identical files, and the emitted catalog retains valid public references and purchase guards.
- A real local Vite server was exercised over HTTP. Nested file additions, edits, removals, draft/public transitions, changed checkout URLs, malformed JSON, and recovery trigger fresh public output and page-reload notifications. No checkout URL or provider service is contacted.
- All **31 existing catalog/provider/CLI/artwork tests** and **22 affected store/Fourthwall component tests** passed. Application and catalog/tooling typechecks passed.
- The test TypeScript profile now includes the app's virtual-module declaration. Its remaining six diagnostics are in the existing error-boundary, test-alias, content optional-property, and accessibility-alias areas tracked by #50/#52; there are no diagnostics in the changed catalog/preview features. This is not an all-repository typecheck pass.
- `pnpm build` and `node scripts/store-environment.mjs build` both passed. The normal build remains at eight fictional public entries and excludes the Fourthwall demo. The isolated preview retains its separate demo chunk. No dependency or lockfile changes were needed.

Run the focused suite with `node --test tests/store/public-build.test.ts`; it also runs through `pnpm catalog:test`. Full browser journeys, image decoding/print review, broad lint, remote CI, live checkout, and deployment were not rerun or performed for this data-boundary change. The existing browser checkpoints above remain the visual/journey evidence.

Public Git sources remain public. Vite also copies the public asset directory independently of catalog visibility; only approved public derivatives belong there. This change does not provide private storage or remove already-published data from repository history.

## Historical remaining release checks — before #62/#37

- Review the first real design and its product imagery at desktop and mobile sizes; the placeholder screenshot inspection does not establish print quality or contrast compliance for future artwork.
- Qualify approved-artwork rendering with the first real image in the browser. Component tests cover the image-error fallback; browser journeys do not yet exercise an actual image request failure.
- Run a broader accessibility review, including screen-reader behavior, zoom, and contrast. Keyboard/semantic checks here are a baseline, not an accessibility certification.
- Test one provider's real approved product URL, variants, pricing authority, shipping, returns, and customer-funded order flow before changing a product to `live`. Do not make purchases automatically as part of this suite.
- Verify deep links on the eventual deployment host; local Vite preview confirms the bundle and its local SPA fallback only.
- Broader browser/device qualification and screenshot baselines can follow the first design approval; this checkpoint targets Chromium desktop and mobile viewport behavior.

## Checkout handoff foundation — #37 checkpoint 1, 2026-10-18

The [checkpoint receipt](checkout-handoff-37a.md) records a separate temporary
build of the actual application with fictional live, preview and unavailable
products. After the pinned setup and browser installation, run:

```sh
node tests/checkout-handoff/run.mts
```

The optional `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` override selects an existing
local browser. Reports go to ignored `test-results/checkout-handoff/`. The harness
checks rendered purchase states, a decoded test swatch, public draft exclusion,
an exact locally intercepted destination and four denied request probes. All
external traffic and loopback redirects are blocked; no provider is contacted.
Six Node fixture/boundary cases also run through `catalog:test`.

This is checkpoint 1's fixture/interception baseline. Product-link activation,
desktop keyboard/mobile tap journeys and Back/reload are checkpoint 2, after the
maintainer sync. It does not replace the existing store/Fourthwall preview suites
or qualify a real product, purchase, deployment or provider.


## Checkout-handoff journeys — #37 checkpoint 2, 2026-10-18

The same `node tests/checkout-handoff/run.mts` command now follows its boundary
baseline with actual Tab/Enter and touch-tap product link activation, intercepted
destination reload, Back/product reload and repeat activation. Preview and
unavailable products stay non-purchasable through actual SPA links and reload.
Fresh contexts retain the checkpoint 1 network guard. The temporary build now
also copies the existing shared shell logo so its rendered evidence is complete.

Both desktop 1280×800 and mobile-emulated 390×844 journeys pass locally with no
unexpected requests, WebSockets or page errors. Read the
[checkpoint 2 receipt](checkout-handoff-37b.md) for reports, inspected captures,
commands and limits. This does not qualify a real provider or physical device;
checkpoint 3's focused regression/artifact closeout awaits the maintainer sync.


## Checkout-handoff regression closeout — 2026-10-19 UTC

The [#37 bounded-slice closeout](checkout-handoff-37c.md) records fresh 73 catalog,
55 focused unit, 31 production-browser and six preview-browser passes, plus the
handoff baseline/two keyboard-touch journeys, all three typechecks and the
12-module import boundary. Both builds pass; normal output excludes the handoff
fixtures and preview-only routes. Exact artifact hashes, marker/positive-control
checks, inspected captures and repeatable commands are linked from that receipt.

This completes the agreed three-checkpoint slice in draft #82. Broader #37,
hosted gate failures and real-provider qualification remain explicit; the complete
locale/browser/device matrix and performance budgets are not newly qualified.
No application fix, provider activation, deployment or order was needed.
