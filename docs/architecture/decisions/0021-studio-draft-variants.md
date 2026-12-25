# 0021 — Keep draft options separate from sellable variants

Status: Proposed for [#163](https://github.com/egohygiene/egohygiene.io/issues/163).

## Context

The owner can sketch a garment before a supplier or even a final graphic exists.
The three-field editor cannot describe a size run. A public offer, however,
needs verified options and a purchase route ([0020](0020-commerce-foundation.md)).
A guess in the studio must never become availability in the shop.

## Decision

- Retain the draft ID and the required title, type and description. Allow one
  optional artwork key and up to 32 ordered size/color pairs. Each row has a
  UUID assigned on addition, independent of its position, labels and any SKU.
  Trim text and reject duplicate IDs or case-insensitive repeated pairs.
- The key is a private shorthand, not an upload, file path, URL, public design
  ID, rights claim or recording association. Display it as text. Keep the
  gallery placeholder and show options only alongside the draft preview.
- Use one strict Zod contract for the controlled form and both stores. A
  bounded list in one form needs neither a second form state library nor a
  new catalog version. Save replaces the complete draft for its current owner.
- Read existing three-field browser snapshots without rewriting them. Write
  version 2 on mutation so earlier clients reject, rather than truncate, enriched
  drafts. Add a default-empty options column to the private SQLite adapter;
  update fields and options in the same owner-scoped statement.

## Consequences

Existing drafts need no re-entry. Before downgrading, preserve version 2 data;
older browser clients cannot edit it. Someone still needs to approve artwork,
choose a real product and verify each supplier option separately. No master,
provider lookup, new public route or publishing feature is part of this decision.
