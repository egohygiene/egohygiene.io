import { useI18n } from "@egohygiene/i18n";
import { Card } from "@egohygiene/ui";
import { Link } from "react-router-dom";
import { intelligenceData } from "./data";
import { snapshotLabel, WorkspaceIcon } from "./export/IntelligenceShell";
import { overviewChartModel } from "./IntelligenceOverviewCharts";
import { repositoryIntelligenceHref } from "./publication";

/** Decorative landscape; it encodes no repository evidence or forecast. */
function MountainLandscape() {
  return (
    <svg
      className="oi-mountain-landscape"
      viewBox="0 0 1200 350"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="oi-sky" x2="0" y2="1">
          <stop stopColor="#303b73" />
          <stop offset=".55" stopColor="#b579a2" />
          <stop offset="1" stopColor="#152f4c" />
        </linearGradient>
        <linearGradient id="oi-land" x2="0" y2="1">
          <stop stopColor="#314b7a" />
          <stop offset="1" stopColor="#081c2c" />
        </linearGradient>
      </defs>
      <path fill="url(#oi-sky)" d="M0 0h1200v350H0z" />
      <path
        fill="#5a5a88"
        opacity=".7"
        d="m0 220 100-90 58 42 105-68 77 64 108-121 67 92 73-65 93 95 84-44 54 28 94-80 107 67 81-53 109 95V350H0Z"
      />
      <path fill="#757394" opacity=".75" d="m309 180 139-133 67 92-55-37-15 24-19-12-41 43-24-9Z" />
      <path
        fill="url(#oi-land)"
        d="m0 263 122-71 49 44 115-65 92 68 87-57 70 59 89-70 119 72 110-88 89 77 92-54 166 78v94H0Z"
      />
      <path
        fill="#102b40"
        d="m0 286 122-44 154 59 141-53 129 43 128-32 119 27 117-54 135 66 155-41v93H0Z"
      />
      <path
        fill="#071c2b"
        d="m0 314 130-35 125 40 117-22 135 32 147-24 139 13 125-43 147 43 135-30v62H0Z"
      />
      <g fill="#091e2d">
        <path d="m1010 140-10 31h7l-14 28h11l-17 34h21v33h7v-33h20l-16-34h10l-14-28h7Zm84 22-8 25h6l-12 25h9l-15 30h18v29h6v-29h18l-14-30h8l-12-25h6Z" />
        <path d="m1148 91-10 39h8l-17 35h13l-22 44h25v64h8v-64h25l-22-44h13l-17-35h8Z" />
      </g>
    </svg>
  );
}

export function IntelligenceDashboardHero() {
  const { t, formatNumber } = useI18n();
  const data = intelligenceData;
  const total = data.directory?.state === "admitted" ? data.directory.entries.length : null;
  const hasCore =
    Boolean(data.snapshotId) && ["available", "partial", "stale"].includes(data.state);
  const statistics = [
    { value: total, label: "directory", icon: "repositories" },
    { value: hasCore ? data.repositories.length : null, label: "observed", icon: "health" },
    {
      value: data.modules.filter((item) => item.implemented).length,
      label: "views",
      icon: "decisions",
    },
    { value: data.graph?.nodes.length ?? null, label: "connections", icon: "graph" },
  ] as const;
  return (
    <section className="oi-dashboard-hero" aria-labelledby="oi-dashboard-title">
      <MountainLandscape />
      <div className="oi-hero-copy">
        <p className="oi-hero-eyebrow">{t("intelligence.workspace.heroEyebrow")}</p>
        <h1 id="oi-dashboard-title">{t("intelligence.workspace.heroTitle")}</h1>
        <p>{t("intelligence.workspace.heroDescription")}</p>
      </div>
      <dl className="oi-hero-statistics">
        {statistics.map((stat) => (
          <div key={stat.label}>
            <WorkspaceIcon name={stat.icon} />
            <dt>{t(`intelligence.workspace.stats.${stat.label}`)}</dt>
            <dd>{stat.value === null ? "—" : formatNumber(stat.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function IntelligenceDashboardSummary({ search }: { readonly search: string }) {
  const { t, formatNumber } = useI18n();
  const model = overviewChartModel(intelligenceData);
  const total = model.directory?.entries.length ?? 0;
  const viewParams = new URLSearchParams(search);
  viewParams.set("tab", "repositories");
  const graphParams = new URLSearchParams(search);
  graphParams.set("tab", "graph");
  let offset = 0;
  return (
    <div className="oi-dashboard-summary-grid">
      <Card className="oi-workspace-card oi-ecosystem-card">
        <header className="oi-workspace-card-heading">
          <div>
            <p className="site-eyebrow">{t("intelligence.workspace.landscapeEyebrow")}</p>
            <h2>{t("intelligence.workspace.landscapeTitle")}</h2>
          </div>
          <WorkspaceIcon name="repositories" />
        </header>
        <div className="oi-workspace-ring-layout">
          <div className="oi-workspace-ring">
            <svg
              viewBox="0 0 180 180"
              role="img"
              aria-label={t("intelligence.visual.destinationChart")}
            >
              <circle className="oi-workspace-ring-track" cx="90" cy="90" r="70" />
              {model.destinations
                .filter((row) => row.count > 0)
                .map((row) => {
                  const length = total ? (row.count / total) * 100 : 0;
                  const start = offset;
                  offset += length;
                  return (
                    <circle
                      key={row.state}
                      className="oi-workspace-ring-segment"
                      data-link-state={row.state}
                      cx="90"
                      cy="90"
                      r="70"
                      pathLength="100"
                      strokeDasharray={`${String(length)} ${String(100 - length)}`}
                      strokeDashoffset={-start}
                      transform="rotate(-90 90 90)"
                    />
                  );
                })}
              <title>{t("intelligence.visual.destinationChart")}</title>
            </svg>
            <div>
              <strong>{model.directory ? formatNumber(total) : "—"}</strong>
              <span>{t("intelligence.workspace.repositories")}</span>
            </div>
          </div>
          <ul className="oi-workspace-legend">
            {model.destinations.map((row) => (
              <li key={row.state} data-link-state={row.state}>
                <i aria-hidden="true" />
                <span>{t(`intelligence.roster.states.${row.state}`)}</span>
                <strong>{formatNumber(row.count)}</strong>
              </li>
            ))}
          </ul>
        </div>
        <p className="oi-workspace-card-note">{t("intelligence.workspace.directoryScope")}</p>
        <Link
          className="oi-card-link"
          to={{ pathname: "/intelligence/", search: viewParams.toString() }}
        >
          {t("intelligence.workspace.browseRepositories")}
          <WorkspaceIcon name="arrow" />
        </Link>
      </Card>
      <Card className="oi-workspace-card oi-connected-card">
        <header className="oi-workspace-card-heading">
          <div>
            <p className="site-eyebrow">{t("intelligence.workspace.connectedEyebrow")}</p>
            <h2>{t("intelligence.workspace.connectedTitle")}</h2>
          </div>
          <WorkspaceIcon name="graph" />
        </header>
        <ul className="oi-connected-repositories">
          {model.repositories.map((repository, index) => {
            const destination = repositoryIntelligenceHref(
              repository,
              "intelligence",
              undefined,
              new URLSearchParams(search),
            );
            return (
              <li key={repository.name}>
                <span
                  className={`oi-repository-avatar oi-repository-avatar-${index}`}
                  aria-hidden="true"
                >
                  {repository.title.slice(0, 1).toUpperCase()}
                </span>
                <div>
                  {destination ? (
                    <a href={destination}>{repository.title}</a>
                  ) : (
                    <strong>{repository.title}</strong>
                  )}
                  <span>{repository.name}</span>
                </div>
                <span className="oi-evidence-dot" data-evidence={repository.evidenceState}>
                  {t(`intelligence.evidence.${repository.evidenceState}`)}
                </span>
              </li>
            );
          })}
        </ul>
        {!model.repositories.length ? (
          <p className="oi-muted">{t("intelligence.visual.noCore")}</p>
        ) : null}
        <p className="oi-workspace-card-note">{t("intelligence.workspace.connectedScope")}</p>
        <Link
          className="oi-card-link"
          to={{ pathname: "/intelligence/", search: graphParams.toString() }}
        >
          {t("intelligence.workspace.exploreGraph")}
          <WorkspaceIcon name="arrow" />
        </Link>
      </Card>
    </div>
  );
}

export function IntelligenceDashboardAside({ search }: { readonly search: string }) {
  const { t, formatNumber } = useI18n();
  const states = overviewChartModel(intelligenceData).evidence.filter((row) => row.count > 0);
  return (
    <aside className="oi-dashboard-aside" aria-label={t("intelligence.workspace.snapshotSummary")}>
      <Card className="oi-workspace-card oi-next-card">
        <header className="oi-workspace-card-heading">
          <WorkspaceIcon name="spark" />
          <h2>{t("intelligence.workspace.nextTitle")}</h2>
        </header>
        <p>{t("intelligence.workspace.nextDescription")}</p>
        <ol className="oi-next-steps">
          {(["work", "roadmap", "decisions"] as const).map((key, index) => (
            <li key={key}>
              <span>{index + 1}</span>
              <div>
                <Link
                  to={{ pathname: key === "work" ? "/intelligence/work/" : `/${key}/`, search }}
                >
                  {t(`intelligence.workspace.next.${key}.title`)}
                </Link>
                <p>{t(`intelligence.workspace.next.${key}.description`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>
      <Card className="oi-workspace-card">
        <header className="oi-workspace-card-heading">
          <WorkspaceIcon name="health" />
          <h2>{t("intelligence.workspace.evidenceTitle")}</h2>
        </header>
        <ul className="oi-workspace-legend">
          {states.map((row) => (
            <li key={row.state} data-evidence={row.state}>
              <i aria-hidden="true" />
              <span>{t(`intelligence.evidence.${row.state}`)}</span>
              <strong>{formatNumber(row.count)}</strong>
            </li>
          ))}
        </ul>
        <p className="oi-workspace-card-note">{t("intelligence.workspace.evidenceScope")}</p>
      </Card>
      <Card className="oi-workspace-card oi-snapshot-card">
        <header className="oi-workspace-card-heading">
          <WorkspaceIcon name="source" />
          <h2>{t("intelligence.workspace.snapshotTitle")}</h2>
        </header>
        {intelligenceData.asOf ? (
          <time dateTime={intelligenceData.asOf}>{snapshotLabel(intelligenceData.asOf)}</time>
        ) : (
          <p>{t("intelligence.workspace.noSnapshot")}</p>
        )}
        <p className="oi-workspace-card-note">{t("intelligence.workspace.snapshotDescription")}</p>
        <Link
          className="oi-card-link"
          to={{
            pathname: "/intelligence/",
            search: new URLSearchParams({
              ...Object.fromEntries(new URLSearchParams(search)),
              tab: "sources",
            }).toString(),
          }}
        >
          {t("intelligence.workspace.inspectSources")}
          <WorkspaceIcon name="arrow" />
        </Link>
      </Card>
      <div className="oi-workspace-quote">
        <span aria-hidden="true">“</span>
        <p>{t("intelligence.workspace.quote")}</p>
        <small>— Ego Hygiene</small>
      </div>
    </aside>
  );
}
