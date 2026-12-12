import { parseStoreCatalog } from "../../packages/schemas/src/store.ts";
import { createCheckoutHandoffFixture } from "../checkout-handoff/fixture.ts";
import { createCatalogLocalizationInputs } from "./inputs.ts";

export {
  CATALOG_LOCALIZATION_FIXTURE,
  createCatalogLocalizationCatalog,
  createCatalogLocalizationInputs,
} from "./inputs.ts";

/** Use only #37's newly owned temporary fixture, never the real catalog or public assets. */
export async function createCatalogLocalizationFixture() {
  const inputs = createCatalogLocalizationInputs();
  const rawCatalog = parseStoreCatalog(inputs.sources, inputs.routes);
  const fixture = await createCheckoutHandoffFixture(inputs);
  return { ...fixture, rawCatalog };
}
