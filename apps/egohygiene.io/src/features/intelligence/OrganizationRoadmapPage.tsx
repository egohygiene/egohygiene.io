import { useI18n } from "@egohygiene/i18n";
import { useLocation } from "react-router-dom";
import { PageMetadata } from "../../components/PageMetadata/PageMetadata";
import { OrganizationRoadmapTimeline } from "./OrganizationRoadmap";
import { RoadmapPlanningAside } from "./RoadmapPlanningAside";

export function OrganizationRoadmapPage() {
  const { t } = useI18n();
  const { search } = useLocation();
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
      <div className="oi-dashboard-layout oi-dashboard-layout-planning">
        <div className="oi-dashboard-main">
          <OrganizationRoadmapTimeline search={search} />
        </div>
        <RoadmapPlanningAside search={search} />
      </div>
    </article>
  );
}
