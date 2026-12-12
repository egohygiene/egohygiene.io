import { createHash } from "node:crypto";

interface Target {
  readonly base_path: string;
}
export interface IdentityAsset {
  readonly path: string;
  readonly content: Uint8Array;
}
export interface OrganizationIdentity {
  readonly files: readonly IdentityAsset[];
  readonly favicon: string;
  readonly png: string;
  readonly touch: string;
  readonly manifest: string;
}
type ReadAsset = (path: string) => Promise<Uint8Array>;
const digest = (content: Uint8Array): string => createHash("sha256").update(content).digest("hex");
const json = (content: Uint8Array): Record<string, unknown> =>
  JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(content));
const bytes = (value: unknown): Uint8Array => Buffer.from(`${JSON.stringify(value, null, 2)}\n`);
const requirePack: (condition: unknown) => asserts condition = (condition) => {
  if (!condition) throw new Error("Organization browser identity pack is incompatible");
};
const escapeHtml = (value: string): string =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!,
  );

/** Consume the existing reviewed website pack. Normal builds never redraw or
 * fetch a logo. All exported resources are included in the sealed inventory. */
export async function loadOrganizationIdentity(
  read: ReadAsset,
  target: Target,
): Promise<OrganizationIdentity> {
  const exports = json(await read("assets/identity/exports.json"));
  const provenance = json(await read("assets/identity/source/provenance.json"));
  const source = await read("assets/identity/source/egohygiene.png");
  requirePack(
    exports["sourceSha256"] === digest(source) &&
      (provenance["source"] as Record<string, unknown>)?.["sha256"] === digest(source) &&
      Array.isArray(exports["files"]),
  );
  const expected = [
    ["favicon.ico", "favicon", "image/x-icon", "16x16 32x32 48x48"],
    ["favicon.png", "favicon", "image/png", "32x32"],
    ["icons/apple-touch-icon.png", "apple-touch-icon", "image/png", "180x180"],
    ["icons/icon-192x192.png", "icon-192x192", "image/png", "192x192"],
    ["icons/icon-512x512.png", "icon-512x512", "image/png", "512x512"],
  ] as const;
  requirePack(exports["files"].length === expected.length);
  const files: IdentityAsset[] = [];
  const selected = new Map<string, string>();
  for (const [path, stem, type, sizes] of expected) {
    const rows = (exports["files"] as Record<string, unknown>[]).filter(
      (row) => row["path"] === path,
    );
    requirePack(rows.length === 1);
    const row = rows[0]!;
    requirePack(
      row["type"] === type &&
        row["sizes"] === sizes &&
        typeof row["sha256"] === "string" &&
        /^[a-f0-9]{64}$/.test(row["sha256"]),
    );
    const content = await read(`apps/egohygiene.io/public/${path}`);
    requirePack(digest(content) === row["sha256"]);
    const output = `assets/identity/${stem}-${row["sha256"]}.${path.endsWith(".ico") ? "ico" : "png"}`;
    files.push({ path: output, content });
    selected.set(path, output);
  }
  files.push({ path: `assets/identity/organization-mark-${digest(source)}.png`, content: source });
  const notice = await read("assets/identity/NOTICE.txt");
  files.push({ path: `assets/identity/notice-${digest(notice)}.txt`, content: notice });
  const mounted = (path: string) => `${target.base_path}${path}`;
  const manifest = bytes({
    name: "Ego Hygiene · Organization Intelligence",
    short_name: "Ego Hygiene",
    id: mounted("intelligence/"),
    start_url: mounted("intelligence/"),
    scope: target.base_path,
    display: "browser",
    background_color: "#120d1f",
    theme_color: "#120d1f",
    icons: ["192x192", "512x512"].map((size) => ({
      src: mounted(selected.get(`icons/icon-${size}.png`)!),
      sizes: size,
      type: "image/png",
      purpose: "any",
    })),
  });
  const manifestPath = `assets/identity/site-${digest(manifest)}.webmanifest`;
  files.push({ path: manifestPath, content: manifest });
  return {
    files,
    favicon: mounted(selected.get("favicon.ico")!),
    png: mounted(selected.get("favicon.png")!),
    touch: mounted(selected.get("icons/apple-touch-icon.png")!),
    manifest: mounted(manifestPath),
  };
}

export function organizationIdentityHead(identity: OrganizationIdentity): string {
  return (
    `<link rel="icon" href="${escapeHtml(identity.favicon)}" sizes="16x16 32x32 48x48">` +
    `<link rel="icon" href="${escapeHtml(identity.png)}" type="image/png" sizes="32x32">` +
    `<link rel="apple-touch-icon" href="${escapeHtml(identity.touch)}" sizes="180x180">` +
    `<link rel="manifest" href="${escapeHtml(identity.manifest)}">`
  );
}
