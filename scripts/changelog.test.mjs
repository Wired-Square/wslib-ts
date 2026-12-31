import { equal, match } from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";

const repo = resolve(import.meta.dirname, "..");

const changelogFor = (name) => {
  const work = mkdtempSync(join(tmpdir(), "changelog-"));
  try {
    writeFileSync(join(work, "package.json"), JSON.stringify({ name }));
    const { status, stderr } = spawnSync("node", [join(repo, "scripts/changelog.mjs")], { cwd: work, encoding: "utf8" });
    return { status, stderr, text: status === 0 ? readFileSync(join(work, "CHANGELOG.md"), "utf8") : undefined };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
};

test("each package's changelog is its own section of the root one, and between them they hold it all", () => {
  const sections = readdirSync(join(repo, "packages")).map((dir) => {
    const { name } = JSON.parse(readFileSync(join(repo, "packages", dir, "package.json"), "utf8"));
    const { text } = changelogFor(name);
    const title = `# Changelog: \`${name}\`\n\n## `;
    equal(text.slice(0, title.length), title);
    return text.replace(/^##/gm, "###").replace("# Changelog: ", "## ");
  });
  const inOrder = (parts) => parts.map((part) => part.trim()).sort().join("\n\n");
  const root = readFileSync(join(repo, "CHANGELOG.md"), "utf8");
  equal(inOrder(sections), inOrder(root.split(/^(?=## )/m).slice(1)));
});

test("a package with no section fails, naming it", () => {
  const { status, stderr } = changelogFor("@wired-square/absent");
  equal(status, 1);
  match(stderr, /no section for:\n@wired-square\/absent/);
});
