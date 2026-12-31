import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  TOR_VERIFIED_PASS_CLAIMABLE_STAMP,
  TOR_VERIFIED_PASS_CLAIM_DESKTOP_ABC_INVENT,
  TOR_VERIFIED_PASS_CLAIM_EVIDENCE,
  TOR_VERIFIED_PASS_CLAIM_GA,
  TOR_VERIFIED_PASS_CLAIM_MOAT,
  TOR_VERIFIED_PASS_CLAIM_NAMED_ASK,
  TOR_VERIFIED_PASS_CLAIM_OLM,
  TOR_VERIFIED_PASS_CLAIM_PROOF_GATE,
  TOR_VERIFIED_PASS_CLAIM_SFU,
  TOR_VERIFIED_PASS_CLAIM_TB_PARITY,
  TOR_VERIFIED_PASS_CLAIM_TIP,
} from "./tor-verified-pass-claim";
import {
  TOR_VERIFIED_PASS_CLAIMABLE,
  TOR_VERIFIED_TIP_CLAIMABLE,
} from "./tor-verified-tip-stranger-primary";
import {
  CURRENT_T5_PACKAGED_ABC_EVIDENCE,
  evaluateTorT5VerifiedReadiness,
} from "./tor/tor-t5-verified-readiness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Tor Verified Pass claim", () => {
  it("pins design · packaged A+B+C claimable · Moat/TB false", () => {
    const design = readText("specs/backend/tor-verified-pass-claim-design-2026-12.md");
    const frontend = readText("docs/frontend-spec-tor-verified-pass-claim.md");
    expect(design).toContain("Tor Verified Pass claim");
    expect(design).toContain("torVerifiedClaimable=true");
    expect(design).toContain("packaged");
    expect(design).toContain("onion");
    expect(frontend).toContain("verify:tor-verified-pass-claim");
    expect(TOR_VERIFIED_PASS_CLAIM_TIP).toBe(true);
    expect(TOR_VERIFIED_PASS_CLAIMABLE_STAMP).toBe(true);
    expect(TOR_VERIFIED_PASS_CLAIMABLE).toBe(true);
    expect(TOR_VERIFIED_TIP_CLAIMABLE).toBe(false);
    expect(TOR_VERIFIED_PASS_CLAIM_MOAT).toBe(false);
    expect(TOR_VERIFIED_PASS_CLAIM_TB_PARITY).toBe(false);
    expect(TOR_VERIFIED_PASS_CLAIM_DESKTOP_ABC_INVENT).toBe(false);
    expect(TOR_VERIFIED_PASS_CLAIM_SFU).toBe(false);
    expect(TOR_VERIFIED_PASS_CLAIM_OLM).toBe(false);
    expect(TOR_VERIFIED_PASS_CLAIM_GA).toBe(false);
    expect(TOR_VERIFIED_PASS_CLAIM_NAMED_ASK).toBe("Tor Verified");
    expect(TOR_VERIFIED_PASS_CLAIM_PROOF_GATE).toBe("verify:tor-verified-pass-claim");
    expect(TOR_VERIFIED_PASS_CLAIM_EVIDENCE).toBe("CURRENT_T5_PACKAGED_ABC_EVIDENCE");

    const readiness = evaluateTorT5VerifiedReadiness(CURRENT_T5_PACKAGED_ABC_EVIDENCE);
    expect(readiness.torVerifiedClaimable).toBe(true);
    expect(readiness.classification).toBe("Pass");
  });

  it("stamps checkpoint · panel honesty · tip retained · no MainShell", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-tor-verified-pass-claim.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Pass");
    expect(ck).toContain("torVerifiedClaimable");
    expect(ck).toContain("packaged");
    expect(ck).toContain("onion");

    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(panel).toContain("Tor Verified Pass");
    expect(panel).toContain("torVerifiedClaimable true");
    expect(panel).toContain("≠ Moat");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);

    const tipCk = readText(
      "docs/handoffs/session-checkpoint-2026-12-02-tor-verified-tip.md",
    );
    expect(tipCk).toContain("Landed");

    const uiPkg = readText("apps/desktop-ui/package.json");
    const rootPkg = readText("package.json");
    expect(uiPkg).toContain("verify:tor-verified-pass-claim");
    expect(rootPkg).toContain("verify:tor-verified-pass-claim");
  });
});
