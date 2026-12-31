import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DCS3_DUAL_DEVICE_BUS_PROOF_CAPABILITY,
  DCS3_DUAL_DEVICE_BUS_PROOF_GATE,
  DCS3_DUAL_DEVICE_BUS_PROOF_LANDED,
  DCS3_REMOTE_SYNC_READINESS,
  DCS3_REMOTE_SYNC_READINESS_ASK_ENV,
  DCS3_REMOTE_SYNC_READINESS_DUAL_DEVICE_PASS_UNPAID,
  DCS3_REMOTE_SYNC_READINESS_GA_CLAIMABLE_INVENT,
  DCS3_REMOTE_SYNC_READINESS_NAMED_ASK,
  DCS3_REMOTE_SYNC_READINESS_OWNER,
  DCS3_REMOTE_SYNC_READINESS_PARENTS,
  DCS3_REMOTE_SYNC_READINESS_PASS_INVENT,
  DCS3_REMOTE_SYNC_READINESS_PROOF_GATE,
  DCS3_REMOTE_SYNC_READINESS_REMOTE_SYNC_PASS_INVENT,
  DCS3_REMOTE_SYNC_READINESS_STAMP,
  DCS3_SAME_IDENTITY_PRODUCT_PROOF_CAPABILITY,
  DCS3_SAME_IDENTITY_PRODUCT_PROOF_GATE,
  DCS3_SAME_IDENTITY_PRODUCT_PROOF_LANDED,
  evaluateDcs3RemoteSyncReadiness,
} from "./dcs3-remote-sync-readiness";
import {
  ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
  ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS,
} from "./account-spine-sync-as4";
import { DEFAULT_COMPLETION_SEQUENCE_NEXT } from "./default-completion-sequence";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("DCS3 · remote-sync readiness · remote sync Pass named", () => {
  it("pins design · invent false · classifier Ready · claimable true when Pass named", () => {
    const design = "specs/backend/dcs3-remote-sync-readiness-design-2026-12.md";
    const spec = "docs/frontend-spec-dcs3-remote-sync-readiness.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-14-dcs3-remote-sync-readiness.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("DCS3");
    expect(readText(spec)).toContain("verify:dcs3-remote-sync-readiness");
    expect(DCS3_REMOTE_SYNC_READINESS).toBe(true);
    expect(DCS3_REMOTE_SYNC_READINESS_STAMP).toBe("dcs3");
    expect(DCS3_REMOTE_SYNC_READINESS_PASS_INVENT).toBe(false);
    expect(DCS3_REMOTE_SYNC_READINESS_REMOTE_SYNC_PASS_INVENT).toBe(false);
    expect(DCS3_REMOTE_SYNC_READINESS_GA_CLAIMABLE_INVENT).toBe(false);
    expect(DCS3_REMOTE_SYNC_READINESS_ASK_ENV).toBe(false);
    expect(DCS3_REMOTE_SYNC_READINESS_DUAL_DEVICE_PASS_UNPAID).toBe(false);
    expect(DCS3_DUAL_DEVICE_BUS_PROOF_LANDED).toBe(true);
    expect(DCS3_SAME_IDENTITY_PRODUCT_PROOF_LANDED).toBe(true);
    expect(DCS3_DUAL_DEVICE_BUS_PROOF_CAPABILITY).toBe(
      "sync.account-state.dual-device",
    );
    expect(DCS3_DUAL_DEVICE_BUS_PROOF_GATE).toBe(
      "verify:hlv-account-state-dual-device",
    );
    expect(DCS3_SAME_IDENTITY_PRODUCT_PROOF_CAPABILITY).toBe(
      "sync.account-state.same-identity",
    );
    expect(DCS3_SAME_IDENTITY_PRODUCT_PROOF_GATE).toBe(
      "verify:hlv-account-state-same-identity",
    );
    expect(DCS3_REMOTE_SYNC_READINESS_NAMED_ASK).toContain("DCS3");
    expect(DCS3_REMOTE_SYNC_READINESS_PROOF_GATE).toBe(
      "verify:dcs3-remote-sync-readiness",
    );
    expect(DCS3_REMOTE_SYNC_READINESS_OWNER).toContain("dcs3-remote-sync-readiness");
    expect(ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE).toBe(true);
    expect(ACCOUNT_SPINE_SYNC_AS4_REMOTE_SYNC_PASS).toBe(true);

    const readiness = evaluateDcs3RemoteSyncReadiness();
    expect(readiness.dcs3).toBe(true);
    expect(readiness.harnessReady).toBe(true);
    expect(readiness.as4DesignLanded).toBe(true);
    expect(readiness.as4bLiveLanded).toBe(true);
    expect(readiness.dualDeviceProofReady).toBe(true);
    expect(readiness.sameIdentityProductProofReady).toBe(true);
    expect(readiness.classification).toBe("Ready");
    expect(readiness.blockReason).toBe("none");
    expect(readiness.claimable).toBe(true);
    expect(readiness.remoteSyncPass).toBe(true);
    expect(readiness.remoteSyncPassInvent).toBe(false);
    expect(readiness.detail).toContain("claimable true");
    expect(readiness.detail).toContain("remote sync Pass named");

    const unpaid = evaluateDcs3RemoteSyncReadiness({ dualDeviceProofReady: false });
    expect(unpaid.classification).toBe("Blocked");
    expect(unpaid.blockReason).toBe("dual_device_proof_unpaid");
    expect(unpaid.claimable).toBe(false);
    expect(unpaid.remoteSyncPass).toBe(false);

    expect(DEFAULT_COMPLETION_SEQUENCE_NEXT).toBe("HOLD");
    for (const parent of DCS3_REMOTE_SYNC_READINESS_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
    expect(DCS3_REMOTE_SYNC_READINESS_PARENTS).toContain(
      "sync.account-state.same-identity",
    );

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:dcs3-remote-sync-readiness");
    const rootPkg = readText("package.json");
    expect(rootPkg).toContain("verify:hlv-account-state-dual-device");
    expect(rootPkg).toContain("verify:hlv-account-state-same-identity");
  });
});
