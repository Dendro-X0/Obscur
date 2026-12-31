import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DCS4_ACCOUNT_SPINE_WIPE,
  DCS4_ACCOUNT_SPINE_WIPE_ASK_ENV,
  DCS4_ACCOUNT_SPINE_WIPE_CONTINUITY_PASS_INVENT,
  DCS4_ACCOUNT_SPINE_WIPE_GA_CLAIMABLE_INVENT,
  DCS4_ACCOUNT_SPINE_WIPE_MAIN_SHELL_DUMP,
  DCS4_ACCOUNT_SPINE_WIPE_NAMED_ASK,
  DCS4_ACCOUNT_SPINE_WIPE_NOT_PASS,
  DCS4_ACCOUNT_SPINE_WIPE_OWNER,
  DCS4_ACCOUNT_SPINE_WIPE_PARENTS,
  DCS4_ACCOUNT_SPINE_WIPE_PASS_INVENT,
  DCS4_ACCOUNT_SPINE_WIPE_PLANE_A_OPS,
  DCS4_ACCOUNT_SPINE_WIPE_PROOF_GATE,
  DCS4_ACCOUNT_SPINE_WIPE_REMOTE_SYNC_PASS_INVENT,
  DCS4_ACCOUNT_SPINE_WIPE_SOFT_L3_INVENT,
  DCS4_ACCOUNT_SPINE_WIPE_STAMP,
  evaluateAccountSpineWipeReadiness,
  resolveAccountSpineWipePorts,
} from "./dcs4-account-spine-wipe";
import type { ProfileWipePorts } from "./settings/profile-wipe-ports";
import { DEFAULT_COMPLETION_SEQUENCE_NEXT } from "./default-completion-sequence";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

const stubPorts: ProfileWipePorts = {
  wipeLocalData: async () => ({
    profileId: "lab",
    rowsDeleted: 0,
    profileRowDeleted: false,
  }),
};

describe("DCS4 · Plane A wipe/recreate sole-owner · invent false", () => {
  it("pins design · invent false · readiness · sequence next DCS5", () => {
    const design = "specs/backend/dcs4-account-spine-wipe-design-2026-12.md";
    const spec = "docs/frontend-spec-dcs4-account-spine-wipe.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-14-dcs4-account-spine-wipe.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("DCS4");
    expect(readText(spec)).toContain("verify:dcs4-account-spine-wipe");
    expect(DCS4_ACCOUNT_SPINE_WIPE).toBe(true);
    expect(DCS4_ACCOUNT_SPINE_WIPE_STAMP).toBe("dcs4");
    expect(DCS4_ACCOUNT_SPINE_WIPE_PASS_INVENT).toBe(false);
    expect(DCS4_ACCOUNT_SPINE_WIPE_SOFT_L3_INVENT).toBe(false);
    expect(DCS4_ACCOUNT_SPINE_WIPE_CONTINUITY_PASS_INVENT).toBe(false);
    expect(DCS4_ACCOUNT_SPINE_WIPE_REMOTE_SYNC_PASS_INVENT).toBe(false);
    expect(DCS4_ACCOUNT_SPINE_WIPE_GA_CLAIMABLE_INVENT).toBe(false);
    expect(DCS4_ACCOUNT_SPINE_WIPE_ASK_ENV).toBe(false);
    expect(DCS4_ACCOUNT_SPINE_WIPE_MAIN_SHELL_DUMP).toBe(false);
    expect(DCS4_ACCOUNT_SPINE_WIPE_NAMED_ASK).toContain("DCS4");
    expect(DCS4_ACCOUNT_SPINE_WIPE_PROOF_GATE).toBe("verify:dcs4-account-spine-wipe");
    expect(DCS4_ACCOUNT_SPINE_WIPE_OWNER).toContain("dcs4-account-spine-wipe");
    expect(DCS4_ACCOUNT_SPINE_WIPE_PLANE_A_OPS).toContain("wipeLocalData");
    expect(DCS4_ACCOUNT_SPINE_WIPE_PLANE_A_OPS).toContain(
      "clearResidueOnIdentityRecreate",
    );
    expect(DCS4_ACCOUNT_SPINE_WIPE_NOT_PASS).toContain("peer_remote_wipe");
    expect(DCS4_ACCOUNT_SPINE_WIPE_PARENTS).toContain("pp2-orphan-crm-clear");
    expect(DCS4_ACCOUNT_SPINE_WIPE_PARENTS).toContain("account-spine-crm-as2");

    const ready = evaluateAccountSpineWipeReadiness();
    expect(ready.dcs4).toBe(true);
    expect(ready.pp2Child).toBe(true);
    expect(ready.as2Child).toBe(true);
    expect(ready.planeAWipeOwner).toBe(true);
    expect(ready.softL3Invent).toBe(false);
    expect(ready.continuityPassInvent).toBe(false);
    expect(ready.remoteSyncPassInvent).toBe(false);

    expect(DEFAULT_COMPLETION_SEQUENCE_NEXT).toBe("HOLD");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:dcs4-account-spine-wipe");
  });

  it("resolve stamps planeAWipeOwner · lab vs native", () => {
    const lab = resolveAccountSpineWipePorts({
      isNativeRuntime: false,
      forceLabStubs: true,
      labPorts: stubPorts,
      nativePorts: stubPorts,
    });
    expect(lab.planeAWipeOwner).toBe(true);
    expect(lab.stamp).toBe("dcs4");
    expect(lab.source).toBe("lab");
    expect(lab.ports).toBe(stubPorts);
    expect(lab.softL3Invent).toBe(false);

    const native = resolveAccountSpineWipePorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: stubPorts,
      nativePorts: stubPorts,
    });
    expect(native.planeAWipeOwner).toBe(true);
    expect(native.source).toBe("native");
  });

  it("wires App spine resolve · unlock clear · no raw wipe resolve · rule", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("resolveAccountSpineWipePorts");
    expect(app).not.toContain("resolveDesktopUiProfileWipePorts");
    expect(app).toContain("profileWipePorts={resolvedProfileWipe.ports}");

    const unlock = readText(
      "apps/desktop-ui/src/auth/vite-passphrase-device-unlock.ts",
    );
    expect(unlock).toContain("clearAccountSpineCrmOnIdentityRecreate");

    const law = readText("docs/program/account-spine-plane-a-law-2026-12.md");
    expect(law).toContain("DCS4");

    const rule = readText(".cursor/rules/account-spine-plane-a.mdc");
    expect(rule).toContain("resolveAccountSpineWipePorts");
  });
});
