import { execFileSync } from "node:child_process";

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8" }).trimEnd();
const tag = git("tag", "--merged", "HEAD", "--sort=-version:refname")
  .split("\n")
  .find((name) => /^v\d+\.\d+\.\d+$/.test(name));
const range = tag ? tag + "..HEAD" : "HEAD";
const sections = [
  ["Breaking changes", /^[a-z]+(?:\([^)]+\))?!:|^breaking\b/i],
  ["Features", /^(feat(\([^)]+\))?:|add\b)/i],
  ["Fixes", /^(fix(\([^)]+\))?:|fix\b|revert\b)/i],
  ["Documentation", /^(docs?(\([^)]+\))?:|document\b)/i],
  ["Other changes", /.*/],
].map(([heading, pattern]) => ({ heading, pattern, entries: [] }));
const commits = git("log", "--no-merges", "--format=%h %s", range)
  .split("\n")
  .filter(Boolean);
for (const line of commits) {
  const subject = line.slice(line.indexOf(" ") + 1);
  sections.find(({ pattern }) => pattern.test(subject)).entries.push(line);
}
console.log("# Novix UI changes" + (tag ? " since " + tag : "") + "\n");
if (!commits.length) console.log("No unreleased changes.");
for (const { heading, entries } of sections) {
  if (!entries.length) continue;
  console.log("## " + heading + "\n");
  for (const line of entries) {
    const [hash, ...words] = line.split(" ");
    const title = words.join(" ").replace(/^[a-z]+(?:\([^)]+\))?!?:\s*/i, "");
    const safe = title.replace(/[\\`*_{}[\]()<>!#@|]/g, "\\$&");
    console.log("- " + safe + " (`" + hash + "`)");
  }
  console.log();
}
