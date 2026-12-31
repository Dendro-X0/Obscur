import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  softL3DualDeviceMeshL2Met,
  softL3FixedMarketingClaimable,
} from "./trust/soft-l3-dual-device-l2";
import {
  evaluateSoftL3FixedReadiness,
  remasterSoftL3FixedReadinessInput,
} from "./trust/soft-l3-fixed-readiness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Soft L3 Fixed · design companion (≠ Pass invent)", () => {
  it("design is Active or Landed · Pass definition · mesh L2 owed · Fixed invent closed", () => {
    const design = readText("specs/backend/soft-l3-fixed-design-2026-11.md");
    const spec = readText("docs/frontend-spec-soft-l3-fixed.md");
    expect(design).toMatch(/\*\*Active \(design\)\*\*|\*\*Landed \(L1\)\*\*/);
    expect(design).not.toContain("Active=false");
    expect(design).toContain("≠ Pass invent");
    expect(design).toContain("F1");
    expect(design).toContain("F5");
    expect(design).toContain("softL3FixedMarketingClaimable");
    expect(design).toContain("softL3DualDeviceMeshL2Met");
    expect(design).toContain("dualDeviceSoftL3L2Pass");
    expect(design).toContain("verify:soft-l3-fixed-design");
    expect(design).toContain("viable-with-constraints");
    expect(design).toContain("LocalPass");
    expect(design).toContain("Soft L3 contact Pass");
    expect(spec).toContain("SoftL3FixedReadinessPanel");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("readiness defaults: sticky met · mesh L2 owed · marketing false without artifact", () => {
    const input = remasterSoftL3FixedReadinessInput();
    const readiness = evaluateSoftL3FixedReadiness(input);
    expect(input.dualDeviceSoftL3L2Pass).toBe(false);
    expect(readiness.fixedClaimable).toBe(false);
    expect(readiness.criteria.find((c) => c.id === "crm_sticky")?.state).toBe("met");
    expect(readiness.criteria.find((c) => c.id === "dual_device_soft_l3_l2")?.state).toBe("owed");
    expect(softL3DualDeviceMeshL2Met(null)).toBe(false);
    expect(softL3FixedMarketingClaimable(null)).toBe(false);
    expect(softL3DualDeviceMeshL2Met({
      verdict: "LocalPass",
      dualDeviceSoftL3L2Pass: true,
    })).toBe(false);
    expect(softL3FixedMarketingClaimable({
      verdict: "Pass",
      dualDeviceSoftL3L2Pass: true,
      softL3FixedClaimable: false,
    })).toBe(false);
  });

  it("panel + gates refuse invent · package verify wired · no MainShell", () => {
    const panel = readText("apps/desktop-ui/src/trust/SoftL3FixedReadinessPanel.tsx");
    const dual = readText("apps/desktop-ui/src/trust/soft-l3-dual-device-l2.ts");
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(panel).toContain("softL3FixedMarketingClaimable");
    expect(panel).toContain("Soft L3 invent not claimed");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(dual).toContain("softL3DualDeviceMeshL2Met");
    expect(dual).toContain('verdict === "Pass"');
    expect(rootPkg).toContain("\"verify:soft-l3-fixed-design\"");
    expect(uiPkg).toContain("soft-l3-fixed-design.contract.test.ts");
  });
});
