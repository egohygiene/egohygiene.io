export const dashboardTabs = ["overview", "repositories", "graph", "views", "sources"] as const;
export type IntelligenceDashboardTab = (typeof dashboardTabs)[number];

/** Keep SSR deterministic, then honor existing native return and fragment links. */
export function currentDashboardTab(
  params: URLSearchParams,
  hash: string,
  ready: boolean,
): IntelligenceDashboardTab {
  if (!ready) return "overview";
  if (
    hash.startsWith("#repository-") ||
    [
      "#intelligence-directory",
      "#intelligence-directory-source",
      "#intelligence-repositories",
    ].includes(hash)
  )
    return "repositories";
  if (hash === "#intelligence-map") return "graph";
  if (hash === "#intelligence-modules") return "views";
  if (["#intelligence-provenance", "#module-intelligence", "#intelligence-now"].includes(hash))
    return "sources";
  const requested = params.get("tab");
  if (dashboardTabs.some((tab) => tab === requested)) return requested as IntelligenceDashboardTab;
  return params.get("repository") ? "repositories" : "overview";
}
