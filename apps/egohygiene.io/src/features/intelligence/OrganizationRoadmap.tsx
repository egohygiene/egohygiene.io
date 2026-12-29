import { useI18n } from "@egohygiene/i18n";
import { Card } from "@egohygiene/ui";
import { type CSSProperties, useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { useBrowserSnapshot } from "../../hooks/useBrowserSnapshot";
import { intelligenceData } from "./data";
import { WorkspaceIcon } from "./export/IntelligenceShell";
import { repositoryIntelligenceHref } from "./publication";
import {
  type OrganizationRoadmapInitiative,
  type OrganizationRoadmapNode,
  type OrganizationRoadmapPresentation,
  unavailableOrganizationRoadmap,
} from "./organization-roadmap-types";
import "./roadmap-timeline.css";
import "./organization-roadmap.css";

const initiativeAnchor = (id: string) => `organization-initiative-${id}`;
const nodeAnchor = (initiative: string, node: string) =>
  `organization-node-${encodeURIComponent(`${initiative}:${node}`)}`;

export function organizationRoadmapData(): OrganizationRoadmapPresentation {
  return intelligenceData.organizationRoadmap ?? unavailableOrganizationRoadmap;
}

// Repeated criteria have no source IDs. Count only identical labels so reordering
// unrelated criteria keeps the same identities.
function withOccurrenceKeys<T>(items: readonly T[], label: (item: T) => string) {
  const counts = new Map<string, number>();
  return items.map((item) => {
    const name = label(item);
    const count = (counts.get(name) ?? 0) + 1;
    counts.set(name, count);
    return { item, key: `${count}:${name}` };
  });
}

function RoadmapNodeDetails({
  node,
  search,
}: {
  readonly node: OrganizationRoadmapNode;
  readonly search: string;
}) {
  const { t } = useI18n();
  const observation = node.observation;
  const repository = intelligenceData.repositories.find((item) => item.name === node.repository);
  const destination =
    repository &&
    repositoryIntelligenceHref(repository, "roadmap", node.id, new URLSearchParams(search));
  const sources = [...node.expectedSources, ...(observation?.sources ?? [])].filter(
    (source, index, all) => all.findIndex((item) => item.url === source.url) === index,
  );
  return (
    <div className="oi-roadmap-detail-content oi-organization-node-detail">
      <header>
        <div>
          <p className="site-eyebrow">
            {node.repository} · {node.key}
          </p>
          <h4>{observation?.entity?.title ?? node.key}</h4>
        </div>
        <span className="oi-roadmap-state">
          {t(`intelligence.organizationRoadmap.resolution.${node.resolution}`)}
        </span>
      </header>
      <p>{t("intelligence.organizationRoadmap.observationBoundary")}</p>
      {observation?.entity ? (
        <p>
          {t("intelligence.organizationRoadmap.observedState")}: {observation.entity.state} ·{" "}
          {observation.entity.freshness} · {observation.entity.assertion}
        </p>
      ) : (
        <p>{t("intelligence.organizationRoadmap.noObservation")}</p>
      )}
      {observation?.outcome ? <p>{observation.outcome}</p> : null}
      {observation?.criteria.length ? (
        <div>
          <h5>{t("intelligence.organizationRoadmap.criteria")}</h5>
          <ul>
            {withOccurrenceKeys(observation.criteria, (criterion) => criterion.text).map(
              ({ item: criterion, key }) => (
                <li key={key}>
                  <span aria-hidden="true">{criterion.complete ? "☑" : "☐"}</span> {criterion.text}
                </li>
              ),
            )}
          </ul>
          <p className="oi-muted">{t("intelligence.organizationRoadmap.criteriaBoundary")}</p>
        </div>
      ) : null}
      <ul className="oi-organization-source-links">
        {sources.map((source) =>
          source.url ? (
            <li key={source.url}>
              <a href={source.url}>
                {source.repository} ·{" "}
                {source.revision?.slice(0, 12) ?? t("intelligence.organizationRoadmap.unknown")}
              </a>
              <span>
                {source.freshness} · {source.assertion}
              </span>
              {source.observedAt ? (
                <time dateTime={source.observedAt}>{source.observedAt}</time>
              ) : null}
            </li>
          ) : null,
        )}
      </ul>
      {destination ? (
        <a className="oi-roadmap-source-link" href={destination}>
          {t("intelligence.organizationRoadmap.repositoryDashboard")} <WorkspaceIcon name="arrow" />
        </a>
      ) : (
        <p className="oi-muted">{t("intelligence.organizationRoadmap.dashboardUnknown")}</p>
      )}
      {destination && repository?.publication?.sourceCommit ? (
        <p className="oi-muted">
          {t("intelligence.organizationRoadmap.publishedRevision")}:{" "}
          <code>{repository.publication.sourceCommit}</code>
        </p>
      ) : null}
      {observation?.issueReferences.length || observation?.evidence.length ? (
        <div>
          <h5>{t("intelligence.organizationRoadmap.executionEvidence")}</h5>
          <ul>
            {observation.issueReferences.map((url) => (
              <li key={url}>
                <a href={url}>{url}</a>
              </li>
            ))}
            {observation.evidence.map((item) => (
              <li key={item.id}>
                {item.url ? <a href={item.url}>{item.title}</a> : item.title}
                <span>
                  {" "}
                  · {item.kind} · {item.state} · {item.freshness} · {item.assertion}
                </span>
              </li>
            ))}
          </ul>
          {observation.truncated ? <p>{t("intelligence.organizationRoadmap.truncated")}</p> : null}
        </div>
      ) : (
        <p className="oi-muted">{t("intelligence.organizationRoadmap.noExecutionEvidence")}</p>
      )}
    </div>
  );
}

function InitiativeRow({
  initiative,
  model,
  index,
  search,
  ready,
  selected,
  select,
}: {
  readonly initiative: OrganizationRoadmapInitiative;
  readonly model: OrganizationRoadmapPresentation;
  readonly index: number;
  readonly search: string;
  readonly ready: boolean;
  readonly selected: string | null;
  readonly select: (initiative: string, node: string | null) => void;
}) {
  const { t } = useI18n();
  const byId = new Map(model.nodes.map((node) => [node.id, node]));
  const nodes = initiative.repositoryNodeIds
    .map((id) => byId.get(id))
    .filter((node): node is OrganizationRoadmapNode => Boolean(node));
  const current = nodes.find((node) => nodeAnchor(initiative.id, node.id) === selected);
  const detailId = `organization-detail-${initiative.id}`;
  return (
    <article
      className={`oi-roadmap-row oi-roadmap-tone-${index % 8}`}
      id={initiativeAnchor(initiative.id)}
      data-organization-initiative={initiative.id}
      data-initiative-state={initiative.state}
    >
      <header className="oi-roadmap-repository">
        <span className="oi-roadmap-avatar" aria-hidden="true">
          {index + 1}
        </span>
        <div>
          <h3>
            <a href={initiative.sourceUrl} title={initiative.title}>
              {initiative.title}
            </a>
          </h3>
          <p>
            {initiative.id} · {t(`intelligence.organizationRoadmap.horizons.${initiative.horizon}`)}
          </p>
          <small>
            {t(`intelligence.organizationRoadmap.states.${initiative.state}`)} ·{" "}
            {initiative.freshness}
          </small>
        </div>
      </header>
      <ol className="oi-roadmap-track">
        {nodes.map((node, position) => {
          const observed = node.resolution === "matched" ? node.observation?.entity : null;
          const id = nodeAnchor(initiative.id, node.id);
          return (
            <li key={node.id} style={{ gridColumn: position + 1 }}>
              <button
                className="oi-roadmap-bar"
                type="button"
                data-state={observed?.state ?? "unknown"}
                data-organization-node={node.id}
                disabled={!ready}
                aria-controls={detailId}
                aria-expanded={selected === id}
                title={`${node.repository} · ${node.key}`}
                onClick={() => select(initiative.id, selected === id ? null : node.id)}
              >
                <span>
                  {node.repository.replace("egohygiene/", "")} · {node.key}
                </span>
                <small>
                  {observed
                    ? `${observed.state} · ${observed.freshness}`
                    : t(`intelligence.organizationRoadmap.resolution.${node.resolution}`)}
                </small>
              </button>
            </li>
          );
        })}
        {!nodes.length ? (
          <li className="oi-organization-no-contributions">
            {t("intelligence.organizationRoadmap.noContributions")}
          </li>
        ) : null}
      </ol>
      <section
        className="oi-roadmap-selection"
        id={detailId}
        hidden={!current}
        aria-label={t("intelligence.organizationRoadmap.contributionDetails")}
      >
        {current ? <RoadmapNodeDetails node={current} search={search} /> : null}
      </section>
      <details className="oi-organization-initiative-details">
        <summary>{t("intelligence.organizationRoadmap.initiativeDetails")}</summary>
        <div className="oi-roadmap-detail-content">
          <p>{initiative.outcome}</p>
          <p>
            {t("intelligence.organizationRoadmap.humanReview")}:{" "}
            {t(`intelligence.organizationRoadmap.review.${initiative.review}`)}
          </p>
          <p>
            {initiative.assertion} · {initiative.freshness}
          </p>
          <a href={initiative.sourceUrl}>
            {t("intelligence.organizationRoadmap.organizationSource")}
          </a>
          <a href={`#${initiativeAnchor(initiative.id)}`}>
            {t("intelligence.organizationRoadmap.permalink")}
          </a>
        </div>
      </details>
      <details className="oi-roadmap-fallback" hidden={ready}>
        <summary>{t("intelligence.organizationRoadmap.readContributions")}</summary>
        {nodes.map((node) => (
          <section id={nodeAnchor(initiative.id, node.id)} key={node.id}>
            <RoadmapNodeDetails node={node} search={search} />
          </section>
        ))}
      </details>
    </article>
  );
}

export function OrganizationRoadmapTimeline({
  model = organizationRoadmapData(),
  search,
}: {
  readonly model?: OrganizationRoadmapPresentation;
  readonly search: string;
}) {
  const { t, formatNumber } = useI18n();
  const ready = useBrowserSnapshot();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const requestedInitiative = ready ? params.get("roadmap_initiative") : null;
  const requestedNode = ready ? params.get("roadmap_node") : null;
  const selectedInitiative = model.initiatives.find((item) => item.id === requestedInitiative);
  const selection =
    requestedNode && selectedInitiative?.repositoryNodeIds.includes(requestedNode)
      ? nodeAnchor(selectedInitiative.id, requestedNode)
      : null;
  const state = ready ? (params.get("roadmap_state") ?? "all") : "all";
  const horizon = ready ? (params.get("roadmap_horizon") ?? "all") : "all";
  const query = ready ? (params.get("roadmap_q") ?? "").slice(0, 160) : "";
  const repository = ready ? (params.get("roadmap_repository") ?? "all") : "all";
  const words = query.trim().normalize("NFKC").toLowerCase();
  const nodes = new Map(model.nodes.map((node) => [node.id, node]));
  const visible = model.initiatives.filter(
    (initiative) =>
      (state === "all" || initiative.state === state) &&
      (horizon === "all" || initiative.horizon === horizon) &&
      (repository === "all" ||
        initiative.repositoryNodeIds.some((id) => nodes.get(id)?.repository === repository)) &&
      (!words ||
        `${initiative.id} ${initiative.title} ${initiative.outcome}`
          .normalize("NFKC")
          .toLowerCase()
          .includes(words)),
  );
  const current = visible.filter(
    (item) => !["later", "maybe"].includes(item.horizon) && item.state !== "optional",
  );
  const later = visible.filter((item) => !current.includes(item));
  const columns = Math.max(1, ...model.initiatives.map((item) => item.repositoryNodeIds.length));
  const filterActive =
    state !== "all" || horizon !== "all" || Boolean(words) || repository !== "all";
  const configure = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    next.delete("roadmap_node");
    next.delete("roadmap_initiative");
    setParams(next, { preventScrollReset: true });
  };
  const selectNode = (initiative: string, node: string | null) => {
    const next = new URLSearchParams(params);
    if (node) {
      next.set("roadmap_initiative", initiative);
      next.set("roadmap_node", node);
    } else {
      next.delete("roadmap_initiative");
      next.delete("roadmap_node");
    }
    setParams(next, { preventScrollReset: true });
  };
  useEffect(() => {
    if (!ready || !location.hash.startsWith("#organization-")) return;
    let id: string;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    const element = document.getElementById(id);
    for (let parent = element?.parentElement; parent; parent = parent.parentElement)
      if (parent instanceof HTMLDetailsElement) parent.open = true;
    element?.scrollIntoView({ block: "start" });
  }, [ready, location.hash]);
  const relationHref = (id: string): string | undefined => {
    const initiative = model.initiatives.find(
      (item) => id === `ri:egohygiene/hygiene:roadmap-step:${item.id}`,
    );
    if (initiative) return `#${initiativeAnchor(initiative.id)}`;
    const parent = model.initiatives.find((item) => item.repositoryNodeIds.includes(id));
    if (!parent) return undefined;
    const next = new URLSearchParams(params);
    next.delete("roadmap_state");
    next.delete("roadmap_horizon");
    next.delete("roadmap_q");
    next.delete("roadmap_repository");
    next.set("roadmap_initiative", parent.id);
    next.set("roadmap_node", id);
    return `?${next.toString()}#${initiativeAnchor(parent.id)}`;
  };
  const configured = model.strategy !== null && ["available", "partial"].includes(model.state);
  return (
    <section
      id="intelligence-roadmap"
      className="oi-roadmap-section oi-organization-roadmap"
      aria-labelledby="oi-organization-roadmap-heading"
    >
      <Card className="oi-workspace-card oi-roadmap-card">
        <header className="oi-roadmap-heading">
          <div>
            <p className="site-eyebrow">{t("intelligence.organizationRoadmap.eyebrow")}</p>
            <h2 id="oi-organization-roadmap-heading">
              {t("intelligence.organizationRoadmap.title")}
            </h2>
            <p className="oi-roadmap-caption">{t("intelligence.organizationRoadmap.caption")}</p>
            <p className="oi-roadmap-scope">{t("intelligence.organizationRoadmap.boundary")}</p>
          </div>
        </header>
        {configured ? (
          <>
            <p className="oi-organization-review-boundary">
              {t("intelligence.organizationRoadmap.proposedBoundary")}{" "}
              <a href={model.strategy!.sourceUrl}>
                {t("intelligence.organizationRoadmap.organizationSource")}
              </a>
            </p>
            <search
              className="oi-organization-filters"
              aria-label={t("intelligence.organizationRoadmap.filters")}
            >
              <label>
                <span>{t("intelligence.organizationRoadmap.search")}</span>
                <input
                  type="search"
                  value={query}
                  maxLength={160}
                  disabled={!ready}
                  onChange={(event) => configure("roadmap_q", event.target.value)}
                />
              </label>
              <label>
                <span>{t("intelligence.organizationRoadmap.state")}</span>
                <select
                  value={state}
                  disabled={!ready}
                  onChange={(event) => configure("roadmap_state", event.target.value)}
                >
                  <option value="all">{t("intelligence.organizationRoadmap.allStates")}</option>
                  {[...new Set(model.initiatives.map((item) => item.state))].sort().map((value) => (
                    <option value={value} key={value}>
                      {t(`intelligence.organizationRoadmap.states.${value}`)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>{t("intelligence.organizationRoadmap.horizon")}</span>
                <select
                  value={horizon}
                  disabled={!ready}
                  onChange={(event) => configure("roadmap_horizon", event.target.value)}
                >
                  <option value="all">{t("intelligence.organizationRoadmap.allHorizons")}</option>
                  {["now", "next", "later", "maybe"].map((value) => (
                    <option value={value} key={value}>
                      {t(`intelligence.organizationRoadmap.horizons.${value}`)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>{t("intelligence.organizationRoadmap.repository")}</span>
                <select
                  value={repository}
                  disabled={!ready}
                  onChange={(event) => configure("roadmap_repository", event.target.value)}
                >
                  <option value="all">
                    {t("intelligence.organizationRoadmap.allRepositories")}
                  </option>
                  {[...new Set(model.nodes.map((item) => item.repository))].sort().map((value) => (
                    <option value={value} key={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>
            </search>
            <div className="oi-roadmap-scroll">
              <div
                className="oi-roadmap-canvas"
                style={{ "--roadmap-columns": columns } as CSSProperties}
              >
                <div className="oi-roadmap-axis" aria-hidden="true">
                  <span>{t("intelligence.organizationRoadmap.initiative")}</span>
                  <ol>
                    {Array.from({ length: columns }, (_, index) => index + 1).map((number) => (
                      <li key={number}>
                        {t("intelligence.organizationRoadmap.contribution", { number })}
                      </li>
                    ))}
                  </ol>
                </div>
                {current.map((initiative) => (
                  <InitiativeRow
                    key={initiative.id}
                    initiative={initiative}
                    model={model}
                    index={model.initiatives.indexOf(initiative)}
                    search={search}
                    ready={ready}
                    selected={selection}
                    select={selectNode}
                  />
                ))}
                {later.length ? (
                  <details
                    className="oi-organization-later"
                    open={filterActive || later.some((item) => item.id === requestedInitiative)}
                  >
                    <summary>
                      {t("intelligence.organizationRoadmap.later", { count: later.length })}
                    </summary>
                    {later.map((initiative) => (
                      <InitiativeRow
                        key={initiative.id}
                        initiative={initiative}
                        model={model}
                        index={model.initiatives.indexOf(initiative)}
                        search={search}
                        ready={ready}
                        selected={selection}
                        select={selectNode}
                      />
                    ))}
                  </details>
                ) : null}
              </div>
            </div>
            {!visible.length ? (
              <p className="oi-roadmap-empty">{t("intelligence.organizationRoadmap.noMatches")}</p>
            ) : null}
            <footer className="oi-roadmap-footer">
              <p role="status" aria-live="polite">
                {t("intelligence.organizationRoadmap.summary", {
                  count: visible.length,
                  total: model.initiatives.length,
                })}
              </p>
              <span>{t("intelligence.organizationRoadmap.scrollHint")}</span>
            </footer>
          </>
        ) : (
          <div className="oi-roadmap-empty">
            <h3>{t(`intelligence.organizationRoadmap.unavailable.${model.state}`)}</h3>
            <p>{t("intelligence.organizationRoadmap.missingBoundary")}</p>
            <a href="https://github.com/egohygiene/hygiene/issues/60">
              {t("intelligence.organizationRoadmap.sourceWork")}
            </a>
          </div>
        )}
      </Card>
      {configured ? (
        <>
          <details className="oi-workspace-card oi-organization-topology">
            <summary>{t("intelligence.organizationRoadmap.dependencies")}</summary>
            <p>{t("intelligence.organizationRoadmap.parallelBoundary")}</p>
            <ul>
              {model.relationships.map((edge) => (
                <li key={edge.id}>
                  <a href={relationHref(edge.source)}>{edge.source.split(":").at(-1)}</a>{" "}
                  {edge.type} {edge.direction === "directed" ? "→" : "↔"}{" "}
                  <a href={relationHref(edge.target)}>{edge.target.split(":").at(-1)}</a>
                  <span>
                    {" "}
                    · {edge.assertion} · {edge.freshness}
                  </span>
                </li>
              ))}
            </ul>
            <ol>
              {withOccurrenceKeys(model.conditionalParallelLayers, (layer) =>
                JSON.stringify(layer),
              ).map(({ item: layer, key }, index) => (
                <li key={key}>
                  {t("intelligence.organizationRoadmap.layer", { number: index + 1 })}:{" "}
                  {layer.join(", ")}
                </li>
              ))}
            </ol>
          </details>
          <details className="oi-workspace-card oi-organization-provenance">
            <summary>{t("intelligence.organizationRoadmap.provenance")}</summary>
            <dl>
              <dt>{t("intelligence.organizationRoadmap.strategyRevision")}</dt>
              <dd>
                <a href={model.strategy!.sourceUrl}>
                  <code>{model.strategy!.revision}</code>
                </a>
              </dd>
              <dt>{t("intelligence.organizationRoadmap.intentUpdated")}</dt>
              <dd>
                <time dateTime={model.strategy!.updatedAt}>{model.strategy!.updatedAt}</time>
              </dd>
              <dt>{t("intelligence.organizationRoadmap.observedAt")}</dt>
              <dd>
                <time dateTime={model.asOf!}>{model.asOf}</time>
              </dd>
              <dt>{t("intelligence.organizationRoadmap.inputDigest")}</dt>
              <dd>
                <code>{model.inputSha256}</code>
              </dd>
              <dt>{t("intelligence.organizationRoadmap.humanReview")}</dt>
              <dd>{t("intelligence.organizationRoadmap.review.not_recorded")}</dd>
            </dl>
            <p>{t("intelligence.organizationRoadmap.drift", { count: model.driftCount })}</p>
            <p>
              {formatNumber(model.nodes.length)}{" "}
              {t("intelligence.organizationRoadmap.referencedNodes")}
            </p>
          </details>
        </>
      ) : null}
    </section>
  );
}
