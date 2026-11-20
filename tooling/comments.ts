import { readdir, readFile } from "node:fs/promises";
import { join, posix } from "node:path";
import { type ParserPlugin, parse } from "@babel/parser";

type FileException = { file: string; reason: string };
type CommentException = FileException & { text: string };
type Policy = { comments: CommentException[]; generated: FileException[] };
const excludedDirectories = new Set([
  "node_modules",
  ".git",
  ".next",
  ".expo",
  ".cache",
  ".turbo",
  ".codex",
  "playwright-report",
  "test-results",
]);
const outputDirectory = /^(?:(?:apps|packages)\/[^/]+\/)?(?:artifacts|dist|build|coverage)$/;
const sourceFile = /\.(?:[cm]?[jt]s|[jt]sx)$/i;

export function inspectSource(
  file: string,
  source: string,
  allowed: readonly CommentException[],
): string[] {
  const plugins: ParserPlugin[] = ["decorators-legacy"];
  if (/\.(?:[cm]?ts|tsx)$/i.test(file))
    plugins.push(["typescript", { dts: /\.d\.[cm]?ts$/i.test(file) }]);
  if (/\.(?:jsx?|tsx)$/i.test(file)) plugins.push("jsx");
  const tree = parse(source, {
    sourceType: /\.cjs$/i.test(file) ? "commonjs" : "unambiguous",
    plugins,
    attachComment: false,
    sourceFilename: file,
  });
  const diagnostics: string[] = [];
  for (const comment of tree.comments ?? []) {
    const text = source.slice(comment.start, comment.end).replaceAll("\r\n", "\n");
    if (!allowed.some((entry) => entry.file === file && entry.text === text)) {
      diagnostics.push(
        `${file}:${comment.loc?.start.line}: remove the comment or document a required technical exception.`,
      );
    }
  }
  return diagnostics;
}

export async function checkComments(root: string, policy: Policy): Promise<string[]> {
  for (const entry of [...policy.comments, ...policy.generated]) {
    if (
      !entry.reason.trim() ||
      !entry.file ||
      entry.file !== posix.normalize(entry.file) ||
      entry.file.startsWith("../") ||
      posix.isAbsolute(entry.file) ||
      /[\\*?]/.test(entry.file)
    ) {
      throw new Error("Each exception needs an exact repository-relative file and a reason.");
    }
  }
  const generated = new Set(policy.generated.map(({ file }) => file));
  const findings: string[] = [];
  async function visit(directory: string) {
    for (const entry of await readdir(join(root, directory), { withFileTypes: true })) {
      const file = posix.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (!excludedDirectories.has(entry.name) && !outputDirectory.test(file)) await visit(file);
      } else if (entry.isFile() && sourceFile.test(file) && !generated.has(file)) {
        const source = await readFile(join(root, file), "utf8");
        try {
          findings.push(...inspectSource(file, source, policy.comments));
        } catch (error) {
          throw new Error(`Unable to parse ${file}`, { cause: error });
        }
      }
    }
  }
  await visit(".");
  return findings;
}

if (import.meta.main) {
  const policy = JSON.parse(
    await readFile(new URL("./comment-exceptions.json", import.meta.url), "utf8"),
  );
  const findings = await checkComments(process.cwd(), policy);
  if (findings.length) {
    console.error(findings.join("\n"));
    process.exitCode = 1;
  } else console.log("Source comment policy passed.");
}
