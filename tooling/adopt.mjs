import { createHash } from "node:crypto";
import {
  appendFile,
  lstat,
  mkdir,
  open,
  readdir,
  readFile,
  realpath,
  unlink,
  writeFile,
} from "node:fs/promises";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const starter = fileURLToPath(new URL("../", import.meta.url));
const namespace = ".engineering-kit";
const record = `${namespace}/ADOPTION.md`;
const guide = `${namespace}/docs/ai/EXISTING_PROJECT.md`;
const handbook = [
  "LICENSE",
  ".agents/skills/audit-architecture/SKILL.md",
  "docs/ai/AGENT_EVALUATION.md",
  "docs/ai/FRONTEND_UX.md",
  "docs/architecture/AI_FEATURES.md",
  "docs/examples/hooks.json.example",
  "docs/ai/EXISTING_PROJECT.md",
  "docs/ai/PROJECT_BOOTSTRAP.md",
  "docs/ai/WORKFLOW.md",
  "docs/ai/CODING_STANDARDS.md",
  "docs/ai/VERIFICATION.md",
  "docs/ai/SECURITY.md",
  "docs/architecture/ARCHITECTURE.md",
  "docs/architecture/decisions/0001-select-runtime-per-product.md",
  "docs/templates/FEATURE.md",
  "docs/templates/ADR.md",
  "docs/PROMPTS.md",
  "docs/RESEARCH.md",
  "docs/VALIDATION.md",
  ".github/pull_request_template.md",
];
const references = [
  ".dependency-cruiser.cjs",
  "tsconfig.strict.json",
  "biome.json",
  ".github/workflows/quality.yml",
  "tooling/comments.ts",
  "tooling/comment-exceptions.json",
  "tooling/comments.test.mjs",
  "tooling/architecture.test.mjs",
  "tooling/docs.test.mjs",
  "package.json",
];
const release = JSON.parse(await readFile(join(starter, "package.json"), "utf8"));
const pointer = `## Engineering workflow

Use the [project adoption record](${record}) for actual commands, boundaries and active checks. Follow the [adoption workflow](${guide}) during rollout and the [delivery workflow](${namespace}/docs/ai/WORKFLOW.md) for routine changes. Preserve project-specific instructions and resolve conflicts explicitly. Write new internal content in English and keep new application source free of explanatory comments.`;

async function metadata(path) {
  try {
    return await lstat(path);
  } catch (error) {
    if (error.code === "ENOENT") return undefined;
    throw error;
  }
}

async function inspect(root, name) {
  const parts = name.split("/");
  let current = root;
  for (const [index, part] of parts.entries()) {
    current = join(current, part);
    const info = await metadata(current);
    if (!info) return undefined;
    if (
      info.isSymbolicLink() ||
      (index === parts.length - 1 ? !info.isFile() : !info.isDirectory())
    ) {
      throw new Error(`Expected a regular project path: ${name}`);
    }
  }
  return readFile(current);
}

async function initialRecord(root) {
  const entries = new Set(await readdir(root));
  const markers = [
    "package.json",
    "package-lock.json",
    "pnpm-lock.yaml",
    "yarn.lock",
    "bun.lock",
    "bun.lockb",
    "pnpm-workspace.yaml",
    "tsconfig.json",
    "Makefile",
    "pyproject.toml",
    "Cargo.toml",
    ".github",
    ".gitlab-ci.yml",
    "Jenkinsfile",
  ].filter((name) => entries.has(name));
  const source = await inspect(root, "package.json");
  const scripts = source
    ? (JSON.parse(source.toString("utf8").replace(/^\uFEFF/, "")).scripts ?? {})
    : {};
  const recognized = [
    "check",
    "lint",
    "typecheck",
    "test",
    "build",
    "dev",
    "start",
    "test:e2e",
  ].filter((name) => typeof scripts[name] === "string");
  return `# Engineering adoption record

This file belongs to the host project. Start with [the adoption workflow](docs/ai/EXISTING_PROJECT.md). Other handbook pages describe starter defaults. Use the verified host equivalents recorded here.

Installed from kit version ${release.version}. [Source manifest](SOURCE.json) records the copied file hashes. Preserve the kit's [MIT license](LICENSE).

## Initial observations

- Root markers: ${markers.join(", ") || "none of the recognized root markers"}.
- Recognized root script names: ${recognized.join(", ") || "none detected"}.
- Baseline: pending. Installation only inspected filenames and script names. Inspect CI, nested manifests and scripts before recording or executing commands.

## Project map

Record owners, entry points, scoped instructions, current architecture, dependency direction, data ownership and trust boundaries. Link existing ADRs and product documentation.

## Gate mapping

| Practice | Host path and exact command | Scope | Status and evidence |
| --- | --- | --- | --- |
| Installation and runtime | To inventory | Existing product | Pending |
| Types, lint and source comments | To inventory | First changed module | Pending |
| Architecture boundaries | To inventory | First selected edge | Pending |
| Tests, build and user journey | To inventory | Supported targets | Pending |
| Security, CI and review | To inventory | Existing pipeline | Pending |

## Architecture rollout

For each gap, name the current module and its consumers, the desired boundary, whether to keep, adapt, migrate or defer it, the owner, an acceptance example and the rollback.

## First slice and handoff

Record the accepted scope, one passing control and one known fault, baseline findings, new violations to block, rollback, reviewer and next action. Mark each check as enforced, advisory, pending or inapplicable with its reason.\n`;
}

async function plan(root) {
  const changes = [];
  const hashes = {};
  for (const source of [...handbook, ...references]) {
    const name = handbook.includes(source)
      ? `${namespace}/${source}`
      : `${namespace}/reference/${source}.example`;
    const original = await readFile(join(starter, source), "utf8");
    hashes[name] = createHash("sha256").update(original.replaceAll("\r\n", "\n")).digest("hex");
    const existing = await inspect(root, name);
    if (!existing) changes.push({ name, action: "create", data: original });
    else if (
      existing.toString("utf8").replaceAll("\r\n", "\n") !== original.replaceAll("\r\n", "\n")
    ) {
      throw new Error(
        `Local copy differs: ${name}. Compare and merge it manually before retrying.`,
      );
    }
  }
  const sourceName = `${namespace}/SOURCE.json`;
  const sourceManifest = `${JSON.stringify(
    {
      kitVersion: release.version,
      repository: "https://github.com/AfonsoNG03/ai-native-development-starter-kit",
      hashEncoding: "utf8-lf",
      files: hashes,
    },
    null,
    2,
  )}\n`;
  const existingSource = await inspect(root, sourceName);
  if (!existingSource) changes.push({ name: sourceName, action: "create", data: sourceManifest });
  else if (existingSource.toString("utf8").replaceAll("\r\n", "\n") !== sourceManifest)
    throw new Error(
      `Source manifest differs: ${sourceName}. Compare the recorded kit version before updating.`,
    );
  if (!(await inspect(root, record)))
    changes.push({ name: record, action: "create", data: await initialRecord(root) });
  const override = await inspect(root, "AGENTS.override.md");
  const names = override?.toString("utf8").trim()
    ? ["AGENTS.md", "AGENTS.override.md"]
    : ["AGENTS.md"];
  for (const name of names) {
    const existing = await inspect(root, name);
    if (!existing)
      changes.push({ name, action: "create", data: `# Project instructions\n\n${pointer}\n` });
    else {
      const guidance = new TextDecoder("utf-8", { fatal: true }).decode(existing);
      if (guidance.includes("\0"))
        throw new Error(`Convert ${name} to UTF-8 before appending guidance.`);
      if (!guidance.includes(`](${record})`)) {
        if ((await lstat(join(root, name))).nlink !== 1)
          throw new Error(`Instruction file has multiple hard links: ${name}`);
        const newline = guidance.includes("\r\n") ? "\r\n" : "\n";
        changes.push({
          name,
          action: "append",
          data: `\n\n${pointer}\n`.replaceAll("\n", newline),
          existing,
        });
      }
    }
  }
  return changes;
}

async function adopt(directory, apply) {
  const root = await realpath(resolve(directory));
  const inside = relative(await realpath(starter), root);
  if (!inside || (!inside.startsWith(`..${sep}`) && !isAbsolute(inside) && inside !== ".."))
    throw new Error("Select an existing project outside the starter directory.");
  const changes = await plan(root);
  console.log(`${apply ? "Target" : "Preview"}: ${root}`);
  for (const { name, action } of changes) console.log(`${action} ${name}`);
  if (changes.length === 0) {
    console.log("Already adopted. No changes needed.");
    return;
  }
  if (!apply) {
    console.log("Preview only. Repeat with --apply to install.");
    return;
  }
  await mkdir(join(root, namespace), { recursive: true });
  const lockPath = join(root, namespace, ".adopt.lock");
  const lock = await open(lockPath, "wx");
  try {
    for (const change of await plan(root)) {
      const path = join(root, change.name);
      await mkdir(dirname(path), { recursive: true });
      if (change.action === "append") {
        const current = await inspect(root, change.name);
        if (!current?.equals(change.existing) || (await lstat(path)).nlink !== 1)
          throw new Error(`Changed or linked instruction file: ${change.name}`);
        await appendFile(path, change.data);
      } else await writeFile(path, change.data, { flag: "wx" });
    }
  } finally {
    await lock.close();
    await unlink(lockPath);
  }
  console.log(`Open Codex in the target project and follow ${guide}.`);
}

const args = process.argv.slice(2);
const paths = args.filter((arg) => !arg.startsWith("--"));
if (paths.length !== 1 || args.some((arg) => arg.startsWith("--") && arg !== "--apply")) {
  console.error("Usage: node tooling/adopt.mjs <existing-project-directory> [--apply]");
  process.exitCode = 1;
} else {
  try {
    await adopt(paths[0], args.includes("--apply"));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
