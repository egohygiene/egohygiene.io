import {
  type ChakraId,
  chakraIdSchema,
  type KnowledgeKind,
  type KnowledgeNode,
  type KnowledgeRelationship,
  knowledgeDatasetSchema,
  synapseDiscoverySchema,
  termMediaSchema,
} from "@egohygiene/schemas/knowledge";

export type {
  ChakraId,
  KnowledgeDataset,
  KnowledgeKind,
  KnowledgeNode,
  KnowledgeRelationship,
} from "@egohygiene/schemas/knowledge";

function compare(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

function validateTraversalBudget(maxDepth: number, limit: number): void {
  if (
    !Number.isInteger(maxDepth) ||
    maxDepth < 0 ||
    maxDepth > 10 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 1000
  ) {
    throw new Error("Invalid traversal budget.");
  }
}

/** Validate before filtering; never expose draft/private nodes or their edges. */
export function createKnowledgeIndex(input: unknown, options: { allowSynthetic?: boolean } = {}) {
  const dataset = knowledgeDatasetSchema.parse(input);
  if (dataset.origin.kind === "synthetic" && options.allowSynthetic !== true) {
    throw new Error("Synthetic knowledge requires an explicit fixture consumer.");
  }
  const nodes = Object.freeze(
    dataset.nodes
      .filter((node) => node.visibility === "public" && node.review === "reviewed")
      .map((node) => Object.freeze(node))
      .sort((a, b) => compare(`${a.kind}/${a.slug}/${a.id}`, `${b.kind}/${b.slug}/${b.id}`)),
  );
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const edges = Object.freeze(
    dataset.relationships
      .filter(
        (edge) =>
          edge.visibility === "public" &&
          edge.review === "reviewed" &&
          byId.has(edge.source) &&
          byId.has(edge.target),
      )
      .map((edge) => Object.freeze(edge))
      .sort((a, b) =>
        compare(
          `${a.source}/${a.type}/${a.target}/${a.id}`,
          `${b.source}/${b.type}/${b.target}/${b.id}`,
        ),
      ),
  );
  return Object.freeze({
    schemaVersion: dataset.schemaVersion,
    datasetVersion: dataset.datasetVersion,
    list(kind?: KnowledgeKind): readonly KnowledgeNode[] {
      return kind === undefined ? nodes : Object.freeze(nodes.filter((node) => node.kind === kind));
    },
    getById(id: string): KnowledgeNode | undefined {
      return byId.get(id);
    },
    getBySlug(kind: KnowledgeKind, slug: string): KnowledgeNode | undefined {
      return nodes.find((node) => node.kind === kind && node.slug === slug);
    },
    relationships(id: string): readonly KnowledgeRelationship[] {
      return Object.freeze(edges.filter((edge) => edge.source === id || edge.target === id));
    },
    traverse(
      id: string,
      { maxDepth = 1, limit = 100 }: { maxDepth?: number; limit?: number } = {},
    ): readonly KnowledgeNode[] {
      validateTraversalBudget(maxDepth, limit);
      if (!byId.has(id)) return Object.freeze([]);
      const seen = new Set([id]);
      let frontier = [id];
      const selected: KnowledgeNode[] = [];
      for (let depth = 0; depth < maxDepth && frontier.length; depth++) {
        const next: string[] = [];
        const targetIds = new Set(
          frontier.flatMap((source) =>
            edges.filter((edge) => edge.source === source).map((edge) => edge.target),
          ),
        );
        const targets = [...targetIds]
          .filter((target) => !seen.has(target))
          .map((target) => byId.get(target))
          .filter((target): target is KnowledgeNode => target !== undefined);
        for (const target of targets) {
          seen.add(target.id);
          selected.push(target);
          next.push(target.id);
          if (selected.length === limit) return Object.freeze(selected);
        }
        frontier = next;
      }
      return Object.freeze(selected);
    },
  });
}

const labels: Record<ChakraId, readonly [string, string, string]> = {
  root: ["Root", "Mūlādhāra", "What helps you feel at home?"],
  sacral: ["Sacral", "Svādhiṣṭhāna", "Where do you notice a change in your creative rhythm?"],
  navel: ["Navel", "Maṇipūra", "Which choice feels like your own?"],
  heart: ["Heart", "Anāhata", "When did you last feel heard?"],
  throat: ["Throat", "Viśuddha", "What would you like to say aloud?"],
  brow: ["Brow", "Ājñā", "Which detail changed your perspective?"],
  crown: ["Crown", "Sahasrāra", "What connects this moment to something larger?"],
};
export const chakraFramework = Object.freeze({
  version: "egohygiene.chakras/v1",
  source: "https://www.wisdomlib.org/hinduism/book/shat-cakra-nirupana-english",
  definitions: Object.freeze(
    chakraIdSchema.options.map((id) => {
      const [label, name, prompt] = labels[id];
      return Object.freeze({ id, label, name, prompt });
    }),
  ),
});
type Index = ReturnType<typeof createKnowledgeIndex>;
export function createDiscovery(index: Index, input: unknown) {
  const data = synapseDiscoverySchema.parse(input);
  const entries = new Map(data.entries.map((entry) => [entry.synapse, entry]));
  for (const id of entries.keys()) {
    if (index.getById(id)?.kind !== "synapse")
      throw new Error("Expected a reviewed public Synapse");
  }
  const newest = Object.freeze(
    [...index.list("synapse")].sort(
      (a, b) =>
        compare(entries.get(b.id)?.publishedOn ?? "", entries.get(a.id)?.publishedOn ?? "") ||
        compare(a.slug, b.slug),
    ),
  );
  function associations(id: string) {
    return Object.freeze(
      chakraFramework.definitions.filter((item) =>
        entries.get(id)?.association?.ids.includes(item.id),
      ),
    );
  }
  return Object.freeze({
    newest,
    associations,
    publishedOn: (id: string) => entries.get(id)?.publishedOn,
    forChakra: (id: ChakraId) =>
      Object.freeze(newest.filter((node) => entries.get(node.id)?.association?.ids.includes(id))),
    forGroup: (id: string) => {
      const kind = index.getById(id)?.kind;
      if (kind !== "tag" && kind !== "pillar") throw new Error("Unknown category or pillar");
      const ids = new Set(index.relationships(id).flatMap((edge) => [edge.source, edge.target]));
      return Object.freeze(newest.filter((node) => ids.has(node.id)));
    },
  });
}

// Reject the entire optional projection on any invalid endpoint, permission or identity.
// The website can still render its ordinary glossary from the original index.
export function createTermMedia(index: Index, input: unknown, available: ReadonlySet<string>) {
  const { recordings } = termMediaSchema.parse(input);
  function resolve(id: string, kind: "synapse" | "term") {
    const node = index.getById(id);
    if (node?.kind !== kind) throw new Error("Unknown or unreviewed media endpoint");
    return node;
  }
  const tracks = Object.freeze(
    recordings.map((item) =>
      Object.freeze({
        id: item.id,
        title: item.title,
        creator: item.creator,
        rights: item.rights.credit,
        canonicalUrl: item.canonicalUrl,
        genre: item.genre,
        mood: item.mood,
        bpm: item.bpm,
        preview:
          item.preview && available.has(item.preview) && available.has(`/audio/${item.id}.vtt`)
            ? item.preview
            : undefined,
        terms: Object.freeze(item.terms.map((id) => resolve(id, "term"))),
        synapses: Object.freeze((item.synapses ?? []).map((id) => resolve(id, "synapse"))),
      }),
    ),
  );
  return Object.freeze({
    tracks,
    forTerm: (id: string) =>
      Object.freeze(tracks.filter((track) => track.terms.some((term) => term.id === id))),
  });
}
export type TermMedia = ReturnType<typeof createTermMedia>;
