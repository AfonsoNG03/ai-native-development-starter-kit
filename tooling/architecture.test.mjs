import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("rejects known illegal dependencies and accepts the public entry point", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "kit-boundaries-"));
  t.after(async () => {
    assert.equal(dirname(resolve(root)), resolve(tmpdir()));
    await rm(root, { recursive: true, force: true });
  });
  const files = {
    "apps/web/src/features/a/view.ts": `import "../../../../mobile/screen"; import "../b/view"; import "./absent";`,
    "apps/web/src/features/b/view.ts": `import "../../../../../packages/common/src/private";`,
    "apps/mobile/screen.ts": `import "../../packages/common/src/index";`,
    "packages/common/src/index.ts": `export * from "./private";`,
    "packages/common/src/private.ts": `import "./index"; import "../../../apps/mobile/screen";`,
    "packages/common/src/domain/rule.ts": `import "../adapters/io";`,
    "packages/common/src/adapters/io.ts": `export {};`,
    "packages/other/src/index.ts": `import "../../common/src/private";`,
    "apps/web/src/features/c/domain/rule.ts": `import "../ui/view"; import "../adapters/io"; import "./value";`,
    "apps/web/src/features/c/domain/value.ts": `export const value = 1;`,
    "apps/web/src/features/c/ui/view.ts": `export {};`,
    "apps/web/src/features/c/adapters/io.ts": `export {};`,
  };
  for (const [name, source] of Object.entries(files)) {
    const path = join(root, name);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, source);
  }
  const cli = fileURLToPath(
    new URL("../node_modules/dependency-cruiser/bin/dependency-cruiser.mjs", import.meta.url),
  );
  const config = fileURLToPath(new URL("../.dependency-cruiser.cjs", import.meta.url));
  const result = spawnSync(
    process.execPath,
    [cli, "apps", "packages", "--config", config, "--output-type", "json"],
    { cwd: root, encoding: "utf8", timeout: 30000 },
  );
  assert.ifError(result.error);
  assert.ok(result.stdout.trim(), result.stderr);
  const { summary, modules } = JSON.parse(result.stdout);
  const screen = modules.find(({ source }) => source === "apps/mobile/screen.ts");
  assert.ok(
    screen?.dependencies.some(({ resolved }) => resolved === "packages/common/src/index.ts"),
  );
  const names = new Set(summary.violations.map(({ rule }) => rule.name));
  assert.deepEqual(
    summary.violations
      .filter(({ rule }) => rule.name === "use-public-entry-between-packages")
      .map(({ from, to }) => [from, to]),
    [["packages/other/src/index.ts", "packages/common/src/private.ts"]],
  );
  for (const name of [
    "break-the-import-cycle",
    "resolve-import-or-fix-workspace",
    "keep-apps-independent",
    "keep-packages-independent-of-apps",
    "keep-domain-independent-of-adapters",
    "use-public-entry-between-packages",
    "use-public-package-entry",
    "compose-sibling-features-in-app",
    "keep-feature-domain-independent-of-presentation",
  ]) {
    assert.ok(names.has(name), `Expected the fixture to trigger ${name}`);
  }
  assert.deepEqual(
    summary.violations
      .filter(({ rule }) => rule.name === "keep-feature-domain-independent-of-presentation")
      .map(({ to }) => to)
      .sort(),
    ["apps/web/src/features/c/adapters/io.ts", "apps/web/src/features/c/ui/view.ts"],
  );
  const featureDomain = modules.find(
    ({ source }) => source === "apps/web/src/features/c/domain/rule.ts",
  );
  assert.ok(
    featureDomain?.dependencies.some(
      ({ resolved }) => resolved === "apps/web/src/features/c/domain/value.ts",
    ),
  );
  assert.ok(
    !summary.violations.some(
      ({ from, to }) =>
        from === "apps/web/src/features/c/domain/rule.ts" &&
        to === "apps/web/src/features/c/domain/value.ts",
    ),
    "A feature domain may reuse its own pure module.",
  );
  assert.ok(
    !summary.violations.some(
      ({ from, to, rule }) =>
        from === "apps/mobile/screen.ts" &&
        to === "packages/common/src/index.ts" &&
        rule.name === "use-public-package-entry",
    ),
  );
});
