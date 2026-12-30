import type { Catalog } from "./catalog.mts";

const states = {
  ready: "All selected sample gardens are available.",
  partial: "Some gardens are unavailable. Search covers the verified selection.",
  empty: "There are no reviewed notes yet.",
  unavailable: "The selected gardens are unavailable.",
  stale: "The selected revision has changed. A fresh review is required.",
  incompatible: "This descriptor version is unsupported.",
};
const label = (slug: string) => slug.replaceAll("-", " ");
const text = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const options = (items: string[]) =>
  Array.from(new Set(items))
    .sort()
    .map((item) => `<option value="${text(item)}">${text(label(item))}</option>`)
    .join("");

export function render({ members, status }: Catalog) {
  const notes = members.flatMap((member) => member.notes);
  const links = members.map(
    (member) => `<a href="${member.base_uri}">${text(label(member.garden))}</a>`,
  );
  const cards = members
    .flatMap((member) =>
      member.notes.map((note) => {
        const related = notes.filter(
          (other) =>
            (other.reference.garden === member.garden &&
              note.supports.includes(other.reference.id)) ||
            (other.reference.garden !== member.garden &&
              other.topics.some((topic) => note.topics.includes(topic))),
        );
        const connections = related
          .map(
            (other) =>
              `<li>${other.reference.garden === member.garden ? "Supports" : "Shared topic"} · <a href="${other.canonical_url}">${text(other.title)}</a></li>`,
          )
          .join("");
        return `<article data-garden="${member.garden}" data-domain="${note.domains.join(" ")}" data-topic="${note.topics.join(" ")}">
      <p class="topic">${text(label(member.garden))} · ${text(note.domains.join(", "))}</p>
      <h3><a href="${note.canonical_url}">${text(note.title)}</a></h3>
      <p>${text(note.kind)} · ${text(note.topics.join(", "))}</p>
      ${connections ? `<ul aria-label="Related notes">${connections}</ul>` : ""}
      <details><summary>Source and attribution</summary>
        <p>${text(note.attribution)} · ${text(note.uncertainty.join(", "))}</p>
        <p>Source · ${text(note.sources.map((source) => source.id).join(", "))}</p>
        <p>Note revision · <code>${note.reference.revision}</code></p>
      </details>
    </article>`;
      }),
    )
    .join("");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
  <title>Mind Garden · Private preview</title>
  <link rel="alternate" type="application/json" href="/garden/catalog.json">
  <link rel="stylesheet" href="/garden/garden.css">
  <script defer src="/garden/search.js"></script>
</head>
<body><main>
  <header>
    <p class="topic">Ego Hygiene · Local preview</p>
    <h1>Mind Garden</h1>
    <p>Browse notes across repositories and follow connections to their sources.</p>
    <p class="notice">Fictional examples only. Source links use reserved test addresses.</p>
  </header>
  <h2>Repository gardens</h2><p>${states[status]}</p>
  ${
    notes.length
      ? `<nav aria-label="Repository gardens">${links.join("")}</nav>
    <search hidden>
      <label>Search notes<input type="search" autocomplete="off" placeholder="Title or topic"></label>
      <label>Repository<select id="garden"><option value="">All gardens</option>${options(members.map((member) => member.garden))}</select></label>
      <label>Domain<select id="domain"><option value="">All domains</option>${options(notes.flatMap((note) => note.domains))}</select></label>
      <button type="button">Clear filters</button>
    </search>
    <h2>Notes</h2><p role="status" aria-atomic="true"></p>
    <div class="cards">${cards}</div>`
      : ""
  }
  <footer><a href="/garden/catalog.json">Machine-readable catalog</a></footer>
</main></body></html>\n`;
}
