import { createKnowledgeIndex } from "@egohygiene/knowledge";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { publicKnowledge } from "./index";
import { detail, knowledgePages } from "./KnowledgePages";

it("keeps the public registry empty until reviewed inputs exist", () => {
  expect(detail(publicKnowledge, "term", "missing")).toBeUndefined();
  for (const page of knowledgePages(publicKnowledge))
    expect(renderToStaticMarkup(page.body)).toContain("No reviewed entries");
});
it("does not turn a missing or unreviewed record into a detail page", () => {
  const index = createKnowledgeIndex(
    {
      schemaVersion: "egohygiene.knowledge/v1",
      datasetVersion: "0.1.0",
      origin: { kind: "synthetic", sources: [] },
      relationships: [],
      nodes: [
        {
          kind: "term",
          id: "unlisted",
          slug: "unlisted",
          title: "Draft",
          review: "draft",
          visibility: "public",
        },
      ],
    },
    { allowSynthetic: true },
  );
  expect(detail(index, "term", "unlisted")).toBeUndefined();
  expect(detail(index, "synapse", "unlisted")).toBeUndefined();
});
