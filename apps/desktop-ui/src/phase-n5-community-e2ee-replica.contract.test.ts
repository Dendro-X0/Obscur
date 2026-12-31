/**
 * Phase N5 community E2EE replica · free DC ≠ core · plaintext inbox false.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  PHASE_N5_COMMUNITY_E2EE_STAMP,
  PHASE_N5_DONE_CRITERIA,
  PHASE_N5_FREE_DC_AS_CORE,
  PHASE_N5_GA_CLAIMABLE_INVENT,
  PHASE_N5_NAMED_ASK,
  PHASE_N5_PASS_INVENT,
  PHASE_N5_PLAINTEXT_INBOX,
  PHASE_N5_PROOF_GATE,
  PHASE_N5_REPLICA_CLAIMABLE,
  PHASE_N5_REPLICA_DESIGN,
  PHASE_N5_REPLICA_PASS_INVENT,
  PHASE_N5_SOFT_L3_INVENT,
} from "./phase-n5-community-e2ee-replica";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("Phase N5 community E2EE replica", () => {
  it("pins stamp · design · invent false · program note", () => {
    expect(PHASE_N5_COMMUNITY_E2EE_STAMP).toBe("n5-replica");
    expect(PHASE_N5_NAMED_ASK).toBe("Phase N5 community E2EE replica");
    expect(PHASE_N5_PROOF_GATE).toBe("verify:phase-n5-community-e2ee-replica");
    expect(PHASE_N5_DONE_CRITERIA).toContain(
      "ciphertext in · opaque blobs out · never plaintext inbox",
    );
    expect(PHASE_N5_REPLICA_DESIGN.funding).toBe("crowdfunded-opt-in");
    expect(PHASE_N5_REPLICA_DESIGN.carrier).toBe("e2ee-relay-or-replica");
    expect(PHASE_N5_REPLICA_DESIGN.plaintextInbox).toBe(false);
    expect(PHASE_N5_REPLICA_DESIGN.productCore).toBe(false);
    expect(PHASE_N5_FREE_DC_AS_CORE).toBe(false);
    expect(PHASE_N5_PLAINTEXT_INBOX).toBe(false);
    expect(PHASE_N5_REPLICA_CLAIMABLE).toBe(false);
    expect(PHASE_N5_REPLICA_PASS_INVENT).toBe(false);
    expect(PHASE_N5_GA_CLAIMABLE_INVENT).toBe(false);
    expect(PHASE_N5_SOFT_L3_INVENT).toBe(false);
    expect(PHASE_N5_PASS_INVENT).toBe(false);

    const note = "docs/program/phase-n5-community-e2ee-replica-2026-12.md";
    expect(existsSync(join(REPO, note))).toBe(true);
    expect(readText(note)).toMatch(/ciphertext/i);
    expect(readText(note)).toContain("verify:phase-n5-community-e2ee-replica");
  });

  it("wires Continuity · Groups · Settings honesty · package · cancel law", () => {
    const backup = readText("apps/desktop-ui/src/continuity/ContinuityBackupCard.tsx");
    expect(backup).toMatch(/crowdfund/i);
    expect(backup).toMatch(/E2EE/i);
    expect(backup).toContain("community-e2ee-replica");

    const summary = readText("apps/desktop-ui/src/continuity/ContinuitySummaryStrip.tsx");
    expect(summary).toMatch(/free (public )?DC|crowdfund/i);

    const groups = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(groups).toMatch(/crowdfund|E2EE replica/i);

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toMatch(/free DC|E2EE replica/i);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:phase-n5-community-e2ee-replica");

    const law = readText("docs/program/unachievable-features-cancel-law-2026-12.md");
    expect(law).toContain("Phase N5");
    expect(law).toContain("Landed (L1");
  });
});
