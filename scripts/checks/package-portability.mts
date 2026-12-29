import { globSync, readFileSync } from "node:fs";
import { isBuiltin } from "node:module";
import { dirname, relative, resolve, sep } from "node:path";
import ts from "typescript";

const nodeNames = new Set([
  "require",
  "process",
  "Buffer",
  "__dirname",
  "__filename",
  "global",
  "module",
  "exports",
]);
const framework = /^(?:astro(?:[:/]|$)|next(?:\/|$)|react-router(?:-dom)?(?:\/|$)|vite(?:\/|$))/;
const reactPackages = new Set(["icons", "themes", "ui", "visualizations", "i18n"]);

/** Review shipped sources independently of test and tooling ambient types. */
export function checkPortability(root: string) {
  const appNames = globSync("apps/*/package.json", { cwd: root }).map(
    (file) => JSON.parse(readFileSync(resolve(root, file), "utf8")).name as string,
  );
  const files = globSync("packages/*/src/**/*.{ts,tsx,mts,js,jsx,mjs}", { cwd: root })
    .filter(
      (file) =>
        !/(?:\.(?:spec|test|stories)\.|\/(?:testing|__tests__)\/)/.test(file.split(sep).join("/")),
    )
    .map((file) => resolve(root, file));
  if (!files.length) throw new Error("No package sources found");
  const program = ts.createProgram(files, {
    noLib: true,
    noResolve: true,
    types: [],
    allowJs: true,
    jsx: ts.JsxEmit.ReactJSX,
    moduleDetection: ts.ModuleDetectionKind.Force,
  });
  const checker = program.getTypeChecker();
  const failures: string[] = [];
  for (const file of files) {
    const source = program.getSourceFile(file);
    if (!source) throw new Error(`Missing source ${file}`);
    const label = relative(root, file);
    const owner = label.split(sep)[1]!;
    function report(name: string) {
      failures.push(`${label}: forbidden package dependency ${name}`);
    }
    const meta = ts.preProcessFile(source.text, true, true);
    for (const { fileName: name } of [
      ...meta.importedFiles,
      ...meta.typeReferenceDirectives,
      ...meta.referencedFiles,
    ]) {
      const local = relative(root, resolve(dirname(file), name)).split(sep)[0];
      if (
        isBuiltin(name) ||
        name.startsWith("node:") ||
        name === "node" ||
        framework.test(name) ||
        (name.match(/^react(?:-dom)?(?:\/|$)/) && !reactPackages.has(owner)) ||
        local === "apps" ||
        name.startsWith("apps/") ||
        appNames.some((app) => name === app || name.startsWith(app + "/"))
      )
        report(name);
    }
    function visit(node: ts.Node) {
      if (ts.isIdentifier(node) && nodeNames.has(node.text)) {
        const parent = node.parent;
        if (ts.isPropertyAccessExpression(parent) && parent.name === node) {
          if (parent.expression.getText() === "globalThis") report(node.text);
        } else if (ts.isShorthandPropertyAssignment(parent)) {
          if (!checker.getShorthandAssignmentValueSymbol(parent)) report(node.text);
        } else if (!checker.getSymbolAtLocation(node)) report(node.text);
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  if (failures.length) throw new Error(failures.join("\n"));
  return files.length;
}
