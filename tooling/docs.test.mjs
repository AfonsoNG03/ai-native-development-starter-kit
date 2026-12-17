import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { glob, mkdir, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

function missingRootScripts(source, scripts) {
  const missing = new Set();
  for (const match of source.matchAll(/\bnpm run ([a-zA-Z0-9][\w:.-]*)([^`\r\n;&|]*)/g)) {
    const options = match[2].split(/\s--(?:\s|$)/, 1)[0];
    if (/\s(?:--workspace(?:=|\s)|--workspaces\b|-w(?:=|\s)|--prefix(?:=|\s))/.test(options))
      continue;
    if (typeof scripts[match[1]] !== "string" || !scripts[match[1]].trim()) missing.add(match[1]);
  }
  return [...missing];
}

test("documented root npm commands exist", async () => {
  const { scripts = {} } = JSON.parse(await readFile("package.json", "utf8"));
  const paths = [
    "AGENTS.md",
    "README.md",
    "GETTING_STARTED.md",
    "docs/ai/*.md",
    "docs/architecture/ARCHITECTURE.md",
    ".agents/skills/*/SKILL.md",
  ];
  for await (const file of glob(paths)) {
    const missing = missingRootScripts(await readFile(file, "utf8"), scripts);
    assert.deepEqual(
      missing,
      [],
      `${file} references missing or empty root scripts: ${missing.join(", ")}`,
    );
  }
});

test("the command documentation check detects drift in a temporary repository", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "kit-doc-commands-"));
  t.after(async () => {
    assert.equal(dirname(resolve(root)), resolve(tmpdir()));
    await rm(root, { recursive: true, force: true });
  });
  const check = fileURLToPath(import.meta.url);
  const environment = { ...process.env };
  delete environment.NODE_TEST_CONTEXT;
  function verify() {
    const result = spawnSync(
      process.execPath,
      ["--test", "--test-name-pattern=^documented root npm commands exist$", check],
      { cwd: root, env: environment, encoding: "utf8", timeout: 30000 },
    );
    assert.ifError(result.error);
    return { code: result.status, log: result.stdout + result.stderr };
  }
  const manifest = {
    scripts: { check: "unused by this inspection", feature: "unused", empty: "" },
  };
  await writeFile(join(root, "package.json"), JSON.stringify(manifest));
  await mkdir(join(root, "docs/ai"), { recursive: true });
  const guide = join(root, "docs/ai/WORKFLOW.md");
  await writeFile(guide, "npm run deleted\nnpm run empty");
  const invalid = verify();
  assert.notEqual(invalid.code, 0, invalid.log);
  assert.match(invalid.log, /deleted/);
  assert.match(invalid.log, /empty/);
  await writeFile(
    guide,
    "npm run check && npm run feature -- example\nnpm run dev --workspace ./apps/web",
  );
  const valid = verify();
  assert.equal(valid.code, 0, valid.log);
  await writeFile(guide, "npm run deleted -- --workspace ./apps/web");
  assert.notEqual(
    verify().code,
    0,
    "Forwarded script arguments must not hide a missing root script.",
  );
});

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
