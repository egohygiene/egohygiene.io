import { useI18n } from "@egohygiene/i18n";
import { Card } from "@egohygiene/ui";
import { Link } from "react-router-dom";
import { WorkspaceIcon } from "./export/IntelligenceShell";
import type { RoadmapTimelineGroup } from "./RoadmapTimeline";
import "./roadmap-planning.css";

const states = [
  "complete",
  "active",
  "ready",
  "planned",
  "blocked",
  "deferred",
  "cancelled",
  "unknown",
] as const;

export function RoadmapPlanningAside({
  groups,
  search,
}: {
  readonly groups: readonly RoadmapTimelineGroup[];
  readonly search: string;
}) {
  const { t, formatNumber } = useI18n();
  const stages = groups.flatMap((group) => group.stages);
  const counts = states.map((state) => ({
    state,
    count: stages.filter((stage) => stage.state === state).length,
  }));
  const milestones = groups
    .flatMap((group) => {
      const stage =
        group.stages.find((item) => ["active", "blocked", "ready"].includes(item.state)) ??
        group.stages.find((item) => item.state === "planned") ??
        group.stages.at(-1);
      return stage ? [{ group, stage }] : [];
    })
    .slice(0, 3);
  const focus = [
    { key: "foundations", path: "/dependencies/" },
    { key: "ecosystem", path: "/intelligence/work/" },
    { key: "experiences", path: "/roadmap/" },
    { key: "improve", path: "/health/" },
  ] as const;
  const roadmapParams = new URLSearchParams(search);
  roadmapParams.set("tab", "overview");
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
      </Card>
      <Card className="oi-workspace-card oi-roadmap-status">
        <header className="oi-workspace-card-heading">
          <WorkspaceIcon name="health" />
          <h2>{t("intelligence.roadmapBoard.statusTitle")}</h2>
        </header>
        <div className="oi-roadmap-state-strip" aria-hidden="true">
          {counts
            .filter((row) => row.count > 0)
            .map((row) => (
              <span
                key={row.state}
                data-roadmap-state={row.state}
                style={{ flexGrow: row.count }}
              />
            ))}
        </div>
        <ul className="oi-roadmap-status-list">
          {counts
            .filter(
              (row) =>
                row.count > 0 ||
                ["complete", "active", "ready", "planned", "blocked"].includes(row.state),
            )
            .map((row) => (
              <li key={row.state} data-roadmap-state={row.state}>
                <i aria-hidden="true" />
                <span>{t(`intelligence.roadmapBoard.states.${row.state}`)}</span>
                <strong>{formatNumber(row.count)}</strong>
              </li>
            ))}
        </ul>
        <p className="oi-planning-footnote">
          {t("intelligence.roadmapBoard.statusScope", { count: stages.length })}
        </p>
      </Card>
      <Card className="oi-workspace-card oi-roadmap-milestones">
        <header className="oi-workspace-card-heading">
          <WorkspaceIcon name="roadmap" />
          <h2>{t("intelligence.roadmapBoard.milestonesTitle")}</h2>
        </header>
        <ul className="oi-roadmap-milestone-list">
          {milestones.map(({ group, stage }) => (
            <li key={`${group.repository}:${stage.id}`} data-roadmap-state={stage.state}>
              <span className="oi-milestone-mark" aria-hidden="true">
                {stage.state === "complete" ? "✓" : "○"}
              </span>
              <div>
                <a href={stage.sourceUrl}>{stage.title}</a>
                <p>
                  {group.repository.replace("egohygiene/", "")} ·{" "}
                  {t(`intelligence.roadmapBoard.states.${stage.state}`)}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="oi-planning-footnote">{t("intelligence.roadmapBoard.milestonesScope")}</p>
        <Link
          className="oi-card-link"
          to={{
            pathname: "/intelligence/",
            search: roadmapParams.toString(),
            hash: "#intelligence-roadmap",
          }}
        >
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
