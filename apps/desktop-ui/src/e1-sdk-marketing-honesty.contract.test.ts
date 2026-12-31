import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("E1 SDK marketing honesty · BATCH E · ≠ invent SDK Pass", () => {
  it("design + sdk-pass definition", () => {
    const design = "specs/backend/e1-sdk-marketing-honesty-design-2026-12.md";
    const def = "docs/program/adapter-kit/sdk-pass-definition.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, def))).toBe(true);
    expect(readText(design)).toMatch(/BATCH E/);
    expect(readText(def)).toContain("sdkPassClaimable");
    expect(readText(def)).toContain("false");
    expect(readText(def)).toContain("Published npm");
  });

  it("honesty + kit README link definition", () => {
    expect(readText("docs/program/adapter-kit/honesty.md")).toContain(
      "sdk-pass-definition.md",
    );
    expect(readText("docs/program/adapter-kit/README.md")).toContain(
      "sdk-pass-definition.md",
    );
  });

  it("consume skeleton · engine-contracts · refuse MainShell", () => {
    const pkg = readText("examples/obscur-adapter-consume-skeleton/package.json");
    const src = readText("examples/obscur-adapter-consume-skeleton/src/consume-check.ts");
    expect(pkg).toContain("@obscur-examples/adapter-consume-skeleton");
    expect(pkg).toContain("@obscur/engine-contracts");
    expect(src).toContain("HostEnginePort");
    expect(src).toContain("MainShell");
    expect(src).toContain("@/app/features");
    expect(src).not.toMatch(/from ["']@\/app\/features/);
    expect(src).toContain("SDK Pass not claimed");
    expect(readText("pnpm-workspace.yaml")).toContain("examples/*");
  });

  it("verify + latest artifact", () => {
    expect(readText("package.json")).toContain("\"verify:e1-sdk-marketing-honesty\"");
    expect(readText("package.json")).toContain("\"verify:e1-sdk-marketing-smoke\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "e1-sdk-marketing-honesty.contract.test.ts",
    );
    const latest = join(REPO_ROOT, "docs/handoffs/e1-sdk-marketing-honesty-latest.md");
    expect(existsSync(latest)).toBe(true);
    expect(readText("docs/handoffs/e1-sdk-marketing-honesty-latest.md")).toContain(
      "sdkPassClaimable:** false",
    );
  });
});
