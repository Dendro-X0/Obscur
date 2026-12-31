import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("M6 Platform / SDK design · M6a Landed · M6b Pass retained", () => {
  it("design M6a Landed · M6b Pass · refuse SDK Pass invent · Cut13 disambiguation", () => {
    const design = readText("specs/backend/m6-platform-sdk-design-2026-11.md");
    const spec = readText("docs/frontend-spec-m6-platform-sdk.md");
    const vision = readText("specs/backend/obscur-platform-service-vision-2026-10.md");
    expect(design).toMatch(/M6a Pass/);
    expect(design).toMatch(/Landed \(L1\)/);
    expect(design).toMatch(/M6b Pass/);
    expect(design).toContain("adapter kit");
    expect(design).toContain("naming.md");
    expect(design).toContain("CarrierPort");
    expect(design).toContain("verify:m6-platform-sdk-design");
    expect(design).toContain("verify:m6a-platform-adapter-kit");
    expect(design).toContain("verify:m6b-platform-naming");
    expect(design).toContain("verify:m6b-w2-naming");
    expect(design).toContain("verify:m6b-w3-naming");
    expect(design).toContain("soak:m6a-adapter-kit-consume");
    expect(design).toMatch(/Cut 13|Cut13/);
    expect(design).toContain("≠ invent");
    expect(vision).toContain("Obscur-Nostr");
    expect(spec).toMatch(/M6a Pass/);
    expect(spec).toMatch(/M6b Pass/);
    expect(spec).toContain("remaster");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("kit + naming shelf · verify wired", () => {
    expect(existsSync(join(REPO_ROOT, "docs/program/adapter-kit/README.md"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "docs/program/adapter-kit/naming.md"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "docs/program/adapter-kit/published-adapter.md"))).toBe(true);
    const rootPkg = readText("package.json");
    expect(rootPkg).toContain("\"verify:m6b-w3-naming\"");
    expect(rootPkg).toContain("\"soak:m6a-adapter-kit-consume\"");
    expect(readText("apps/desktop-ui/package.json")).toContain("m6b-w3-naming.contract.test.ts");
  });

  it("gap-map M6a Pass · M6b Pass · M4b Pass retained · foundation present", () => {
    const gap = readText("specs/backend/strategic-product-gap-map-2026-11.md");
    expect(gap).toMatch(/M6a[\s\S]*\*\*Pass\*\*/);
    expect(gap).toMatch(/M6b[\s\S]*\*\*Pass\*\*/);
    expect(gap).toMatch(/M4b[\s\S]*\*\*Pass\*\*/);
    expect(existsSync(join(REPO_ROOT, "packages/libobscur/src/carriers/mod.rs"))).toBe(true);
  });
});
