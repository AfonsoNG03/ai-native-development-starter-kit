import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("the product gate activates for a new workspace and propagates type, test and build failures", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "kit-workspaces-"));
  t.after(async () => {
    assert.equal(dirname(resolve(root)), resolve(tmpdir()));
    await rm(root, { recursive: true, force: true });
  });
  const runner = fileURLToPath(new URL("./workspaces.ts", import.meta.url));
  function execute(mode) {
    const result = spawnSync(process.execPath, [runner, mode], {
      cwd: root,
      encoding: "utf8",
      timeout: 30000,
    });
    assert.ifError(result.error);
    return { code: result.status, log: result.stdout + result.stderr };
  }

  await writeFile(
    join(root, "package.json"),
    JSON.stringify({ private: true, workspaces: ["apps/*", "packages/*"] }),
  );
  const empty = execute("verify");
  assert.equal(empty.code, 0, empty.log);
  assert.match(empty.log, /No product workspaces/);

  const app = join(root, "apps", "target");
  await mkdir(app, { recursive: true });
  const scripts = {
    test: "node contract.test.mjs",
    build: `node -e "require('node:fs').writeFileSync('build-ran','yes')"`,
  };
  async function manifest(scripts) {
    await writeFile(
      join(app, "package.json"),
      JSON.stringify({ name: "fixture-target", private: true, type: "module", scripts }),
    );
  }
  await manifest(scripts);
  await writeFile(
    join(app, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        types: [],
        target: "ES2022",
        noUnusedLocals: false,
        noUnusedParameters: false,
      },
      include: ["src.ts"],
    }),
  );
  await writeFile(join(app, "src.ts"), "export const value: number = 1;");
  await writeFile(
    join(app, "contract.test.mjs"),
    'import assert from "node:assert/strict"; import {value} from "./src.ts"; assert.equal(value, 1);',
  );
  const types = execute("types");
  assert.equal(types.code, 0, types.log);
  await writeFile(join(app, "src.ts"), "const unusedValue = 1; export const value: number = 1;");
  const unused = execute("types");
  assert.notEqual(unused.code, 0, unused.log);
  assert.match(unused.log, /unusedValue/);
  await writeFile(
    join(app, "src.ts"),
    "export function read(unusedParameter: number) { return 1; }",
  );
  const unusedParameter = execute("types");
  assert.notEqual(unusedParameter.code, 0, unusedParameter.log);
  assert.match(unusedParameter.log, /unusedParameter/);
  await writeFile(join(app, "src.ts"), "export const value: number = 1;");
  const verified = execute("verify");
  assert.equal(verified.code, 0, verified.log);
  assert.equal(await readFile(join(app, "build-ran"), "utf8"), "yes");
  await writeFile(join(app, "src.ts"), 'export const value: number = "unexpected";');
  assert.notEqual(execute("types").code, 0);
  const broken = execute("verify");
  assert.notEqual(broken.code, 0, broken.log);
  assert.match(broken.log, /AssertionError/);
  await writeFile(join(app, "src.ts"), "export const value: number = 1;");
  await manifest({ test: scripts.test });
  assert.notEqual(execute("verify").code, 0);
  await manifest({ build: scripts.build });
  assert.notEqual(execute("verify").code, 0);
  await manifest({ test: scripts.test, build: 'node -e "process.exit(7)"' });
  assert.notEqual(execute("verify").code, 0);
});
