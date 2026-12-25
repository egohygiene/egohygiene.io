# Private merch studio roadmap

The first reviewable milestone is a local owner workflow on the website: sign in with a demo identity, add and edit a fictional product, see it as a draft, and verify that neither the studio nor its data enters a public build. Use the existing issues below. Each draft advances part of its linked issue; broader acceptance remains in the issue.

| Order | Existing issue | Review slice | Exit evidence |
| --- | --- | --- | --- |
| 1 | [#69 — Extension contracts](https://github.com/egohygiene/egohygiene.io/issues/69) | Compose a dev-only route and inject the owner-session adapter | Signed-out baseline, mock sign-in/out, loopback dev command, route absent outside opt-in development |
| 2 | [#34 — Catalog contracts](https://github.com/egohygiene/egohygiene.io/issues/34) | Add the local draft repository behind an asynchronous interface | Validation, stable IDs, reload persistence, controlled storage errors, and an explicit version |
| 3 | [#116 — First-product drafts](https://github.com/egohygiene/egohygiene.io/issues/116) | Make draft creation, editing, and removal accessible | The owner can prepare a fictional listing without editing repository JSON |
| 4 | [#36 — Mock storefront](https://github.com/egohygiene/egohygiene.io/issues/36) | Preview a saved draft using the existing catalog model and storefront presentation | Schema-valid draft records, visual preview, and disabled purchasing |
| 5 | [#37 — Engineering qualification](https://github.com/egohygiene/egohygiene.io/issues/37) | Prove the authoring flow and its isolation | Chromium checks for sign-in, authoring, reload, sign-out, plus public build exclusion |

## Local review

Install with the repository-pinned Node and pnpm versions. From the repository root:

```bash
node scripts/store-environment.mjs setup
node scripts/store-environment.mjs studio
```

Open <http://127.0.0.1:5173/store/studio> and choose **Sign in as demo owner**. If port 5173 is occupied, set `STORE_DEV_PORT` to a free port. Use fictional details in this prototype. Drafts are browser-local for the same origin and profile. The mock identity resets on reload. The development route is excluded from the public and isolated static preview artifacts.

### Review sizes and colors (#163)

In a fresh browser profile, edit **Signal Grid Tee**. A profile with existing drafts
keeps them instead. Choose **Add variant**, enter one size and color per row, and
save. Try a repeated pair to check the inline error. Open **Preview**, then reload
and sign back in to check persistence. A three-field draft remains valid. Clear
the artwork key or remove all rows to return to that shape.

- Keep the optional artwork key short: lowercase letters, digits and hyphens,
  e.g. `signal-grid-v1`. It is a reminder, not a file lookup or permission to print.
- Up to 32 rows retain their identity and order across edits. The preview shows
  the proposed pairs alongside placeholder art, outside the purchase model.
  These rows are not inventory, verified supplier options or public catalog data.
- [ADR 0021](../architecture/decisions/0021-studio-draft-variants.md) describes
  the v1 read/v2 write behavior and private adapter upgrade. Keep the existing
  browser profile intact; old clients cannot read v2. No hosted login is implied.
- Next, use the [first-product packet](../store/first-product-packet-116.md)
  for a privately selected, reviewed physical item. This local demo is not a
  place to enter real supplier data or upload original artwork.

## Replacing the mock connectors

The studio accepts an owner-session adapter and an asynchronous draft repository. Keep the same contracts and change their composition when a real private backend is selected. A hosted studio must enforce owner authorization on the server for every draft read and write, and keep private artwork and records in their owning stores. The demo button, browser storage, and a draft visibility field provide no hosted access control.

The accepted storefront remains in `egohygiene/egohygiene.io`. [#61](https://github.com/egohygiene/egohygiene.io/issues/61) retains its reusable commerce proof; the standalone store and private merch repositories retain relevant work, including [the standalone store cart handoff](https://github.com/egohygiene/store/issues/32), [artist collections](https://github.com/egohygiene/store/issues/30), and [the merch design-to-sample workflow](https://github.com/incomprisllc/merch/issues/8).

After this stack, review the real pilot and approved assets under [#116](https://github.com/egohygiene/egohygiene.io/issues/116) and complete the upstream private projection and receipt work under [#34](https://github.com/egohygiene/egohygiene.io/issues/34). The publication path under [#31](https://github.com/egohygiene/egohygiene.io/issues/31) retains environment and hosting work, the purchasing-disabled public construction preview, then [#38](https://github.com/egohygiene/egohygiene.io/issues/38) checkout qualification and [#39](https://github.com/egohygiene/egohygiene.io/issues/39) launch.

## Next issue order — November 22, 2026

| Order | Issue | Review outcome |
| --- | --- | --- |
| 1 | [#160](https://github.com/egohygiene/egohygiene.io/issues/160) then [#161](https://github.com/egohygiene/egohygiene.io/issues/161) | One native collection-to-product transition and a responsive gallery image change under [#63](https://github.com/egohygiene/egohygiene.io/issues/63). Use CSS first and evaluate Motion when it simplifies the gallery. |
| 2 | [#162](https://github.com/egohygiene/egohygiene.io/issues/162) then [#163](https://github.com/egohygiene/egohygiene.io/issues/163) | Private server-verified owner access and durable drafts, then variant authoring with Zod. Evaluate TanStack Query against the real API and React Hook Form against the dynamic fields. |
| 3 | [#164](https://github.com/egohygiene/egohygiene.io/issues/164) then [#165](https://github.com/egohygiene/egohygiene.io/issues/165) | Compare one decorative hero effect with static artwork. Try an opt-in 3D viewer when a concrete product model makes inspection worthwhile. |
| When needed | [#166](https://github.com/egohygiene/egohygiene.io/issues/166), [#167](https://github.com/egohygiene/egohygiene.io/issues/167), [#168](https://github.com/egohygiene/egohygiene.io/issues/168) | Revisit IndexedDB for richer offline drafts, Redux Toolkit for shared state across routes, and Next.js for a demonstrated request-time runtime need. |

Restore repository-wide hosted validation through [#29](https://github.com/egohygiene/egohygiene.io/issues/29) alongside the local passes. Keep the visual experiments outside the product-launch requirements and retain the real pilot and checkout sequence above.
