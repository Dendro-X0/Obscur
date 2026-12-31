import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("B4 adapter-kit consume reaffirm · BATCH B · ≠ SDK Pass invent", () => {
  it("design + checklist", () => {
    const design = "specs/backend/b4-adapter-kit-consume-reaffirm-design-2026-12.md";
    const checklist = "docs/program/operator-qa-ladder-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(readText(design)).toMatch(/BATCH B/);
    expect(readText(design)).toContain("soak:m6a-adapter-kit-consume");
    expect(readText(design)).toMatch(/≠ invent SDK Pass|SDK Pass invent/);
    expect(readText(checklist)).toMatch(/B4/);
  });

  it("soak script + verifies wired · refuse MainShell", () => {
    const soak = readText("scripts/m6a-adapter-kit-consume-soak.mjs");
    expect(soak).toContain("SDK Pass invent");
    expect(soak).toContain("published-adapter.md");
    expect(readText("package.json")).toContain("\"soak:m6a-adapter-kit-consume\"");
    expect(readText("package.json")).toContain("\"verify:m6a-platform-adapter-kit\"");
    expect(readText("package.json")).toContain("\"verify:b4-adapter-kit-reaffirm\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "b4-adapter-kit-reaffirm.contract.test.ts",
    );
  });

  it("latest soak artifact present · SDK Pass not invented", () => {
    const md = "docs/handoffs/m6a-adapter-kit-consume-soak-latest.md";
    expect(existsSync(join(REPO_ROOT, md))).toBe(true);
    const text = readText(md);
    expect(text).toMatch(/Verdict:/);
    expect(text).toMatch(/SDK Pass invent/);
    expect(text).not.toMatch(/from ["']@\/app\/features/);
  });
});
