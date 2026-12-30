import { useI18n } from "@egohygiene/i18n";

import { PageMetadata } from "../components/PageMetadata/PageMetadata";
import { LocaleLink as Link } from "../i18n/LocaleLink";

export function PrivacyPage() {
  const { t } = useI18n();
  return (
    <article className="site-prose">
      <PageMetadata title={t("pages.privacyTitle")} description={t("pages.privacy.description")} />
      <h1>{t("pages.privacyTitle")}</h1>
      <p>{t("pages.privacy.intro")}</p>
      <p>{t("pages.privacy.current")}</p>
      <h2 id="choices">{t("pages.privacy.choices")}</h2>
      <p>{t("pages.privacy.analytics")}</p>
      <p>{t("pages.privacy.preferences")}</p>
      <p>{t("pages.privacy.external")}</p>
      <p>{t("pages.privacy.future")}</p>
      <h2 id="sustainability">{t("pages.privacy.sustainability")}</h2>
      <p>{t("pages.privacy.method")}</p>
      <p>{t("pages.privacy.limits")}</p>
      <p>
        <a href="https://github.com/egohygiene/egohygiene.io/blob/394377e/docs/development/storefront-transfer-185.md">
          {t("pages.privacy.source")}
        </a>
      </p>
      <p>
        <Link to="/intelligence/">{t("pages.privacy.intelligence")}</Link>
      </p>
      <p>
        <Link to="/help">{t("pages.help.moreHelp")}</Link>
      </p>
    </article>
  );
}
