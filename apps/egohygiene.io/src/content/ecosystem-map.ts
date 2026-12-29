import { type EcosystemProduct, products } from "./products";

const root = { identifier: "egohygiene", name: "Ego Hygiene", path: "/" } as const;
type Category = EcosystemProduct["category"];

/** Categories describe purpose. They supply no evidence of technical dependencies. */
export type EcosystemEdge =
  | { readonly kind: "lists"; readonly from: typeof root.identifier; readonly to: string }
  | { readonly kind: "category"; readonly from: string; readonly to: Category }
  | { readonly kind: "repository"; readonly from: string; readonly to: string };

// This is the public site registry only. Never join against an organization
// inventory, infer repository names, or expose counts of unlisted projects.
const nodes: readonly EcosystemProduct[] = products.map(
  ({ identifier, name, description, status, category, path, repositoryUrl }) => ({
    identifier,
    name,
    description,
    status,
    category,
    path,
    ...(repositoryUrl ? { repositoryUrl } : {}),
  }),
);

const edges: readonly EcosystemEdge[] = nodes.flatMap<EcosystemEdge>(
  ({ identifier, category, repositoryUrl }) => {
    const links: EcosystemEdge[] = [
      { kind: "lists", from: root.identifier, to: identifier },
      { kind: "category", from: identifier, to: category },
    ];
    if (repositoryUrl) links.push({ kind: "repository", from: identifier, to: repositoryUrl });
    return links;
  },
);

// The registry has no observation clock. A missing link means unknown, and
// the build snapshot may lag a project's current status or destination.
export const ecosystemMap = {
  version: 1,
  source: { owner: "site-registry", freshness: "unknown" },
  root,
  products: nodes,
  categories: [...new Set(nodes.map((node) => node.category))] as readonly Category[],
  edges,
} as const;

export type EcosystemMap = typeof ecosystemMap;
