import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFile,
  glob,
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const installer = fileURLToPath(new URL("./adopt.mjs", import.meta.url));
const analyzer = fileURLToPath(
  new URL("../node_modules/dependency-cruiser/bin/dependency-cruiser.mjs", import.meta.url),
);

async function project(t) {
  const root = await mkdtemp(join(tmpdir(), "kit adoption "));
  t.after(async () => {
    assert.equal(dirname(root), resolve(tmpdir()));
    await rm(root, { force: true, recursive: true });
  });
  return root;
}

function node(root, ...args) {
  const result = spawnSync(process.execPath, args, { cwd: root, encoding: "utf8", timeout: 30000 });
  assert.ifError(result.error);
  return { code: result.status, log: result.stdout + result.stderr };
}

async function put(root, name, body) {
  const path = join(root, name);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, body);
}

test("previews and adopts a flat project, preserving host files, instructions and editable decisions", async (t) => {
  const root = await project(t);
  const original = "\uFEFF# Team instructions\r\n\r\nUse existing scripts.\r\n";
  const host = {
    "package.json": JSON.stringify({
      name: "host",
      type: "module",
      scripts: { test: "node contract.mjs" },
    }),
    "yarn.lock": "# Existing lockfile\n",
    "src/core/value.mjs": "export const value = 7;",
    "contract.mjs":
      'import assert from "node:assert/strict"; import {value} from "./src/core/value.mjs"; assert.equal(value,7);',
    ".github/workflows/product.yml": "name: product\n",
    "src/AGENTS.md": "Local ownership applies.\n",
  };
  for (const [name, data] of Object.entries(host)) await put(root, name, data);
  await put(root, "AGENTS.md", original);
  assert.equal(node(root, "contract.mjs").code, 0);
  const listing = await readdir(root);
  const preview = node(root, installer, root);
  assert.equal(preview.code, 0, preview.log);
  assert.match(preview.log, /append AGENTS.md/);
  assert.deepEqual(await readdir(root), listing);
  assert.equal(await readFile(join(root, "AGENTS.md"), "utf8"), original);
  const applied = node(root, installer, root, "--apply");
  assert.equal(applied.code, 0, applied.log);
  const merged = await readFile(join(root, "AGENTS.md"), "utf8");
  assert.ok(merged.startsWith(original));
  assert.match(merged, /\.engineering-kit\/ADOPTION.md/);
  assert.doesNotMatch(merged, /(?<!\r)\n/);
  for (const [name, data] of Object.entries(host))
    assert.equal(await readFile(join(root, name), "utf8"), data);
  assert.equal(node(root, "contract.mjs").code, 0);

  const record = ".engineering-kit/ADOPTION.md";
  assert.match(await readFile(join(root, record), "utf8"), /yarn\.lock/);
  const manifestPath = join(root, ".engineering-kit/SOURCE.json");
  const provenance = await readFile(manifestPath, "utf8");
  const manifest = JSON.parse(provenance);
  const release = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(manifest.kitVersion, release.version);
  for (const [name, expected] of Object.entries(manifest.files)) {
    const body = await readFile(join(root, name), "utf8");
    assert.equal(
      createHash("sha256").update(body.replaceAll("\r\n", "\n")).digest("hex"),
      expected,
    );
  }
  assert.equal(
    await readFile(join(root, ".engineering-kit/LICENSE"), "utf8"),
    await readFile(new URL("../LICENSE", import.meta.url), "utf8"),
  );
  await put(root, record, "# Team decision\nRun yarn test.\n");
  const again = node(root, installer, "--apply", root);
  assert.equal(again.code, 0, again.log);
  assert.match(again.log, /Already adopted/);
  assert.equal(await readFile(join(root, record), "utf8"), "# Team decision\nRun yarn test.\n");
  assert.equal(await readFile(join(root, "AGENTS.md"), "utf8"), merged);
  assert.equal(await readFile(manifestPath, "utf8"), provenance);
  const stale = JSON.parse(provenance);
  stale.kitVersion = "0.0.0";
  await writeFile(manifestPath, JSON.stringify(stale));
  const conflict = node(root, installer, root, "--apply");
  assert.notEqual(conflict.code, 0);
  assert.match(conflict.log, /Source manifest differs/);
  assert.equal(await readFile(join(root, record), "utf8"), "# Team decision\nRun yarn test.\n");
  await writeFile(manifestPath, provenance);

  let pages = 0;
  for await (const file of glob(".engineering-kit/**/*.md", { cwd: root })) {
    pages++;
    const prose = (await readFile(join(root, file), "utf8")).replace(
      /^```[^\n]*\n[\s\S]*?^```.*$/gm,
      "",
    );
    for (const match of prose.matchAll(/\[[^\]]+\]\(([^\s)#]+)(?:#[^)]*)?\)/g)) {
      if (!/^[a-z][a-z0-9+.-]*:/i.test(match[1]))
        await readFile(resolve(root, dirname(file), decodeURIComponent(match[1])));
    }
  }
  assert.ok(pages >= 14);
});

test("creates shared instructions and also routes a pre-existing active override", async (t) => {
  const root = await project(t);
  await put(root, "AGENTS.override.md", "Use the host build.\n");
  const result = node(root, installer, root, "--apply");
  assert.equal(result.code, 0, result.log);
  for (const name of ["AGENTS.md", "AGENTS.override.md"])
    assert.match(await readFile(join(root, name), "utf8"), /\.engineering-kit\/ADOPTION.md/);
  assert.match(await readFile(join(root, "AGENTS.override.md"), "utf8"), /^Use the host build/);
});

test("a conflicting handbook or linked destination fails preflight without changing the host", async (t) => {
  const root = await project(t);
  await put(root, ".engineering-kit/docs/ai/WORKFLOW.md", "Local copy.\n");
  const result = node(root, installer, root, "--apply");
  assert.notEqual(result.code, 0);
  assert.match(result.log, /Local copy differs/);
  assert.deepEqual(await readdir(root), [".engineering-kit"]);
  assert.deepEqual(await readdir(join(root, ".engineering-kit/docs/ai")), ["WORKFLOW.md"]);
  const linked = await project(t);
  const outside = await project(t);
  await symlink(
    outside,
    join(linked, ".engineering-kit"),
    process.platform === "win32" ? "junction" : "dir",
  );
  const attempt = node(linked, installer, linked, "--apply");
  assert.notEqual(attempt.code, 0);
  assert.deepEqual(await readdir(outside), []);
});

test("an installed graph reference supports a host-native boundary without an apps or packages tree", async (t) => {
  const root = await project(t);
  const result = node(root, installer, root, "--apply");
  assert.equal(result.code, 0, result.log);
  await copyFile(
    join(root, ".engineering-kit/reference/.dependency-cruiser.cjs.example"),
    join(root, "base.cjs"),
  );
  await put(
    root,
    ".dependency-cruiser.cjs",
    `const base=require("./base.cjs"); module.exports={...base,forbidden:[...base.forbidden,{name:"core-independent-of-ui",severity:"error",from:{path:"^src/core/"},to:{path:"^src/ui/"}}]};`,
  );
  await put(root, "src/core/model.js", "export const value=1;");
  await put(root, "src/ui/screen.js", 'export {value} from "../core/model.js";');
  const args = [analyzer, "--config", ".dependency-cruiser.cjs", "src"];
  const legal = node(root, ...args);
  assert.equal(legal.code, 0, legal.log);
  await put(root, "src/ui/labels.js", "export const title='Hello';");
  await put(root, "src/core/model.js", 'export {title as value} from "../ui/labels.js";');
  const regression = node(root, ...args);
  assert.notEqual(regression.code, 0);
  assert.match(regression.log, /core-independent-of-ui/);
});
