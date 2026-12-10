import { useI18n } from "@egohygiene/i18n";
import { type PropsWithChildren, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import organizationMark from "../../../../../../assets/identity/source/egohygiene.png";
import { useBrowserSnapshot } from "../../../hooks/useBrowserSnapshot";
import { currentDashboardTab } from "../dashboard-tabs";
import { intelligenceData } from "../data";
import { AppearanceControl } from "./AppearanceControl";
import "./workspace.css";

export type WorkspaceIconName =
  | "overview"
  | "repositories"
  | "roadmap"
  | "work"
  | "decisions"
  | "health"
  | "graph"
  | "audit"
  | "compare"
  | "source"
  | "search"
  | "arrow"
  | "spark";

const iconPaths: Record<WorkspaceIconName, string> = {
  overview: "M3 10.5 12 3l9 7.5M5 9v12h5v-7h4v7h5V9",
  repositories: "M4 4h7v7H4zM14 4h6v7h-6zM4 14h7v6H4zM14 14h6v6h-6z",
  roadmap: "M5 3v18M5 4h13l-3 4 3 4H5",
  work: "M8 6V3h8v3M3 7h18v13H3zM3 12h18M10 12v3h4v-3",
  decisions: "M8 3h8v4H8zM6 5H4v16h16V5h-2M8 12h8M8 16h5",
  health:
    "M20.5 5.5a5 5 0 0 0-8.5 1 5 5 0 0 0-8.5-1C.5 8.5 3 13 12 20c9-7 11.5-11.5 8.5-14.5ZM4 12h4l2-4 3 8 2-4h5",
  graph: "M8 6h8M6 8v8M8 18h8M18 8v8M8 8l8 8M3 3h5v5H3zM16 3h5v5h-5zM3 16h5v5H3zM16 16h5v5h-5z",
  audit: "M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3ZM8 12l3 3 5-6",
  compare: "M7 3v18M17 3v18M3 7l4-4 4 4M13 17l4 4 4-4",
  source: "M8 3H4v18h16V7l-4-4H8ZM14 3v6h6M8 13h8M8 17h6",
  search: "M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  spark: "m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z",
};

export function WorkspaceIcon({
  name,
  className,
}: {
  readonly name: WorkspaceIconName;
  readonly className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

export function snapshotLabel(value: string | null): string {
  if (!value) return "—";
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const month = months[Number(value.slice(5, 7)) - 1];
  return month
    ? month +
        " " +
        Number(value.slice(8, 10)) +
        ", " +
        value.slice(0, 4) +
        " · " +
        value.slice(11, 16) +
        " UTC"
    : value;
}

const mainLinks: readonly { key: string; path: string; icon: WorkspaceIconName; tab?: string }[] = [
  { key: "overview", path: "/intelligence/", icon: "overview", tab: "overview" },
  { key: "repositories", path: "/intelligence/", icon: "repositories", tab: "repositories" },
  { key: "graph", path: "/intelligence/", icon: "graph", tab: "graph" },
  { key: "roadmap", path: "/roadmap/", icon: "roadmap" },
  { key: "work", path: "/intelligence/work/", icon: "work" },
  { key: "decisions", path: "/decisions/", icon: "decisions" },
  { key: "health", path: "/health/", icon: "health" },
];
const reviewLinks: readonly { key: string; path: string; icon: WorkspaceIconName }[] = [
  { key: "audits", path: "/audits/", icon: "audit" },
  { key: "sanity", path: "/sanity/", icon: "spark" },
  { key: "compare", path: "/intelligence/compare/", icon: "compare" },
];

export function IntelligenceShell({ children }: PropsWithChildren) {
  const { t } = useI18n();
  const ready = useBrowserSnapshot();
  const location = useLocation();
  const navigate = useNavigate();
  const [browserParams] = useSearchParams();
  const params = ready ? browserParams : new URLSearchParams();
  const searchRef = useRef<HTMLInputElement>(null);
  const mobileRef = useRef<HTMLDetailsElement>(null);
  const [query, setQuery] = useState("");
  const currentTab = currentDashboardTab(params, location.hash, ready);
  const overview = location.pathname.replace(/\/$/, "") === "/intelligence";
  const currentModule = intelligenceData.modules.find(
    (module) => module.path.replace(/\/$/, "") === location.pathname.replace(/\/$/, ""),
  );
  const title = overview
    ? t(
        currentTab === "overview"
          ? "intelligence.roadmapBoard.pageTitle"
          : "intelligence.workspace.overviewTitle",
      )
    : (currentModule?.title ?? t("intelligence.title"));
  const mainIds = new Set([
    "intelligence",
    "roadmap",
    "work",
    "decisions",
    "health",
    "audits",
    "sanity",
    "compare",
  ]);
  const more = intelligenceData.modules.filter(
    (module) => module.implemented && !mainIds.has(module.id),
  );

  useEffect(() => {
    setQuery(browserParams.get("q") ?? "");
  }, [browserParams]);

  const navigationKey = location.key;
  useEffect(() => {
    if (navigationKey && mobileRef.current) mobileRef.current.open = false;
  }, [navigationKey]);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        event.key !== "/" ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        (target instanceof HTMLElement &&
          (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)))
      )
        return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  function destination(path: string, tab?: string) {
    const next = new URLSearchParams(params);
    next.delete("tab");
    if (tab) next.set("tab", tab);
    return { pathname: path, search: next.toString() };
  }

  function navigation() {
    return (
      <>
        <p className="oi-nav-label">{t("intelligence.workspace.explore")}</p>
        <nav
          className="oi-workspace-nav"
          aria-label={t("intelligence.workspace.primaryNavigation")}
        >
          {mainLinks.map((item) => {
            const active =
              overview &&
              (currentTab === item.tab ||
                (item.tab === "overview" && ["views", "sources"].includes(currentTab)));
            const content = (
              <>
                <WorkspaceIcon name={item.icon} />
                <span>{t(`intelligence.workspace.nav.${item.key}`)}</span>
              </>
            );
            return item.tab ? (
              <Link
                key={item.key}
                to={destination(item.path, item.tab)}
                className={active ? "oi-sidebar-link is-active" : "oi-sidebar-link"}
                aria-current={active ? "page" : undefined}
              >
                {content}
              </Link>
            ) : (
              <NavLink key={item.key} to={destination(item.path)} className="oi-sidebar-link">
                {content}
              </NavLink>
            );
          })}
        </nav>
        <p className="oi-nav-label">{t("intelligence.workspace.review")}</p>
        <nav className="oi-workspace-nav" aria-label={t("intelligence.workspace.reviewNavigation")}>
          {reviewLinks.map((item) => (
            <NavLink key={item.key} to={destination(item.path)} className="oi-sidebar-link">
              <WorkspaceIcon name={item.icon} />
              <span>{t(`intelligence.workspace.nav.${item.key}`)}</span>
            </NavLink>
          ))}
        </nav>
        <details className="oi-more-navigation">
          <summary>{t("intelligence.workspace.moreViews")}</summary>
          <nav className="oi-workspace-nav" aria-label={t("intelligence.workspace.moreViews")}>
            {more.map((module) => (
              <NavLink key={module.id} to={destination(module.path)} className="oi-sidebar-link">
                <WorkspaceIcon name="source" />
                <span>{module.title}</span>
              </NavLink>
            ))}
          </nav>
        </details>
      </>
    );
  }

  return (
    <div className="oi-shell">
      <a className="oi-skip-link" href="#oi-workspace-main">
        {t("intelligence.workspace.skip")}
      </a>
      <aside className="oi-sidebar">
        <Link className="oi-workspace-brand" to="/intelligence/">
          <img src={organizationMark} width="36" height="36" alt="" />
          <span>
            <strong>Ego Hygiene</strong>
            <small>{t("intelligence.workspace.brandCaption")}</small>
          </span>
        </Link>
        <div className="oi-sidebar-scroll">{navigation()}</div>
        <footer className="oi-sidebar-footer">
          <div className="oi-sidebar-mission">
            <WorkspaceIcon name="spark" />
            <p>{t("intelligence.workspace.mission")}</p>
          </div>
          <a href="https://github.com/egohygiene/.github" className="oi-sidebar-link">
            <WorkspaceIcon name="source" />
            <span>GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>
        </footer>
      </aside>
      <div className="oi-workspace">
        <header className="oi-workspace-header">
          <div className="oi-mobile-brand">
            <img src={organizationMark} width="30" height="30" alt="Ego Hygiene" />
          </div>
          <div className="oi-workspace-heading">
            <p className="oi-workspace-title">{title}</p>
            <p className="oi-workspace-caption">{t("intelligence.workspace.caption")}</p>
          </div>
          <div className="oi-workspace-toolbar">
            <span className="oi-snapshot-pill">
              <i aria-hidden="true" />
              {t("intelligence.workspace.publishedSnapshot")}
            </span>
            <search
              className="oi-workspace-search"
              aria-label={t("intelligence.workspace.searchLabel")}
            >
              <WorkspaceIcon name="search" />
              <input
                ref={searchRef}
                disabled={!ready}
                aria-label={t("intelligence.workspace.searchLabel")}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  event.preventDefault();
                  const next = new URLSearchParams(params);
                  next.delete("repository");
                  next.set("tab", "repositories");
                  next.set("q", query.trim().slice(0, 160));
                  next.set("roster_q", query.trim().slice(0, 160));
                  void navigate({ pathname: "/intelligence/", search: next.toString() });
                }}
                placeholder={t("intelligence.workspace.searchPlaceholder")}
                maxLength={160}
              />
              <span className="oi-search-shortcut">/</span>
            </search>
            <AppearanceControl />
          </div>
          <details className="oi-mobile-navigation" ref={mobileRef}>
            <summary>{t("intelligence.workspace.browseViews")}</summary>
            <div className="oi-mobile-menu">{navigation()}</div>
          </details>
        </header>
        <main id="oi-workspace-main" className="oi-workspace-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="oi-workspace-footer">
          <span>Ego Hygiene</span>
          <span>{t("intelligence.workspace.footer")}</span>
        </footer>
      </div>
    </div>
  );
}
