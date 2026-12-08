import { hasAsciiControl } from "./text.ts";
import type { IntelligencePublication, IntelligenceRepository } from "./types";

/** Publication admission remains with the caller; this only validates a destination and its context. */
export function intelligenceHrefWithContext(
  destination: string,
  entity?: string,
  context?: URLSearchParams,
): string | null {
  const validContext = (value: string) =>
    value.length <= 512 &&
    !hasAsciiControl(value) &&
    !value.includes("\\") &&
    !/%[a-f0-9]{2}/i.test(value);
  try {
    const url = new URL(destination);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash)
      return null;
    for (const key of ["q", "state", "evidence", "entity"] as const) {
      const values = context?.getAll(key) ?? [];
      const value = values[0];
      if (values.length === 1 && value && validContext(value)) url.searchParams.set(key, value);
    }
    if (entity !== undefined) {
      if (!validContext(entity)) return null;
      if (entity) url.searchParams.set("entity", entity);
      else url.searchParams.delete("entity");
    }
    return url.href;
  } catch {
    return null;
  }
}

/** Admitted consumer routes keep only unambiguous common context; native entities take precedence. */
export function repositoryIntelligenceHref(
  repository: Pick<IntelligenceRepository, "publication">,
  surface = "intelligence",
  entity?: string,
  context?: URLSearchParams,
): string | null {
  const publication = repository.publication;
  if (publication?.state !== "available") return null;
  const destination = publication.routes[surface];
  if (!destination) return null;
  return intelligenceHrefWithContext(destination, entity, context);
}

export const unavailablePublication = (
  state: IntelligencePublication["state"] = "unavailable",
): IntelligencePublication => ({
  state,
  baseUrl: null,
  routes: {},
  sourceCommit: null,
  generatorCommit: null,
  observedAt: null,
  configurationUrl: null,
  evidenceUrl: null,
  cnameUrl: null,
  sourceMatchesSnapshot: false,
});
