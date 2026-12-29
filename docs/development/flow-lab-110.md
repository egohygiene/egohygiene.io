# Flow Lab · Dreamscape website experiment

Decision for [#110](https://github.com/egohygiene/egohygiene.io/issues/110), 29 December 2026.
Keep the review surface in the [website feature](../../apps/egohygiene.io/src/features/flowlab).
An ordinary static build serves a heading, purpose, canonical URL and script-free
explanation at `/flowlab`. The About page links to it. Hydration loads the
editor on demand. The route is public in that artifact, marked `noindex,follow`
and excluded from the sitemap. A crawler directive offers no access control.
The private playground, store registry and provider credentials are outside
this path. The website owns creative direction, editing, review and playback.
[Audiora #149](https://github.com/incomprisllc/audiora/issues/149) owns models,
rights checks, synthesis and provider comparison.

## Try it locally

1. Use the [local preview](../store/local-preview.md) and follow About → Flow Lab.
   Enter a title and world, then try the sample to fill only the blank fields.
   Check the live brief before submitting. Optional fields stay distinct even
   when empty. Each field accepts up to 180 UTF-16 code units.
2. Create a preview and refresh during the queue. One immutable snapshot in
   session storage restores the same timeline without a second submission.
   The local clock advances from queued to working at 1.3 s and completes at
   3.6 s. The browser plays a three-second mono PCM wind effect on request.
   A repeatable seed compiled from the eleven fields varies the test noise.
   No music, account, media upload, server request or background worker is involved.
3. Edit the brief, select **Simulate failure** and submit. Retry keeps the
   brief and starts a fresh successful timeline. Editing stops observation
   and returns the draft to memory. **Clear all** also clears the inputs.
   A pending job has no remote side effects.
4. Check the same flow with storage disabled. The warning explains that
   refresh recovery is unavailable. Draft keystrokes are never persisted.
   Only a submitted version-1 job is written to `dreamscape.flow.v1`. Invalid,
   oversized, future or older-than-24h data is discarded on restore. This
   is a read-time expiration check. Browser session restore can retain tab
   storage. Use clear site data if removal fails. Keep confidential text out.

## Contract for a later service

The current `JobService` is local. State observed by the UI is queued,
working, ready or failed, with editing before submission. Structured intent
is the source of truth. The local simulation switch and device timestamp
are test inputs only. Provider prompts, raw exceptions, external endpoints
and model IDs have no place in the canonical brief.

A future adapter can submit the versioned brief to a reviewed same-origin
`POST /api/flow/jobs` endpoint with a per-submission idempotency key.
Return an opaque job ID and normalized status. Resume via an authorized
`GET /api/flow/jobs/{id}` with bounded polling, backoff and expiration.
Return a short-lived authorized media reference only on success and a safe
error category plus retry eligibility on failure. Stop obsolete observations
on edit, enforce cancellation and deletion on the service, and never reuse
the local clock ID for access control. The server validates input, compiles
provider-specific prompts and keeps all credentials. None of these endpoints
are enabled. Require explicit approval of data flow, attribution, licenses,
consent, retention, authentication, quotas, abuse controls and cost before
sending a real brief. Keep local simulation available for testing.

## Publication handoff

Include the normal website artifact in [#29](https://github.com/egohygiene/egohygiene.io/issues/29)
validation and [#89](https://github.com/egohygiene/egohygiene.io/issues/89)
host review. Check direct and refreshed HTML, 308 aliases, the hashed Studio
JS, CSS and horizon SVG, and playback under the actual media policy. The
mock uses local data URLs for WAV and captions. Avoid broadening script or
connection permissions for media. Test a physical phone and keyboard access
with #70. No separate deployment, API key or GPU is needed. Roll back the
whole static artifact together so its hashed assets stay in sync.
