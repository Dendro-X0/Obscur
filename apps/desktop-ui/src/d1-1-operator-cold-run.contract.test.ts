import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runOperatorColdRunLabSoak } from "./shell/operator-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("D1.1 operator cold-run contract", () => {
  it("design locks Pass false · verify:d1-cold", () => {
    const design = readText("specs/backend/d1-1-operator-cold-run-l1-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-1-operator-cold-run.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-cold");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("operator-cold-run-honesty");
    expect(recovery).toContain("D1.1");
    expect(checklist).toContain("verify:d1-cold");
  });

  it("Settings honesty panel surfaces cold-run line", () => {
    const panel = readText("apps/desktop-ui/src/shell/DemoFaceHonestyPanel.tsx");
    const shell = readText("apps/desktop-ui/src/shell/operator-cold-run.ts");
    expect(shell).toContain("runOperatorColdRunLabSoak");
    expect(shell).toContain("operatorColdRunPass: false");
    expect(panel).toContain("operator-cold-run-honesty");
    expect(panel).toContain('data-packaged-demo-claimable="false"');
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("lab soak never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
  });
});
