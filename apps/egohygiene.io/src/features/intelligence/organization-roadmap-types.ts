/** Public presentation projected only after native organization-roadmap validation. */
export interface OrganizationRoadmapSource {
  readonly id: string;
  readonly repository: string;
  readonly revision: string | null;
  readonly url: string | null;
  readonly observedAt: string | null;
  readonly assertion: string;
  readonly freshness: string;
}

export interface OrganizationRoadmapReference {
  readonly id: string;
  readonly repository: string;
  readonly title: string;
  readonly kind: string;
  readonly state: string;
  readonly assertion: string;
  readonly freshness: string;
  readonly url: string | null;
}

export interface OrganizationRoadmapNode {
  readonly id: string;
  readonly repository: string;
  readonly key: string;
  readonly resolution: string;
  readonly expectedSources: readonly OrganizationRoadmapSource[];
  readonly observation: {
    readonly snapshotId: string;
    readonly entity: OrganizationRoadmapReference | null;
    readonly outcome: string | null;
    readonly criteria: readonly { readonly text: string; readonly complete: boolean }[];
    readonly issueReferences: readonly string[];
    readonly sources: readonly OrganizationRoadmapSource[];
    readonly evidence: readonly OrganizationRoadmapReference[];
    readonly truncated: boolean;
  } | null;
}

export interface OrganizationRoadmapInitiative {
  readonly id: string;
  readonly title: string;
  readonly outcome: string;
  readonly state: string;
  readonly horizon: string;
  readonly assertion: string;
  readonly freshness: string;
  /** Source declaration only; this does not authenticate a human account. */
  readonly review: "not_recorded" | "source_declared";
  readonly repositoryNodeIds: readonly string[];
  readonly sourceUrl: string;
}

export interface OrganizationRoadmapPresentation {
  readonly state: "available" | "partial" | "unavailable" | "incompatible" | "error";
  readonly code:
    | "READY"
    | "PARTIAL"
    | "NOT_CONFIGURED"
    | "INPUT_UNAVAILABLE"
    | "INPUT_INCOMPATIBLE";
  readonly snapshotId: string | null;
  readonly inputSha256: string | null;
  readonly asOf: string | null;
  readonly contractVersion: string | null;
  readonly ownerRevision: string | null;
  readonly ownerStatus: string | null;
  readonly approval: null;
  readonly strategy: {
    readonly sourceUrl: string;
    readonly repository: string;
    readonly revision: string;
    readonly updatedAt: string;
    readonly state: string;
  } | null;
  readonly initiatives: readonly OrganizationRoadmapInitiative[];
  readonly nodes: readonly OrganizationRoadmapNode[];
  readonly relationships: readonly {
    readonly id: string;
    readonly type: string;
    readonly source: string;
    readonly target: string;
    readonly direction: string;
    readonly assertion: string;
    readonly freshness: string;
  }[];
  readonly conditionalParallelLayers: readonly (readonly string[])[];
  readonly executionEligibility: "not_assessed";
  readonly unresolvedReviewIds: readonly string[];
  readonly driftCount: number;
}

export const unavailableOrganizationRoadmap: OrganizationRoadmapPresentation = Object.freeze({
  state: "unavailable",
  code: "NOT_CONFIGURED",
  snapshotId: null,
  inputSha256: null,
  asOf: null,
  contractVersion: null,
  ownerRevision: null,
  ownerStatus: null,
  approval: null,
  strategy: null,
  initiatives: [],
  nodes: [],
  relationships: [],
  conditionalParallelLayers: [],
  executionEligibility: "not_assessed",
  unresolvedReviewIds: [],
  driftCount: 0,
});
