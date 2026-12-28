import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { expect, test } from "vitest";

test("draft notes include only unreleased commits, grouped and escaped", () => {
  const cwd = mkdtempSync(join(tmpdir(), "novix-notes-"));
  const git = (...args: string[]) => execFileSync("git", args, { cwd });
  const commit = (subject: string) =>
    git("commit", "--no-gpg-sign", "--allow-empty", "-m", subject);
  const notes = () =>
    execFileSync(process.execPath, [resolve("scripts/changelog.mjs")], {
      cwd,
      encoding: "utf8",
    });
  try {
    git("init", "-q");
    git("config", "user.name", "Test Author");
    git("config", "user.email", "fixture@example.invalid");
    commit("feat: first release");
    expect(notes()).toContain("first release");
    git("tag", "v2.0.0");
    expect(notes()).toContain("No unreleased changes.");
    commit("feat(button)!: rename selected prop");
    git("tag", "v3.0.0-beta.1");
    commit("fix: show <Input> for @test");
    const draft = notes();
    expect(draft).toContain("since v2.0.0");
    expect(draft).not.toContain("first release");
    expect(draft).toContain("## Breaking changes\n\n- rename selected prop");
    expect(draft).toContain("## Fixes\n\n- show \\<Input\\> for \\@test");
    expect(draft).not.toContain("Test Author");
    expect(draft).not.toContain("## Features");
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});
