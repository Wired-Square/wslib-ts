// Run by each package's prepack, in its folder: writes the CHANGELOG.md its tarball carries.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { fail } from "./files.mjs";

const { name } = JSON.parse(readFileSync("package.json", "utf8"));
const root = readFileSync(join(import.meta.dirname, "../CHANGELOG.md"), "utf8");
const heading = `\`${name}\`\n`;
const section = root.split(/^## /m).find((part) => part.startsWith(heading));

if (!section) fail("CHANGELOG.md has no section for", [name]);
writeFileSync("CHANGELOG.md", `# Changelog: ${section.trimEnd().replace(/^###/gm, "##")}\n`);
