import { tokens } from "@egohygiene/design-tokens";
import type { Tokens } from "@egohygiene/design-tokens/generated";
import "@egohygiene/design-tokens/styles.css";
import { createRoot } from "react-dom/client";

const value: Tokens = tokens;
// @ts-expect-error An untyped export would silently permit a misspelled token.
export type Missing = Tokens["color"]["accnt"];

const main = document.querySelector("main");
if (!main) throw new Error("Missing fixture mount");
createRoot(main).render(
  <output style={{ color: "var(--eh-color-accentStrong)" }}>{value.color.accentStrong}</output>,
);
