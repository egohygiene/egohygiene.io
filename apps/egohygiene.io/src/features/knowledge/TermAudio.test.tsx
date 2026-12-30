import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { index, sampleMedia } from "../../../../../tests/knowledge-review/fixture";
import { detail } from "./KnowledgePages";
import { optionalMedia, TermAudio } from "./TermAudio";

it("keeps the glossary definition and related links when the optional media is invalid", () => {
  for (const input of [null, { ...sampleMedia, recordings: [{}] }, undefined]) {
    const media = optionalMedia(index, input, new Set());
    expect(media).toBeUndefined();
    const page = detail(index, "term", "listening", (node) => (
      <TermAudio id={node.id} media={media} />
    ));
    const markup = renderToStaticMarkup(page?.body);
    expect(markup).toContain("Giving a sound");
    expect(markup).toContain("/synapses/window");
    expect(markup).toContain("No recordings available");
    expect(markup).not.toContain("<audio");
  }
});
it("keeps a credited canonical link when the local media file is missing", () => {
  const media = optionalMedia(index, sampleMedia, new Set());
  const markup = renderToStaticMarkup(<TermAudio id="stillness" media={media} />);
  expect(markup).toContain("Foley workshop");
  expect(markup).toContain("Audio preview unavailable");
  expect(markup).toContain("/recordings/breeze");
  expect(markup).not.toContain("<audio");
});
