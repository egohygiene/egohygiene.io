import { useI18n } from "@egohygiene/i18n";
import { type KeyboardEvent, type PropsWithChildren, useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { PageMetadata } from "../../components/PageMetadata/PageMetadata";
import { useBrowserSnapshot } from "../../hooks/useBrowserSnapshot";
import { LocaleLink as Link } from "../../i18n/LocaleLink";
import { authoredRoadmaps } from "./authored-roadmaps";
import {
  currentDashboardTab,
  dashboardTabs,
  type IntelligenceDashboardTab,
} from "./dashboard-tabs";
import { intelligenceData } from "./data";
import { IntelligenceHub } from "./graph/IntelligenceHub";
import {
  IntelligenceDashboardAside,
  IntelligenceDashboardHero,
  IntelligenceDashboardSummary,
} from "./IntelligenceDashboardPresentation";
import { IntelligenceOverviewCharts } from "./IntelligenceOverviewCharts";
import { IntelligenceViews } from "./IntelligenceViews";
import { repositoryIntelligenceHref } from "./publication";
import { RepositoryDirectory } from "./RepositoryDirectory";
import { RepositoryPublicationLinks } from "./RepositoryPublicationLinks";
import { RoadmapTimeline } from "./RoadmapTimeline";
import type { EvidenceState, IntelligenceItem, IntelligenceRepository } from "./types";

import "./intelligence.css";

const evidenceStates: readonly EvidenceState[] = [
  "current",
  "stale",
  "unknown",
  "partial",
  "unavailable",
  "error",
  "not_applicable",
];

function repositoryAnchor(name: string): string {
  return `repository-${name.replaceAll("/", "--")}`;
}

function EvidenceItems({ items }: { readonly items: readonly IntelligenceItem[] }) {
  const { t } = useI18n();
  return items.length ? (
    <ul className="oi-evidence-items">
      {items.map((item) => (
        <li key={item.id}>
          <div>
            {item.url ? (
              <a href={item.url}>
                <bdi dir="auto">{item.title}</bdi>
              </a>
            ) : (
              <bdi dir="auto">{item.title}</bdi>
            )}
          </div>
          <dl className="oi-item-states">
            <div>
              <dt>{t("intelligence.item.state")}</dt>
              <dd>
                <bdi dir="auto">{item.state}</bdi>
              </dd>
            </div>
            <div>
              <dt>{t("intelligence.item.assertion")}</dt>
              <dd>
                <bdi dir="auto">{item.assertion}</bdi>
              </dd>
            </div>
            <div>
              <dt>{t("intelligence.item.freshness")}</dt>
              <dd>
                <bdi dir="auto">{item.freshness}</bdi>
              </dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  ) : (
    <p className="oi-muted">{t("intelligence.now.emptyList")}</p>
  );
}

function RepositoryEvidence({ repository }: { readonly repository: IntelligenceRepository }) {
  const { t } = useI18n();
  function label(group: string, value: string) {
    const key = `intelligence.${group}.${value}`;
    const translated = t(key);
    return translated === key ? value.replaceAll("_", " ") : translated;
  }

  return (
    <div className="oi-repository-evidence">
      <dl className="oi-provenance-list">
        <div>
          <dt>{t("intelligence.repository.revision")}</dt>
          <dd>
            <a href={repository.commitUrl}>
              <code>{repository.representedCommit}</code>
            </a>
          </dd>
        </div>
        <div>
          <dt>{t("intelligence.repository.observed")}</dt>
          <dd>
            <time dateTime={repository.observedAt}>{repository.observedAt}</time>
          </dd>
        </div>
        <div>
          <dt>{t("intelligence.repository.snapshot")}</dt>
          <dd>
            <code>{repository.snapshotId}</code>
          </dd>
        </div>
        <div>
          <dt>{t("intelligence.repository.digest")}</dt>
          <dd>
            <code>{repository.snapshotDigest}</code>
          </dd>
        </div>
      </dl>
      <h4>{t("intelligence.coverage.heading")}</h4>
      <p className="oi-muted">{t("intelligence.coverage.description")}</p>
      <div className="oi-coverage-list">
        {repository.coverage.map((claim) => (
          <div className="oi-coverage-claim" key={claim.domain}>
            <h5>{label("domains", claim.domain)}</h5>
            <dl>
              <div>
                <dt>{t("intelligence.coverage.collection")}</dt>
                <dd>{label("collection", claim.collection)}</dd>
              </div>
              <div>
                <dt>{t("intelligence.item.freshness")}</dt>
                <dd>{label("freshness", claim.freshness)}</dd>
              </div>
              <div>
                <dt>{t("intelligence.coverage.reason")}</dt>
                <dd>{label("reasons", claim.reason)}</dd>
              </div>
              <div>
                <dt>{t("intelligence.repository.observed")}</dt>
                <dd>
                  {claim.observedAt ? (
                    <time dateTime={claim.observedAt}>{claim.observedAt}</time>
                  ) : (
                    t("intelligence.coverage.unobserved")
                  )}
                </dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
      <h4>{t("intelligence.now.repositoryHeading")}</h4>
      {repository.now.state === "unavailable" ? (
        <p className="oi-state-note">{t("intelligence.now.repositoryUnavailable")}</p>
      ) : (
        <div className="oi-now-grid">
          <section aria-label={t("intelligence.now.focus")}>
            <h5>{t("intelligence.now.focus")}</h5>
            <EvidenceItems items={repository.now.currentFocus} />
          </section>
          <section aria-label={t("intelligence.now.blockers")}>
            <h5>{t("intelligence.now.blockers")}</h5>
            <EvidenceItems items={repository.now.blockers} />
          </section>
          <section aria-label={t("intelligence.now.next")}>
            <h5>{t("intelligence.now.next")}</h5>
            <EvidenceItems items={repository.now.nextReady} />
          </section>
        </div>
      )}
    </div>
  );
}

function OverviewSectionHeader({
  group,
  headingId,
  available,
}: {
  readonly group: "now" | "directory";
  readonly headingId: string;
  readonly available: boolean;
}) {
  const { t } = useI18n();
  return (
    <header className="oi-section-heading">
      <div>
        {available ? <p className="site-eyebrow">{t(`intelligence.${group}.kicker`)}</p> : null}
        <h2 id={headingId}>{t(`intelligence.${group}.heading`)}</h2>
      </div>
      {available ? <p className="oi-muted">{t(`intelligence.${group}.description`)}</p> : null}
    </header>
  );
}

function ReviewShortcuts({ search }: { readonly search: string }) {
  const { t } = useI18n();
  const views = intelligenceData.modules.flatMap((module) => {
    const endpoint = intelligenceData.endpoints?.[module.id];
    return endpoint?.source ? [{ module, state: endpoint.state, asOf: endpoint.source.asOf }] : [];
  });
  if (!views.length) return null;
  return (
    <nav className="oi-review-shortcuts" aria-label={t("intelligence.snapshot.reviewViews")}>
      {views.slice(0, 3).map(({ module, state, asOf }) => (
        <Link key={module.id} to={{ pathname: module.path, search }}>
          <strong>
            {module.title} <span aria-hidden="true">↗</span>
          </strong>
          <span>{t(`intelligence.viewStates.${state}`)}</span>
          <span>
            {t("intelligence.modules.sourceAsOf")} <time dateTime={asOf}>{asOf}</time>
          </span>
        </Link>
      ))}
    </nav>
  );
}

function DashboardPanel({
  id,
  active,
  ready,
  children,
}: PropsWithChildren<{
  readonly id: IntelligenceDashboardTab;
  readonly active: IntelligenceDashboardTab;
  readonly ready: boolean;
}>) {
  return (
    <div
      className="oi-dashboard-panel"
      id={`oi-panel-${id}`}
      role="tabpanel"
      aria-labelledby={`oi-tab-${id}`}
      hidden={ready && active !== id}
    >
      {children}
    </div>
  );
}

/** The SSR page and first hydration use the same admitted build-time snapshot. */
export function IntelligencePage() {
  const { t, formatNumber } = useI18n();
  const location = useLocation();
  const [browserParams, setSearchParams] = useSearchParams();
  const browserReady = useBrowserSnapshot();
  const params = browserReady ? browserParams : new URLSearchParams();
  const query = (params.get("q") ?? "").slice(0, 160);
  const requestedEvidence = params.get("evidence") ?? "all";
  const evidence = evidenceStates.includes(requestedEvidence as EvidenceState)
    ? requestedEvidence
    : "all";
  const requestedRepository = params.get("repository") ?? "";
  const selected = intelligenceData.repositories.some(
    (repository) => repository.name === requestedRepository,
  )
    ? requestedRepository
    : "";
  const normalizedQuery = query.trim().normalize("NFKC").toLowerCase();
  const repositories = intelligenceData.repositories.filter(
    (repository) =>
      (!normalizedQuery ||
        `${repository.name} ${repository.title}`
          .normalize("NFKC")
          .toLowerCase()
          .includes(normalizedQuery)) &&
      (evidence === "all" || repository.evidenceState === evidence),
  );
  const hasSnapshot =
    Boolean(intelligenceData.snapshotId) &&
    ["available", "stale", "partial"].includes(intelligenceData.state);
  const nowRepositories = intelligenceData.repositories.filter(
    (repository) => repository.now.state === "available",
  );
  const lanes = [
    { key: "currentFocus", label: "focus" },
    { key: "blockers", label: "blockers" },
    { key: "nextReady", label: "next" },
  ] as const;

  const activeTab = currentDashboardTab(params, location.hash, browserReady);
  function selectTab(tab: IntelligenceDashboardTab) {
    const next = new URLSearchParams(params);
    next.set("tab", tab);
    setSearchParams(next, { preventScrollReset: true });
  }
  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const index = dashboardTabs.indexOf(activeTab);
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % dashboardTabs.length
        : event.key === "ArrowLeft"
          ? (index + dashboardTabs.length - 1) % dashboardTabs.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? dashboardTabs.length - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    const tab = dashboardTabs[next];
    if (tab) selectTab(tab);
    const buttons =
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=tab]");
    buttons?.[next]?.focus();
  }
  useEffect(() => {
    if (!browserReady || !location.hash) return;
    let id = location.hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (target instanceof HTMLDetailsElement) target.open = true;
    target?.scrollIntoView({ block: "start" });
  }, [browserReady, location.hash]);

  function updateFilter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value && value !== "all") next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }

  function resetFilters() {
    const next = new URLSearchParams(params);
    next.delete("q");
    next.delete("evidence");
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }

  function evidenceDestination(repository: IntelligenceRepository) {
    const next = new URLSearchParams(params);
    next.set("repository", repository.name);
    return {
      pathname: location.pathname,
      search: next.toString(),
      hash: `#${repositoryAnchor(repository.name)}`,
    };
  }

  return (
    <article className="oi-page oi-overview">
      <PageMetadata title={t("intelligence.title")} description={t("intelligence.description")} />
      <div
        className={
          !browserReady || activeTab === "overview"
            ? "oi-dashboard-layout oi-dashboard-layout-planning"
            : "oi-dashboard-layout"
        }
      >
        <div className="oi-dashboard-main">
          <IntelligenceDashboardHero />
          <div
            className="oi-dashboard-tabs"
            role="tablist"
            aria-label={t("intelligence.workspace.tabNavigation")}
          >
            {dashboardTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                id={`oi-tab-${tab}`}
                aria-controls={`oi-panel-${tab}`}
                aria-selected={activeTab === tab}
                tabIndex={activeTab === tab ? 0 : -1}
                disabled={!browserReady}
                onClick={() => selectTab(tab)}
                onKeyDown={handleTabKey}
              >
                {t(`intelligence.workspace.tabs.${tab}`)}
              </button>
            ))}
          </div>
          <noscript>
            <p className="oi-state-note">{t("intelligence.workspace.noScriptTabs")}</p>
          </noscript>
          <DashboardPanel id="overview" active={activeTab} ready={browserReady}>
            <RoadmapTimeline groups={authoredRoadmaps} search={params.toString()} />
          </DashboardPanel>
          <DashboardPanel id="repositories" active={activeTab} ready={browserReady}>
            <section
              className={`oi-section${hasSnapshot ? "" : " oi-section-empty"}`}
              id="intelligence-repositories"
              aria-labelledby="intelligence-repositories-heading"
            >
              <OverviewSectionHeader
                group="directory"
                headingId="intelligence-repositories-heading"
                available={hasSnapshot}
              />
              {hasSnapshot ? (
                <>
                  <search
                    className="oi-directory-filters"
                    aria-label={t("intelligence.directory.filterLabel")}
                  >
                    <label htmlFor="intelligence-query">
                      <span>{t("intelligence.directory.search")}</span>
                      <input
                        disabled={!browserReady}
                        id="intelligence-query"
                        maxLength={160}
                        onChange={(event) => updateFilter("q", event.target.value)}
                        type="search"
                        value={query}
                      />
                    </label>
                    <label htmlFor="intelligence-evidence">
                      <span>{t("intelligence.directory.evidence")}</span>
                      <select
                        disabled={!browserReady}
                        id="intelligence-evidence"
                        onChange={(event) => updateFilter("evidence", event.target.value)}
                        value={evidence}
                      >
                        <option value="all">{t("intelligence.evidence.all")}</option>
                        {evidenceStates.map((state) => (
                          <option key={state} value={state}>
                            {t(`intelligence.evidence.${state}`)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      disabled={!browserReady || (!query && evidence === "all")}
                      onClick={resetFilters}
                      type="button"
                    >
                      {t("intelligence.directory.clear")}
                    </button>
                  </search>
                  <noscript>
                    <p className="oi-state-note">{t("intelligence.directory.noScript")}</p>
                  </noscript>
                  <p className="oi-results" role="status" aria-live="polite">
                    {t("intelligence.directory.results", {
                      shown: repositories.length,
                      total: intelligenceData.repositories.length,
                    })}
                  </p>
                  <div className="oi-repositories">
                    {repositories.map((repository) => (
                      <article
                        className="oi-repository"
                        data-selected={selected === repository.name}
                        key={repository.name}
                      >
                        <header className="oi-section-heading">
                          <div>
                            <h3>
                              {repositoryIntelligenceHref(
                                repository,
                                "intelligence",
                                undefined,
                                params,
                              ) ? (
                                <a
                                  href={
                                    repositoryIntelligenceHref(
                                      repository,
                                      "intelligence",
                                      undefined,
                                      params,
                                    )!
                                  }
                                >
                                  <bdi dir="auto">{repository.title}</bdi>
                                </a>
                              ) : (
                                <bdi dir="auto">{repository.title}</bdi>
                              )}
                            </h3>
                            {repository.title !== repository.name ? (
                              <p className="oi-muted">
                                <code>{repository.name}</code>
                              </p>
                            ) : null}
                          </div>
                          <span className="oi-badge" data-evidence={repository.evidenceState}>
                            {t(`intelligence.evidence.${repository.evidenceState}`)}
                          </span>
                        </header>
                        <RepositoryPublicationLinks repository={repository} context={params} />
                        <p className="oi-repository-source">
                          <span>
                            {t("intelligence.repository.revision")}:{" "}
                            <a href={repository.commitUrl}>
                              <code>{repository.representedCommit.slice(0, 12)}</code>
                            </a>
                          </span>
                          <span>
                            {t("intelligence.repository.observed")}:{" "}
                            <time dateTime={repository.observedAt}>{repository.observedAt}</time>
                          </span>
                        </p>
                        <Link className="oi-inspect-link" to={evidenceDestination(repository)}>
                          {t("intelligence.repository.inspect")}
                        </Link>
                        <details
                          className="oi-evidence"
                          id={repositoryAnchor(repository.name)}
                          open={selected === repository.name}
                        >
                          <summary>{t("intelligence.repository.details")}</summary>
                          <RepositoryEvidence repository={repository} />
                        </details>
                      </article>
                    ))}
                  </div>
                  {!repositories.length ? (
                    <p className="oi-state-note">{t("intelligence.directory.noResults")}</p>
                  ) : null}
                </>
              ) : (
                <p className="oi-state-note">
                  {t(
                    intelligenceData.directory?.state === "admitted"
                      ? "intelligence.roster.coreUnavailable"
                      : "intelligence.directory.unavailable",
                  )}{" "}
                  <a href="https://github.com/egohygiene/.github/issues/42">
                    {t("intelligence.directory.coverageOwner")}
                  </a>
                </p>
              )}
            </section>

            <RepositoryDirectory />
          </DashboardPanel>
          <DashboardPanel id="graph" active={activeTab} ready={browserReady}>
            <IntelligenceHub />
          </DashboardPanel>
          <DashboardPanel id="views" active={activeTab} ready={browserReady}>
            <IntelligenceViews search={params.toString()} />
          </DashboardPanel>
          <DashboardPanel id="sources" active={activeTab} ready={browserReady}>
            <IntelligenceDashboardSummary search={params.toString()} />
            <section
              className={`oi-section${nowRepositories.length ? "" : " oi-section-empty"}`}
              id="intelligence-now"
              aria-labelledby="intelligence-now-heading"
            >
              <OverviewSectionHeader
                group="now"
                headingId="intelligence-now-heading"
                available={nowRepositories.length > 0}
              />
              {nowRepositories.length ? (
                <div className="oi-now-grid">
                  {lanes.map((lane) => {
                    const items = nowRepositories.flatMap((repository) =>
                      repository.now[lane.key].map((item) => ({ repository, item })),
                    );
                    return (
                      <section
                        className="oi-panel"
                        key={lane.key}
                        aria-label={t(`intelligence.now.${lane.label}`)}
                      >
                        <h3>{t(`intelligence.now.${lane.label}`)}</h3>
                        {items.length ? (
                          <ul className="oi-now-items">
                            {items.slice(0, 3).map(({ repository, item }) => (
                              <li key={`${repository.name}:${item.id}`}>
                                <p className="oi-item-source">
                                  {repositoryIntelligenceHref(
                                    repository,
                                    "intelligence",
                                    undefined,
                                    params,
                                  ) ? (
                                    <a
                                      href={
                                        repositoryIntelligenceHref(
                                          repository,
                                          "intelligence",
                                          undefined,
                                          params,
                                        )!
                                      }
                                    >
                                      {repository.name}
                                    </a>
                                  ) : (
                                    repository.name
                                  )}
                                </p>
                                {repositoryIntelligenceHref(repository, "now", item.id, params) ? (
                                  <a
                                    href={
                                      repositoryIntelligenceHref(
                                        repository,
                                        "now",
                                        item.id,
                                        params,
                                      )!
                                    }
                                  >
                                    <bdi dir="auto">{item.title}</bdi>
                                  </a>
                                ) : (
                                  <bdi dir="auto">{item.title}</bdi>
                                )}
                                {item.url ? (
                                  <p>
                                    <a href={item.url}>
                                      {t("intelligence.publication.githubEvidence")}
                                    </a>
                                  </p>
                                ) : null}
                                <p className="oi-item-caption">
                                  <span>
                                    {t("intelligence.item.state")}:{" "}
                                    <bdi dir="auto">{item.state}</bdi>
                                  </span>
                                  <span>
                                    {t("intelligence.item.assertion")}:{" "}
                                    <bdi dir="auto">{item.assertion}</bdi>
                                  </span>
                                  <span>
                                    {t("intelligence.item.freshness")}:{" "}
                                    <bdi dir="auto">{item.freshness}</bdi>
                                  </span>
                                </p>
                                <Link to={evidenceDestination(repository)}>
                                  {t("intelligence.repository.inspect")}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="oi-muted">{t("intelligence.now.emptyList")}</p>
                        )}
                        {items.length > 3 ? (
                          <p className="oi-muted">
                            {t("intelligence.now.bounded", { shown: 3, total: items.length })}
                          </p>
                        ) : null}
                      </section>
                    );
                  })}
                </div>
              ) : (
                <p className="oi-state-note">{t("intelligence.now.unavailable")}</p>
              )}
            </section>
            <IntelligenceOverviewCharts search={params.toString()} />
            <section
              id="module-intelligence"
              className="oi-state-panel oi-snapshot-compact"
              aria-labelledby="intelligence-snapshot-state"
              data-state={intelligenceData.state}
            >
              <div className="oi-section-heading">
                <h2 id="intelligence-snapshot-state">{t("intelligence.snapshot.heading")}</h2>
                <span className="oi-badge">
                  {t(`intelligence.states.${intelligenceData.state}`)}
                </span>
              </div>
              <ReviewShortcuts search={params.toString()} />
              {hasSnapshot ? (
                <dl className="oi-summary">
                  <div>
                    <dt>{t("intelligence.snapshot.repositories")}</dt>
                    <dd>{formatNumber(intelligenceData.repositories.length)}</dd>
                  </div>
                  {intelligenceData.asOf ? (
                    <div>
                      <dt>{t("intelligence.snapshot.asOf")}</dt>
                      <dd>
                        <time dateTime={intelligenceData.asOf}>{intelligenceData.asOf}</time>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}
              <details className="oi-view-scope">
                <summary>{t("intelligence.snapshot.coverageDetails")}</summary>
                <p className="oi-muted">{t(`intelligence.messages.${intelligenceData.code}`)}</p>
                {!hasSnapshot ? (
                  <p className="oi-muted">{t("intelligence.snapshot.noCount")}</p>
                ) : null}
              </details>
            </section>

            <section
              className="oi-section"
              id="intelligence-provenance"
              aria-labelledby="intelligence-provenance-heading"
            >
              <h2 id="intelligence-provenance-heading">{t("intelligence.provenance.heading")}</h2>
              <p className="oi-muted">{t("intelligence.provenance.description")}</p>
              <details className="oi-evidence">
                <summary>{t("intelligence.provenance.details")}</summary>
                <p className="oi-muted">{t("intelligence.authority")}</p>
                <dl className="oi-provenance-list">
                  {intelligenceData.observationWindow ? (
                    <div>
                      <dt>{t("intelligence.snapshot.window")}</dt>
                      <dd>
                        <time dateTime={intelligenceData.observationWindow.earliest}>
                          {intelligenceData.observationWindow.earliest}
                        </time>
                        {" — "}
                        <time dateTime={intelligenceData.observationWindow.latest}>
                          {intelligenceData.observationWindow.latest}
                        </time>
                      </dd>
                    </div>
                  ) : null}
                  <div>
                    <dt>{t("intelligence.provenance.contract")}</dt>
                    <dd>
                      <code>{intelligenceData.provenance.schema}</code>
                      <br />
                      {intelligenceData.provenance.contractVersion}
                    </dd>
                  </div>
                  {intelligenceData.snapshotId ? (
                    <div>
                      <dt>{t("intelligence.provenance.presentationIdentity")}</dt>
                      <dd>
                        <code>{intelligenceData.snapshotId}</code>
                      </dd>
                    </div>
                  ) : null}
                  {intelligenceData.artifactSha256 ? (
                    <div>
                      <dt>{t("intelligence.provenance.artifact")}</dt>
                      <dd>
                        <code>{intelligenceData.artifactSha256}</code>
                      </dd>
                    </div>
                  ) : null}
                  <div>
                    <dt>{t("intelligence.provenance.normalizer")}</dt>
                    <dd>
                      <a
                        href={`https://github.com/egohygiene/observatory/tree/${intelligenceData.provenance.observatoryRevision}`}
                      >
                        <code>{intelligenceData.provenance.observatoryRevision}</code>
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>{t("intelligence.provenance.schemaDigest")}</dt>
                    <dd>
                      <code>{intelligenceData.provenance.schemaSha256}</code>
                    </dd>
                  </div>
                  <div>
                    <dt>{t("intelligence.provenance.registry")}</dt>
                    <dd>
                      <a href={intelligenceData.provenance.registryUrl}>
                        <code>{intelligenceData.provenance.registryRevision}</code>
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>{t("intelligence.provenance.registryDigest")}</dt>
                    <dd>
                      <code>{intelligenceData.provenance.registrySha256}</code>
                    </dd>
                  </div>
                </dl>
              </details>
              <p>
                <a href="https://github.com/egohygiene/egohygiene.io/issues/27">
                  {t("intelligence.provenance.hostOwner")}
                </a>
              </p>
            </section>
          </DashboardPanel>
        </div>
        <div className="oi-dashboard-planning" hidden={browserReady && activeTab !== "overview"}>
          <IntelligenceDashboardAside search={params.toString()} />
        </div>
      </div>
    </article>
  );
}
