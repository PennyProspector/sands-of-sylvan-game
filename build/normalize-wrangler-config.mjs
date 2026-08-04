import { readFile, writeFile } from "node:fs/promises";

const configPath = new URL("../dist/server/wrangler.json", import.meta.url);
const config = JSON.parse(await readFile(configPath, "utf8"));

// Cloudflare enables nodejs_compat by default for current compatibility dates.
// Omitting the property also avoids the deployer treating an empty flag list as
// an obsolete explicit compatibility setting.
delete config.compatibility_flags;

await writeFile(configPath, `${JSON.stringify(config)}\n`);
