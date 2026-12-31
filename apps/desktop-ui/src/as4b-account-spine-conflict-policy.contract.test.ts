/**
 * AS4b conflict policy · ContinuityDoor honesty · claimable false.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  AS4B_CONFLICT_POLICY_CLAIMABLE,
  AS4B_CONFLICT_POLICY_ID,
  AS4B_CONFLICT_POLICY_PROOF_GATE,
  evaluateAs4bConflictPolicyReadiness,
} from "./account-sync/as4b-conflict-policy";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("AS4b account-spine conflict policy", () => {
  it("pins design · spec · policy claimable false · dual-device Pass paid", () => {
    const design = readText(
      "specs/backend/as4b-account-spine-conflict-policy-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-as4b-account-spine-conflict-policy.md");
    expect(design).toContain("lww-crm-union");
    expect(design).toContain("claimable");
    expect(spec).toContain(AS4B_CONFLICT_POLICY_PROOF_GATE);
    expect(AS4B_CONFLICT_POLICY_ID).toBe("lww-crm-union");
    expect(AS4B_CONFLICT_POLICY_CLAIMABLE).toBe(false);
    const ready = evaluateAs4bConflictPolicyReadiness();
    expect(ready.claimable).toBe(false);
    expect(ready.dualDevicePassUnpaid).toBe(false);
    expect(ready.remoteSyncPassInvent).toBe(false);
  });

  it("ContinuityDoor + AccountSyncCard stamp conflict policy · AS4 claimable separate", () => {
    const card = readText("apps/desktop-ui/src/continuity/ContinuityAccountSyncCard.tsx");
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(card).toContain("data-as4b-conflict-policy");
    expect(card).toContain("AS4B_CONFLICT_POLICY_ID");
    expect(card).toContain("ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE");
    expect(door).toContain("data-as4b-conflict-policy");
    expect(door).toContain("AS4B_CONFLICT_POLICY_ID");
  });
});
