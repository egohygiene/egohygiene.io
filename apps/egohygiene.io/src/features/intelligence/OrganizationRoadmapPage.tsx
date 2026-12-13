import { useI18n } from "@egohygiene/i18n";
import { Link, useLocation } from "react-router-dom";
import { useBrowserSnapshot } from "../../hooks/useBrowserSnapshot";
import { RoadmapEndpoint } from "./endpoints/IntentEndpoints";
import { PageMetadata } from "../../components/PageMetadata/PageMetadata";
import { OrganizationRoadmapTimeline } from "./OrganizationRoadmap";
import { RoadmapPlanningAside } from "./RoadmapPlanningAside";

export function OrganizationRoadmapPage() {
  const { t } = useI18n();
  const { search } = useLocation();
  const ready = useBrowserSnapshot();
  const params = new URLSearchParams(ready ? search : "");
  const repositories = params.get("view") === "repositories";
  const organizationSearch = new URLSearchParams(params);
  organizationSearch.delete("view");
  const repositorySearch = new URLSearchParams(params);
  repositorySearch.set("view", "repositories");
  const navigation = (
    <nav className="oi-section-nav" aria-label="Roadmap perspectives">
      <Link
        to={{ pathname: "/roadmap/", search: organizationSearch.toString() }}
        aria-current={!repositories ? "page" : undefined}
      >
        Organization initiatives
      </Link>
      <Link
        to={{
          pathname: "/roadmap/",
          search: repositorySearch.toString(),
          hash: "#repository-roadmaps",
        }}
        aria-current={repositories ? "page" : undefined}
      >
        Repository roadmaps
      </Link>
    </nav>
  );
  if (repositories)
    return (
      <>
        {navigation}
        <div id="repository-roadmaps">
          <RoadmapEndpoint />
        </div>
      </>
    );
  return (
    <article className="oi-page oi-overview">
      <PageMetadata
        title={t("intelligence.organizationRoadmap.pageTitle")}
        description={t("intelligence.organizationRoadmap.caption")}
      />
      <header className="oi-section-heading">
        <div>
          <p className="site-eyebrow">{t("intelligence.organizationRoadmap.eyebrow")}</p>
          <h1>{t("intelligence.organizationRoadmap.pageTitle")}</h1>
        </div>
      </header>
      {navigation}
      <div className="oi-dashboard-layout oi-dashboard-layout-planning">
        <div className="oi-dashboard-main">
          <OrganizationRoadmapTimeline search={search} />
        </div>
        <RoadmapPlanningAside search={search} />
      </div>
      <details id="repository-roadmaps" className="oi-panel">
        <summary>Repository roadmaps</summary>
        <RoadmapEndpoint embedded />
      </details>
    </article>
  );
}
