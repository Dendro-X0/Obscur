/**
 * Program note — L0–L3 sync lanes pinned · invent Pass false.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("local-first multi-protocol sync lanes", () => {
  it("pins L0–L3 map · Plane A/B · invent Pass false", () => {
    const note = readText("docs/program/local-first-multi-protocol-sync-lanes-2026-12.md");
    expect(note).toContain("**L0**");
    expect(note).toContain("**L1**");
    expect(note).toContain("**L2**");
    expect(note).toContain("**L3**");
    expect(note).toContain("L-NO-INVENT-PASS");
    expect(note).toContain("claimable");
    expect(note).toMatch(/gaClaimable/);
    expect(note).toContain("Plane A");
    expect(note).toContain("Plane B");
    const law = readText("docs/program/account-spine-plane-a-law-2026-12.md");
    expect(law).toContain("local-first-multi-protocol-sync-lanes-2026-12.md");
  });
});
