import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  ACCOUNT_SPINE_CONTINUITY_AS3,
  ACCOUNT_SPINE_CONTINUITY_AS3_CONTINUITY_PASS_INVENT,
  ACCOUNT_SPINE_CONTINUITY_AS3_GA_CLAIMABLE_INVENT,
  ACCOUNT_SPINE_CONTINUITY_AS3_LIVE_DELTA_SYNC_INVENT,
  ACCOUNT_SPINE_CONTINUITY_AS3_MAIN_SHELL_DUMP,
  ACCOUNT_SPINE_CONTINUITY_AS3_NAMED_ASK,
  ACCOUNT_SPINE_CONTINUITY_AS3_OWNER,
  ACCOUNT_SPINE_CONTINUITY_AS3_PARENTS,
  ACCOUNT_SPINE_CONTINUITY_AS3_PASS_INVENT,
  ACCOUNT_SPINE_CONTINUITY_AS3_PROOF_GATE,
  ACCOUNT_SPINE_CONTINUITY_AS3_REMOTE_SYNC_PASS_INVENT,
  ACCOUNT_SPINE_CONTINUITY_AS3_SOFT_L3_INVENT,
  ACCOUNT_SPINE_CONTINUITY_AS3_STAMP,
  ACCOUNT_SPINE_CONTINUITY_NOT_PASS,
  ACCOUNT_SPINE_CONTINUITY_PLANE_A_OPS,
  evaluateAccountSpineContinuityReadiness,
  resolveAccountSpineContinuityPorts,
} from "./account-spine-continuity-as3";
import type { ContinuityPorts } from "./continuity/ports";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

const stubPorts = {} as ContinuityPorts;

describe("AS3 · Continuity Plane A account I/O · invent false", () => {
  it("pins design · spec · tip · invent false · readiness", () => {
    const design = "specs/backend/as3-account-spine-continuity-design-2026-12.md";
    const spec = "docs/frontend-spec-as3-account-spine-continuity.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-13-as3-account-spine-continuity.md";
    const law = "docs/program/account-spine-plane-a-law-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("AS3");
    expect(readText(design)).toContain("Continuity Pass");
    expect(readText(spec)).toContain("verify:as3-account-spine-continuity");
    expect(readText(law)).toContain("AS3");
    expect(ACCOUNT_SPINE_CONTINUITY_AS3).toBe(true);
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_CONTINUITY_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_SOFT_L3_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_REMOTE_SYNC_PASS_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_GA_CLAIMABLE_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_LIVE_DELTA_SYNC_INVENT).toBe(false);
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_MAIN_SHELL_DUMP).toBe(false);
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_NAMED_ASK).toBe("AS3");
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_PROOF_GATE).toBe("verify:as3-account-spine-continuity");
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_OWNER).toContain("account-spine-continuity-as3");
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_STAMP).toBe("as3");
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_PARENTS).toContain("account-spine-as1");
    expect(ACCOUNT_SPINE_CONTINUITY_AS3_PARENTS).toContain("account-spine-crm-as2");
    expect(ACCOUNT_SPINE_CONTINUITY_PLANE_A_OPS).toContain("exportSealedSnapshot");
    expect(ACCOUNT_SPINE_CONTINUITY_PLANE_A_OPS).toContain("importSealedSnapshot");
    expect(ACCOUNT_SPINE_CONTINUITY_NOT_PASS).toContain("continuity_pass_claim");
    expect(ACCOUNT_SPINE_CONTINUITY_NOT_PASS).toContain("live_delta_sync");
    const ready = evaluateAccountSpineContinuityReadiness();
    expect(ready.as3).toBe(true);
    expect(ready.sfi5Child).toBe(true);
    expect(ready.planeAAccountIo).toBe(true);
    expect(ready.continuityPassInvent).toBe(false);
    expect(ready.remoteSyncPassInvent).toBe(false);
    expect(ready.liveDeltaSyncInvent).toBe(false);
  });

  it("resolve stamps planeAAccountIo · Continuity Pass invent false", () => {
    const lab = resolveAccountSpineContinuityPorts({
      isNativeRuntime: false,
      forceLabStubs: true,
      labPorts: stubPorts,
      nativePorts: stubPorts,
    });
    expect(lab.planeAAccountIo).toBe(true);
    expect(lab.stamp).toBe("as3");
    expect(lab.continuityPassInvent).toBe(false);
    expect(lab.source).toBe("lab");
    expect(lab.ports).toBe(stubPorts);

    const native = resolveAccountSpineContinuityPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: stubPorts,
      nativePorts: stubPorts,
    });
    expect(native.planeAAccountIo).toBe(true);
    expect(native.source).toBe("native");
    expect(native.continuityPassInvent).toBe(false);
  });

  it("wires App resolve · ContinuityDoor stamp · AS1 child · package · rule", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("resolveAccountSpineContinuityPorts");
    expect(app).not.toContain("resolveDesktopUiContinuityPorts");

    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("ACCOUNT_SPINE_CONTINUITY_AS3_STAMP");
    expect(door).toContain("data-as3");
    expect(door).toContain("data-sfi5");

    const as1 = readText("apps/desktop-ui/src/account-spine-as1.ts");
    expect(as1).toContain("ACCOUNT_SPINE_CONTINUITY_AS3_STAMP");

    const rule = readText(".cursor/rules/account-spine-plane-a.mdc");
    expect(rule).toContain("AS3");
    expect(rule).toContain("Continuity");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:as3-account-spine-continuity");
  });
});
