import { intelligenceEndpointRoutes } from "../content/intelligence-routes";
import {
  IntelligenceEndpoint,
  IntelligenceAlias,
} from "../features/intelligence/endpoints/IntelligenceEndpoint";
import type { ReactElement } from "react";
import type { RouteObject } from "react-router-dom";

import { fixedPublicRoutes } from "../content/publication";
import {
  IncomprisPage,
  StoreArtistPage,
  StoreCatalogPage,
  StoreCollectionPage,
  StoreDesignPage,
  StoreProductPage,
} from "../features/store";
import { RootLayout } from "../layouts/RootLayout";
import { IntelligencePage } from "../features/intelligence/IntelligencePage";
import { FlowLabPage } from "../features/flowlab/FlowLabPage";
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
const fixedPages: Record<(typeof fixedPublicRoutes)[number]["page"], ReactElement> = {
  intelligence: <IntelligencePage />,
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

export const routes: RouteObject[] = [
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
          element: <IntelligenceEndpoint id={id} />,
        },
        ...aliases.map((alias) => ({
          id: `intelligence-alias:${id}:${alias}`,
          path: alias.slice(1),
          element: <IntelligenceAlias path={path} />,
        })),
      ]),
      ...fixedPublicRoutes.map(
        ({ path, page }): RouteObject => ({
          id: `page:${page}`,
          ...(path === "/" ? { index: true as const } : { path: path.slice(1) }),
          element: fixedPages[page],
        }),
      ),
      { id: "artist", path: "store/incompris/artists/:artistSlug", element: <StoreArtistPage /> },
      ...previewRoutes,
      ...studioRoutes,
      { id: "store-product", path: "store/products/:slug", element: <StoreProductPage /> },
      { id: "store-design", path: "store/designs/:slug", element: <StoreDesignPage /> },
      { id: "store-collection", path: "store/collections/:slug", element: <StoreCollectionPage /> },
      { id: "ecosystem-product", path: ":product", element: <ProductPage /> },
      { id: "not-found", path: "*", element: <NotFoundPage /> },
    ],
  },
];
