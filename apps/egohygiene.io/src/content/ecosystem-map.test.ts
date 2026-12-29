import { describe, expect, it, vi } from "vitest";

import { ecosystemMap as map } from "./ecosystem-map";
import { products } from "./products";

describe("public ecosystem map v1", () => {
  it("preserves registry order, purposes and canonical local destinations", () => {
    expect(map.version).toBe(1);
    expect(map.source).toEqual({ owner: "site-registry", freshness: "unknown" });
    expect(map.root).toEqual({ identifier: "egohygiene", name: "Ego Hygiene", path: "/" });
    expect(map.products).toEqual(products);
    expect(map.categories).toEqual([...new Set(products.map((product) => product.category))]);
    for (const product of map.products) {
      expect(product.identifier).not.toBe(map.root.identifier);
      expect(product.name.trim()).toBeTruthy();
      expect(product.description.trim()).toBeTruthy();
      expect(product.path).toMatch(/^\/[a-z0-9-]+$/);
    }
  });

  it("only lists registered projects, their stated categories and explicit public links", () => {
    const listings = map.edges.filter((edge) => edge.kind === "lists");
    expect(listings.map((edge) => edge.to)).toEqual(products.map((product) => product.identifier));
    expect(listings.every((edge) => edge.from === map.root.identifier)).toBe(true);
    for (const { identifier, category, repositoryUrl } of products) {
      const links = map.edges.filter((edge) => edge.from === identifier);
      expect(links).toContainEqual({ kind: "category", from: identifier, to: category });
      expect(links).toHaveLength(repositoryUrl ? 2 : 1);
      if (repositoryUrl) {
        expect(repositoryUrl).toMatch(/^https:\/\/github\.com\/egohygiene\/[a-z0-9-]+$/);
        expect(links).toContainEqual({ kind: "repository", from: identifier, to: repositoryUrl });
      }
    }
    expect(
      map.edges.every((edge) => [map.root, ...products].some((p) => p.identifier === edge.from)),
    ).toBe(true);
  });

  it("does not propagate extra registry fields or infer a repository for an unlinked project", async () => {
    vi.resetModules();
    vi.doMock("./products", () => ({
      products: [
        { ...products[0], repositoryUrl: undefined, privateDependencies: ["private-sentinel"] },
      ],
    }));
    try {
      const { ecosystemMap } = await import("./ecosystem-map");
      expect(ecosystemMap.products).toHaveLength(1);
      expect(ecosystemMap.edges.map((edge) => edge.kind)).toEqual(["lists", "category"]);
      expect(JSON.stringify(ecosystemMap)).not.toMatch(/private|github|repositoryUrl/i);
    } finally {
      vi.doUnmock("./products");
      vi.resetModules();
    }
  });
});
