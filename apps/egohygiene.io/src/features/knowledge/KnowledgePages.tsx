import type { createKnowledgeIndex, KnowledgeNode } from "@egohygiene/knowledge";
import type { ReactNode } from "react";

export type Index = ReturnType<typeof createKnowledgeIndex>;
export type Page = { path: string; title: string; body: ReactNode };
const sections = { term: "Glossary", synapse: "Synapses", pillar: "Pillars" } as const;
const paths = { term: "/glossary", synapse: "/synapses", pillar: "/pillars" } as const;
type Kind = keyof typeof paths;
export function pathFor(node: KnowledgeNode) {
  if (node.kind === "tag" || node.kind === "system")
    throw new Error("No detail route for this node");
  return `${paths[node.kind]}/${node.slug}`;
}
export function ReferenceList({ nodes }: { nodes: readonly KnowledgeNode[] }) {
  if (!nodes.length) return <p>No reviewed entries yet.</p>;
  return (
    <ul>
      {nodes.map((node) => (
        <li key={node.id}>
          <a href={pathFor(node)}>{node.title}</a>
        </li>
      ))}
    </ul>
  );
}
type Supplement = (node: KnowledgeNode) => ReactNode;
export function detail(
  index: Index,
  kind: Kind,
  slug: string,
  supplement?: Supplement,
): Page | undefined {
  const node = index.getBySlug(kind, slug);
  if (!node) return undefined;
  const related = new Set(
    index.relationships(node.id).flatMap((edge) => [edge.source, edge.target]),
  );
  related.delete(node.id);
  return {
    path: pathFor(node),
    title: node.title,
    body: (
      <>
        <p>
          <a href={paths[kind]}>{sections[kind]}</a>
        </p>
        <h1>{node.title}</h1>
        {node.summary && <p>{node.summary}</p>}
        {supplement?.(node)}
        {kinds.map((key) => {
          const links = index.list(key).filter((item) => related.has(item.id));
          return links.length ? (
            <section key={key}>
              <h2>Related {key === "term" ? "terms" : sections[key]}</h2>
              <ReferenceList nodes={links} />
            </section>
          ) : null;
        })}
      </>
    ),
  };
}
const kinds = Object.keys(paths) as Kind[];
export function knowledgePages(index: Index, supplement?: Supplement): Page[] {
  const pages: Page[] = [];
  for (const kind of kinds) {
    const entries = index.list(kind);
    pages.push({
      path: paths[kind],
      title: sections[kind],
      body: (
        <>
          <h1>{sections[kind]}</h1>
          <ReferenceList nodes={entries} />
        </>
      ),
    });
    for (const item of entries) {
      const page = detail(index, kind, item.slug, supplement);
      if (!page) throw new Error("Missing reviewed entry");
      pages.push(page);
    }
  }
  return pages;
}
