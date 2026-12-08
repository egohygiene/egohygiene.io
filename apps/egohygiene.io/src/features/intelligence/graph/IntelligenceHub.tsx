import { useI18n } from "@egohygiene/i18n";
import { intelligenceData } from "../data";
import { IntelligenceGraph } from "./IntelligenceGraph";

/** The visual map starts open; its detailed directories remain native disclosures. */
export function IntelligenceHub() {
  const { t } = useI18n();
  const graph = intelligenceData.graph;
  return (
    <section className="oi-section" id="intelligence-map" aria-labelledby="intelligence-map-title">
      <details className="oi-map-disclosure" open>
        <summary>
          <span>
            <span className="site-eyebrow">{t("intelligence.map.kicker")}</span>
            <span className="oi-map-title" id="intelligence-map-title">
              {t("intelligence.map.heading")}
            </span>
            <span className="oi-muted">{t("intelligence.map.description")}</span>
          </span>
        </summary>
        <div className="oi-map-content">
          {graph ? (
            <>
              <IntelligenceGraph
                compact
                nodes={graph.nodes}
                edges={graph.edges}
                publicationRoutes={graph.publicationRoutes ?? []}
              />
              {graph.truncated ? (
                <p className="oi-state-note">{t("intelligence.map.bounded")}</p>
              ) : null}
            </>
          ) : (
            <p className="oi-state-note">{t("intelligence.map.unavailable")}</p>
          )}
        </div>
      </details>
    </section>
  );
}
