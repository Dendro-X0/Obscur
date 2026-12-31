import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("FP1 further polish · readiness Copy strip", () => {
  it("design + frontend spec lock readiness polish · no invent Pass", () => {
    const design = readText(
      "specs/backend/fp1-product-visual-further-polish-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-fp1-product-visual-further-polish.md");
    expect(design).toContain("SoftL3ContactReadinessPanel");
    expect(design).toContain("ContinuityPassReadinessPanel");
    expect(design).toContain("verify:fp1-visual");
    expect(design).toContain("_cue_retired_fp1");
    expect(spec).toContain("soft-l3-contact-readiness-refresh");
    expect(spec).toContain("continuity-pass-readiness-refresh");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Soft L3 readiness keeps Refresh · drops Copy theater", () => {
    const panel = readText(
      "apps/desktop-ui/src/trust/SoftL3ContactReadinessPanel.tsx",
    );
    expect(panel).toContain('data-obscur-visual="fp1"');
    expect(panel).toContain("soft-l3-contact-readiness-refresh");
    expect(panel).toContain("soft-l3-contact-readiness-honesty");
    expect(panel).toContain("soft-l3-contact-readiness-summary");
    expect(panel).toContain("soft-l3-contact-criterion");
    expect(panel).toContain("Soft L3 invent not claimed");
    expect(panel).not.toContain("copyMessagePlaintext");
    expect(panel).not.toContain("Copy-copy");
    expect(panel).not.toContain("soft-l3-contact-readiness-copy");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Continuity readiness keeps Refresh · drops Copy theater", () => {
    const panel = readText(
      "apps/desktop-ui/src/continuity/ContinuityPassReadinessPanel.tsx",
    );
    expect(panel).toContain('data-obscur-visual="fp1"');
    expect(panel).toContain("continuity-pass-readiness-refresh");
    expect(panel).toContain("continuity-pass-readiness-honesty");
    expect(panel).toContain("continuity-pass-readiness-summary");
    expect(panel).toContain("continuity-pass-criterion");
    expect(panel).toContain("Continuity invent not claimed");
    expect(panel).not.toContain("copyMessagePlaintext");
    expect(panel).not.toContain("Copy-copy");
    expect(panel).not.toContain("continuity-pass-readiness-copy");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("retired readiness Copy pins quarantined", () => {
    const readme = readText("apps/desktop-ui/src/_cue_retired_fp1/README.md");
    const vitest = readText("apps/desktop-ui/vitest.config.ts");
    expect(readme).toContain("FP1");
    expect(vitest).toContain("_cue_retired_fp1");
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/_cue_retired_fp1/r1343-remaster-soft-contact-readiness-copy.contract.test.ts",
    ))).toBe(true);
  });
});
