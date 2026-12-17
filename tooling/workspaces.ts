import { spawnSync } from "node:child_process";
import { glob, readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

function run(args: string[]) {
  const result = spawnSync(process.execPath, args, { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const workspaces: string[] = [];
for (const group of ["packages", "apps"]) {
  for await (const folder of glob(`${group}/*`)) {
    if (!(await stat(folder)).isDirectory()) continue;
    await stat(join(folder, "package.json"));
    workspaces.push(folder.replaceAll("\\", "/"));
  }
}

const mode = process.argv[2];
switch (mode) {
  case "graph": {
    const cli = fileURLToPath(
      new URL("../node_modules/dependency-cruiser/bin/dependency-cruiser.mjs", import.meta.url),
    );
    run([cli, "--config", ".dependency-cruiser.cjs", "tooling", ...workspaces]);
    break;
  }
  case "types": {
    const cli = fileURLToPath(new URL("../node_modules/typescript/bin/tsc", import.meta.url));
    for (const folder of workspaces) {
      run([
        cli,
        "-p",
        join(folder, "tsconfig.json"),
        "--strict",
        "--noUncheckedIndexedAccess",
        "--exactOptionalPropertyTypes",
        "--noUnusedLocals",
        "--noUnusedParameters",
        "--noEmit",
      ]);
    }
    break;
  }
  case "verify": {
    if (workspaces.length === 0) console.log("No product workspaces yet. Foundation checks apply.");
    const npm = process.env.npm_execpath;
    if (!npm) throw new Error("Use npm run check:products from the repository root.");
    for (const folder of workspaces) {
      const manifest = JSON.parse(await readFile(join(folder, "package.json"), "utf8"));
      const scripts =
        folder.startsWith("apps/") || manifest.scripts?.build !== undefined
          ? ["test", "build"]
          : ["test"];
      for (const script of scripts) {
        if (!manifest.scripts?.[script]?.trim())
          throw new Error(`${folder}/package.json must define a ${script} script.`);
        run([npm, "run", script, "--workspace", `./${folder}`]);
      }
    }
    break;
  }
  default:
    throw new Error("Expected graph, types or verify.");
}
