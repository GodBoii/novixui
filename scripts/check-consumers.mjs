import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, renameSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// A clean directory prevents a missing file or dependency from being resolved
// through the monorepo. Both production builds use the same npm archives.
const cwd = mkdtempSync(join(tmpdir(), "novix-consumer-"));
const env = { ...process.env, NEXT_TELEMETRY_DISABLED: "1" };
const run = (cmd, args) =>
  execFileSync(cmd, args, { cwd, env, stdio: "inherit" });
const bin = (name, ...args) => run(join(cwd, "node_modules/.bin", name), args);

try {
  cpSync("tests/consumer", cwd, {
    recursive: true,
    filter: (src) => !/(^|[/\\])(node_modules|dist|\.next)$/.test(src),
  });
  // Render the locked release independently. A candidate can never generate
  // its own reference image, even on a clean CI runner.
  run("npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund"]);
  bin("novix", "init");
  bin("novix", "add", "button");
  bin("vite", "build", "--outDir", "reference");
  rmSync(join(cwd, "src/novix.css"));
  rmSync(join(cwd, "src/nova/ui/button.ts"));

  for (const name of ["react", "cli"]) {
    execFileSync(process.execPath, ["scripts/pack-release.mjs", name, cwd], {
      stdio: "inherit",
    });
    renameSync(join(cwd, "candidate.tgz"), join(cwd, name + ".tgz"));
  }
  run("npm", [
    "install",
    "--no-save",
    "--ignore-scripts",
    "--no-audit",
    "--no-fund",
    "./react.tgz",
    "./cli.tgz",
  ]);
  const { packages } = JSON.parse(
    readFileSync(join(cwd, "node_modules/.package-lock.json"), "utf8"),
  );
  for (const name of ["react", "cli"]) {
    if (
      packages["node_modules/@novix-ui/" + name]?.resolved !==
      "file:" + name + ".tgz"
    ) {
      throw new Error("npm did not install the local " + name + " archive");
    }
  }
  bin("novix", "init");
  bin("novix", "add", "button");
  bin("novix", "doctor");
  bin("tsc", "--noEmit");
  bin("vite", "build");
  bin("next", "build", "--webpack");
  execFileSync(
    resolve("node_modules/.bin/playwright"),
    [
      "test",
      "--config",
      "tests/browser/playwright.config.mjs",
      ...process.argv.slice(2),
    ],
    { stdio: "inherit", env: { ...env, CONSUMER_DIR: cwd } },
  );
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
