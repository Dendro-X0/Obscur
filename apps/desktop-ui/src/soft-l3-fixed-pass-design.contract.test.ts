import { existsSync, readFileSync } from "node:fs";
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
import { SL3F_VISUAL_STAMP } from "./trust/soft-l3-fixed-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);
const SOAK_JSON = "docs/handoffs/r9c-soft-l3-dual-device-l2-soak-pass-retained.json";
const SOAK_LATEST = "docs/handoffs/r9c-soft-l3-dual-device-l2-soak-latest.json";
const TIP = "docs/handoffs/session-checkpoint-2026-11-30-soft-l3-fixed-pass.md";

describe("Soft L3 Fixed Pass · Tauri remaster (named ask)", () => {
  it("Pass design Landed · claim bar · Tauri surface · named ask retained", () => {
    const design = readText("specs/backend/soft-l3-fixed-pass-design-2026-11.md");
    const spec = readText("docs/frontend-spec-soft-l3-fixed-pass.md");
    const parent = readText("specs/backend/soft-l3-fixed-design-2026-11.md");
    expect(design).toMatch(/\*\*Pass\*\*|Landed \(Pass\)/);
    expect(design).not.toContain("Active=false");
    expect(design).toContain("OBSCUR_SOFT_L3_DUAL_CDP=1");
    expect(design).toContain("OBSCUR_SOFT_L3_FIXED_NAMED_ASK=1");
    expect(design).toContain("dualDeviceSoftL3L2Pass");
    expect(design).toContain("softL3FixedClaimable");
    expect(design).toContain("verify:soft-l3-fixed-pass-design");
    expect(design).toContain("r9c-soft-l3-dual-device-l2-soak.mjs");
    expect(design).toContain("Tauri");
    expect(design).toContain("dev:vite-lab");
    expect(design).toContain("Chrome browser Vite");
    expect(design).toContain("≠ invent");
    expect(parent).toContain("Landed");
    expect(spec).toContain("SoftL3FixedReadinessPanel");
    expect(spec).toContain("__OBSCUR_SOFT_L3_MESH_L2__");
    expect(spec).toContain("Tauri");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("L1 remaster defaults still refuse Fixed Pass without mesh artifact", () => {
    const readiness = evaluateSoftL3FixedReadiness(remasterSoftL3FixedReadinessInput());
    expect(readiness.fixedClaimable).toBe(false);
    expect(softL3DualDeviceMeshL2Met(null)).toBe(false);
    expect(softL3FixedMarketingClaimable(null)).toBe(false);
    expect(SL3F_VISUAL_STAMP).toBe("sl3f");
  });

  it("soak artifact Pass · Fixed claimable under named ask · package verify wired", () => {
    expect(existsSync(join(REPO_ROOT, SOAK_JSON))).toBe(true);
    expect(existsSync(join(REPO_ROOT, TIP))).toBe(true);
    expect(readText(TIP)).toContain("softL3FixedClaimable");
    const soak = JSON.parse(readText(SOAK_JSON)) as {
      verdict?: string;
      dualDeviceSoftL3L2Pass?: boolean;
      softL3FixedClaimable?: boolean;
      softL3FixedNamedAsk?: boolean;
      retainedPassPin?: boolean;
      matrix?: { softL3ExclusiveOpenBoth?: boolean };
    };
    expect(soak.verdict).toBe("Pass");
    expect(soak.retainedPassPin).toBe(true);
    expect(soak.dualDeviceSoftL3L2Pass).toBe(true);
    expect(soak.softL3FixedClaimable).toBe(true);
    expect(soak.softL3FixedNamedAsk).toBe(true);
    expect(soak.matrix?.softL3ExclusiveOpenBoth).toBe(true);
    expect(softL3FixedMarketingClaimable({
      verdict: soak.verdict,
      dualDeviceSoftL3L2Pass: soak.dualDeviceSoftL3L2Pass,
      softL3FixedClaimable: soak.softL3FixedClaimable,
    })).toBe(true);

    const latest = JSON.parse(readText(SOAK_LATEST)) as {
      verdict?: string;
      softL3FixedClaimable?: boolean;
    };
    expect(latest.verdict).toBe("Pass");
    expect(latest.softL3FixedClaimable).toBe(true);

    const r9c = readText("scripts/r9c-soft-l3-dual-device-l2-soak.mjs");
    const r17 = readText("scripts/lib/r17-soft-l3-mesh-leave-demote-cdp.mjs");
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(r9c).toContain("OBSCUR_SOFT_L3_FIXED_NAMED_ASK");
    expect(r9c).toContain("dualDeviceSoftL3L2Pass");
    expect(r9c).toContain("soak-check-only-latest");
    expect(r9c).toContain("retainedPassUnchanged");
    expect(r17).toContain("softL3FixedClaimable");
    expect(r17).toContain("__OBSCUR_SOFT_L3_MESH_L2__");
    expect(rootPkg).toContain("\"verify:soft-l3-fixed-pass-design\"");
    expect(uiPkg).toContain("soft-l3-fixed-pass-design.contract.test.ts");
  });
});
