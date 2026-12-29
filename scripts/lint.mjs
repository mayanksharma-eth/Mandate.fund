import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import ts from "typescript";

// Dependency-free repository lint. Uses the installed TypeScript AST and compiler.
const files = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (/\.(tsx?|css|mjs)$/.test(file)) files.push(file);
  }
}
walk("app");
walk("scripts");
walk("tests");
const errors = [];
for (const file of files) {
  const source = fs.readFileSync(file, "utf8");
  if (/[^\S\r\n]+$/m.test(source)) errors.push(`${file}: trailing whitespace`);
  if (!source.endsWith("\n")) errors.push(`${file}: missing final newline`);
  if (!/\.tsx?$/.test(file)) continue;
  const tree = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  function visit(node) {
    if (ts.isJsxAttribute(node)) {
      const name = node.name.getText(tree);
      if (name === "dangerouslySetInnerHTML")
        errors.push(`${file}: raw HTML injection is not allowed`);
      if (
        name === "href" &&
        node.initializer &&
        ts.isStringLiteral(node.initializer) &&
        ["", "#", "javascript:void(0)"].includes(node.initializer.text)
      )
        errors.push(`${file}: placeholder navigation`);
    }
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      if (
        node.tagName.getText(tree) === "button" &&
        !node.attributes.properties.some(
          (p) => ts.isJsxAttribute(p) && p.name.getText(tree) === "type",
        )
      )
        errors.push(`${file}: button requires an explicit type`);
      const attrs = node.attributes.properties.filter(ts.isJsxAttribute);
      const target = attrs.find((p) => p.name.getText(tree) === "target");
      if (
        target?.initializer &&
        ts.isStringLiteral(target.initializer) &&
        target.initializer.text === "_blank"
      ) {
        const rel = attrs.find((p) => p.name.getText(tree) === "rel");
        if (
          !rel?.initializer ||
          !ts.isStringLiteral(rel.initializer) ||
          !rel.initializer.text.includes("noopener")
        )
          errors.push(`${file}: external target needs noopener`);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(tree);
}
try {
  execFileSync(
    process.execPath,
    [
      "node_modules/typescript/bin/tsc",
      "--noEmit",
      "--noUnusedLocals",
      "--noUnusedParameters",
    ],
    { stdio: "pipe" },
  );
} catch (error) {
  errors.push(error.stdout?.toString() || error.message);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    `Lint passed: ${files.length} files; TypeScript unused checks, JSX controls, links and source hygiene.`,
  );
