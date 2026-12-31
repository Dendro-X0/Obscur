import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  continuityLiveL3MarketingClaimable,
  continuityLiveRestoreL3Met,
} from "./continuity/continuity-live-restore-l3";
import {
  evaluateContinuityLiveRestoreL3Readiness,
  remasterContinuityLiveRestoreL3ReadinessInput,
} from "./continuity/continuity-live-restore-l3-readiness";
import {
  evaluateContinuityPassReadiness,
  remasterContinuityPassReadinessInput,
} from "./continuity/continuity-pass-readiness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("M4b Continuity live-restore · Pass (L3) · L1 harness retained", () => {
  it("design Pass · dual CDP soak · refuse live delta invent", () => {
    const design = readText("specs/backend/m4b-continuity-live-restore-design-2026-11.md");
    const spec = readText("docs/frontend-spec-m4b-continuity-live-restore.md");
    expect(design).toMatch(/\*\*Pass\*\*/);
    expect(design).toMatch(/Landed \(L1/);
    expect(design).toContain("OBSCUR_CONTINUITY_LIVE_L3_NAMED_ASK=1");
    expect(design).toContain("verify:m4b-continuity-live-restore");
    expect(design).toContain("ContinuityLiveRestoreL3ReadinessPanel");
    expect(design).toContain("__OBSCUR_CONTINUITY_LIVE_RESTORE_L3__");
    expect(design).toMatch(/Out of M4b v1|live delta/);
    expect(design).toContain("≠ invent");
    expect(spec).toContain("ContinuityLiveRestoreL3ReadinessPanel");
    expect(spec).toContain("__OBSCUR_CONTINUITY_LIVE_RESTORE_L3__");
    expect(spec).toContain("live_restore_l3");
    expect(spec).toContain("__OBSCUR_CONTINUITY_PORTS__");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("modules mounted · ports hook · remaster defaults without artifact leave L3 owed · Pass v1 untouched", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    const panel = readText("apps/desktop-ui/src/continuity/ContinuityLiveRestoreL3ReadinessPanel.tsx");
    const windowKey = readText("apps/desktop-ui/src/continuity/continuity-live-restore-l3-window.ts");
    expect(door).toContain("ContinuityLiveRestoreL3ReadinessPanel");
    expect(door).toContain("__OBSCUR_CONTINUITY_PORTS__");
    expect(panel).toContain("continuity-live-restore-l3-readiness");
    expect(panel).toContain("data-live-restore-l3");
    expect(readText("apps/desktop-ui/src/continuity/continuity-live-restore-l3-readiness.ts"))
      .toContain("live_restore_l3");
    expect(windowKey).toContain("__OBSCUR_CONTINUITY_LIVE_RESTORE_L3__");

    const readiness = evaluateContinuityLiveRestoreL3Readiness(
      remasterContinuityLiveRestoreL3ReadinessInput(),
    );
    expect(readiness.liveL3Ready).toBe(false);
    expect(readiness.criteria.find((c) => c.id === "live_restore_l3")?.state).toBe("owed");
    expect(continuityLiveRestoreL3Met(null)).toBe(false);
    expect(continuityLiveL3MarketingClaimable(null)).toBe(false);

    const pass = evaluateContinuityPassReadiness(remasterContinuityPassReadinessInput({
      hasPairingPath: true,
      dualDeviceL2Pass: true,
    }));
    expect(pass.passClaimable).toBe(true);
    expect(pass.criteria.some((c) => String(c.id).includes("live_restore"))).toBe(false);
  });

  it("soak script + verify wired · L3 Pass artifact claimable", () => {
    expect(existsSync(join(REPO_ROOT, "scripts/m4b-continuity-live-restore-l3-soak.mjs"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "scripts/lib/m4b-continuity-live-restore-cdp.mjs"))).toBe(true);
    const soak = readText("scripts/m4b-continuity-live-restore-l3-soak.mjs");
    expect(soak).toContain("OBSCUR_CONTINUITY_LIVE_L3");
    expect(soak).toContain("OBSCUR_CONTINUITY_LIVE_L3_NAMED_ASK");
    expect(soak).toContain("liveRestoreL3Pass");
    expect(soak).toContain("continuityLiveL3Claimable");
    expect(readText("scripts/lib/m4b-continuity-live-restore-cdp.mjs")).toContain("obscur-lab-a");

    const artifact = readText("docs/handoffs/m4b-continuity-live-restore-l3-latest.json");
    expect(artifact).toContain("\"liveRestoreL3Pass\": true");
    expect(artifact).toContain("\"continuityLiveL3Claimable\": true");

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:m4b-continuity-live-restore\"");
    expect(rootPkg).toContain("\"soak:m4b-continuity-live-restore-l3\"");
    expect(uiPkg).toContain("m4b-continuity-live-restore.contract.test.ts");
    expect(uiPkg).toContain("continuity-live-restore-l3.test.ts");
  });
});
