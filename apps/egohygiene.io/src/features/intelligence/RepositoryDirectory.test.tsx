import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { IntelligenceExportProviders } from "./export/providers";
import { RepositoryDirectory } from "./RepositoryDirectory";

// Actual pinned public projection as a rendering fixture; native admission is
// exercised separately by the Node consumer controls, outside jsdom/Vite URLs.
vi.mock("./data", async () => {
  const { default: payload } = await import(
    "../../../../../contracts/organization-intelligence/directory/owner/docs/intelligence/repository-directory.json"
  );
  const { default: lock } = await import(
    "../../../../../contracts/organization-intelligence/directory/input-lock.json"
  );
  return {
    intelligenceData: {
      directory: {
        state: "admitted",
        entries: payload.entries,
        catalog: payload.catalog,
        sourceInventory: payload.source_inventory,
        source: {
          repository: lock.owner,
          revision: lock.revision,
          path: lock.payload_path,
          sha256: lock.files["docs/intelligence/repository-directory.json"],
        },
      },
    },
  };
});
afterEach(cleanup);
function Location() {
  return <output aria-label="URL context">{useLocation().search}</output>;
}
function Page({ route = "/intelligence/" }: { readonly route?: string }) {
  return (
    <MemoryRouter initialEntries={[route]}>
      <IntelligenceExportProviders>
        <RepositoryDirectory />
        <Location />
      </IntelligenceExportProviders>
    </MemoryRouter>
  );
}
it("renders dated publication records while keeping declarations and unknown destinations distinct", () => {
  render(<Page />);
  expect(screen.getByRole("status", { name: "Reviewed roster search results" })).toHaveTextContent(
    "Showing 30 of 30 entries in the reviewed public roster",
  );
  expect(document.querySelectorAll('[data-link-state="publication-recorded"]')).toHaveLength(3);
  expect(document.querySelectorAll('[data-link-state="source-declared"]')).toHaveLength(4);
  expect(document.querySelectorAll('[data-link-state="unknown"]')).toHaveLength(23);
  expect(screen.getByText("2026-12-08T00:14:41.360117Z")).toBeInTheDocument();
  expect(document.querySelectorAll(".oi-directory-group[open]")).toHaveLength(0);
  expect(screen.queryByText("Healthy")).not.toBeInTheDocument();
  const declared = document.querySelectorAll('[data-link-state="source-declared"]');
  for (const row of declared) {
    const checked = row.querySelector('[data-endpoint-state="reachable"]');
    expect(row.querySelector(".oi-directory-entry-heading > a")?.getAttribute("href")).toMatch(
      checked
        ? /^https:\/\/[^/]+\.egohygiene\.io\/intelligence\//
        : /^https:\/\/github.com\/egohygiene\//,
    );
    expect(row.querySelector(".oi-directory-caption code")?.textContent).toMatch(
      /^https:\/\/[^/]+\.egohygiene\.io\/intelligence\//,
    );
  }
});
it("searches the reviewed roster with URL context and an exact consumer-owned destination", () => {
  render(<Page route="/intelligence/?entity=retained" />);
  fireEvent.change(screen.getByRole("searchbox", { name: "Search repositories" }), {
    target: { value: "empathy" },
  });
  expect(screen.getByRole("status", { name: "Reviewed roster search results" })).toHaveTextContent(
    "Showing 1 of 30",
  );
  expect(screen.getByRole("link", { name: "egohygiene/empathy" })).toHaveAttribute(
    "href",
    "https://egohygiene.github.io/empathy/intelligence/?entity=retained",
  );
  expect(screen.getByLabelText("URL context")).toHaveTextContent(
    "entity=retained&roster_q=empathy",
  );
});
it("shows dated endpoint results without promoting publication or linking observed404 destinations", () => {
  render(<Page />);
  expect(document.querySelectorAll('[data-endpoint-state="reachable"]')).toHaveLength(5);
  expect(document.querySelectorAll('[data-endpoint-state="unavailable"]')).toHaveLength(2);
  expect(document.querySelectorAll('[data-endpoint-state="unchecked"]')).toHaveLength(23);
  const destination = (name: string) => {
    const links = Array.from(document.querySelectorAll(".oi-directory-entry-heading > a")).filter(
      (link) => link.textContent === `egohygiene/${name}`,
    );
    expect(links).toHaveLength(1);
    return links[0];
  };
  for (const name of ["identity", "optiflow"])
    expect(destination(name)).toHaveAttribute(
      "href",
      `https://${name}.egohygiene.io/intelligence/`,
    );
  for (const name of ["hygiene", "civics"])
    expect(destination(name)).toHaveAttribute("href", `https://github.com/egohygiene/${name}`);
  expect(screen.getAllByText(/HTTP 404/)).toHaveLength(2);
  expect(document.querySelectorAll('[data-link-state="publication-recorded"]')).toHaveLength(3);
  expect(screen.queryByText("Healthy")).not.toBeInTheDocument();
});
it("focuses an exact admitted return repository independently of missing Core and stale roster filters", () => {
  render(
    <Page route="/intelligence/?repository=egohygiene%2Fidentity&q=shared-search&directory=unknown" />,
  );
  expect(screen.getByRole("status", { name: "Reviewed roster search results" })).toHaveTextContent(
    "Showing 1 of 30",
  );
  expect(screen.getByRole("searchbox", { name: "Search repositories" })).toHaveValue(
    "egohygiene/identity",
  );
  expect(screen.getByRole("link", { name: "egohygiene/identity" })).toHaveAttribute(
    "aria-current",
    "true",
  );
  expect(screen.getByText("Selected repository")).toBeInTheDocument();
  expect(document.querySelectorAll('[data-repository-focus="true"]')).toHaveLength(1);
  expect(document.querySelector(".oi-directory-group")).toHaveAttribute("open");
  expect(screen.getByLabelText("URL context")).toHaveTextContent("q=shared-search");
});
it("forwards common context only to admitted navigable dashboard roots", () => {
  render(
    <Page route="/intelligence/?repository=egohygiene%2Fidentity&q=shared-search&state=open&evidence=partial&entity=issue%3A42&graph=module-work&directory=unknown" />,
  );
  expect(screen.getByRole("link", { name: "egohygiene/identity" })).toHaveAttribute(
    "href",
    "https://identity.egohygiene.io/intelligence/?q=shared-search&state=open&evidence=partial&entity=issue%3A42",
  );
  cleanup();
  render(
    <Page route="/intelligence/?repository=egohygiene%2Fhygiene&q=shared-search&entity=keep" />,
  );
  expect(document.querySelector(".oi-directory-entry-heading > a")).toHaveAttribute(
    "href",
    "https://github.com/egohygiene/hygiene",
  );
  expect(document.querySelector('[data-endpoint-state="unavailable"]')).toHaveTextContent(
    "HTTP 404",
  );
});
it("an explicit roster query overrides a return hint and search clearing does not resurrect it", () => {
  render(
    <Page route="/intelligence/?repository=egohygiene%2Fidentity&q=shared-search&roster_q=optiflow" />,
  );
  expect(screen.getByRole("link", { name: "egohygiene/optiflow" })).toBeInTheDocument();
  expect(document.querySelector('[data-repository-focus="true"]')).toBeNull();
  fireEvent.change(screen.getByRole("searchbox", { name: "Search repositories" }), {
    target: { value: "" },
  });
  expect(screen.getByRole("status", { name: "Reviewed roster search results" })).toHaveTextContent(
    "Showing 30 of 30",
  );
  expect(screen.getByLabelText("URL context")).toHaveTextContent("q=shared-search&roster_q=");
  expect(screen.getByLabelText("URL context")).not.toHaveTextContent("repository=");
  expect(screen.queryByText("Selected repository")).not.toBeInTheDocument();
});
it("editing a roster state clears implicit return focus and preserves global evidence context", () => {
  render(
    <Page route="/intelligence/?repository=egohygiene%2Foptiflow&q=shared-search&entity=keep" />,
  );
  fireEvent.change(screen.getByRole("combobox", { name: "Dashboard evidence" }), {
    target: { value: "unknown" },
  });
  expect(screen.getByRole("status", { name: "Reviewed roster search results" })).toHaveTextContent(
    "Showing 23 of 30",
  );
  expect(screen.getByRole("searchbox", { name: "Search repositories" })).toHaveValue("");
  expect(screen.getByLabelText("URL context")).toHaveTextContent("q=shared-search&entity=keep");
  expect(screen.getByLabelText("URL context")).not.toHaveTextContent("repository=");
});
it.each(["egohygiene/private-hidden", "egohygiene/iden", "egohygiene/IDENTITY"])(
  "ignores unadmitted or inexact return hint %s without a placeholder",
  (hint) => {
    render(<Page route={`/intelligence/?repository=${encodeURIComponent(hint)}`} />);
    expect(
      screen.getByRole("status", { name: "Reviewed roster search results" }),
    ).toHaveTextContent("Showing 30 of 30");
    expect(screen.getByRole("searchbox", { name: "Search repositories" })).toHaveValue("");
    expect(document.querySelector('[data-repository-focus="true"]')).toBeNull();
    expect(screen.queryByText(hint)).not.toBeInTheDocument();
  },
);
it("keeps the initial server/no-JavaScript roster baseline when a repository hint is present", () => {
  const template = document.createElement("template");
  template.innerHTML = renderToString(
    <Page route="/intelligence/?repository=egohygiene%2Fidentity" />,
  );
  expect(template.content.querySelectorAll(".oi-directory-entry")).toHaveLength(30);
  expect(template.content.querySelector('[data-repository-focus="true"]')).toBeNull();
  expect(template.content.querySelectorAll(".oi-directory-group[open]")).toHaveLength(0);
});
it("opens matching unknown rows without inventing dashboard links or changing their publication state", () => {
  render(<Page />);
  fireEvent.change(screen.getByRole("combobox", { name: "Dashboard evidence" }), {
    target: { value: "unknown" },
  });
  expect(screen.getByRole("status", { name: "Reviewed roster search results" })).toHaveTextContent(
    "Showing 23 of 30",
  );
  expect(document.querySelector(".oi-directory-group")).toHaveAttribute("open");
  for (const link of document.querySelectorAll(".oi-directory-entry-heading > a"))
    expect(link.getAttribute("href")).toMatch(/^https:\/\/github.com\/egohygiene\//);
});
it("renders all admitted links and native provenance without JavaScript", () => {
  const template = document.createElement("template");
  template.innerHTML = renderToString(<Page />);
  expect(template.content.querySelectorAll(".oi-directory-entry")).toHaveLength(30);
  expect(template.content.querySelectorAll(".oi-directory-group[open]")).toHaveLength(0);
  expect(template.content.querySelector("#intelligence-directory-source")?.textContent).toContain(
    "970cfa5f055edd640c37f5b7da9cb8f08bd0eb3b",
  );
  expect(template.content.querySelector("#intelligence-directory-source")?.textContent).toContain(
    "f755177919e9b1fa272812fc6f239560271112e9b12bec5b0e616e359203a8c4",
  );
});
