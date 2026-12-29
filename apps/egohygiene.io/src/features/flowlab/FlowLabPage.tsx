import { useI18n } from "@egohygiene/i18n";
import { lazy, Suspense } from "react";
import { PageMetadata } from "../../components/PageMetadata/PageMetadata";
import { useBrowserSnapshot } from "../../hooks/useBrowserSnapshot";

const Studio = lazy(() => import("./Studio"));

export function FlowLabPage() {
  const { t } = useI18n();
  const ready = useBrowserSnapshot();
  return (
    <article className="site-stack flow">
      <PageMetadata title={t("pages.flow.title")} description={t("pages.flow.description")} />
      <header className="flow-hero">
        <div>
          <strong>{t("pages.flow.eyebrow")}</strong>
          <h1>{t("pages.flow.heading")}</h1>
          <p>{t("pages.flow.intro")}</p>
        </div>
      </header>
      {ready ? (
        <Suspense fallback={<p role="status">{t("pages.flow.mock")}</p>}>
          <Studio />
        </Suspense>
      ) : (
        <p>{t("pages.flow.js")}</p>
      )}
    </article>
  );
}
