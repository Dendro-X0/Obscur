import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  continuityDualDeviceL2Met,
  continuityPassMarketingClaimable,
} from "./continuity/continuity-dual-device-l2";
import {
  evaluateContinuityPassReadiness,
  remasterContinuityPassReadinessInput,
} from "./continuity/continuity-pass-readiness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);
const NAMED_ASK_JSON = "docs/handoffs/r6c-continuity-dual-device-l2-named-ask-latest.json";

describe("Continuity Pass tip · remaster face (named ask)", () => {
  it("Pass design Landed · claim bar · remaster · CONTINUITY_PASS_NAMED_ASK", () => {
    const design = readText("specs/backend/continuity-pass-tip-design-2026-11.md");
    const spec = readText("docs/frontend-spec-continuity-pass-tip.md");
    const charter = readText("specs/backend/r6-continuity-pass-band-charter-2026-11.md");
    expect(design).toMatch(/\*\*Pass\*\*|Landed \(Pass\)/);
    expect(design).not.toContain("Active=false");
    expect(design).toContain("OBSCUR_CONTINUITY_PASS_NAMED_ASK=1");
    expect(design).toContain("dualDeviceL2Pass");
    expect(design).toContain("continuityPassClaimable");
    expect(design).toContain("verify:continuity-pass-tip-design");
    expect(design).toContain("runContinuityDualDeviceL2Local");
    expect(design).toContain("Tauri");
    expect(design).toContain("≠ invent");
    expect(charter).toContain("Continuity Pass");
    expect(spec).toContain("ContinuityPassReadinessPanel");
    expect(spec).toContain("__OBSCUR_CONTINUITY_DUAL_DEVICE_L2__");
    expect(spec).toContain("Tauri");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("remaster defaults refuse Continuity marketing without mesh artifact", () => {
    const readiness = evaluateContinuityPassReadiness(remasterContinuityPassReadinessInput());
    expect(readiness.passClaimable).toBe(false);
    expect(continuityDualDeviceL2Met(null)).toBe(false);
    expect(continuityPassMarketingClaimable(null)).toBe(false);
  });

  it("named-ask artifact Pass · Continuity claimable under named ask · verify wired", () => {
    expect(existsSync(join(REPO_ROOT, NAMED_ASK_JSON))).toBe(true);
    const soak = JSON.parse(readText(NAMED_ASK_JSON)) as {
      verdict?: string;
      dualDeviceL2Pass?: boolean;
      continuityPassClaimable?: boolean;
      continuityPassNamedAsk?: boolean;
    };
    expect(soak.verdict).toBe("Pass");
    expect(soak.dualDeviceL2Pass).toBe(true);
    expect(soak.continuityPassClaimable).toBe(true);
    expect(soak.continuityPassNamedAsk).toBe(true);
    expect(continuityPassMarketingClaimable({
      verdict: "Pass",
      dualDeviceL2Pass: soak.dualDeviceL2Pass === true,
      continuityPassClaimable: soak.continuityPassClaimable === true,
    })).toBe(true);

    const local = readText("apps/desktop-ui/src/continuity/continuity-dual-device-l2-local.ts");
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(local).toContain("OBSCUR_CONTINUITY_PASS_NAMED_ASK");
    expect(local).toContain("continuityPassClaimable");
    expect(rootPkg).toContain("\"verify:continuity-pass-tip-design\"");
    expect(uiPkg).toContain("continuity-pass-tip-design.contract.test.ts");
  });
});
