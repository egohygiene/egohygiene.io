import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { IntelligenceExportProviders } from "./export/providers";
import type { IntelligenceData } from "./types";
import { IntelligenceOverviewCharts, overviewChartModel } from "./IntelligenceOverviewCharts";

const fixture = vi.hoisted(() => ({
  state: "unavailable",
  snapshotId: null,
  repositories: [],
  modules: ["intelligence", "audits", "sanity", "work", "compare", "future"].map((id) => ({
    id,
    title: id,
    path: `/${id}/`,
    implemented: true,
    issueUrl: "https://github.com/egohygiene/egohygiene.io/issues/27",
  })),
  endpoints: {
    audits: { state: "partial" },
    sanity: { state: "stale" },
    work: { state: "error" },
    compare: { state: "incompatible" },
  },
  directory: {
    state: "admitted",
    catalog: { observed_at: "2026-11-10T10:00:00Z" },
    entries: [
      { dashboard: { link_state: "publication-recorded" } },
      { dashboard: { link_state: "source-declared" } },
      { dashboard: { link_state: "unknown" } },
    ],
  },
}));
vi.mock("./data", () => ({ intelligenceData: fixture }));
afterEach(cleanup);

function Chart() {
  return (
    <MemoryRouter>
      <IntelligenceExportProviders>
        <IntelligenceOverviewCharts search="q=kept" />
      </IntelligenceExportProviders>
    </MemoryRouter>
  );
}

it("keeps source states distinct and excludes the overview from view denominators", () => {
  const model = overviewChartModel(fixture as unknown as IntelligenceData);
  expect(model.modules).toHaveLength(5);
  expect(model.inputCount).toBe(2);
  expect(model.inputs.map(({ state, count }) => [state, count])).toEqual([
    ["available", 0],
    ["partial", 1],
    ["stale", 1],
    ["unavailable", 1],
    ["incompatible", 1],
    ["error", 1],
  ]);
  expect(model.hasCore).toBe(false);
  expect(model.repositories).toEqual([]);
  expect(model.destinations.map(({ count }) => count)).toEqual([1, 1, 1]);
});

it("does not convert a directory into Core or expose repository rows when Core admission is unavailable", () => {
  const hidden = {
    ...fixture,
    repositories: [{ evidenceState: "current", name: "must-not-be-counted" }],
  };
  expect(
    overviewChartModel(hidden as unknown as IntelligenceData).evidence.every(
      (row) => row.count === 0,
    ),
  ).toBe(true);
  const current = {
    ...fixture,
    state: "partial",
    snapshotId: "actual-input",
    repositories: [{ evidenceState: "partial" }, { evidenceState: "stale" }],
  };
  const model = overviewChartModel(current as unknown as IntelligenceData);
  expect(model.repositories).toHaveLength(2);
  expect(model.directory?.entries).toHaveLength(3);
  expect(model.evidence.find((row) => row.state === "current")?.count).toBe(0);
  expect(model.evidence.find((row) => row.state === "partial")?.count).toBe(1);
  expect(model.evidence.find((row) => row.state === "stale")?.count).toBe(1);
});

it("renders native chart equivalents, dated scope and direct destinations before hydration", () => {
  const html = renderToString(<Chart />);
  expect(html).toContain("2026-11-10T10:00:00Z");
  expect(html).toContain("Core repository evidence is unavailable");
  expect(html).not.toContain("oi-core-state-bars");
  render(<Chart />);
  expect(
    screen.getByRole("img", { name: /Dashboard destinations in the reviewed navigation roster/ }),
  ).toHaveAccessibleDescription();
  expect(screen.getByRole("link", { name: /audits Partial evidence/ })).toHaveAttribute(
    "href",
    "/audits/?q=kept",
  );
  expect(screen.getByRole("list", { name: "View counts by input state" })).toHaveTextContent(
    "Collection error1",
  );
  expect(screen.getByText("Dashboard unknown")).toBeVisible();
});
