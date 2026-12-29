import { useI18n } from "@egohygiene/i18n";
import { Card, Cluster, StatusBadge } from "@egohygiene/ui";
import { PageMetadata } from "../components/PageMetadata/PageMetadata";
import { type CSSProperties, useState } from "react";
import { ecosystemMap as map } from "../content/ecosystem-map";
import { useBrowserSnapshot } from "../hooks/useBrowserSnapshot";
import "./ecosystem.css";
import { LocaleLink } from "../i18n/LocaleLink";

export function EcosystemPage() {
  const { t } = useI18n();
  const ready = useBrowserSnapshot();
  const [filter, setFilter] = useState("");
  const [active, setActive] = useState("");
  const products = map.products.filter((item) => !filter || item.category === filter);
  const selected = products.find((item) => item.identifier === active);
  const related = selected
    ? map.products.filter(
        (item) => item.identifier !== selected.identifier && item.category === selected.category,
      )
    : [];
  const nodes = products.map((product, index) => {
    const theta = (2 * Math.PI * index) / products.length - Math.PI / 2;
    return { product, x: 50 + 34 * Math.cos(theta), y: 50 + 36 * Math.sin(theta) };
  });
  return (
    <article className="site-stack ecosystem">
      <PageMetadata
        title={t("pages.ecosystemTitle")}
        description={t("pages.ecosystem.description")}
      />
      <header className="site-prose">
        <h1>{t("pages.ecosystemTitle")}</h1>
        <p>{t("pages.ecosystem.intro")}</p>
      </header>
      {ready && (
        <section className="eco-map" aria-label={t("pages.ecosystem.map.title")}>
          <div className="eco-map__head">
            <strong>{t("pages.ecosystem.map.title")}</strong>
            <label>
              {t("pages.ecosystem.map.filter")}
              <select
                value={filter}
                onChange={(event) => {
                  setActive("");
                  setFilter(event.target.value);
                }}
              >
                <option value="">{t("pages.ecosystem.map.all")}</option>
                {map.categories.map((category) => (
                  <option key={category} value={category}>
                    {t(`pages.ecosystem.categories.${category}`)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="eco-map__body">
            <div className="eco-map__canvas">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {[17, 27, 36].map((radius) => (
                  <ellipse key={radius} cx="50" cy="50" rx={radius * 0.945} ry={radius} />
                ))}
                {nodes.map(({ product, x, y }) => (
                  <line
                    key={product.identifier}
                    x1="50"
                    y1="50"
                    x2={x}
                    y2={y}
                    data-active={product.identifier === active}
                  />
                ))}
              </svg>
              <span className="eco-map__root">{map.root.name}</span>
              {nodes.map(({ product, x, y }) => (
                <button
                  type="button"
                  className="eco-map__node"
                  key={product.identifier}
                  style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}
                  data-kind={product.category}
                  aria-controls="project-summary"
                  aria-pressed={product.identifier === active}
                  onClick={() => setActive(active === product.identifier ? "" : product.identifier)}
                >
                  {product.name}
                </button>
              ))}
            </div>
            <div
              className="eco-map__summary"
              id="project-summary"
              aria-live="polite"
              aria-atomic="true"
            >
              {selected ? (
                <>
                  <span className="site-eyebrow">
                    {t(`pages.ecosystem.categories.${selected.category}`)} ·{" "}
                    {t(`pages.ecosystem.status.${selected.status}`)}
                  </span>
                  <strong>{selected.name}</strong>
                  <p>{selected.description}</p>
                  {related.length > 0 && (
                    <p className="eco-map__related">
                      {t("pages.ecosystem.map.same")} ·{" "}
                      {related.map((item) => item.name).join(", ")}
                    </p>
                  )}
                  <LocaleLink to={selected.path}>
                    {t("pages.ecosystem.map.visit", { name: selected.name })}
                    <span aria-hidden="true"> ↗</span>
                  </LocaleLink>
                </>
              ) : (
                <>
                  <span className="site-eyebrow">{t("pages.ecosystem.map.version")}</span>
                  <strong>{t("pages.ecosystem.map.choose")}</strong>
                  <p>{t("pages.ecosystem.map.hint")}</p>
                </>
              )}
            </div>
          </div>
        </section>
      )}
      <p className="eco-source">{t("pages.ecosystem.map.scope")}</p>
      <div className="site-grid">
        {products.map((product) => (
          <Card key={product.identifier}>
            <Cluster className="site-card-header">
              <h2>
                <LocaleLink to={product.path}>{product.name}</LocaleLink>
              </h2>
              <StatusBadge tone={product.status}>
                {t(`pages.ecosystem.status.${product.status}`)}
              </StatusBadge>
            </Cluster>
            <p>{product.description}</p>
            <dl>
              <div>
                <dt>{t("pages.ecosystem.category")}</dt>
                <dd>{t(`pages.ecosystem.categories.${product.category}`)}</dd>
              </div>
              <div>
                <dt>{t("pages.ecosystem.path")}</dt>
                <dd>{product.path}</dd>
              </div>
            </dl>
            {product.repositoryUrl ? (
              <p>
                <a href={product.repositoryUrl}>
                  {t("pages.ecosystem.repository", { name: product.name })}
                </a>
              </p>
            ) : null}
          </Card>
        ))}
      </div>
    </article>
  );
}
