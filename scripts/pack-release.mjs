import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const [name, destination] = process.argv.slice(2);
assert(["cli", "react"].includes(name), "Only cli and react can be staged");
const cwd = resolve("packages", name);
const pkg = JSON.parse(readFileSync(join(cwd, "package.json"), "utf8"));
assert.equal(pkg.name, "@novix-ui/" + name);
assert(!pkg.private);
assert.equal(pkg.publishConfig.access, "public");
assert.equal(pkg.repository.url, "git+https://github.com/Pcmhacker-piro/novixui.git");
assert.equal(pkg.repository.directory, "packages/" + name);

const dir = mkdtempSync(join(tmpdir(), "novix-pack-"));
try {
  const [archive] = JSON.parse(execFileSync("npm", [
    "pack", "--json", "--ignore-scripts", "--pack-destination", dir,
  ], { cwd, encoding: "utf8" }));
  assert.equal(archive.name, pkg.name);
  assert.equal(archive.version, pkg.version);
  const files = new Set(archive.files.map(({ path }) => path));
  const required = ["package.json", "README.md", "LICENSE"];
  if (name === "cli") {
    required.push("bin/novix.js", "components.json");
  } else {
    for (const entry of Object.values(pkg.exports)) {
      const paths = typeof entry === "string" ? [entry] :
        [...Object.values(entry.import), ...Object.values(entry.require)];
      required.push(...paths.map((path) => path.replace(/^\.\//, "")));
    }
  }
  for (const file of required) assert(files.has(file), "Missing " + file);
  for (const file of files) {
    if (name === "react" && /^dist\/[\w-]+\.(?:js|cjs|d\.ts|d\.cts|css)$/.test(file)) continue;
    assert(required.includes(file), "Unexpected file: " + file);
  }
  console.log(archive.id, files.size, "files", archive.integrity);
  if (destination) copyFileSync(join(dir, archive.filename), join(destination, "candidate.tgz"));
} finally {
  rmSync(dir, { recursive: true, force: true });
}
