import { chakraFramework, type createDiscovery, type KnowledgeNode } from "@egohygiene/knowledge";
import type { ReactNode } from "react";
import { type Index, type Page, pathFor } from "./KnowledgePages";

type Discovery = ReturnType<typeof createDiscovery>;
const chakraPath = (id: string) => `/chakras/${id}`;
function Framework() {
  return (
    <>
      <p>
        One optional spiritual reading of the Synapses. Traditions differ. Our seven labels draw on
        the six centers and the lotus above them in{" "}
        <a href={chakraFramework.source}>Pūrṇānanda’s Ṣaṭcakranirūpaṇa</a>. The English labels and
        reflection questions are editorial guides.
      </p>
    </>
  );
}
export function ChakraLinks({ discovery, id }: { discovery: Discovery; id: string }) {
  const items = discovery.associations(id);
  if (!items.length) return null;
  return (
    <nav aria-label="Chakras for this Synapse">
      {items.map((item) => (
        <a key={item.id} href={chakraPath(item.id)}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}
function directory(index: Index) {
  return (
    <details>
      <summary>Categories and Pillars</summary>
      <h2>Categories</h2>
      <ul>
        {index.list("tag").map((item) => (
          <li key={item.id}>
            <a href={`/synapses/category/${item.slug}`}>{item.title}</a>
          </li>
        ))}
      </ul>
      <h2>Pillars</h2>
      <ul>
        {index.list("pillar").map((item) => (
          <li key={item.id}>
            <a href={`/synapses/pillar/${item.slug}`}>{item.title}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}
function Results({ nodes, discovery }: { nodes: readonly KnowledgeNode[]; discovery: Discovery }) {
  if (!nodes.length)
    return (
      <p>
        No Synapses here yet. <a href="/synapses">Browse all Synapses</a>
      </p>
    );
  return (
    <ol className="results">
      {nodes.map((node) => {
        const date = discovery.publishedOn(node.id);
        return (
          <li key={node.id}>
            <a href={pathFor(node)}>{node.title}</a>
            {date && <time dateTime={date}>{date}</time>}
          </li>
        );
      })}
    </ol>
  );
}
export function discoveryPages(index: Index, discovery: Discovery, pageSize = 10): Page[] {
  if (!Number.isSafeInteger(pageSize) || pageSize < 1) throw new Error("Invalid page size");
  const pages: Page[] = [];
  const groups = directory(index);
  function series(base: string, title: string, list: readonly KnowledgeNode[], intro?: ReactNode) {
    const total = Math.max(1, Math.ceil(list.length / pageSize));
    const url = (n: number) => (n === 1 ? base : `${base}/page/${n}`);
    for (let n = 1; n <= total; n++) {
      const nodes = list.slice((n - 1) * pageSize, n * pageSize);
      pages.push({
        path: url(n),
        title: total > 1 ? `${title} · ${n} of ${total}` : title,
        body: (
          <>
            <h1>{title}</h1>
            {intro}
            <h2>Synapses · newest first</h2>
            <Results nodes={nodes} discovery={discovery} />
            {total > 1 && (
              <nav aria-label="Pages">
                {n > 1 && (
                  <a href={url(n - 1)} rel="prev">
                    Newer
                  </a>
                )}
                <span>
                  Page {n} of {total}
                </span>
                {n < total && (
                  <a href={url(n + 1)} rel="next">
                    Older
                  </a>
                )}
              </nav>
            )}
            {groups}
          </>
        ),
      });
    }
  }
  series("/synapses", "Synapses", discovery.newest, <a href="/chakras">Explore by chakra</a>);
  for (const item of index.list("tag"))
    series(`/synapses/category/${item.slug}`, item.title, discovery.forGroup(item.id));
  for (const item of index.list("pillar"))
    series(`/synapses/pillar/${item.slug}`, item.title, discovery.forGroup(item.id));
  pages.push({
    title: "Chakras",
    path: "/chakras",
    body: (
      <>
        <h1>Chakras</h1>
        <Framework />
        <ol className="chakras">
          {chakraFramework.definitions.map((item) => (
            <li key={item.id}>
              <a href={chakraPath(item.id)}>
                {item.label} · <span lang="sa-Latn">{item.name}</span>
              </a>
              <p>{item.prompt}</p>
            </li>
          ))}
        </ol>
        {groups}
      </>
    ),
  });
  for (const item of chakraFramework.definitions)
    series(
      chakraPath(item.id),
      item.label,
      discovery.forChakra(item.id),
      <>
        <p lang="sa-Latn">{item.name}</p>
        <p>{item.prompt}</p>
        <details>
          <summary>About this spiritual framework</summary>
          <Framework />
        </details>
      </>,
    );
  return pages;
}
