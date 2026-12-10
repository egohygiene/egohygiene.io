import { Route, Routes } from "react-router-dom";

import { intelligenceEndpointRoutes } from "../../../content/intelligence-routes";
import { IntelligenceEndpoint } from "../endpoints/IntelligenceEndpoint";
import { IntelligencePage } from "../IntelligencePage";
import { IntelligenceShell } from "./IntelligenceShell";

/** The portable entry composes the same features without the product router. */
export function IntelligenceExportRoutes() {
  return (
    <IntelligenceShell>
      <Routes>
        <Route path="/intelligence/" element={<IntelligencePage />} />
        {intelligenceEndpointRoutes.flatMap((route) =>
          [route.path, ...route.aliases].map((path) => (
            <Route key={path} path={path} element={<IntelligenceEndpoint id={route.id} />} />
          )),
        )}
        <Route
          path="*"
          element={
            <main>
              <h1>Intelligence route unavailable</h1>
              <p>Use the exported organization overview.</p>
            </main>
          }
        />
      </Routes>
    </IntelligenceShell>
  );
}
