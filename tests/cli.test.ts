import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, expect, test } from "vitest";
import cli from "../packages/cli/package.json";
import react from "../packages/react/package.json";

const directories: string[] = [];
function fixture() {
  const cwd = mkdtempSync(join(tmpdir(), "novix-test-"));
  directories.push(cwd);
  return cwd;
}

afterEach(() => {
  for (const cwd of directories.splice(0)) rmSync(cwd, { recursive: true, force: true });
});

function run(cwd: string, ...args: string[]) {
  return spawnSync(process.execPath, [resolve("packages/cli/bin/novix.js"), "--cwd", cwd, ...args], {
    encoding: "utf8",
  });
}

test("CLI version and component list match the packages", () => {
  const cwd = fixture();
  expect(run(cwd, "--version").stdout.trim()).toBe(cli.version);
  const modules = Object.keys(react.exports)
    .filter((key) => ![".", "./styles.css", "./icons", "./tokens", "./animations"].includes(key))
    .map((key) => key.slice(2));
  expect(JSON.parse(run(cwd, "list", "--json").stdout)).toEqual(modules);
  expect(run(cwd, "search", "BUTTON").stdout).toContain("icon-button");
});

test("init and add write usable files only when requested", () => {
  const cwd = fixture();
  expect(run(cwd, "init", "--dry-run").stdout).toContain("would create");
  expect(run(cwd, "add", "button", "--dry-run").status).toBe(0);
  expect(readdirSync(cwd)).toEqual([]);
  expect(run(cwd, "init", "-y").status).toBe(0);
  expect(readFileSync(join(cwd, "src/novix.css"), "utf8")).toContain('@import "@novix-ui/react/styles.css"');
  expect(run(cwd, "add", "button", "card", "button").status).toBe(0);
  expect(readFileSync(join(cwd, "src/nova/ui/button.ts"), "utf8")).toBe('export * from "@novix-ui/react/button";\n');
  expect(run(cwd, "add", "button").stdout).toContain("unchanged");
  expect(run(cwd, "add", "tabs", "--js").stdout).toContain("tabs.js");
  expect(run(cwd, "doctor").status).toBe(1);
});

test("rejects unknown names, unsupported operations and conflicting files before writing", () => {
  const cwd = fixture();
  expect(run(cwd, "add", "button", "../x").status).toBe(1);
  expect(run(cwd, "update").status).toBe(1);
  expect(readdirSync(cwd)).toEqual([]);
  expect(run(cwd, "add", "button").status).toBe(0);
  const ui = join(cwd, "src/nova/ui");
  writeFileSync(join(ui, "button.ts"), "my edits");
  expect(run(cwd, "add", "card", "button").status).toBe(1);
  expect(readFileSync(join(ui, "button.ts"), "utf8")).toBe("my edits");
  expect(readdirSync(ui)).toEqual(["button.ts"]);
});

test("refuses to write through a directory symlink", () => {
  const cwd = fixture();
  const outside = fixture();
  symlinkSync(outside, join(cwd, "src"), "junction");
  expect(run(cwd, "init").status).toBe(1);
  expect(run(cwd, "add", "button").status).toBe(1);
  expect(readdirSync(outside)).toEqual([]);
});
