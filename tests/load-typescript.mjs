import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
export function loadTypeScript(relativePath, mocks = {}, globals = {}) {
  const file = path.resolve(relativePath);
  const source = fs.readFileSync(file, "utf8");
  const result = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const module = { exports: {} };
  const localRequire = (id) => {
    if (Object.hasOwn(mocks, id)) return mocks[id];
    if (id.startsWith("."))
      return loadTypeScript(
        path.resolve(path.dirname(file), `${id}.ts`),
        mocks,
        globals,
      );
    return require(id);
  };
  new Function(
    "exports",
    "require",
    "module",
    ...Object.keys(globals),
    result.outputText,
  )(module.exports, localRequire, module, ...Object.values(globals));
  return module.exports;
}
