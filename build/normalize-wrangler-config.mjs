import { readFile, writeFile } from "node:fs/promises";

const configPath = new URL("../dist/server/wrangler.json", import.meta.url);
const config = JSON.parse(await readFile(configPath, "utf8"));

// The server bundle imports Node.js runtime modules such as node:async_hooks.
// Cloudflare does not enable Node.js compatibility automatically, so preserve
// any generated flags and explicitly opt the deployed Worker into it.
config.compatibility_flags = [
  ...new Set([...(config.compatibility_flags ?? []), "nodejs_compat"]),
];

await writeFile(configPath, `${JSON.stringify(config)}\n`);
