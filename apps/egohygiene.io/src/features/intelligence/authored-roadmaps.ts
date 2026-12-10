import sources from "./authored-roadmaps.json";
import type { RoadmapTimelineGroup } from "./RoadmapTimeline";

/** Curated excerpts of immutable, repository-owned plans; independent of Core execution evidence. */
export const authoredRoadmaps: readonly RoadmapTimelineGroup[] = sources.map((group) => {
  const total = "originalTotalStageCount" in group ? group.originalTotalStageCount : undefined;
  return { ...group, ...(typeof total === "number" ? { originalStageCount: total } : {}) };
});
