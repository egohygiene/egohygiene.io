import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import {
  loadOrganizationIdentity,
  organizationIdentityHead,
} from "../../scripts/intelligence-identity.mts";

const root = new URL("../../", import.meta.url);
const read = (path) => readFile(new URL(path, root));
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");

test("the approved organization pack resolves at root and nested Pages bases before JavaScript", async () => {
  for (const base_path of ["/", "/.github/", "/organization/insights/"]) {
    const pack = await loadOrganizationIdentity(read, { base_path });
    const files = new Map(pack.files.map((file) => [file.path, file.content]));
    assert.equal(files.size, 8);
    const head = organizationIdentityHead(pack);
    assert.match(head, /rel="apple-touch-icon"/);
    assert.match(head, /rel="manifest"/);
    const manifest = JSON.parse(files.get(pack.manifest.slice(base_path.length)));
    assert.equal(manifest.start_url, `${base_path}intelligence/`);
    assert.equal(manifest.scope, base_path);
    assert.equal(manifest.display, "browser");
    for (const route of ["intelligence/", "audits/", "intelligence/work/"]) {
      const page = `https://egohygiene.github.io${base_path}${route}`;
      for (const href of [...head.matchAll(/href="([^"]+)"/g)].map((match) => match[1])) {
        const url = new URL(href, page);
        assert.equal(url.origin, "https://egohygiene.github.io");
        assert.ok(files.has(url.pathname.slice(base_path.length)), `missing resource for ${page}`);
      }
    }
    for (const icon of manifest.icons) {
      assert.equal(icon.purpose, "any");
      assert.ok(files.has(icon.src.slice(base_path.length)));
    }
    for (const [path, content] of files) assert.ok(path.includes(digest(content)));
  }
});

test("changed source, derivative or duplicated export cannot silently replace the organization mark", async () => {
  for (const changed of [
    "assets/identity/source/egohygiene.png",
    "apps/egohygiene.io/public/favicon.png",
  ]) {
    await assert.rejects(
      loadOrganizationIdentity(
        async (path) => (path === changed ? Buffer.from("replacement") : read(path)),
        { base_path: "/.github/" },
      ),
      /identity pack is incompatible/,
    );
  }
  await assert.rejects(
    loadOrganizationIdentity(
      async (path) => {
        const bytes = await read(path);
        if (path !== "assets/identity/exports.json") return bytes;
        const value = JSON.parse(bytes);
        value.files[0] = value.files[1];
        return Buffer.from(JSON.stringify(value));
      },
      { base_path: "/.github/" },
    ),
    /identity pack is incompatible/,
  );
});

test("website, docs and playground retain the same complete approved browser pack", async () => {
  const exports = JSON.parse(await read("assets/identity/exports.json"));
  for (const app of ["egohygiene.io", "docs", "playground"]) {
    for (const file of exports.files)
      assert.equal(
        digest(await read(`apps/${app}/public/${file.path}`)),
        file.sha256,
        `${app}/${file.path}`,
      );
    const head = await read(`apps/${app}/index.html`);
    assert.match(head.toString(), /%BASE_URL%favicon\.ico/);
    assert.match(head.toString(), /%BASE_URL%icons\/apple-touch-icon\.png/);
    assert.match(head.toString(), /%BASE_URL%site\.webmanifest/);
    const manifest = JSON.parse(await read(`apps/${app}/public/site.webmanifest`));
    for (const icon of manifest.icons) {
      assert.equal(icon.purpose, "any");
      assert.ok(exports.files.some((file) => `./${file.path}` === icon.src));
    }
  }
});
