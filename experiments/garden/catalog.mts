import { isDeepStrictEqual } from "node:util";
import { artifact, canonical, representedRevision, samples } from "./samples.mts";

// Fixed review selections. Never derive trust from a revision supplied by a member.
const approved = new Map([
  ["field-notes", "sha256:28cabaf68ba76c17b60f8079aafdc6bd0f81b3d97a73f035c125cb20c6485181"],
  ["listening-room", "sha256:69dec5e12ed07403426c43a7345a92d3fef68c777dfa34b6360ff5a282095c0c"],
]);
const reviewed = samples();
type Member = (typeof reviewed)[number];

function identity(value: unknown) {
  if (!value || typeof value !== "object" || !("descriptor" in value)) return;
  const descriptor = value.descriptor;
  if (
    !descriptor ||
    typeof descriptor !== "object" ||
    !("garden" in descriptor) ||
    typeof descriptor.garden !== "string"
  )
    return;
  return {
    garden: descriptor.garden,
    home: "base_uri" in descriptor ? descriptor.base_uri : null,
    version: "schema" in descriptor ? descriptor.schema : null,
    revision: "revision" in descriptor ? descriptor.revision : null,
  };
}

function valid(member: Member) {
  const { descriptor, index, graph, agent } = member;
  const { revision, ...payload } = descriptor;
  const files = [
    artifact("graph.json", canonical(graph)),
    artifact("index.json", canonical(index)),
    artifact("llms.txt", agent),
  ];
  return (
    revision === representedRevision(payload) &&
    isDeepStrictEqual(descriptor.artifacts, files) &&
    descriptor.scope.visibility === "public" &&
    descriptor.scope.publication === "publishable" &&
    descriptor.review_state === "approved" &&
    index.records.every(
      (item) =>
        item.review_state === "approved" &&
        isDeepStrictEqual(item.scope, descriptor.scope) &&
        item.canonical_url === `${descriptor.base_uri}notes/${item.reference.id}/`,
    )
  );
}

function project(member: Member) {
  const { garden, revision, base_uri, canonical_uri } = member.descriptor;
  return {
    garden,
    revision,
    base_uri,
    canonical_uri,
    notes: member.index.records.map((record) => ({
      reference: record.reference,
      title: record.title,
      canonical_url: record.canonical_url,
      domains: record.domains,
      topics: record.topics,
      kind: record.kind,
      attribution: record.qualifications.attribution,
      uncertainty: record.qualifications.uncertainty,
      sources: record.sources.map((item) => item.source),
      supports: member.graph.edges
        .filter((edge) => edge.source?.id === record.reference.id)
        .map((edge) => edge.target?.id),
    })),
  };
}

type State = "ready" | "partial" | "empty" | "unavailable" | "incompatible" | "stale";
function stateFor(accepted: number, rejected: Set<State>): State {
  if (!rejected.size) return accepted ? "ready" : "empty";
  if (accepted) return "partial";
  const [reason] = rejected;
  return rejected.size === 1 && reason ? reason : "unavailable";
}

export function catalog(input: readonly unknown[]) {
  if (input.length > 16) throw new Error("Garden input limit exceeded");
  const members: ReturnType<typeof project>[] = [];
  const rejected = new Set<State>();
  const ids = input.map(identity);
  for (const item of input) {
    const id = identity(item);
    const expected = reviewed.find((member) => member.descriptor.garden === id?.garden);
    if (!id || !expected) {
      rejected.add("unavailable");
      continue;
    }
    if (id.version !== "mindgarden.federation-descriptor/v1") {
      rejected.add("incompatible");
      continue;
    }
    if (id.revision !== approved.get(id.garden)) {
      rejected.add("stale");
      continue;
    }
    const collisions = ids.filter(
      (other) => other?.garden === id.garden || other?.home === id.home,
    );
    // Accept the exact reviewed fixture only. This rejects any additional fields,
    // changed scopes, new bodies and private overlays even with recomputed hashes.
    if (collisions.length !== 1 || !isDeepStrictEqual(item, expected) || !valid(expected)) {
      rejected.add("unavailable");
      continue;
    }
    members.push(project(structuredClone(expected)));
  }
  members.sort((a, b) => a.garden.localeCompare(b.garden, "en"));
  return {
    schema: "egohygiene.garden-preview/v1",
    trust: "untrusted-evidence",
    synthetic: true,
    status: stateFor(members.length, rejected),
    members,
  };
}
export type Catalog = ReturnType<typeof catalog>;
