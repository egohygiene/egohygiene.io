import { useI18n } from "@egohygiene/i18n";
import { Card } from "@egohygiene/ui";
import { type CSSProperties, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useBrowserSnapshot } from "../../hooks/useBrowserSnapshot";
import { WorkspaceIcon } from "./export/IntelligenceShell";
import "./roadmap-timeline.css";

export interface RoadmapTimelineStage {
  readonly id: string;
  readonly title: string;
  readonly state: string;
  readonly description?: string;
  readonly sourceUrl: string;
}

export interface RoadmapTimelineGroup {
  readonly repository: string;
  readonly title: string;
  readonly description?: string;
  readonly sourceUrl: string;
  readonly stages: readonly RoadmapTimelineStage[];
  readonly sourceDate?: string;
  readonly sourceNote?: string;
  readonly originalStageCount?: number;
}

const states = [
  "planned",
  "ready",
  "active",
  "blocked",
  "complete",
  "deferred",
  "cancelled",
  "unknown",
] as const;

function stageId(group: RoadmapTimelineGroup, stage: RoadmapTimelineStage) {
  return `oi-roadmap-${group.repository}-${stage.id}`.replace(/[^a-zA-Z0-9_-]/g, "-");
}

function StageContent({
  group,
  stage,
  headingId,
}: {
  readonly group: RoadmapTimelineGroup;
  readonly stage: RoadmapTimelineStage;
  readonly headingId: string;
}) {
  const { t, formatNumber } = useI18n();
  return (
    <div className="oi-roadmap-detail-content">
      <header>
        <div>
          <p className="site-eyebrow">{group.repository}</p>
          <h3 id={headingId}>{stage.title}</h3>
        </div>
        <span className="oi-roadmap-state" data-state={stage.state}>
          {t(`intelligence.timeline.states.${stage.state}`)}
        </span>
      </header>
      {stage.description ? <p>{stage.description}</p> : null}
      <a className="oi-roadmap-source-link" href={stage.sourceUrl}>
        {t("intelligence.timeline.openSource")} <WorkspaceIcon name="arrow" />
      </a>
      {group.sourceDate || group.sourceNote || group.originalStageCount ? (
        <details className="oi-roadmap-source-details">
          <summary>{t("intelligence.timeline.sourceDetails")}</summary>
          {group.sourceDate ? (
            <p>
              {t("intelligence.timeline.sourceDate")}{" "}
              <time dateTime={group.sourceDate}>{group.sourceDate.slice(0, 10)}</time>
            </p>
          ) : null}
          {group.sourceNote ? <p>{group.sourceNote}</p> : null}
          {group.originalStageCount && group.originalStageCount > group.stages.length ? (
            <p>
              {t("intelligence.timeline.excerpt", {
                shown: formatNumber(group.stages.length),
                total: formatNumber(group.originalStageCount),
              })}
            </p>
          ) : null}
        </details>
      ) : null}
    </div>
  );
}

/** Source phase order, without inferred dates, durations or provider execution state. */
export function RoadmapTimeline({
  groups,
  search,
  ready: suppliedReady,
}: {
  readonly groups: readonly RoadmapTimelineGroup[];
  readonly search: string;
  readonly ready?: boolean;
}) {
  const { t, formatNumber } = useI18n();
  const browserReady = useBrowserSnapshot();
  const ready = suppliedReady ?? browserReady;
  const [, setSearchParams] = useSearchParams();
  const [selection, setSelection] = useState<string | null>(null);
  const params = new URLSearchParams(search);
  const requested = ready ? params.get("roadmap_state") : null;
  const state = states.some((item) => item === requested) ? requested : "all";
  const matches = (stage: RoadmapTimelineStage) => state === "all" || stage.state === state;
  const visibleGroups = groups.filter((group) => group.stages.some(matches));
  const phaseCount = Math.max(1, ...groups.map((group) => group.stages.length));
  const phases = Array.from({ length: phaseCount }, (_, index) => index + 1);
  const visibleCount = visibleGroups.reduce(
    (count, group) => count + group.stages.filter(matches).length,
    0,
  );
  const availableStates = states.filter((item) =>
    groups.some((group) => group.stages.some((stage) => stage.state === item)),
  );
  return (
    <section
      id="intelligence-roadmap"
      className="oi-roadmap-section"
      aria-labelledby="oi-roadmap-heading"
    >
      <Card className="oi-workspace-card oi-roadmap-card">
        <header className="oi-roadmap-heading">
          <div>
            <p className="site-eyebrow">{t("intelligence.timeline.eyebrow")}</p>
            <h2 id="oi-roadmap-heading">{t("intelligence.timeline.title")}</h2>
            <p className="oi-roadmap-caption">{t("intelligence.timeline.caption")}</p>
            <p className="oi-roadmap-scope">{t("intelligence.timeline.scope")}</p>
          </div>
          <label className="oi-roadmap-filter">
            <span>{t("intelligence.timeline.filter")}</span>
            <select
              value={state ?? "all"}
              disabled={!ready}
              onChange={(event) => {
                const next = new URLSearchParams(params);
                if (event.target.value === "all") next.delete("roadmap_state");
                else next.set("roadmap_state", event.target.value);
                setSelection(null);
                setSearchParams(next, { preventScrollReset: true });
              }}
            >
              <option value="all">{t("intelligence.timeline.all")}</option>
              {availableStates.map((item) => (
                <option key={item} value={item}>
                  {t(`intelligence.timeline.states.${item}`)}
                </option>
              ))}
            </select>
          </label>
        </header>
        {visibleGroups.length ? (
          <div className="oi-roadmap-scroll">
            <div
              className="oi-roadmap-canvas"
              style={{ "--roadmap-columns": phaseCount } as CSSProperties}
            >
              <div className="oi-roadmap-axis" aria-hidden="true">
                <span>{t("intelligence.timeline.repository")}</span>
                <ol>
                  {phases.map((number) => (
                    <li key={number}>{t("intelligence.timeline.phase", { number })}</li>
                  ))}
                </ol>
              </div>
              {visibleGroups.map((group) => {
                const paletteIndex = Math.max(0, groups.indexOf(group)) % 8;
                const displayName = group.title
                  .replace(/\s+Roadmap$/i, "")
                  .replace(/^Ego Hygiene \.github$/, ".github");
                const detailId = `oi-roadmap-${group.repository}-detail`.replace(
                  /[^a-zA-Z0-9_-]/g,
                  "-",
                );
                const selected = group.stages.find(
                  (stage) => matches(stage) && stageId(group, stage) === selection,
                );
                return (
                  <article
                    className={`oi-roadmap-row oi-roadmap-tone-${paletteIndex}`}
                    key={group.repository}
                  >
                    <header className="oi-roadmap-repository">
                      <span className="oi-roadmap-avatar" aria-hidden="true">
                        {group.title.slice(0, 1)}
                      </span>
                      <div>
                        <h3>
                          <a href={group.sourceUrl} title={group.title}>
                            {displayName}
                          </a>
                        </h3>
                        {group.description ? (
                          <p title={group.description}>{group.description}</p>
                        ) : null}
                        {group.sourceDate ? (
                          <small className="oi-roadmap-repository-date">
                            <time dateTime={group.sourceDate}>
                              {t("intelligence.timeline.planSnapshot", {
                                date: group.sourceDate.slice(0, 10),
                              })}
                            </time>
                          </small>
                        ) : null}
                      </div>
                    </header>
                    <ol className="oi-roadmap-track">
                      {group.stages.map((stage, index) =>
                        matches(stage) ? (
                          <li key={stage.id} style={{ gridColumn: index + 1 }}>
                            <button
                              className="oi-roadmap-bar"
                              type="button"
                              data-state={stage.state}
                              disabled={!ready}
                              aria-expanded={selection === stageId(group, stage)}
                              aria-controls={detailId}
                              aria-label={`${group.title}: ${stage.title} · ${t(`intelligence.timeline.states.${stage.state}`)}`}
                              title={stage.title}
                              onClick={() =>
                                setSelection(
                                  selection === stageId(group, stage)
                                    ? null
                                    : stageId(group, stage),
                                )
                              }
                            >
                              <span>{stage.title}</span>
                              <small>{t(`intelligence.timeline.states.${stage.state}`)}</small>
                            </button>
                          </li>
                        ) : null,
                      )}
                    </ol>
                    <section
                      className="oi-roadmap-selection"
                      id={detailId}
                      hidden={!selected}
                      aria-labelledby={selected ? `${stageId(group, selected)}-heading` : undefined}
                    >
                      {selected ? (
                        <StageContent
                          group={group}
                          stage={selected}
                          headingId={`${stageId(group, selected)}-heading`}
                        />
                      ) : null}
                    </section>
                    <details className="oi-roadmap-fallback" hidden={ready}>
                      <summary>{t("intelligence.timeline.readDetails")}</summary>
                      {group.stages.map((stage) => (
                        <StageContent
                          key={stage.id}
                          group={group}
                          stage={stage}
                          headingId={`${stageId(group, stage)}-fallback`}
                        />
                      ))}
                    </details>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="oi-roadmap-empty">{t("intelligence.timeline.empty")}</p>
        )}
        <footer className="oi-roadmap-footer">
          <p role="status" aria-live="polite">
            {t("intelligence.timeline.summary", {
              count: formatNumber(visibleCount),
              repositories: formatNumber(visibleGroups.length),
            })}
          </p>
          <span>{t("intelligence.timeline.scrollHint")}</span>
        </footer>
      </Card>
    </section>
  );
}
