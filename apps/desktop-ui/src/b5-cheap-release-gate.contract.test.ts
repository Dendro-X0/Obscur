import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("B5 cheap release-gate · BATCH B close · ≠ Full Release invent", () => {
  it("design + checklist", () => {
    const design = "specs/backend/b5-cheap-release-gate-design-2026-12.md";
    const checklist = "docs/program/operator-qa-ladder-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(readText(design)).toMatch(/BATCH B/);
    expect(readText(design)).toContain("ci:local:all-cheap");
    expect(readText(design)).toContain("verify:operator-qa-ladder");
    expect(readText(design)).toMatch(/Full Release/);
    expect(readText(checklist)).toMatch(/B5/);
  });

  it("smoke runner + verify wired", () => {
    const runner = readText("scripts/b5-cheap-release-gate.mjs");
    expect(runner).toContain("ci:local:all-cheap");
    expect(runner).toContain("verify:operator-qa-ladder");
    expect(runner).toContain("fullReleaseInvented: false");
    expect(readText("package.json")).toContain("\"verify:b5-cheap-release-gate\"");
    expect(readText("package.json")).toContain("\"verify:b5-cheap-release-smoke\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "b5-cheap-release-gate.contract.test.ts",
    );
  });

  it("latest artifact · Full Release not invented", () => {
    const latest = join(REPO_ROOT, "docs/handoffs/b5-cheap-release-gate-latest.md");
    expect(existsSync(latest)).toBe(true);
    const md = readText("docs/handoffs/b5-cheap-release-gate-latest.md");
    expect(md).toContain("Full Release invented:** false");
  });
});
