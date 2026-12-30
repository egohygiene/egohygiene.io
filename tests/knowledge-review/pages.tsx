import { renderToStaticMarkup } from "react-dom/server";
import { knowledgePages } from "../../apps/egohygiene.io/src/features/knowledge/KnowledgePages";
import { index } from "./fixture";

export function documents() {
  const files = new Map<string, string | Uint8Array>();
  for (const page of knowledgePages(index)) {
    const file = page.path.slice(1) + "/index.html";
    if (files.has(file)) throw new Error("Duplicate knowledge route");
    const html = renderToStaticMarkup(
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="robots" content="noindex,nofollow" />
          <meta name="referrer" content="no-referrer" />
          <link href="/review.css" rel="stylesheet" />
          <title>{page.title} · Knowledge review</title>
        </head>
        <body>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <header>
            <strong>Ego Hygiene</strong>
            <span>Local review · synthetic examples</span>
          </header>
          <nav aria-label="Knowledge">
            <a href="/glossary">Glossary</a>
            <a href="/synapses">Synapses</a>
            <a href="/pillars">Pillars</a>
          </nav>
          <main id="main">{page.body}</main>
        </body>
      </html>,
    );
    files.set(file, "<!doctype html>" + html);
  }
  return files;
}
