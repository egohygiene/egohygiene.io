import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PageMetadata } from "../../../components/PageMetadata/PageMetadata";
import { intelligenceData } from "../data";
import { endpointData } from "./data";
import { endpointFragment } from "./fragment";
import type { EndpointRecord } from "./types";
import "./endpoint-presentation.css";

const subscribe = () => () => undefined;
const browser = () => true;
const server = () => false;

export function EndpointRecordCard({ record }: { readonly record: EndpointRecord }) {
  return (
    <article
      className="oi-panel oi-endpoint-record"
      id={record.anchorId ?? endpointFragment(record.id)}
    >
      <header className="oi-section-heading oi-endpoint-record-heading">
        <div>
          <p className="oi-muted">
            {record.repository} · {record.kind}
          </p>
          <h3>{record.url ? <a href={record.url}>{record.title}</a> : record.title}</h3>
        </div>
        <span className="oi-badge" data-state={record.state}>
          {record.state}
        </span>
      </header>
      {record.summary ? <p>{record.summary}</p> : null}
      <p className="oi-muted oi-endpoint-record-meta">
        Assertion: {record.assertion} · Freshness: {record.freshness}
      </p>
      {record.details.length ? (
        <details className="oi-endpoint-record-details">
          <summary>Record details ({record.details.length})</summary>
          <dl className="oi-provenance-list">
            {record.details.map((detail) => (
              <div key={`${detail.label}:${detail.value}`}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </details>
      ) : null}
      {record.relations.length ? (
        <details>
          <summary>Related evidence ({record.relations.length})</summary>
          <ul>
            {record.relations.map((relation) => (
              <li key={JSON.stringify(relation)}>
                <b>{relation.label}</b>:{" "}
                {relation.target.url ? (
                  <a href={relation.target.url}>{relation.target.title}</a>
                ) : (
                  relation.target.title
                )}{" "}
                <span className="oi-muted">
                  · {relation.target.repository} · {relation.target.state} ·{" "}
                  {relation.assertion ?? relation.target.assertion}
                </span>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </article>
  );
}

export function EndpointFrame({
  id,
  question,
  children,
  renderRecord,
  showEmpty = true,
  embedded = false,
}: {
  readonly showEmpty?: boolean;
  readonly embedded?: boolean;
  readonly id: string;
  readonly question: string;
  readonly children?: ReactNode;
  readonly renderRecord?: (record: EndpointRecord) => ReactNode;
}) {
  const Heading = embedded ? "h2" : "h1";
  const ready = useSyncExternalStore(subscribe, browser, server);
  const [browserParams, setParams] = useSearchParams();
  const params = ready ? browserParams : new URLSearchParams();
  const data = endpointData(id);
  const evaluatedAt =
    data.source?.asOf ?? (["audits", "sanity"].includes(id) ? null : intelligenceData.asOf);
  const module = intelligenceData.modules.find((item) => item.id === id);
  const query = (params.get("q") ?? "").slice(0, 160);
  const repository = params.get("repository") ?? "";
  const state = params.get("state") ?? "";
  const groups = data.groups.filter((group) => !repository || group.repository === repository);
  const normalized = query.normalize("NFKC").toLocaleLowerCase("en");
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  return (
    <article className="oi-page oi-endpoint-page">
      {!embedded ? <PageMetadata title={module?.title ?? id} description={question} /> : null}
      <header className="oi-endpoint-header">
        <div>
          <p className="site-eyebrow">Organization Intelligence</p>
          <Heading>{module?.title ?? id.replaceAll("_", " ")}</Heading>
          <p className="oi-lede">{question}</p>
        </div>
        <div className="oi-endpoint-snapshot">
          <span className="oi-badge" data-state={data.state}>
            {data.state}
          </span>
          <p className="oi-muted">
            {evaluatedAt ? (
              <>
                Evaluated <time dateTime={evaluatedAt}>{evaluatedAt}</time>
              </>
            ) : (
              "No reviewed snapshot is connected."
            )}
          </p>
        </div>
      </header>
      {!embedded ? (
        <nav className="oi-section-nav oi-endpoint-nav" aria-label="Intelligence views">
          <Link to={{ pathname: "/intelligence/", search: params.toString() }}>Overview</Link>
          {intelligenceData.modules
            .filter((item) => item.implemented && item.id !== "intelligence")
            .map((item) => (
              <Link
                aria-current={item.id === id ? "page" : undefined}
                key={item.id}
                to={{ pathname: item.path, search: params.toString() }}
              >
                {item.title}
              </Link>
            ))}
        </nav>
      ) : null}
      <details className="oi-panel oi-endpoint-boundary">
        <summary>Evidence boundary and sources</summary>
        <div className="oi-endpoint-boundary-body">
          <p>
            Canonical sources retain authority. Activity does not establish human approval,
            acceptance or conformance.
          </p>
          {module ? <a href={module.issueUrl}>Canonical owner and remaining acceptance</a> : null}
          {data.source ? (
            <>
              <dl className="oi-provenance-list">
                <div>
                  <dt>Schema</dt>
                  <dd>
                    <code>{data.source.schema}</code> · {data.source.contractVersion}
                  </dd>
                </div>
                <div>
                  <dt>Normalized model source</dt>
                  <dd>
                    <a
                      href={`https://github.com/${data.source.repository}/tree/${data.source.revision}`}
                    >
                      <code>{data.source.revision}</code>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Schema SHA-256</dt>
                  <dd>
                    <code>{data.source.schemaSha256}</code>
                  </dd>
                </div>
                <div>
                  <dt>Admitted presentation SHA-256</dt>
                  <dd>
                    <code>{data.source.presentationSha256}</code>
                  </dd>
                </div>
                <div>
                  <dt>Semantic owners</dt>
                  <dd>
                    <code>{data.source.owner}</code>
                  </dd>
                </div>
              </dl>
              <p className="oi-muted">
                The host presents admitted normalized metadata. Source truth and human authority
                require their original evidence; a checksum establishes neither.
              </p>
            </>
          ) : null}
        </div>
      </details>
      {children}
      {data.groups.length ? (
        <search className="oi-directory-filters" aria-label="Filter evidence">
          <label>
            Search
            <input
              disabled={!ready}
              type="search"
              value={query}
              maxLength={160}
              onChange={(event) => update("q", event.target.value)}
            />
          </label>
          <label>
            Repository
            <select
              disabled={!ready}
              value={repository}
              onChange={(event) => update("repository", event.target.value)}
            >
              <option value="">All public repositories</option>
              {data.groups.map((group) => (
                <option key={group.repository} value={group.repository}>
                  {group.repository}
                </option>
              ))}
            </select>
          </label>
          <label>
            State
            <input
              disabled={!ready}
              value={state}
              maxLength={128}
              onChange={(event) => update("state", event.target.value)}
              placeholder="All states"
            />
          </label>
        </search>
      ) : null}
      <noscript>
        <p>All admitted evidence is available below. Interactive filtering requires JavaScript.</p>
      </noscript>
      {showEmpty && !data.groups.length ? (
        <p className="oi-state-note">
          This view has no admitted normalized evidence. Missing input remains unavailable.
        </p>
      ) : null}
      {groups.map((group) => {
        const records = group.records.filter(
          (item) =>
            (!state || item.state === state) &&
            (!normalized ||
              (item.searchText !== undefined
                ? item.searchText.includes(query.toLowerCase().trim())
                : `${item.title} ${item.key} ${item.summary ?? ""} ${item.details.map((detail) => detail.value).join(" ")} ${item.relations.map((relation) => `${relation.target.title} ${relation.target.key}`).join(" ")}`
                    .normalize("NFKC")
                    .toLocaleLowerCase("en")
                    .includes(normalized))),
        );
        return (
          <section className="oi-section oi-endpoint-group" key={group.repository}>
            <header className="oi-endpoint-group-heading">
              <h2>{group.repository}</h2>
              <span className="oi-badge" data-state={group.state}>
                {group.state}
              </span>
            </header>
            <p className="oi-muted oi-endpoint-group-meta">
              {group.state} ·{" "}
              {group.sourceFreshness ? `Source freshness: ${group.sourceFreshness} · ` : ""}
              {group.reason}
            </p>
            {group.coverage.length ? (
              <details>
                <summary>Collection coverage</summary>
                <ul>
                  {group.coverage.map((claim) => (
                    <li key={claim.domain}>
                      {claim.domain}: {claim.collection} · {claim.freshness} · {claim.reason}
                      {claim.observedAt ? ` · ${claim.observedAt}` : ""}
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
            {records.map((item) => (
              <div key={item.id}>
                {renderRecord ? renderRecord(item) : <EndpointRecordCard record={item} />}
              </div>
            ))}
            {!records.length ? (
              <p className="oi-state-note">
                {group.records.length
                  ? "No records match these filters."
                  : group.state === "available"
                    ? "The admitted source contains no records in this view. Collection coverage above states its scope."
                    : "Records are unavailable for this source boundary."}
              </p>
            ) : null}
            {group.truncated ? (
              <p>Presentation is bounded. Follow canonical sources for the complete inventory.</p>
            ) : null}
          </section>
        );
      })}
    </article>
  );
}
