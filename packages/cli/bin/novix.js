#!/usr/bin/env node
import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { parseArgs } from "node:util";

const load = createRequire(import.meta.url);
const { version } = load("../package.json");
const components = load("../components.json");
const help = `Novix UI ${version}

  novix init               Create src/novix.css for a Tailwind v4 app
  novix add button card    Create TypeScript exports in src/nova/ui (--js for JavaScript)
  novix list               List component modules
  novix search <text>      Find modules by name
  novix doctor             Check installed dependencies and stylesheet

Use --cwd <folder> to select a project, --dry-run to preview writes,
--json for structured output, or --version to print the CLI version.
Install @novix-ui/react@2 separately. Existing files are never overwritten.`;

function inspect(root, file, contents) {
  const target = join(root, file);
  let path = root;
  for (const part of file.split("/")) {
    path = join(path, part);
    const stat = lstatSync(path, { throwIfNoEntry: false });
    if (!stat) return "create";
    if (stat.isSymbolicLink()) throw new Error(`Refusing to follow a symlink in ${file}`);
    if (path !== target && !stat.isDirectory()) throw new Error(`Expected a directory at ${path}`);
    if (path === target && !stat.isFile()) throw new Error(`Expected a file at ${path}`);
  }
  if (readFileSync(path, "utf8") !== contents) throw new Error(`Keeping existing edits in ${file}. Resolve the conflict first.`);
  return "unchanged";
}

function writeFiles(root, files, dryRun) {
  // Validate the whole selection before creating the first file.
  const plan = files.map(([file, contents]) => ({ file, action: inspect(root, file, contents) }));
  if (!dryRun) {
    for (const [index, [file, contents]] of files.entries()) {
      if (plan[index].action === "unchanged") continue;
      mkdirSync(dirname(join(root, file)), { recursive: true });
      writeFileSync(join(root, file), contents, { flag: "wx" });
      plan[index].action = "created";
    }
  }
  return plan;
}

function doctor(root) {
  const app = createRequire(join(root, "package.json"));
  const checks = {};
  for (const name of ["react", "react-dom", "tailwindcss", "@novix-ui/react", "@novix-ui/react/styles.css"]) {
    try {
      app.resolve(name);
      checks[name] = true;
    } catch {
      checks[name] = false;
    }
  }
  checks["src/novix.css"] = lstatSync(join(root, "src/novix.css"), { throwIfNoEntry: false })?.isFile() ?? false;
  return checks;
}

function main() {
  const { values, positionals: [command, ...args] } = parseArgs({
    allowPositionals: true,
    options: {
      cwd: { type: "string", default: process.cwd() },
      "dry-run": { type: "boolean", default: false },
      json: { type: "boolean" },
      js: { type: "boolean" },
      ts: { type: "boolean" },
      yes: { type: "boolean", short: "y" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "V" },
    },
  });
  const print = (data, message) => console.log(values.json ? JSON.stringify(data) : message);
  if (values.version) return print({ version }, version);
  if (!command || values.help || command === "help") return print({ help }, help);
  if (command === "list" || command === "search") {
    const query = args.join(" ").trim().toLowerCase();
    if (command === "search" && !query) throw new Error("Usage: novix search <text>");
    const matches = components.filter((name) => name.includes(query));
    return print(matches, matches.join("\n") || "No matching components.");
  }

  const root = realpathSync(values.cwd);
  if (command === "doctor") {
    const checks = doctor(root);
    const ok = Object.values(checks).every(Boolean);
    if (!ok) process.exitCode = 1;
    return print({ ok, checks }, Object.entries(checks).map(([key, found]) => `${found ? "Found" : "Missing"}  ${key}`).join("\n"));
  }

  if (values.ts && values.js) throw new Error("Use either --ts or --js.");
  let files;
  let next;
  if (command === "init" && !args.length) {
    files = [["src/novix.css", '@import "@novix-ui/react/styles.css";\n@source "./";\n']];
    next = "Install @novix-ui/react@2 and import ./novix.css in your app entry inside src.";
  } else if (command === "add" && args.length) {
    const names = [...new Set(args.map((name) => name.toLowerCase()))];
    const unknown = names.filter((name) => !components.includes(name));
    if (unknown.length) throw new Error(`Unknown component: ${unknown.join(", ")}. Run novix list.`);
    const extension = values.js ? "js" : "ts";
    files = names.map((name) => [`src/nova/ui/${name}.${extension}`, `export * from "@novix-ui/react/${name}";\n`]);
    next = "These modules re-export @novix-ui/react. Install the package separately.";
  } else {
    throw new Error(`Unsupported command or arguments: ${command}. Run novix --help.`);
  }

  const dryRun = values["dry-run"];
  const plan = writeFiles(root, files, dryRun);
  const lines = plan.map(({ file, action }) => `${action === "create" ? "would create" : action}  ${file}`);
  print({ command, dryRun, files: plan, next }, [...lines, next].join("\n"));
}

try {
  main();
} catch (error) {
  console.error(process.argv.includes("--json") ? JSON.stringify({ error: error.message }) : error.message);
  process.exitCode = 1;
}
