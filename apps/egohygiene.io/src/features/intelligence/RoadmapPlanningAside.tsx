import { useI18n } from "@egohygiene/i18n";
import { Card } from "@egohygiene/ui";
import { Link } from "react-router-dom";
import { WorkspaceIcon } from "./export/IntelligenceShell";
import { organizationRoadmapData } from "./OrganizationRoadmap";
import type { OrganizationRoadmapPresentation } from "./organization-roadmap-types";
import "./roadmap-planning.css";

export function RoadmapPlanningAside({
  model = organizationRoadmapData(),
  search,
}: {
  readonly model?: OrganizationRoadmapPresentation;
  readonly search: string;
}) {
  const { t, formatNumber } = useI18n();
  const counts = [...new Set(model.initiatives.map((item) => item.state))].sort().map((state) => ({
    state,
    count: model.initiatives.filter((item) => item.state === state).length,
  }));
  const milestones = model.initiatives
    .filter((item) => ["now", "next"].includes(item.horizon))
    .slice(0, 3);
  const focus = [
    { key: "foundations", path: "/dependencies/" },
    { key: "ecosystem", path: "/intelligence/work/" },
    { key: "experiences", path: "/roadmap/" },
    { key: "improve", path: "/health/" },
  ] as const;
  return (
    <aside
      className="oi-dashboard-aside oi-planning-aside"
      aria-label={t("intelligence.roadmapBoard.planningSummary")}
    >
      <Card className="oi-workspace-card oi-roadmap-focus">
        <header className="oi-workspace-card-heading">
          <WorkspaceIcon name="spark" />
          <h2>{t("intelligence.roadmapBoard.focusTitle")}</h2>
        </header>
        <p className="oi-planning-caption">{t("intelligence.roadmapBoard.focusDescription")}</p>
        <ol className="oi-next-steps oi-focus-list">
          {focus.map((item, index) => (
            <li className="oi-focus-row" key={item.key}>
              <span className="oi-focus-number">{index + 1}</span>
              <div>
                <Link className="oi-focus-link" to={{ pathname: item.path, search }}>
                  {t(`intelligence.roadmapBoard.focus.${item.key}.title`)}
                </Link>
                <p className="oi-focus-description">
                  {t(`intelligence.roadmapBoard.focus.${item.key}.description`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="oi-planning-footnote">
          {t("intelligence.organizationRoadmap.focusBoundary")}
        </p>
      </Card>
      <Card className="oi-workspace-card oi-roadmap-status">
        <header className="oi-workspace-card-heading">
          <WorkspaceIcon name="health" />
          <h2>{t("intelligence.roadmapBoard.statusTitle")}</h2>
        </header>
        {counts.length ? (
          <>
            <div className="oi-roadmap-state-strip" aria-hidden="true">
              {counts.map((row) => (
                <span
                  key={row.state}
                  data-roadmap-state={row.state}
                  style={{ flexGrow: row.count }}
                />
              ))}
            </div>
            <ul className="oi-roadmap-status-list">
              {counts.map((row) => (
                <li key={row.state} data-roadmap-state={row.state}>
                  <i aria-hidden="true" />
                  <span>{t(`intelligence.organizationRoadmap.states.${row.state}`)}</span>
                  <strong>{formatNumber(row.count)}</strong>
                </li>
              ))}
            </ul>
            <p className="oi-planning-footnote">
              {t("intelligence.organizationRoadmap.statusScope", {
                count: model.initiatives.length,
              })}
            </p>
          </>
        ) : (
          <p>{t("intelligence.organizationRoadmap.statusUnknown")}</p>
        )}
      </Card>
      <Card className="oi-workspace-card oi-roadmap-milestones">
        <header className="oi-workspace-card-heading">
          <WorkspaceIcon name="roadmap" />
          <h2>{t("intelligence.organizationRoadmap.goalsTitle")}</h2>
        </header>
        <ul className="oi-roadmap-milestone-list">
          {milestones.map((item) => (
            <li key={item.id} data-roadmap-state={item.state}>
              <span className="oi-milestone-mark" aria-hidden="true">
                ○
              </span>
              <div>
                <Link
                  to={{
                    pathname: "/roadmap/",
                    search,
                    hash: `#organization-initiative-${item.id}`,
                  }}
                >
                  {item.title}
                </Link>
                <p>
                  {item.id} · {t(`intelligence.organizationRoadmap.horizons.${item.horizon}`)} ·{" "}
                  {t(`intelligence.organizationRoadmap.states.${item.state}`)}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="oi-planning-footnote">
          {t("intelligence.organizationRoadmap.goalsBoundary")}
        </p>
        <Link className="oi-card-link" to={{ pathname: "/roadmap/", search }}>
          {t("intelligence.roadmapBoard.viewAll")}
          <WorkspaceIcon name="arrow" />
        </Link>
      </Card>
      <Card className="oi-workspace-card oi-planning-quote">
        <span className="oi-planning-quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote>
          <p>{t("intelligence.workspace.quote")}</p>
          <footer>— Ego Hygiene</footer>
        </blockquote>
      </Card>
    </aside>
  );
}
