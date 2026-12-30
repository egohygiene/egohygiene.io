import assert from "node:assert/strict";
import * as api from "@egohygiene/design-tokens";
import { tokens } from "@egohygiene/design-tokens/generated";

assert.deepEqual(Object.keys(api), ["tokens"]);
assert.equal(api.tokens, tokens);
assert.equal(tokens.color.accentStrong, "#7b2cbf");
await assert.rejects(import("@egohygiene/design-tokens/dist/index.js"), {
  code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
});
