/**
 * Cancel law for unachievable sync/abuse Pass promises · invent Pass false.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("unachievable features cancel law", () => {
  it("pins cancel rows · feasible keep · next-phase N1–N5 · invent Pass false", () => {
    const law = readText("docs/program/unachievable-features-cancel-law-2026-12.md");
    const tip = readText(
      "docs/handoffs/session-checkpoint-2026-12-20-unachievable-features-cancel.md",
    );
    expect(law).toContain("CANCEL");
    expect(law).toContain("Ambient");
    expect(law).toContain("Live Continuity");
    expect(law).toContain("Production DHT");
    expect(law).toContain("Global anti-bot");
    expect(law).toContain("gaClaimable");
    expect(law).toContain("no free DC");
    expect(law).toContain("E2EE");
    expect(law).toMatch(/sovereign/i);
    expect(law).toMatch(/privacy/i);
    expect(law).toContain("ciphertext");
    expect(law).toContain("Phase N1");
    expect(law).toContain("L0");
    expect(law).toContain("Continuity **snapshot**");
    expect(law).toContain("Trust CRM");
    expect(law).toContain("encrypted-face");
    expect(law).toMatch(/crowdfund/i);
    expect(tip).toContain("verify:unachievable-features-cancel");
    expect(tip).toContain("Phase N1");
    expect(tip).toContain("E2EE");
  });

  it("sync lanes + Plane A law point at cancel law", () => {
    const lanes = readText("docs/program/local-first-multi-protocol-sync-lanes-2026-12.md");
    const planeA = readText("docs/program/account-spine-plane-a-law-2026-12.md");
    expect(lanes).toContain("unachievable-features-cancel-law-2026-12.md");
    expect(planeA).toContain("unachievable-features-cancel-law-2026-12.md");
  });
});
