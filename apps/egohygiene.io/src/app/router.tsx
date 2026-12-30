import type { ReactElement } from "react";
import { matchRoutes, type RouteObject } from "react-router-dom";
import { intelligenceEndpointRoutes } from "../content/intelligence-routes";

import { fixedPublicRoutes } from "../content/publication";
import { FlowLabPage } from "../features/flowlab/FlowLabPage";
import {
  IncomprisPage,
  StoreArtistPage,
  StoreCatalogPage,
  StoreCollectionPage,
  StoreDesignPage,
  StoreProductPage,
} from "../features/store";
import { RootLayout } from "../layouts/RootLayout";
import { AboutPage } from "../pages/AboutPage";
import { AccessibilityPage } from "../pages/AccessibilityPage";
import { EcosystemPage } from "../pages/EcosystemPage";
import { HelpPage } from "../pages/HelpPage";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { PrivacyPage } from "../pages/PrivacyPage";
import { ProductPage } from "../pages/ProductPage";
import { RouteErrorPage } from "../pages/RouteErrorPage";
import { StoreHelpPage } from "../pages/StoreHelpPage";
import { StorePage } from "../pages/StorePage";
import { TermsPage } from "../pages/TermsPage";

// Only the isolated local preview build includes the provider tryout or its fixtures.
const previewRoutes =
  import.meta.env.VITE_STORE_PREVIEW === "true"
    ? [
        {
          path: "store/preview/fourthwall",
          lazy: async () => {
            const { FourthwallPreviewPage } = await import(
              "../features/fourthwall-preview/FourthwallPreviewPage"
            );
            return { Component: FourthwallPreviewPage };
          },
        },
        {
          path: "store/preview/artists/:artistSlug",
          lazy: async () => {
            const { ArtistPreviewPage } = await import(
              "../features/artist-preview/ArtistPreviewPage"
            );
            return { Component: ArtistPreviewPage };
          },
        },
      ]
    : [];

const studioRoutes: RouteObject[] =
  // biome-ignore lint/suspicious/noUndeclaredEnvVars: DEV is a compile-time Vite constant.
  import.meta.env.DEV && import.meta.env.VITE_STORE_STUDIO === "true"
    ? [
        {
          path: "store/studio",
          HydrateFallback: () => <p role="status">Loading merch studio…</p>,
          lazy: async () => {
            const { MerchStudioPage } = await import("../features/merch-studio/MerchStudioPage");
            return { Component: MerchStudioPage };
          },
        },
      ]
    : [];

// The fixed page paths and their publication metadata are declared together.
// Both adapters consume this route table; importing it never reads a browser global.
type IntelligenceViews = typeof import("../features/intelligence/views");
const loadIntelligence = () => import("../features/intelligence/views");
type FixedPage = (typeof fixedPublicRoutes)[number]["page"];
const fixedPages: Record<Exclude<FixedPage, "intelligence">, ReactElement> = {
  home: <HomePage />,
  about: <AboutPage />,
  flowlab: <FlowLabPage />,
  help: <HelpPage />,
  accessibility: <AccessibilityPage />,
  ecosystem: <EcosystemPage />,
  privacy: <PrivacyPage />,
  terms: <TermsPage />,
  store: <StorePage />,
  storeHelp: <StoreHelpPage />,
  incompris: <IncomprisPage />,
  catalog: <StoreCatalogPage />,
};

export function createRoutes(views?: IntelligenceViews): RouteObject[] {
  function intelligence(render: (module: IntelligenceViews) => ReactElement) {
    if (views) return { element: render(views) };
    return { lazy: async () => ({ element: render(await loadIntelligence()) }) };
  }
  return [
    {
      id: "root",
      path: "/",
      element: <RootLayout />,
      errorElement: <RouteErrorPage />,
      children: [
        ...intelligenceEndpointRoutes.flatMap(({ id, path, aliases }): RouteObject[] => [
          {
            id: `intelligence:${id}`,
            path: path.slice(1),
            ...intelligence(({ IntelligenceEndpoint }) => <IntelligenceEndpoint id={id} />),
          },
          ...aliases.map((alias) => ({
            id: `intelligence-alias:${id}:${alias}`,
            path: alias.slice(1),
            ...intelligence(({ IntelligenceAlias }) => <IntelligenceAlias path={path} />),
          })),
        ]),
        ...fixedPublicRoutes.map(
          ({ path, page }): RouteObject => ({
            id: `page:${page}`,
            ...(path === "/" ? { index: true as const } : { path: path.slice(1) }),
            ...(page === "intelligence"
              ? intelligence(({ IntelligencePage }) => <IntelligencePage />)
              : { element: fixedPages[page] }),
          }),
        ),
        { id: "artist", path: "store/incompris/artists/:artistSlug", element: <StoreArtistPage /> },
        ...previewRoutes,
        ...studioRoutes,
        { id: "store-product", path: "store/products/:slug", element: <StoreProductPage /> },
        { id: "store-design", path: "store/designs/:slug", element: <StoreDesignPage /> },
        {
          id: "store-collection",
          path: "store/collections/:slug",
          element: <StoreCollectionPage />,
        },
        { id: "ecosystem-product", path: ":product", element: <ProductPage /> },
        { id: "not-found", path: "*", element: <NotFoundPage /> },
      ],
    },
  ];
}

export const routes = createRoutes();

// Only a direct Intelligence visit needs the views before hydration. Keep
// matching static content in place while that module and its styles load.
export async function initialRoutes(pathname: string) {
  const match = matchRoutes(routes, pathname)?.at(-1)?.route.id;
  return match === "page:intelligence" ||
    match?.startsWith("intelligence:") ||
    match?.startsWith("intelligence-alias:")
    ? createRoutes(await loadIntelligence())
    : routes;
}
