import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { checkComments, inspectSource } from "./comments.ts";

test("reports inline, block, documentation and JSX comments at their source lines", () => {
  const source = [
    "/** Public docs */",
    "const value = 1; // TODO",
    "/* FIXME */",
    "export const view = <p>{/* explanation */}{value}</p>;",
  ].join("\n");
  assert.deepEqual(
    inspectSource("view.tsx", source, []).map((line) => line.split(":")[1]),
    ["1", "2", "3", "4"],
  );
});

test("preserves comment-like content in URLs, strings, regexes, JSX text and templates", () => {
  const source = [
    'const url = "https://example.org/a/*b";',
    "const pattern = /[/*]+/;",
    `const label = \`// \${url} /* text */\`;`,
    "export const view = <p>// literal /* text */ {pattern.test(label)}</p>;",
  ].join("\n");
  assert.deepEqual(inspectSource("view.tsx", source, []), []);
  assert.deepEqual(inspectSource("select.mts", "const identity = <T>(value: T) => value;", []), []);
});

test("a required directive or license exception applies to exact text in the named file", () => {
  const source = '/// <reference types="node" />\n/* SPDX-License-Identifier: MIT */\nexport {};';
  const file = "env.d.ts";
  const allowed = source
    .split("\n")
    .slice(0, 2)
    .map((text) => ({ file, text, reason: "Required by the fixture contract." }));
  assert.deepEqual(inspectSource(file, source, allowed), []);
  assert.equal(inspectSource("other.d.ts", source, allowed).length, 2);
  assert.equal(inspectSource(file, `${source}\n// extra`, allowed).length, 1);
});

test("checks owned sources, skips dependency and build output, and scopes generated exceptions", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "kit-comments-"));
  t.after(async () => {
    assert.equal(dirname(resolve(root)), resolve(tmpdir()));
    await rm(root, { recursive: true, force: true });
  });
  for (const file of [
    "apps/a/src/owned.cts",
    "apps/a/src/generated.ts",
    "apps/a/dist/output.js",
    "apps/a/node_modules/lib/index.js",
  ]) {
    const path = join(root, file);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, "// @generated\nexport {};");
  }
  const results = await checkComments(root, {
    comments: [],
    generated: [{ file: "apps/a/src/generated.ts", reason: "Recreated by the schema compiler." }],
  });
  assert.equal(results.length, 1);
  assert.match(results[0], /apps\/a\/src\/owned\.cts:1/);
  await assert.rejects(
    checkComments(root, { comments: [], generated: [{ file: "*.ts", reason: "" }] }),
  );
  assert.throws(() => inspectSource("broken.ts", "const =", []));
});
