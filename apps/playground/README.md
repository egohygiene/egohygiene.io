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

## Wraparound mug · #165

The original SVG landscape in `src/experiments/mug/wrap.svg` supplies both
the illustration and the printed band on an invented ceramic lathe and tube
model. No artist source, store SKU, remote texture or camera is used. Try
finding the crescent and checking the handle placement from the still alone.
Turning the cup reveals both, but adds substantial cost for a single object.
Keep a still by default. This observation is not a shopper study or approval
to use a model for real products.

The [isolated Linux profiles](../../docs/development/workspace-profiles.md)
on 29 December 2026 measured three builds. Sizes in bytes use independent
level-9 gzip streams. The scene is the extra JS requested by **Start 3D**.

| Lab build | Installed directories | All files raw / gzip | Scene raw / gzip |
| --- | ---: | ---: | ---: |
| Before the study, `2a6c0ad` | 49 | 468,715 / 315,657 | — |
| Direct Three.js comparison, `fbcc84f` | 57 | 1,012,918 / 452,367 | 535,755 / 133,148 |
| React Three Fiber with Drei shapes, `54d157b` | 109 | 1,160,161 / 498,155 | 682,272 / 178,637 |

The final study loads a controller and artwork (7,064 raw / 2,832 gzip bytes
of JS) and one small stylesheet before requesting any scene. Both 3D versions
exceed Vite's chunk warning threshold. Chromium with software WebGL drew the
same front and 145° views in both implementations, then issued zero draws
during a 900 ms idle sample. Phone touch emulation and reduced motion loaded
the poster without the scene.
There is no idle animation loop. Resolution is capped at 1.5 device pixels per
CSS pixel. Drag horizontally, press Left/Right or Home, or use the buttons.
Small screens through 600 CSS pixels and reduced motion stay on the still.
Missing WebGL, context loss and failed imports return to that same illustration.

All three isolated site builds and the full website build matched byte for byte
across 65 files, SHA-256 `f55e7eb2fa9c0bb86af0fb52e12ab44b7c76d7a6a39e0e39ec04cdc46cf15b3b`
using the [workspace profile method](../../docs/development/workspace-profiles.md).
Keep this private pending real-device, GPU and user review. To retire the
study remove its registry entry, directory, browser cases and the four lab
pins, then regenerate the lock and repeat both profiles.
