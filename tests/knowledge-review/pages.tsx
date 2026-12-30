import { renderToStaticMarkup } from "react-dom/server";
import { windPreview } from "../../apps/egohygiene.io/src/features/flowlab/wind";
import {
  ChakraLinks,
  discoveryPages,
} from "../../apps/egohygiene.io/src/features/knowledge/Discovery";
import { knowledgePages } from "../../apps/egohygiene.io/src/features/knowledge/KnowledgePages";
import {
  recordingPages,
  TermAudio,
} from "../../apps/egohygiene.io/src/features/knowledge/TermAudio";
import { createTermMedia } from "../../packages/knowledge/src/index.ts";
import { discovery, index, sampleMedia } from "./fixture";

export function documents() {
  const files = new Map<string, string | Uint8Array>();
  for (const recording of sampleMedia.recordings)
    files.set(
      recording.preview.slice(1),
      windPreview({
        title: recording.title,
        world: "",
        feel: "",
        context: "",
        rhythm: "",
        sounds: "wind",
        vocal: "",
        mood: "",
        texture: "",
        impossible: "",
        notes: "",
      }),
    );
  for (const recording of sampleMedia.recordings)
    files.set(
      `audio/${recording.id}.vtt`,
      "WEBVTT\n\n00:00:00.000 --> 00:00:03.000\n[Soft wind rises and fades.]\n",
    );
  const media = createTermMedia(
    index,
    sampleMedia,
    new Set([...files.keys()].map((name) => "/" + name)),
  );
  const pages = knowledgePages(index, (node) =>
    node.kind === "term" ? (
      <TermAudio media={media} id={node.id} />
    ) : node.kind === "synapse" ? (
      <ChakraLinks discovery={discovery} id={node.id} />
    ) : null,
  ).filter((page) => page.path !== "/synapses");
  pages.push(...recordingPages(media));
  pages.push(...discoveryPages(index, discovery, 2));
  for (const page of pages) {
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
          <title>{`${page.title} · Knowledge review`}</title>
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
            <a href="/chakras">Chakras</a>
          </nav>
          <main id="main">{page.body}</main>
          {(page.path.startsWith("/recordings/") ||
            media.tracks.some((track) =>
              track.terms.some((term) => page.path === `/glossary/${term.slug}`),
            )) && <script defer src="/term-audio.js"></script>}
        </body>
      </html>,
    );
    files.set(file, "<!doctype html>" + html);
  }
  return files;
}
