import { useI18n } from "@egohygiene/i18n";
import { useId } from "react";
import { LocaleLink as Link } from "../../i18n/LocaleLink";
import { intelligenceData } from "./data";
import type { EvidenceState, IntelligenceData, IntelligenceState } from "./types";
import "./overview-charts.css";

const inputStates: readonly IntelligenceState[] = [
  "available",
  "partial",
  "stale",
  "unavailable",
  "incompatible",
  "error",
];
const evidenceStates: readonly EvidenceState[] = [
  "current",
  "partial",
  "stale",
  "unknown",
  "unavailable",
  "error",
  "not_applicable",
];
const directoryStates = ["publication-recorded", "source-declared", "unknown"] as const;

/** Counts describe admitted presentation inputs, never repository health or completion. */
export function overviewChartModel(data: IntelligenceData) {
  const modules = data.modules
    .filter((module) => module.id !== "intelligence")
    .map((module) => ({
      ...module,
      state: data.endpoints?.[module.id]?.state ?? "unavailable",
    }));
  const inputs = inputStates.map((state) => ({
    state,
    count: modules.filter((module) => module.state === state).length,
  }));
  const directory = data.directory?.state === "admitted" ? data.directory : null;
  const destinations = directoryStates.map((state) => ({
    state,
    count: directory?.entries.filter((entry) => entry.dashboard.link_state === state).length ?? 0,
  }));
  const hasCore =
    Boolean(data.snapshotId) && ["available", "partial", "stale"].includes(data.state);
  return {
    modules,
    inputs,
    directory,
    destinations,
    inputCount: inputs
      .filter((row) => ["available", "partial", "stale"].includes(row.state))
      .reduce((count, row) => count + row.count, 0),
    hasCore,
    repositories: hasCore ? data.repositories : [],
    evidence: evidenceStates.map((state) => ({
      state,
      count: hasCore
        ? data.repositories.filter((repository) => repository.evidenceState === state).length
        : 0,
    })),
  };
}

/** Native HTML/SVG is useful before hydration, with complete visible numeric equivalents. */
export function IntelligenceOverviewCharts({ search }: { readonly search: string }) {
  const { t, formatNumber } = useI18n();
  const instance = useId().replaceAll(":", "");
  const model = overviewChartModel(intelligenceData);
  const titleId = `oi-destination-title-${instance}`;
  const descriptionId = `oi-destination-description-${instance}`;
  const total = model.directory?.entries.length ?? 0;
  let offset = 0;
  return (
    <section className="oi-visual-overview" aria-labelledby="intelligence-landscape-heading">
      <header className="oi-landscape-heading">
        <div>
          <p className="site-eyebrow">{t("intelligence.visual.kicker")}</p>
          <h2 id="intelligence-landscape-heading">{t("intelligence.visual.heading")}</h2>
        </div>
        <a href="#intelligence-provenance">{t("intelligence.visual.sources")}</a>
      </header>
      <div className="oi-landscape-grid">
        <section
          className="oi-chart-card oi-input-landscape"
          aria-labelledby="oi-input-chart-heading"
        >
          <header className="oi-chart-heading">
            <div>
              <h3 id="oi-input-chart-heading">{t("intelligence.visual.inputs")}</h3>
              <p className="oi-muted">{t("intelligence.visual.inputScope")}</p>
            </div>
            <p className="oi-chart-stat">
              <strong>{formatNumber(model.inputCount)}</strong>
              <span>{t("intelligence.visual.inputCount", { total: model.modules.length })}</span>
            </p>
          </header>
          <ul className="oi-module-matrix" aria-label={t("intelligence.visual.matrixLabel")}>
            {model.modules.map((module) => (
              <li key={module.id} data-input-state={module.state}>
                {module.implemented ? (
                  <Link to={{ pathname: module.path, search }}>
                    <span className="oi-matrix-symbol" aria-hidden="true" />
                    <strong>{module.title}</strong>{" "}
                    <span>{t(`intelligence.viewStates.${module.state}`)}</span>
                  </Link>
                ) : (
                  <a href={module.issueUrl}>
                    <span className="oi-matrix-symbol" aria-hidden="true" />
                    <strong>{module.title}</strong>{" "}
                    <span>{t(`intelligence.viewStates.${module.state}`)}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
          <ul className="oi-chart-key" aria-label={t("intelligence.visual.inputLegend")}>
            {model.inputs
              .filter((row) => row.count > 0)
              .map((row) => (
                <li key={row.state} data-input-state={row.state}>
                  <i aria-hidden="true" />
                  <span>{t(`intelligence.viewStates.${row.state}`)}</span>
                  <strong>{formatNumber(row.count)}</strong>
                </li>
              ))}
          </ul>
        </section>

        <section
          className="oi-chart-card oi-destination-landscape"
          aria-labelledby="oi-destination-heading"
        >
          <header className="oi-chart-heading">
            <div>
              <h3 id="oi-destination-heading">{t("intelligence.visual.destinations")}</h3>
              <p className="oi-muted">{t("intelligence.visual.destinationScope")}</p>
            </div>
          </header>
          {model.directory ? (
            <>
              <div className="oi-destination-ring">
                <svg
                  viewBox="0 0 180 180"
                  role="img"
                  aria-labelledby={titleId}
                  aria-describedby={descriptionId}
                >
                  <title id={titleId}>{t("intelligence.visual.destinationChart")}</title>
                  <desc id={descriptionId}>
                    {model.destinations
                      .map(
                        (row) =>
                          `${t(`intelligence.roster.states.${row.state}`)}: ${formatNumber(row.count)}`,
                      )
                      .join(". ")}
                  </desc>
                  <circle cx="90" cy="90" r="68" className="oi-ring-track" />
                  {model.destinations
                    .filter((row) => row.count > 0)
                    .map((row) => {
                      const length = total ? (row.count / total) * 100 : 0;
                      const start = offset;
                      offset += length;
                      return (
                        <circle
                          key={row.state}
                          cx="90"
                          cy="90"
                          r="68"
                          pathLength="100"
                          className="oi-ring-segment"
                          data-link-state={row.state}
                          strokeDasharray={`${length} ${100 - length}`}
                          strokeDashoffset={-start}
                          transform="rotate(-90 90 90)"
                        />
                      );
                    })}
                </svg>
                <p className="oi-ring-total" aria-hidden="true">
                  <strong>{formatNumber(total)}</strong>
                  <span>{t("intelligence.visual.reviewedRows")}</span>
                </p>
              </div>
              <ul className="oi-chart-key oi-destination-key">
                {model.destinations.map((row) => (
                  <li key={row.state} data-link-state={row.state}>
                    <i aria-hidden="true" />
                    <span>{t(`intelligence.roster.states.${row.state}`)}</span>
                    <strong>{formatNumber(row.count)}</strong>
                  </li>
                ))}
              </ul>
              {model.directory.catalog ? (
                <p className="oi-chart-clock">
                  {t("intelligence.visual.rosterClock")}{" "}
                  <time dateTime={model.directory.catalog.observed_at}>
                    {model.directory.catalog.observed_at}
                  </time>
                </p>
              ) : null}
              <a className="oi-chart-action" href="#intelligence-directory">
                {t("intelligence.visual.openDirectory")} <span aria-hidden="true">↗</span>
              </a>
            </>
          ) : (
            <p className="oi-state-note">{t("intelligence.visual.noDirectory")}</p>
          )}
        </section>
      </div>

      {model.hasCore ? (
        <section className="oi-core-strip" aria-labelledby="oi-core-chart-heading">
          <div>
            <h3 id="oi-core-chart-heading">{t("intelligence.visual.core")}</h3>
            <p className="oi-muted">
              {t("intelligence.visual.coreScope", { count: model.repositories.length })}
            </p>
            {intelligenceData.asOf ? (
              <p className="oi-chart-clock">
                {t("intelligence.snapshot.asOf")}{" "}
                <time dateTime={intelligenceData.asOf}>{intelligenceData.asOf}</time>
              </p>
            ) : null}
          </div>
          <dl className="oi-core-state-bars">
            {model.evidence
              .filter((row) => row.count > 0)
              .map((row) => (
                <div key={row.state} data-evidence-state={row.state}>
                  <dt>{t(`intelligence.evidence.${row.state}`)}</dt>
                  <dd>
                    <span className="oi-core-bar" aria-hidden="true">
                      <i
                        style={{
                          inlineSize: `${model.repositories.length ? (row.count / model.repositories.length) * 100 : 0}%`,
                        }}
                      />
                    </span>
                    <strong>{formatNumber(row.count)}</strong>
                  </dd>
                </div>
              ))}
          </dl>
          <a className="oi-chart-action" href="#intelligence-repositories">
            {t("intelligence.visual.inspectCore")} <span aria-hidden="true">↗</span>
          </a>
        </section>
      ) : (
        <p className="oi-landscape-note">{t("intelligence.visual.noCore")}</p>
      )}
    </section>
  );
}
