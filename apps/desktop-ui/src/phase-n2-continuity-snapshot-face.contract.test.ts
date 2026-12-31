/**
 * Phase N2 Continuity snapshot face · invent Pass false · not offered honesty.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  PHASE_N2_CONTINUITY_PASS_INVENT,
  PHASE_N2_CONTINUITY_SNAPSHOT_STAMP,
  PHASE_N2_DONE_CRITERIA,
  PHASE_N2_GA_CLAIMABLE_INVENT,
  PHASE_N2_LIVE_DELTA_SYNC_CLAIMABLE,
  PHASE_N2_NAMED_ASK,
  PHASE_N2_PASS_INVENT,
  PHASE_N2_PROOF_GATE,
  PHASE_N2_REMOTE_SYNC_PASS_INVENT,
  PHASE_N2_SOFT_L3_INVENT,
} from "./phase-n2-continuity-snapshot-face";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("Phase N2 Continuity snapshot face", () => {
  it("pins stamp · criteria · invent false · program note", () => {
    expect(PHASE_N2_CONTINUITY_SNAPSHOT_STAMP).toBe("n2-snap");
    expect(PHASE_N2_NAMED_ASK).toBe("Phase N2 Continuity snapshot face");
    expect(PHASE_N2_PROOF_GATE).toBe("verify:phase-n2-continuity-snapshot-face");
    expect(PHASE_N2_DONE_CRITERIA).toContain("user moves the sealed state (not server restore)");
    expect(PHASE_N2_PASS_INVENT).toBe(false);
    expect(PHASE_N2_CONTINUITY_PASS_INVENT).toBe(false);
    expect(PHASE_N2_LIVE_DELTA_SYNC_CLAIMABLE).toBe(false);
    expect(PHASE_N2_REMOTE_SYNC_PASS_INVENT).toBe(false);
    expect(PHASE_N2_SOFT_L3_INVENT).toBe(false);
    expect(PHASE_N2_GA_CLAIMABLE_INVENT).toBe(false);

    const note = "docs/program/phase-n2-continuity-snapshot-face-2026-12.md";
    expect(existsSync(join(REPO, note))).toBe(true);
    expect(readText(note)).toContain("not offered");
    expect(readText(note)).toContain("verify:phase-n2-continuity-snapshot-face");
  });

  it("wires sovereignty copy · stranger not-offered · package script · cancel law", () => {
    const backup = readText("apps/desktop-ui/src/continuity/ContinuityBackupCard.tsx");
    expect(backup).toContain("You move the sealed snapshot");
    expect(backup).toContain("Live cloud sync is not offered");

    const summary = readText("apps/desktop-ui/src/continuity/ContinuitySummaryStrip.tsx");
    expect(summary).toContain("live delta / remote sync not offered");

    const account = readText("apps/desktop-ui/src/continuity/ContinuityAccountSyncCard.tsx");
    expect(account).toContain("ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE");
    expect(account).toContain("continuity-account-sync-publish");
    expect(account).toContain("continuity-account-sync-offered");

    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-live-delta-not-offered");

    const delta = readText("apps/desktop-ui/src/continuity/ContinuityDeviceDeltaCard.tsx");
    expect(delta).toContain("live delta sync not offered");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:phase-n2-continuity-snapshot-face");

    const law = readText("docs/program/unachievable-features-cancel-law-2026-12.md");
    expect(law).toContain("Phase N2");
  });
});
