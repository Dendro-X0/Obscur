import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  softL3ContactDualDeviceMeshL2Met,
  softL3ContactMarketingClaimable,
} from "./trust/soft-l3-dual-device-l2";
import {
  evaluateSoftL3ContactReadiness,
  remasterSoftL3ContactReadinessInput,
} from "./trust/soft-l3-contact-readiness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);
const SOAK_JSON = "docs/handoffs/r9c-soft-l3-dual-device-l2-soak-pass-retained.json";
const TIP = "docs/handoffs/session-checkpoint-2026-11-30-soft-l3-contact-pass.md";

describe("Soft L3 contact Pass · Tauri remaster (named ask)", () => {
  it("Pass design Landed · claim bar · Tauri · CONTACT_NAMED_ASK", () => {
    const design = readText("specs/backend/soft-l3-contact-pass-design-2026-11.md");
    const spec = readText("docs/frontend-spec-soft-l3-contact-pass.md");
    const parent = readText("specs/backend/soft-l3-contact-pass-remaster-design-2026-11.md");
    expect(design).toMatch(/\*\*Pass\*\*|Landed \(Pass\)/);
    expect(design).not.toContain("Active=false");
    expect(design).toContain("OBSCUR_SOFT_L3_DUAL_CDP=1");
    expect(design).toContain("OBSCUR_SOFT_L3_CONTACT_NAMED_ASK=1");
    expect(design).toContain("softL3ContactDualDeviceL2Pass");
    expect(design).toContain("softL3ContactClaimable");
    expect(design).toContain("verify:soft-l3-contact-pass-design");
    expect(design).toContain("r9c-soft-l3-dual-device-l2-soak.mjs");
    expect(design).toContain("Tauri");
    expect(design).toContain("dev:vite-lab");
    expect(design).toContain("Chrome browser Vite");
    expect(design).toContain("≠ invent");
    expect(parent).toContain("Soft L3 contact Pass Landed");
    expect(spec).toContain("SoftL3ContactReadinessPanel");
    expect(spec).toContain("__OBSCUR_SOFT_L3_MESH_L2__");
    expect(spec).toContain("Tauri");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("remaster defaults refuse contact marketing without mesh artifact", () => {
    const readiness = evaluateSoftL3ContactReadiness(remasterSoftL3ContactReadinessInput());
    expect(readiness.contactClaimable).toBe(false);
    expect(softL3ContactDualDeviceMeshL2Met(null)).toBe(false);
    expect(softL3ContactMarketingClaimable(null)).toBe(false);
  });

  it("soak artifact Pass · contact claimable under named ask · verify wired", () => {
    expect(existsSync(join(REPO_ROOT, SOAK_JSON))).toBe(true);
    expect(existsSync(join(REPO_ROOT, TIP))).toBe(true);
    expect(readText(TIP)).toContain("softL3ContactClaimable");
    const soak = JSON.parse(readText(SOAK_JSON)) as {
      verdict?: string;
      softL3ContactDualDeviceL2Pass?: boolean;
      softL3ContactClaimable?: boolean;
      softL3ContactNamedAsk?: boolean;
      retainedPassPin?: boolean;
      matrix?: { softL3ExclusiveOpenBoth?: boolean };
    };
    expect(soak.verdict).toBe("Pass");
    expect(soak.retainedPassPin).toBe(true);
    expect(soak.softL3ContactDualDeviceL2Pass).toBe(true);
    expect(soak.softL3ContactClaimable).toBe(true);
    expect(soak.softL3ContactNamedAsk).toBe(true);
    expect(soak.matrix?.softL3ExclusiveOpenBoth).toBe(true);
    expect(softL3ContactMarketingClaimable({
      verdict: "Pass",
      softL3ContactDualDeviceL2Pass: soak.softL3ContactDualDeviceL2Pass === true,
      softL3ContactClaimable: soak.softL3ContactClaimable === true,
    })).toBe(true);

    const r9c = readText("scripts/r9c-soft-l3-dual-device-l2-soak.mjs");
    const r17 = readText("scripts/lib/r17-soft-l3-mesh-leave-demote-cdp.mjs");
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(r9c).toContain("OBSCUR_SOFT_L3_CONTACT_NAMED_ASK");
    expect(r9c).toContain("softL3ContactDualDeviceL2Pass");
    expect(r9c).toContain("soak-check-only-latest");
    expect(r17).toContain("softL3ContactClaimable");
    expect(rootPkg).toContain("\"verify:soft-l3-contact-pass-design\"");
    expect(uiPkg).toContain("soft-l3-contact-pass-design.contract.test.ts");
  });
});
