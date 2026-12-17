import assert from "node:assert/strict";
import { glob, readFile, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { test } from "node:test";

test("local handbook links resolve to files", async () => {
  const patterns = [
    "*.md",
    "docs/**/*.md",
    "apps/*/AGENTS.md",
    "packages/*/AGENTS.md",
    ".github/*.md",
    ".agents/skills/*/SKILL.md",
  ];
  for await (const file of glob(patterns)) {
    const source = await readFile(file, "utf8");
    const prose = source.replace(/^```[^\n]*\n[\s\S]*?^```.*$/gm, "");
    for (const match of prose.matchAll(/\[[^\]]+\]\(([^\s)#]+)(?:#[^)]*)?\)/g)) {
      const target = match[1];
      if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue;
      const destination = resolve(dirname(file), decodeURIComponent(target));
      const info = await stat(destination).catch(() => null);
      assert.ok(info?.isFile(), `${file} references a missing file: ${target}`);
    }
  }
});

test("root guidance stays discoverable and scoped instructions stay short", async () => {
  const guidance = await readFile("AGENTS.md", "utf8");
  assert.ok(Buffer.byteLength(guidance) <= 4096, "Move detailed procedures to a linked guide.");
  for (const required of [
    "docs/ai/PROJECT_BOOTSTRAP.md",
    "docs/ai/EXISTING_PROJECT.md",
    "docs/ai/CODING_STANDARDS.md",
    "npm run check",
  ]) {
    assert.ok(guidance.includes(required), `Restore the root entry for ${required}.`);
  }
  for await (const file of glob(["apps/*/AGENTS.md", "packages/*/AGENTS.md"])) {
    assert.ok((await stat(file)).size <= 2048, `Keep ${file} focused on local differences.`);
  }
});
