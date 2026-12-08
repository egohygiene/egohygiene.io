/** Local HTTP qualification of an exact, sealed export. Does not publish or claim live hosting. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstat, mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium, expect } from "@playwright/test";

const { values } = parseArgs({
    options: {
        "export-root": { type: "string" },
        "repository-preview-root": { type: "string" },
        "repository-preview-manifest-sha256": { type: "string" },
    },
});
assert.ok(values["export-root"], "Supply the new sealed export with --export-root");
assert.equal(
    Boolean(values["repository-preview-root"]),
    Boolean(values["repository-preview-manifest-sha256"]),
    "A repository source preview requires both its directory and exact native manifest SHA-256",
);
const repository = fileURLToPath(new URL("../../", import.meta.url));
const root = resolve(values["export-root"]);
const output = join(repository, "test-results/intelligence-overview");
await mkdir(output, { recursive: true });
const manifestRaw = await readFile(join(root, "export-manifest.json"));
const manifest = JSON.parse(manifestRaw.toString("utf8")) as {
    producer: { revision: string };
    target: { base_path: string };
    files: { path: string; sha256: string; size_bytes: number }[];
    routes: { id: string; path: string; canonical_path: string }[];
};
const endpointCount = new Set(
    manifest.routes
        .filter((route) => !["home", "intelligence"].includes(route.id))
        .map((route) => route.id),
).size;
const revision = execFileSync("git", ["rev-parse", "HEAD"], {
    cwd: repository,
    encoding: "utf8",
}).trim();
assert.equal(manifest.producer.revision, revision, "Review the exact exported source");
const sha = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const previewRoot = values["repository-preview-root"]
    ? resolve(values["repository-preview-root"])
    : null;
const previewContent = new Map<string, Buffer>();
let previewManifest: {
    consumer: { repository: string; revision: string };
    generator: { repository: string; revision: string };
    bundle: { file_count: number; files: { path: string; sha256: string; bytes: number }[] };
} | null = null;
if (previewRoot) {
    assert.match(values["repository-preview-manifest-sha256"]!, /^[a-f0-9]{64}$/);
    const bytes = await readFile(join(previewRoot, "build-manifest.json"));
    assert.equal(sha(bytes), values["repository-preview-manifest-sha256"]);
    previewManifest = JSON.parse(bytes.toString("utf8"));
    assert.ok(previewManifest);
    assert.equal(previewManifest.consumer.repository, "egohygiene/identity");
    assert.equal(previewManifest.bundle.files.length, previewManifest.bundle.file_count);
    for (const file of previewManifest.bundle.files) {
        assert.ok(
            !file.path.includes("\\") &&
                !file.path.split("/").some((part) => ["", ".", ".."].includes(part)),
        );
        assert.ok(
            !previewContent.has(file.path),
            "Native source preview inventory has no duplicate path",
        );
        const source = join(previewRoot, file.path);
        const stat = await lstat(source);
        assert.ok(stat.isFile() && !stat.isSymbolicLink());
        const body = await readFile(source);
        assert.equal(sha(body), file.sha256.replace(/^sha256:/, ""));
        assert.equal(body.byteLength, file.bytes);
        previewContent.set(file.path, body);
    }
    previewContent.set("build-manifest.json", bytes);
}
const content = new Map<string, Buffer>();
for (const file of manifest.files) {
    assert.ok(!file.path.split("/").some((part) => ["", ".", ".."].includes(part)));
    const bytes = await readFile(join(root, "site", file.path));
    assert.equal(sha(bytes), file.sha256);
    assert.equal(bytes.byteLength, file.size_bytes);
    content.set(file.path, bytes);
}
const report = {
    scope: "Local HTTP replay of the exact sealed export, not canonical HTTPS or publication. Synthetic repository/URL edge cases are separate unit tests.",
    sourceCommit: revision,
    exportManifestSha256: sha(manifestRaw),
    node: process.version,
    browser: "",
    status: "running",
    checks: [] as string[],
    layouts: [] as {
        width: number;
        document: number;
        graphOpen: boolean;
        direction: string;
        fontScale: string;
    }[],
    pageErrors: [] as string[],
    consoleErrors: [] as { text: string; url: string }[],
    failedRequests: [] as { url: string; error: string | null }[],
    assetResponses: [] as { path: string; status: number; type: string; sha256: string }[],
    repositoryPreview: previewManifest
        ? {
              scope: "Local intercepted source preview only: real admitted outbound/return URLs resolve to the two hash-checked artifacts. No live HTTPS, publisher, deployment or cross-host availability claim.",
              repository: previewManifest.consumer.repository,
              consumerRevision: previewManifest.consumer.revision,
              generatorRevision: previewManifest.generator.revision,
              nativeManifestSha256: values["repository-preview-manifest-sha256"],
              files: previewContent.size,
              htmlFiles: [...previewContent.keys()].filter((path) => path.endsWith(".html")).length,
              intercepted: [] as { artifact: string; path: string; sha256: string }[],
          }
        : null,
    startedAt: new Date().toISOString(),
};
const types: Record<string, string> = {
    html: "text/html",
    js: "text/javascript",
    css: "text/css",
    json: "application/json",
    svg: "image/svg+xml",
    png: "image/png",
    ico: "image/x-icon",
    webmanifest: "application/manifest+json",
    txt: "text/plain",
};
const base = manifest.target.base_path;
assert.equal(base, "/.github/", "This qualification covers the org project Pages mount");
const server = createServer((request, response) => {
    const path = new URL(request.url ?? "/", "http://localhost").pathname;
    const relative = path.startsWith(base) ? path.slice(base.length) : null;
    const file =
        relative === null ? null : relative.endsWith("/") ? `${relative}index.html` : relative;
    const body = file === null ? undefined : content.get(file);
    if (!body) {
        response.writeHead(404).end();
        return;
    }
    response
        .writeHead(200, {
            "content-type": types[file?.split(".").at(-1) ?? ""] ?? "application/octet-stream",
        })
        .end(body);
});
await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
const address = server.address();
assert.ok(address && typeof address !== "string");
const origin = `http://127.0.0.1:${address.port}`;
const url = `${origin}${base}intelligence/`;
let browser: Awaited<ReturnType<typeof chromium.launch>> | undefined;
try {
    browser = await chromium.launch({
        executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
        headless: true,
    });
    report.browser = browser.version();
    const context = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        reducedMotion: "reduce",
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => report.pageErrors.push(error.message));
    page.on("requestfailed", (request) =>
        report.failedRequests.push({
            url: request.url(),
            error: request.failure()?.errorText ?? null,
        }),
    );
    page.on("console", (message) => {
        if (message.type() === "error")
            report.consoleErrors.push({ text: message.text(), url: message.location().url });
    });
    await page.goto(url);
    await expect(page.getByRole("combobox", { name: "Appearance" })).toBeEnabled();
    const graph = page.locator(".oi-map-disclosure");
    await expect(graph).toHaveAttribute("open");
    await expect(page.locator(".oi-view-group")).toHaveCount(4);
    await expect(page.locator(".oi-view-list > li")).toHaveCount(endpointCount);
    await expect(page.locator(".oi-graph-canvas")).toBeVisible();
    await expect(page.locator(".oi-graph-directory-disclosure")).not.toHaveAttribute("open");
    const charts = page.locator(".oi-visual-overview");
    await expect(
        charts.getByRole("heading", { name: "Evidence landscape", exact: true }),
    ).toBeVisible();
    await expect(charts.locator(".oi-module-matrix > li")).toHaveCount(endpointCount);
    for (const card of await charts.locator(".oi-chart-card").all()) {
        const box = await card.boundingBox();
        assert.ok(box && box.y < 1000, "Initial chart panels start inside the desktop viewport");
    }
    await expect(page.getByRole("img", { name: "Ego Hygiene", exact: true })).toBeVisible();
    await expect
        .poll(() =>
            page
                .getByRole("img", { name: "Ego Hygiene", exact: true })
                .evaluate(
                    (image) =>
                        (image as HTMLImageElement).complete &&
                        (image as HTMLImageElement).naturalWidth > 0,
                ),
        )
        .toBe(true);
    if (await charts.locator(".oi-destination-ring").count()) {
        await expect(
            charts.getByRole("img", {
                name: "Dashboard destinations in the reviewed navigation roster",
            }),
        ).toHaveAccessibleDescription(/Publication recorded:/);
        await expect(charts.locator(".oi-destination-key")).toBeVisible();
        await expect(charts.locator(".oi-destination-landscape")).toContainText("Dated records");
    }
    const coreBars = charts.locator(".oi-core-state-bars");
    if (await coreBars.count()) {
        const counts = await coreBars.locator("dd strong").allTextContents();
        const represented = counts.reduce((total, count) => total + Number(count), 0);
        assert.equal(
            represented,
            await page.locator(".oi-repositories > .oi-repository").count(),
            "Core state bars count only represented snapshot rows",
        );
    } else await expect(charts).toContainText("Core repository evidence is unavailable");
    report.checks.push(
        `Default overview starts with native chart panels for all ${endpointCount} view states, a dated independent roster chart, approved loaded organization mark and an open relationship graph; detailed graph directories stay optional.`,
    );

    const headLinks = await page
        .locator(
            'head link[rel="icon"], head link[rel="apple-touch-icon"], head link[rel="manifest"]',
        )
        .evaluateAll((links) =>
            links.map((link) => ({
                rel: link.getAttribute("rel")!,
                href: link.getAttribute("href")!,
                sizes: link.getAttribute("sizes"),
            })),
        );
    assert.equal(headLinks.filter((link) => link.rel === "icon").length, 2);
    assert.equal(headLinks.filter((link) => link.rel === "apple-touch-icon").length, 1);
    assert.equal(headLinks.filter((link) => link.rel === "manifest").length, 1);
    let manifestHref = "";
    const readAsset = async (href: string) => {
        const target = new URL(href, origin);
        assert.equal(target.origin, origin);
        assert.ok(target.pathname.startsWith(`${base}assets/identity/`));
        assert.equal(target.search, "");
        assert.equal(target.hash, "");
        const path = target.pathname.slice(base.length);
        const expected = content.get(path);
        assert.ok(expected, `Identity asset is sealed in the export: ${path}`);
        const response = await context.request.get(target.href);
        assert.equal(response.status(), 200);
        const body = await response.body();
        assert.equal(sha(body), sha(expected));
        const type = types[path.split(".").at(-1) ?? ""];
        assert.ok(type);
        assert.equal(response.headers()["content-type"], type);
        report.assetResponses.push({ path, status: response.status(), type, sha256: sha(body) });
        return body;
    };
    for (const link of headLinks) {
        const bytes = await readAsset(link.href);
        if (link.rel === "manifest") manifestHref = link.href;
        else if (link.href.endsWith(".ico")) {
            assert.equal(bytes.readUInt16LE(0), 0);
            assert.equal(bytes.readUInt16LE(2), 1);
            assert.equal(bytes.readUInt16LE(4), 3);
            assert.equal(link.sizes, "16x16 32x32 48x48");
        } else {
            assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
            const size = link.rel === "apple-touch-icon" ? 180 : 32;
            assert.equal(bytes.readUInt32BE(16), size);
            assert.equal(bytes.readUInt32BE(20), size);
        }
    }
    const webManifest = JSON.parse(
        content.get(new URL(manifestHref, origin).pathname.slice(base.length))!.toString("utf8"),
    ) as {
        name: string;
        short_name: string;
        id: string;
        start_url: string;
        scope: string;
        display: string;
        icons: { src: string; type: string; sizes: string; purpose: string }[];
    };
    assert.equal(webManifest.name, "Ego Hygiene · Organization Intelligence");
    assert.equal(webManifest.short_name, "Ego Hygiene");
    assert.equal(webManifest.id, `${base}intelligence/`);
    assert.equal(webManifest.start_url, `${base}intelligence/`);
    assert.equal(webManifest.scope, base);
    assert.equal(webManifest.display, "browser");
    assert.deepEqual(
        webManifest.icons.map((icon) => icon.sizes),
        ["192x192", "512x512"],
    );
    for (const icon of webManifest.icons) {
        assert.equal(icon.type, "image/png");
        assert.equal(icon.purpose, "any");
        const bytes = await readAsset(icon.src);
        const size = Number(icon.sizes.split("x")[0]);
        assert.equal(bytes.readUInt32BE(16), size);
        assert.equal(bytes.readUInt32BE(20), size);
    }
    const htmlFiles = [...content.entries()].filter(([path]) => path.endsWith(".html"));
    for (const [path, bytes] of htmlFiles) {
        const head = bytes.toString("utf8").split("</head>", 1)[0]!;
        for (const link of headLinks)
            assert.ok(head.includes(`href="${link.href}"`), `Shared identity head on ${path}`);
    }
    report.checks.push(
        `All ${htmlFiles.length} HTML documents, including aliases and404, reference the same sealed base-safe ICO/PNG/touch/manifest assets; actual HTTP MIME, bytes, dimensions and browser-scoped manifest pass.`,
    );

    const groups = page.locator(".oi-view-group .oi-view-scope");
    const summary = groups.first().locator("summary");
    await summary.focus();
    await page.keyboard.press("Enter");
    await expect(groups.first()).toHaveAttribute("open");
    const focus = await summary.evaluate((element) => ({
        active: element === document.activeElement,
        width: getComputedStyle(element).outlineWidth,
    }));
    assert.equal(focus.active, true);
    assert.notEqual(focus.width, "0px");
    await page.keyboard.press("Enter");
    await expect(groups.first()).not.toHaveAttribute("open");
    report.checks.push(
        "Native scope disclosures toggle with the keyboard and keep a visible focus outline.",
    );

    await page.goto(`${url}?q=repository&evidence=partial`);
    const audit = page.locator(".oi-view-list").getByRole("link", { name: "Audits", exact: true });
    await expect(audit).toHaveAttribute("href", `${base}audits/?q=repository&evidence=partial`);
    await audit.click();
    await expect(page).toHaveURL(`${origin}${base}audits/?q=repository&evidence=partial`);
    await page.reload();
    await expect(page.getByRole("heading", { name: "Audits", exact: true })).toBeVisible();
    await page.goBack();
    await expect(
        page.getByRole("heading", { name: "Organization Intelligence", exact: true }),
    ).toBeVisible();
    report.checks.push(
        "A grouped view keeps URL filters across navigation, direct refresh and Back at the project mount.",
    );

    await page.goto(url);
    const roster = page.locator("#intelligence-directory");
    if (await roster.count()) {
        const sourceRoot = join(repository, "contracts/organization-intelligence/directory");
        const inputLock = JSON.parse(await readFile(join(sourceRoot, "input-lock.json"), "utf8"));
        const projected = JSON.parse(
            await readFile(join(sourceRoot, "owner", inputLock.payload_path), "utf8"),
        ) as {
            entries: {
                repository: string;
                dashboard: {
                    url: string | null;
                    link_state: string;
                    availability?: { state: string; status_code: number | null };
                };
            }[];
        };
        await expect(roster.locator(".oi-directory-entry")).toHaveCount(projected.entries.length);
        await expect(roster.locator(".oi-directory-group[open]")).toHaveCount(0);
        await expect(roster.locator("#intelligence-directory-source")).toContainText(
            inputLock.revision,
        );
        await expect(roster.locator("#intelligence-directory-source")).toContainText(
            inputLock.files[inputLock.payload_path],
        );
        for (const row of projected.entries) {
            const entry = roster.locator(".oi-directory-entry").filter({
                has: page.locator(".oi-directory-entry-heading").getByRole("link", {
                    name: row.repository,
                    exact: true,
                    includeHidden: true,
                }),
            });
            const availability = row.dashboard.availability;
            const navigable =
                availability?.state !== "unavailable" &&
                (row.dashboard.link_state === "publication-recorded" ||
                    availability?.state === "reachable");
            await expect(entry.locator(".oi-directory-entry-heading > a")).toHaveAttribute(
                "href",
                navigable ? row.dashboard.url! : `https://github.com/${row.repository}`,
            );
            if (availability?.state === "unavailable") {
                await expect(entry.locator('[data-endpoint-state="unavailable"]')).toContainText(
                    `HTTP ${availability.status_code}`,
                );
                assert.equal(
                    await entry.locator(`a[href="${row.dashboard.url}"]`).count(),
                    0,
                    "A dated failed endpoint must not be offered as a dashboard link",
                );
            }
            if (!navigable && row.dashboard.link_state === "source-declared")
                await expect(entry.locator(".oi-directory-caption code")).toContainText(
                    row.dashboard.url!,
                );
        }
        const common = new URLSearchParams({
            q: "calm",
            state: "open",
            evidence: "partial",
            entity: "issue:42",
        });
        const incoming = new URL(url);
        incoming.search = common.toString();
        incoming.searchParams.set("repository", "egohygiene/identity");
        incoming.searchParams.set("directory", "unknown");
        const assertCommon = (value: string) => {
            const params = new URL(value).searchParams;
            for (const [key, item] of common) assert.deepEqual(params.getAll(key), [item]);
        };
        await page.goto(incoming.href);
        await expect(roster.locator(".oi-directory-entry")).toHaveCount(1);
        await expect(roster.getByRole("searchbox", { name: "Search repositories" })).toHaveValue(
            "egohygiene/identity",
        );
        const selectedIdentity = roster.locator('[data-repository-focus="true"]');
        await expect(selectedIdentity.locator(".oi-directory-entry-heading > a")).toHaveAttribute(
            "aria-current",
            "true",
        );
        await expect(roster.locator(".oi-directory-group")).toHaveAttribute("open");
        assertCommon(page.url());
        await page.reload();
        await expect(selectedIdentity).toHaveCount(1);
        await roster.getByRole("searchbox", { name: "Search repositories" }).fill("");
        const remainingUnknown = projected.entries.filter(
            (entry) => entry.dashboard.link_state === "unknown",
        ).length;
        await expect(roster.locator(".oi-directory-entry")).toHaveCount(remainingUnknown);
        await expect(selectedIdentity).toHaveCount(0);
        assertCommon(page.url());
        assert.equal(new URL(page.url()).searchParams.has("repository"), false);
        assert.equal(new URL(page.url()).searchParams.get("roster_q"), "");
        await page.reload();
        await expect(roster.locator(".oi-directory-entry")).toHaveCount(remainingUnknown);
        await expect(selectedIdentity).toHaveCount(0);
        report.checks.push(
            "An exact admitted Identity return hint focuses its directory row independently of Core/global/stale roster filters; reload keeps it, and clearing the roster removes the hint without resurrecting it or dropping q/state/evidence/entity.",
        );
        for (const hint of [
            "egohygiene/private-hidden",
            "incomprisllc/protected-fixture",
            "egohygiene/iden",
            "egohygiene/IDENTITY",
        ]) {
            const ignored = new URL(url);
            ignored.searchParams.set("repository", hint);
            await page.goto(ignored.href);
            await expect(roster.locator(".oi-directory-entry")).toHaveCount(
                projected.entries.length,
            );
            await expect(selectedIdentity).toHaveCount(0);
            await expect(
                roster.getByRole("searchbox", { name: "Search repositories" }),
            ).toHaveValue("");
            assert.equal(await roster.getByText(hint, { exact: true }).count(), 0);
        }
        report.checks.push(
            "Synthetic unknown, other-organization/protected and inexact return hints create no focused row, echoed placeholder or provider lookup.",
        );
        await page.goto(url);
        const corePublicationCount = await page.locator(".oi-publication-primary").count();
        if (corePublicationCount) {
            await page.goto(`${url}?state=open&entity=issue%3A42&graph=module-work&roster_q=`);
            for (const link of await page
                .locator(".oi-publication-primary, .oi-publication-routes a")
                .all()) {
                const href = new URL((await link.getAttribute("href"))!);
                assert.deepEqual(
                    [...href.searchParams],
                    [
                        ["state", "open"],
                        ["entity", "issue:42"],
                    ],
                );
            }
            report.checks.push(
                "Existing admitted Core publication links keep bounded common context without organization/graph/roster selectors.",
            );
        } else
            report.checks.push(
                "This exact Core model has no available consumer publication link; no destination or Core coverage is invented for navigation qualification.",
            );
        if (previewManifest && report.repositoryPreview) {
            const selected = projected.entries.find(
                (entry) => entry.repository === previewManifest!.consumer.repository,
            );
            assert.ok(
                selected?.dashboard.url && selected.dashboard.availability?.state === "reachable",
                "The actual source preview is reached only through the currently admitted reachable directory destination",
            );
            const destination = new URL(selected.dashboard.url);
            const navigation = JSON.parse(
                previewContent.get("organization-navigation.json")!.toString("utf8"),
            ) as { repository: string; visibility: string; organization_dashboard_url: string };
            assert.equal(navigation.repository, previewManifest.consumer.repository);
            assert.equal(navigation.visibility, "public");
            const organizationDestination = new URL(navigation.organization_dashboard_url);
            assert.equal(
                organizationDestination.href,
                "https://egohygiene.github.io/.github/intelligence/",
            );
            for (const [host, prefix, files, artifact] of [
                [
                    destination.origin,
                    destination.pathname,
                    previewContent,
                    "native-repository-source-preview",
                ],
                [
                    organizationDestination.origin,
                    base,
                    content,
                    "sealed-organization-source-preview",
                ],
            ] as const) {
                await context.route(`${host}/**`, async (route) => {
                    const requested = new URL(route.request().url());
                    assert.equal(requested.origin, host);
                    assert.ok(
                        requested.pathname.startsWith(prefix),
                        "Source preview requests stay within the selected artifact subtree",
                    );
                    const relative = requested.pathname.slice(prefix.length);
                    const path =
                        relative.endsWith("/") || !relative ? `${relative}index.html` : relative;
                    const bytes = files.get(path);
                    assert.ok(
                        bytes,
                        `Source preview must resolve a hash-checked artifact member: ${path}`,
                    );
                    report.repositoryPreview!.intercepted.push({
                        artifact,
                        path,
                        sha256: sha(bytes),
                    });
                    await route.fulfill({
                        status: 200,
                        contentType: types[path.split(".").at(-1)!] ?? "application/octet-stream",
                        body: bytes,
                    });
                });
            }
            await page.goto(incoming.href);
            const outbound = roster.locator(
                '[data-repository-focus="true"] .oi-directory-entry-heading > a',
            );
            const expected = new URL(destination);
            expected.search = common.toString();
            await expect(outbound).toHaveAttribute("href", expected.href);
            await outbound.click();
            await expect(page.locator("body")).toHaveAttribute(
                "data-ri-repository",
                previewManifest.consumer.repository,
            );
            await expect(page.locator("body")).toHaveAttribute("data-ri-route", "intelligence");
            assertCommon(page.url());
            const work = page
                .locator(".ri-route-nav")
                .getByRole("link", { name: "Work", exact: true });
            assertCommon((await work.getAttribute("href"))!);
            await work.click();
            await expect(page.locator("body")).toHaveAttribute("data-ri-route", "work");
            assertCommon(page.url());
            const back = page.locator("a[data-organization-return]");
            const returned = new URL((await back.getAttribute("href"))!);
            assertCommon(returned.href);
            assert.equal(
                returned.searchParams.get("repository"),
                previewManifest.consumer.repository,
            );
            assert.equal(returned.searchParams.get("view"), "work");
            await back.click();
            await expect(
                page.getByRole("heading", { name: "Organization Intelligence", exact: true }),
            ).toBeVisible();
            await expect(roster.locator('[data-repository-focus="true"]')).toHaveCount(1);
            await expect(
                roster.getByRole("searchbox", { name: "Search repositories" }),
            ).toHaveValue(previewManifest.consumer.repository);
            assertCommon(page.url());
            assert.equal(new URL(page.url()).origin, organizationDestination.origin);
            assert.equal(new URL(page.url()).searchParams.get("view"), "work");
            await page.reload();
            await expect(roster.locator('[data-repository-focus="true"]')).toHaveCount(1);
            assertCommon(page.url());
            report.checks.push(
                "Actual local source-preview click loop passes: sealed organization → admitted declared Identity root → its native Work route → explicit organization return, with q/state/evidence/entity, repository/view, focus and reload preserved. Cross-host URLs are intercepted to verified local artifact bytes; this is not live HTTPS or publication proof.",
            );
        }
        await page.goto(url);
        await roster.getByRole("searchbox", { name: "Search repositories" }).fill("empathy");
        await expect(roster.locator(".oi-directory-entry")).toHaveCount(1);
        await expect(roster.locator(".oi-directory-entry-heading > a")).toHaveAttribute(
            "href",
            "https://egohygiene.github.io/empathy/intelligence/",
        );
        await page.reload();
        await expect(roster.getByRole("searchbox", { name: "Search repositories" })).toHaveValue(
            "empathy",
        );
        await roster.getByRole("searchbox", { name: "Search repositories" }).fill("");
        await expect(roster.locator(".oi-directory-entry")).toHaveCount(projected.entries.length);
        await roster.getByRole("combobox", { name: "Dashboard evidence" }).selectOption("unknown");
        const unknown = projected.entries.filter(
            (entry) => entry.dashboard.link_state === "unknown",
        );
        await expect(roster.locator(".oi-directory-entry")).toHaveCount(unknown.length);
        await expect(roster.locator(".oi-directory-group")).toHaveAttribute("open");
        for (const link of await roster.locator(".oi-directory-entry-heading > a").all())
            assert.match(
                (await link.getAttribute("href")) ?? "",
                /^https:\/\/github\.com\/egohygiene\//,
            );
        report.checks.push(
            "Independent roster binds its accepted org source/payload, preserves dated/declaration/unknown states and consumer links, and filters/reloads through URL state independently of Core rows.",
        );
        await page.goto(url);
    }
    for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 1000 });
        for (const graphOpen of [true, false]) {
            if (
                (await graph.evaluate((element) => (element as HTMLDetailsElement).open)) !==
                graphOpen
            )
                await graph.locator(":scope > summary").click();
            const layout = await page.evaluate(() => ({
                width: innerWidth,
                document: document.documentElement.scrollWidth,
                direction: document.documentElement.dir,
                fontScale: getComputedStyle(document.documentElement).fontSize,
            }));
            report.layouts.push({ ...layout, graphOpen });
            assert.ok(
                layout.document <= width,
                `No horizontal overflow at ${width}px, graph ${graphOpen}`,
            );
            if (graphOpen && [390, 1440].includes(width))
                await page.screenshot({
                    path: join(output, `overview-${width}.png`),
                    fullPage: true,
                });
        }
    }
    report.checks.push(
        "320/390/768/1440px layouts stay within the viewport with the graph closed and open.",
    );

    if (!(await graph.evaluate((element) => (element as HTMLDetailsElement).open)))
        await graph.locator(":scope > summary").click();
    await page.setViewportSize({ width: 390, height: 1000 });
    await page.evaluate(() => {
        document.documentElement.dir = "rtl";
        document.documentElement.style.fontSize = "200%";
    });
    const expanded = await page.evaluate(() => ({
        width: innerWidth,
        document: document.documentElement.scrollWidth,
        direction: document.documentElement.dir,
        fontScale: getComputedStyle(document.documentElement).fontSize,
    }));
    report.layouts.push({ ...expanded, graphOpen: true });
    assert.ok(expanded.document <= expanded.width);
    report.checks.push(
        "The charts and open graph also remain bounded at 390px with RTL flow and 200% root text size.",
    );

    await page.goto(url);
    await expect(graph).toHaveAttribute("open");
    const select = page.locator(".oi-graph-controls select").first();
    const node = await select.locator("option").nth(1).getAttribute("value");
    assert.ok(node);
    await select.selectOption(node);
    await expect(page).toHaveURL(/graph=/);
    await page.reload();
    await expect(graph).toHaveAttribute("open");
    report.checks.push(
        "Selecting a graph node writes shared graph state; reload preserves selection in the visible map.",
    );

    const noScript = await browser.newContext({
        javaScriptEnabled: false,
        viewport: { width: 390, height: 844 },
    });
    const staticPage = await noScript.newPage();
    await staticPage.goto(url);
    await expect(staticPage.locator(".oi-view-list a")).toHaveCount(endpointCount);
    const nativeScope = staticPage.locator(".oi-view-group .oi-view-scope").first();
    await nativeScope.locator("summary").click();
    await expect(nativeScope.locator("dl")).toBeVisible();
    await expect(staticPage.locator(".oi-map-disclosure")).toHaveAttribute("open");
    await expect(staticPage.locator(".oi-module-matrix > li")).toHaveCount(endpointCount);
    await expect(staticPage.locator(".oi-graph-canvas")).toBeVisible();
    await staticPage.locator(".oi-graph-directory-disclosure > summary").click();
    await expect(staticPage.locator(".oi-graph-directories")).toBeVisible();
    report.checks.push(
        "Without JavaScript the initial charts, visible graph, all view links, native scope disclosures and optional text directories remain usable.",
    );
    if (await staticPage.locator("#intelligence-directory").count()) {
        const group = staticPage.locator(".oi-directory-group").last();
        await group.locator(":scope > summary").click();
        await expect(group.locator(".oi-directory-list")).toBeVisible();
        report.checks.push(
            "JavaScript-disabled roster disclosures expose unknown repositories and source provenance without inventing dashboard destinations.",
        );
    }
    await noScript.close();
    assert.deepEqual(report.pageErrors, []);
    assert.deepEqual(report.consoleErrors, []);
    assert.deepEqual(report.failedRequests, []);
    for (const file of manifest.files)
        assert.equal(sha(await readFile(join(root, "site", file.path))), file.sha256);
    assert.equal(
        sha(await readFile(join(root, "export-manifest.json"))),
        report.exportManifestSha256,
    );
    if (previewRoot && previewManifest) {
        assert.equal(
            sha(await readFile(join(previewRoot, "build-manifest.json"))),
            values["repository-preview-manifest-sha256"],
        );
        for (const file of previewManifest.bundle.files)
            assert.equal(
                sha(await readFile(join(previewRoot, file.path))),
                file.sha256.replace(/^sha256:/, ""),
            );
        report.checks.push(
            "The native repository source-preview manifest and every inventoried file remain byte-identical after the roundtrip.",
        );
    }
    report.checks.push(
        "No page exceptions, console errors or failed browser requests; no missing favicon exception. Sealed manifest and every file remain byte-identical after review.",
    );
    report.status = "passed";
} catch (error) {
    report.status = "failed";
    throw error;
} finally {
    await writeFile(
        join(output, "verification.json"),
        `${JSON.stringify({ ...report, finishedAt: new Date().toISOString() }, null, 2)}\n`,
    );
    await browser?.close();
    await new Promise<void>((done) => server.close(() => done()));
}
