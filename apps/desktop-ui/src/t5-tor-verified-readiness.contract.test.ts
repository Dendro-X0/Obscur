import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  CURRENT_T5_CONTINUE_EVIDENCE,
  CURRENT_T5_DESKTOP_ABC_EVIDENCE,
  CURRENT_T5_PACKAGED_ABC_EVIDENCE,
  CURRENT_T5_UNPARK_EVIDENCE,
  evaluateTorT5VerifiedReadiness,
} from "./tor/tor-t5-verified-readiness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("T5 Tor Verified readiness (continue Blocked)", () => {
  it("investigation + checklist lock honesty · no Verified invent", () => {
    const investigation = readText(
      "specs/backend/t5-abc-tor-verified-continue-blocked-2026-11.md",
    );
    const checklist = readText("specs/backend/tor-t5-l3-soak-checklist-2026-08.md");
    expect(investigation).toContain("Blocked (PARKED)");
    expect(investigation).toContain("torVerifiedClaimable false");
    expect(investigation).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(checklist).toContain("A + B + C");
    expect(checklist).toContain("Tor Verified");
  });

  it("helper never claims Verified from current continue evidence", () => {
    const result = evaluateTorT5VerifiedReadiness(CURRENT_T5_CONTINUE_EVIDENCE);
    expect(result.torVerifiedClaimable).toBe(false);
    expect(result.classification).toBe("Blocked");
  });

  it("unpark named ask · helper still not claimable", () => {
    const unpark = readText("specs/backend/tor-verified-unpark-named-ask-2026-11.md");
    const soak = readText("docs/handoffs/tor-verified-unpark-soak-latest.md");
    expect(unpark).toContain("≠ invent Pass");
    expect(soak).toContain("Tor Verified **not** claimed");
    const result = evaluateTorT5VerifiedReadiness(CURRENT_T5_UNPARK_EVIDENCE);
    expect(result.torVerifiedClaimable).toBe(false);
  });

  it("desktop ABC attempt · Blocked unlock · not claimable", () => {
    const soak = readText("docs/handoffs/tor-verified-desktop-abc-attempt-latest.md");
    expect(soak).toContain("Blocked (desktop surface)");
    expect(soak).toContain("Tor Verified **not** claimed");
    expect(evaluateTorT5VerifiedReadiness(CURRENT_T5_DESKTOP_ABC_EVIDENCE).torVerifiedClaimable)
      .toBe(false);
  });

  it("packaged ABC attempt · A+B+C Pass · onion · claimable", () => {
    const soak = readText("docs/handoffs/tor-verified-packaged-abc-attempt-latest.md");
    expect(soak).toContain("torVerifiedClaimable=true");
    expect(soak).toContain("**Pass**");
    expect(soak).toContain("cPath=onion");
    const result = evaluateTorT5VerifiedReadiness(CURRENT_T5_PACKAGED_ABC_EVIDENCE);
    expect(result.classification).toBe("Pass");
    expect(result.torVerifiedClaimable).toBe(true);
    expect(result.aPass).toBe(true);
    expect(result.bPass).toBe(true);
    expect(result.cPass).toBe(true);
  });

  it("r6g soak retained · Verified still not claimed in artifact", () => {
    const soak = readText("docs/handoffs/r6g-obfs4-soak-latest.md");
    expect(soak).toContain("Tor Verified **not** claimed");
    expect(soak).toContain("A+B+C incomplete");
  });
});
