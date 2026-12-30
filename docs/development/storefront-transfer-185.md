# Storefront delivery review · #185

On 2026-12-30 a fresh Chromium context loaded each of `/store`, `/store/incompris`,
`/store/collections/static-bloom-collection` and `/store/products/static-bloom-mug`
at 390 and 1280 CSS pixels. The four pages requested the same two assets at
both widths. The table records a single visit in bytes, before later copy edits.

| Requested assets | b9c3fde raw | b9c3fde gzip | Split raw | Split gzip |
| --- | ---: | ---: | ---: | ---: |
| JS | 674543 | 184521 | 530787 | 154528 |
| CSS | 122109 | 22913 | 56874 | 11187 |
| Combined | 796652 | 207434 | 587661 | 165715 |
| Dashboard control, JS + CSS | 796652 | 207434 | 797200 | 208546 |

Moving Intelligence behind its route saves 208991 raw bytes (26%) or 41719
gzip bytes (20%) per cold store visit. A direct dashboard still gets its
stylesheet in the HTML, even without scripting. Client navigation loads the
views on demand. The control costs an extra 1112 gzip bytes.

Build the production website, then run `node scripts/measure-storefront.mjs`
with an optional path to another local production output for comparison.
Requests resolve from the route manifest and files on disk. The test blocks
remote traffic and service workers, checks page errors, the heading and
horizontal fit, and sums each requested JS and CSS file compressed separately
at gzip level 9. This excludes HTML, images, protocol overhead, cache reuse,
actual server encoding and timing. No traffic or carbon inference follows.

The full deployable artifact grew from 1918012 / 859246 to 1919645 / 860835
raw / gzip bytes. It includes every route, asset and discovery file, even
those no shop visit requests. Keep all eight existing limits on JS, CSS,
documents and total intact under #29 and #52. Track this cold-route series
alongside them. Next review the remaining shared entry, static document
duplication, human mobile checkout checks and the real host separately.
