import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  MATRIX_PROMOTE_PASS_CLAIMABLE_STAMP,
  MATRIX_PROMOTE_PASS_CLAIM_DUAL_LOGIN_CLAIMABLE,
  MATRIX_PROMOTE_PASS_CLAIM_GA,
  MATRIX_PROMOTE_PASS_CLAIM_MXC_CLAIMABLE,
  MATRIX_PROMOTE_PASS_CLAIM_NAMED_ASK,
  MATRIX_PROMOTE_PASS_CLAIM_OLM_CLAIMABLE,
  MATRIX_PROMOTE_PASS_CLAIM_PROOF_GATE,
  MATRIX_PROMOTE_PASS_CLAIM_SFU_CLAIMABLE,
  MATRIX_PROMOTE_PASS_CLAIM_TIP,
  MATRIX_PROMOTE_PASS_CLAIM_TOR_CLAIMABLE,
} from "./matrix-promote-pass-claim";
import { MATRIX_PROMOTE_PASS_BAR_CLAIMABLE } from "./matrix-promote-pass-bar";
import { MATRIX_PROMOTE_PASS_CLAIMABLE, MATRIX_PROMOTE_OLM_CLAIMABLE } from "./matrix-promote-tip-stranger-primary";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Matrix promote Pass claim", () => {
  it("pins design · cleartext Pass claimable · olm/mxc/dual_login false", () => {
    const design = readText("specs/backend/matrix-promote-pass-claim-design-2026-12.md");
    expect(design).toContain("Matrix promote Pass claim");
    expect(design).toContain("matrixPromotePassClaimable=true");
    expect(design).toContain("olmClaimable=false");
    expect(design).not.toMatch(/olmClaimable\s*=\s*true/);
    expect(MATRIX_PROMOTE_PASS_CLAIM_TIP).toBe(true);
    expect(MATRIX_PROMOTE_PASS_CLAIMABLE_STAMP).toBe(true);
    expect(MATRIX_PROMOTE_PASS_CLAIMABLE).toBe(true);
    expect(MATRIX_PROMOTE_PASS_BAR_CLAIMABLE).toBe(true);
    expect(MATRIX_PROMOTE_PASS_CLAIM_OLM_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_OLM_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_PASS_CLAIM_MXC_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_PASS_CLAIM_DUAL_LOGIN_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_PASS_CLAIM_TOR_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_PASS_CLAIM_SFU_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_PASS_CLAIM_GA).toBe(false);
    expect(MATRIX_PROMOTE_PASS_CLAIM_NAMED_ASK).toBe("Pass claim");
    expect(MATRIX_PROMOTE_PASS_CLAIM_PROOF_GATE).toBe("verify:matrix-promote-pass-claim");
  });

  it("stamps checkpoint · door honesty · no MainShell · evidence retained", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-matrix-promote-pass-claim.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Pass");
    expect(ck).toContain("matrixPromotePassClaimable");
    expect(ck).toContain("olmClaimable");
    expect(ck).toContain("mp2");

    const door = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(door).toContain("Matrix promote cleartext Pass");
    expect(door).toContain("≠ Olm Pass");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("Matrix promote cleartext Pass");
    expect(home).toContain("≠ Olm Pass");

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:matrix-promote-pass-claim");
    expect(rootPkg).toContain("verify:matrix-promote-pass-claim");
  });
});
