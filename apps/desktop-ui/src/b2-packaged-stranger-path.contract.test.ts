import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("B2 packaged stranger path · BATCH B · ≠ invent M1e Pass", () => {
  it("design + frontend/ops spec + checklist", () => {
    const design = "specs/backend/b2-packaged-stranger-path-design-2026-12.md";
    const spec = "docs/frontend-spec-b2-packaged-stranger-path.md";
    const checklist = "docs/program/operator-qa-ladder-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toMatch(/BATCH B/);
    expect(readText(design)).toContain("verify:m1e-cdp");
    expect(readText(design)).toMatch(/not a new Pass invent|≠ invent new M1e Pass/i);
    expect(readText(spec)).toContain("m1e-stranger-cdp-soak-latest.md");
    expect(readText(checklist)).toContain("verify:m1e-cdp");
    expect(readText(checklist)).toMatch(/B2/);
  });

  it("M1e CDP soak script + verify wired · non-claims retained", () => {
    const soak = readText("scripts/m1e-stranger-cdp-soak.mjs");
    expect(soak).toContain("Soft L3 Fixed");
    expect(soak).toContain("OBSCUR_CDP_URL");
    expect(soak).toContain("m1e-stranger-cdp-soak-latest.md");
    expect(readText("package.json")).toContain("\"verify:m1e-cdp\"");
    expect(readText("package.json")).toContain("\"verify:b2-packaged-stranger-path\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "b2-packaged-stranger-path.contract.test.ts",
    );
  });

  it("latest soak artifact present · Soft L3 Fixed not claimed in non-claims", () => {
    const mdPath = join(REPO_ROOT, "docs/handoffs/m1e-stranger-cdp-soak-latest.md");
    expect(existsSync(mdPath)).toBe(true);
    const md = readText("docs/handoffs/m1e-stranger-cdp-soak-latest.md");
    expect(md).toMatch(/Verdict:/);
    expect(md).toMatch(/Soft L3 Fixed/);
    expect(md).not.toMatch(/from ["']@\/app\/features/);
  });
});
