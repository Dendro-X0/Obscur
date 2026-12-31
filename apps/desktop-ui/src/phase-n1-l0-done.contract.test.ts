/**
 * Phase N1 L0 Done criteria · invent Pass false.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  PHASE_N1_CONTINUITY_PASS_INVENT,
  PHASE_N1_GA_CLAIMABLE_INVENT,
  PHASE_N1_L0_DONE_CRITERIA,
  PHASE_N1_L0_DONE_STAMP,
  PHASE_N1_NAMED_ASK,
  PHASE_N1_OLM_PASS_INVENT,
  PHASE_N1_PASS_INVENT,
  PHASE_N1_PROOF_GATE,
  PHASE_N1_REMOTE_SYNC_PASS_INVENT,
  PHASE_N1_SOFT_L3_INVENT,
} from "./phase-n1-l0-done";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("Phase N1 L0 Done", () => {
  it("pins stamp · criteria · invent false · program note", () => {
    expect(PHASE_N1_L0_DONE_STAMP).toBe("n1-l0");
    expect(PHASE_N1_NAMED_ASK).toBe("Phase N1 L0 Done");
    expect(PHASE_N1_PROOF_GATE).toBe("verify:phase-n1-l0-done");
    expect(PHASE_N1_L0_DONE_CRITERIA).toContain("status honesty: peer sync when online");
    expect(PHASE_N1_PASS_INVENT).toBe(false);
    expect(PHASE_N1_CONTINUITY_PASS_INVENT).toBe(false);
    expect(PHASE_N1_REMOTE_SYNC_PASS_INVENT).toBe(false);
    expect(PHASE_N1_SOFT_L3_INVENT).toBe(false);
    expect(PHASE_N1_GA_CLAIMABLE_INVENT).toBe(false);
    expect(PHASE_N1_OLM_PASS_INVENT).toBe(false);

    const note = "docs/program/phase-n1-l0-done-2026-12.md";
    expect(existsSync(join(REPO, note))).toBe(true);
    expect(readText(note)).toContain("peer sync when online");
    expect(readText(note)).toContain("verify:phase-n1-l0-done");
  });

  it("wires status honesty · carriers · package script · cancel law Phase N1", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const honesty = readText(
      "apps/desktop-ui/src/private-trust/chrome/format-public-relay-only-dm-status.ts",
    );
    expect(home).toContain("formatPublicRelayOnlyDmSendStatus");
    expect(honesty).toContain("peer sync when online");
    expect(honesty).toMatch(/Sent · peer sync when online|Accepted on carrier \(≠ delivered\) · peer sync when online/);

    const dm = readText("apps/desktop-ui/src/private-trust/attach-trusted-peer-dm-carrier.ts");
    expect(dm).toContain("obscur-edit-v1");
    expect(dm).toContain("obscur-del-v1");

    const reaction = readText("apps/desktop-ui/src/reaction-sync/attach-trusted-peer-reaction-carrier.ts");
    expect(reaction.length).toBeGreaterThan(40);

    const cas = readText("apps/desktop-ui/src/private-trust/broadcast-channel-cas-blob-carrier.ts");
    expect(cas.length).toBeGreaterThan(40);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:phase-n1-l0-done");

    const law = readText("docs/program/unachievable-features-cancel-law-2026-12.md");
    expect(law).toContain("Phase N1");
    expect(law).toContain("peer sync when online");
  });
});
