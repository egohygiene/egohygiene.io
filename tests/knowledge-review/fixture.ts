import {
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
    node("pillar", "pillar-1", "Pillar 1"),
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
    edge("private", "listening"),
    edge("listening", "draft"),
  ],
};
export const index = createKnowledgeIndex(fixture, { allowSynthetic: true });
