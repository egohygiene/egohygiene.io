# Private experiment library

Run `pnpm --filter @egohygiene/playground dev` from the root and open the
printed loopback address. The shared component examples stay available below
the library. Search by title, description or tag, filter by status, then use
Tab and Enter to select a study. The current result is announced in a polite
live region. Native inputs preserve ordinary keyboard interaction.

## Adding a study

1. Copy `src/experiments/_template` to a directory named for the study.
   Keep synthetic fixtures and controls there. Do not commit private assets,
   credentials, large binaries or remote tracking. Document the source and terms.
2. Add a stable unique ID, title, summary, tags and phase to `registry.ts`.
   Supply the source, fixture, constraints, findings, proposed destination
   and retention decision. Use a literal lazy import for the default component.
   Keep code outside the entry bundle and handle errors inside the study.
3. Start with an idea. Move it to active for hands-on testing, then stable after
   keyboard, layout, accessibility and cost checks. The selector keeps archived
   studies discoverable. Preserve notes, decision and replacement in this guide
   before removing a study and its dynamic import.
4. Move only the accepted behavior into the consumer or package. Add tests at
   the destination and consume its public API from the study. Never import a
   study into the website or a package. Review new dependencies under #16,
   sources under #24 and package releases separately under #18.

## Decisions

- **Ink and paper** retains the interactive fixture. Its reusable opaque sRGB
  calculation moved into `@egohygiene/themes` as `flatContrastRatio`.
  The experiment and theme contract tests share this implementation. It checks
  unrounded ratios and rejects alpha and unresolved CSS. Actual browser
  composition and keyboard focus remain separate checks.
- **Orbit scale** stays local while sizing is evaluated. The demo caps the
  shared mark to the available space. It adds no animation or remote assets.

## Verification

Build the three apps using `pnpm test:smoke`, then run
`pnpm exec playwright test --project=playground`, `pnpm check`,
`pnpm test:unit` and `node --test tests/tooling/playground-boundary.test.mjs`.
Inspect the emitted study chunks and try offline keyboard navigation on narrow
screens. An external screen reader still needs a human listening check.

The loopback host, crawler headers, robots file and metadata reduce accidental
exposure. Crawler directives cannot secure private content. The website build
rejects playground modules and assets. Keep this directory out of deployed
output. The supported deployment artifact remains the website's dist alone.
