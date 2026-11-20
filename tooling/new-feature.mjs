import { constants } from "node:fs";
import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const [slug, ...extra] = process.argv.slice(2);
if (extra.length || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(slug ?? "") || slug?.length > 70) {
  console.error("Usage: npm run feature -- feature-name");
  process.exitCode = 1;
} else {
  const work = new URL("../docs/work/", import.meta.url);
  const target = new URL(`${slug}.md`, work);
  await mkdir(work, { recursive: true });
  try {
    await copyFile(
      new URL("../docs/templates/FEATURE.md", import.meta.url),
      target,
      constants.COPYFILE_EXCL,
    );
    console.log(fileURLToPath(target));
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    console.error("A work brief already exists for this name.");
    process.exitCode = 1;
  }
}
