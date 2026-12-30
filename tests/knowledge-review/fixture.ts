import {
  createDiscovery,
  createKnowledgeIndex,
  type KnowledgeDataset,
  type KnowledgeNode,
} from "../../packages/knowledge/src/index.ts";

function node(
  kind: KnowledgeNode["kind"],
  id: string,
  title: string,
  summary?: string,
): KnowledgeNode {
  return {
    id,
    slug: id,
    kind,
    title,
    ...(summary ? { summary } : {}),
    visibility: "public",
    review: "reviewed",
  };
}
function edge(source: string, target: string) {
  return {
    id: `${source}-${target}`,
    source,
    target,
    type: "related",
    visibility: "public",
    review: "reviewed",
  } as const;
}
export const fixture: KnowledgeDataset = {
  schemaVersion: "egohygiene.knowledge/v1",
  datasetVersion: "0.1.0",
  origin: { kind: "synthetic", sources: ["offline-review-only"] },
  nodes: [
    node("term", "listening", "Listening", "Giving a sound or a person your full attention."),
    node("term", "stillness", "Stillness", "A moment held between sounds."),
    node("term", "space", "Space", "Room for a thought to take shape."),
    ...Array.from({ length: 12 }, (_, i) =>
      node("pillar", "pillar-" + (i + 1), "Pillar " + (i + 1)),
    ),
    node("tag", "notes", "Field notes"),
    node("synapse", "old-road", "The old road"),
    node("synapse", "morning", "First light"),
    node("synapse", "pause", "A quiet pause"),
    node(
      "synapse",
      "window",
      "At the open window",
      "I waited a moment longer. A second breeze moved through the room.",
    ),
    { ...node("term", "private", "Hidden example"), visibility: "private" },
    { ...node("synapse", "draft", "Draft example"), review: "draft" },
  ],
  relationships: [
    edge("listening", "window"),
    edge("window", "listening"),
    edge("listening", "stillness"),
    edge("pillar-1", "window"),
    edge("pillar-1", "pause"),
    edge("notes", "window"),
    edge("notes", "morning"),
    edge("private", "listening"),
    edge("listening", "draft"),
  ],
};
export const index = createKnowledgeIndex(fixture, { allowSynthetic: true });

const example = (...ids: string[]) => ({
  ids,
  review: "author-reviewed",
  receipt: "synthetic-review-only",
});
export const discovery = createDiscovery(index, {
  schemaVersion: "egohygiene.synapse-discovery/v1",
  entries: [
    { synapse: "old-road", publishedOn: "2026-05-10", association: example("root") },
    { synapse: "morning", publishedOn: "2026-05-12", association: example("root") },
    { synapse: "window", publishedOn: "2026-05-14", association: example("root", "heart") },
    { synapse: "pause", publishedOn: "2026-05-13" },
  ],
});

// Fictional metadata and review identifiers. No public release is approved.
export function recording(id: string, title: string, terms: string[]) {
  return {
    id,
    title,
    creator: "Foley workshop",
    provider: "first-party",
    canonicalUrl: "/recordings/" + id,
    preview: "/audio/" + id + ".wav",
    mood: "Quiet",
    terms,
    synapses: ["window"],
    rights: {
      status: "cleared",
      credit: "Generated wind · local test only",
      source: "fixture-wind",
      creatorReceipt: "example-creator",
      independentReceipt: "example-review",
      reviewedOn: "2026-12-30",
      permission: "preview",
    },
  };
}
export const sampleMedia = {
  schemaVersion: "egohygiene.term-media/v1",
  recordings: [
    recording("breeze", "A passing breeze", ["listening", "stillness"]),
    recording("dusk", "Wind at dusk", ["listening"]),
  ],
};
