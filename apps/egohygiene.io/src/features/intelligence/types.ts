/** Website presentation inputs, projected from an admitted owner fleet artifact. */
export type IntelligenceState =
  | "available"
  | "partial"
  | "stale"
  | "unavailable"
  | "incompatible"
  | "error";
export type EvidenceState =
  | "current"
  | "stale"
  | "unknown"
  | "partial"
  | "unavailable"
  | "error"
  | "not_applicable";

export interface IntelligenceClaim {
  readonly domain: string;
  readonly collection: string;
  readonly freshness: string;
  readonly reason: string;
  readonly observedAt: string | null;
}

export interface IntelligenceItem {
  readonly id: string;
  readonly title: string;
  readonly state: string;
  readonly assertion: string;
  readonly freshness: string;
  readonly url: string | null;
}

/** Consumer-owned publication destinations; not a repository identity registry. */
export interface IntelligencePublication {
  readonly state: "available" | "unavailable" | "incompatible";
  readonly baseUrl: string | null;
  readonly routes: Readonly<Record<string, string>>;
  readonly sourceCommit: string | null;
  readonly generatorCommit: string | null;
  readonly observedAt: string | null;
  readonly configurationUrl: string | null;
  readonly evidenceUrl: string | null;
  readonly cnameUrl: string | null;
  readonly sourceMatchesSnapshot: boolean;
}

export interface IntelligenceRepository {
  readonly name: string;
  readonly publication?: IntelligencePublication;
  readonly title: string;
  readonly sourceUrl: string;
  readonly commitUrl: string;
  readonly representedCommit: string;
  readonly snapshotId: string;
  readonly snapshotDigest: string;
  readonly observedAt: string;
  readonly evidenceState: EvidenceState;
  readonly coverage: readonly IntelligenceClaim[];
  readonly now: {
    readonly state: "available" | "unavailable";
    readonly currentFocus: readonly IntelligenceItem[];
    readonly blockers: readonly IntelligenceItem[];
    readonly nextReady: readonly IntelligenceItem[];
  };
}

export interface IntelligenceModule {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly issueUrl: string;
  readonly implemented: boolean;
}

export interface IntelligenceData {
  /** Standalone organization strategy; never a Core/Fleet collection domain. */
  readonly organizationRoadmap?: import("./organization-roadmap-types").OrganizationRoadmapPresentation;
  readonly directory?: IntelligenceDirectory;
  readonly graph?: {
    readonly nodes: readonly import("./graph/types").GraphNode[];
    readonly edges: readonly import("./graph/types").GraphEdge[];
    readonly truncated: boolean;
    readonly publicationRoutes?: readonly string[];
  };
  readonly endpoints?: Readonly<Record<string, import("./endpoints/types").EndpointData>>;
  readonly state: IntelligenceState;
  readonly code:
    | "NOT_CONFIGURED"
    | "REVIEW_BINDING_REQUIRED"
    | "INPUT_UNAVAILABLE"
    | "INPUT_INVALID"
    | "INPUT_INCOMPATIBLE"
    | "PUBLIC_REQUIRED"
    | "READY"
    | "STALE"
    | "PARTIAL";
  readonly asOf: string | null;
  readonly snapshotId: string | null;
  readonly artifactSha256: string | null;
  readonly observationWindow: { readonly earliest: string; readonly latest: string } | null;
  readonly repositories: readonly IntelligenceRepository[];
  readonly modules: readonly IntelligenceModule[];
  readonly provenance: {
    readonly schema: string;
    readonly contractVersion: string;
    readonly observatoryRevision: string;
    readonly schemaSha256: string;
    readonly registryRevision: string;
    readonly registrySha256: string;
    readonly registryUrl: string;
  };
}

/** Reviewed navigation input. These rows are never normalized Core evidence. */
export interface DirectorySourceReference {
  readonly repository: string;
  readonly revision: string;
  readonly path: string;
  readonly sha256: string;
  readonly observed_at: string;
}
export interface RepositoryDirectoryEntry {
  readonly repository: string;
  readonly repository_id: number;
  readonly repository_url: string;
  readonly source_observation: {
    readonly revision: string;
    readonly observed_at: string;
    readonly state:
      | "pages-composition-source-declared"
      | "artifact-or-preview-source-declared"
      | "not-declared-in-inspected-source";
  };
  readonly dashboard: {
    readonly url: string | null;
    readonly link_state: "publication-recorded" | "source-declared" | "unknown";
    readonly availability?: {
      readonly state: "reachable" | "unavailable" | "unchecked";
      readonly status_code: number | null;
      readonly observed_at: string | null;
      readonly evidence: DirectorySourceReference | null;
    };
    readonly publication: {
      readonly state: "recorded" | "unknown";
      readonly observed_at: string | null;
      readonly source_revision: string | null;
      readonly run_url: string | null;
      readonly run_attempt: number | null;
      readonly evidence: DirectorySourceReference | null;
    };
  };
}
export interface IntelligenceDirectory {
  readonly state: "admitted" | "unavailable";
  readonly source: {
    readonly repository: "egohygiene/.github";
    readonly revision: string;
    readonly path: string;
    readonly sha256: string;
    readonly schemaSha256: string;
    readonly validatorSha256: string;
  } | null;
  readonly catalog: DirectorySourceReference | null;
  readonly sourceInventory: DirectorySourceReference | null;
  readonly entries: readonly RepositoryDirectoryEntry[];
}
