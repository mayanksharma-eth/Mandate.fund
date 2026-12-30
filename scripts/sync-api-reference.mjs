import fs from "node:fs";
const source = process.argv[2] ?? "../Wallet-Guard/src/main/resources/static/developer-openapi.json";
const spec = JSON.parse(fs.readFileSync(source, "utf8"));
const routes = Object.entries(spec.paths).flatMap(([path, methods]) => Object.entries(methods).map(([method, operation]) => ({ method: method.toUpperCase(), path, summary: operation.summary, access: operation.description ?? "Public sandbox endpoint" })));
fs.writeFileSync("app/lib/api-reference.ts", "// Generated from Wallet-Guard developer-openapi.json. Run scripts/sync-api-reference.mjs.\nexport const API_ROUTES = " + JSON.stringify(routes, null, 2) + " as const;\n");
