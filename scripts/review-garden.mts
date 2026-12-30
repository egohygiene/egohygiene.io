import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";
import { catalog } from "../experiments/garden/catalog.mts";
import { render } from "../experiments/garden/render.mts";
import { canonical, samples } from "../experiments/garden/samples.mts";

export function gardenFiles(input: readonly unknown[]) {
  const data = catalog(input);
  const asset = (name: string) =>
    readFileSync(new URL(`../experiments/garden/${name}`, import.meta.url), "utf8");
  return {
    "index.html": render(data),
    "catalog.json": canonical(data),
    "garden.css": asset("garden.css"),
    "search.js": asset("search.js"),
  };
}

const media = {
  "index.html": "text/html",
  "catalog.json": "application/json",
  "garden.css": "text/css",
  "search.js": "text/javascript",
};

function serve(files: ReturnType<typeof gardenFiles>) {
  const server = createServer((request, response) => {
    const route = request.url?.split("?")[0];
    const key =
      route === "/garden" || route === "/garden/"
        ? "index.html"
        : (Object.keys(files).find((name) => route === `/garden/${name}`) as
            | keyof typeof files
            | undefined);
    if (!key || request.method !== "GET") {
      response.writeHead(404).end();
      return;
    }
    response
      .writeHead(200, {
        "Content-Type": `${media[key]}; charset=utf-8`,
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "no-store",
      })
      .end(files[key]);
  });
  server.listen(4338, "127.0.0.1", () => process.stdout.write("http://127.0.0.1:4338/garden\n"));
}

if (import.meta.main) {
  const [command, scenario = "full", output, ...rest] = process.argv.slice(2);
  if (!["empty", "partial", "full"].includes(scenario) || rest.length) {
    throw new Error("Select full, partial or empty");
  }
  const members = samples();
  const files = gardenFiles(
    scenario === "empty" ? [] : scenario === "partial" ? [members[0], null] : members,
  );
  if (command === "serve" && !output) serve(files);
  else if (command === "build" && output) {
    // Create a new directory only. Never write into an existing site or deployment.
    mkdirSync(output);
    const root = join(output, "garden");
    mkdirSync(root);
    for (const [name, body] of Object.entries(files))
      writeFileSync(join(root, name), body, { flag: "wx" });
  } else throw new Error("Use serve [scenario] or build <scenario> <fresh-directory>");
}
