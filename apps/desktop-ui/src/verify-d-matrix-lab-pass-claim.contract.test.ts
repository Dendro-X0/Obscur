import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  MATRIX_LAB_CARRIER_OPS_PASS_CLAIMABLE,
  VERIFY_D_MATRIX_LAB_PASS_CLAIM_TIP,
  VERIFY_D_PASS_DUAL_LOGIN_CLAIMABLE,
  VERIFY_D_PASS_MATRIX_PROMOTE_CLAIMABLE,
  VERIFY_D_PASS_NAMED_ASK,
  VERIFY_D_PASS_OLM_CLAIMABLE,
  VERIFY_D_PASS_P4I_CLAIMABLE,
  VERIFY_D_PASS_PROOF_GATE,
  VERIFY_D_PASS_SDK_CLAIMABLE,
  VERIFY_D_PASS_TOR_VERIFIED_CLAIMABLE,
} from "./verify-d-matrix-lab-pass-claim";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("VERIFY D Matrix lab Pass claim", () => {
  it("pins design · Pass claimable · olm/promote/dual_login false", () => {
    const design = readText(
      "specs/backend/verify-d-matrix-lab-pass-claim-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-verify-d-matrix-lab-pass-claim.md");
    expect(design).toContain("Pass claim");
    expect(design).toContain("matrixLabCarrierOpsPassClaimable=true");
    expect(design).toContain("olmClaimable=false");
    expect(design).not.toContain("olmClaimable=true");
    expect(design).toContain("never flip");
    expect(design).toContain("Matrix promote");
    expect(design).toContain("dual_login");
    expect(spec).toContain("verify:verify-d-matrix-lab-pass-claim");
    expect(VERIFY_D_MATRIX_LAB_PASS_CLAIM_TIP).toBe(true);
    expect(MATRIX_LAB_CARRIER_OPS_PASS_CLAIMABLE).toBe(true);
    expect(VERIFY_D_PASS_OLM_CLAIMABLE).toBe(false);
    expect(VERIFY_D_PASS_MATRIX_PROMOTE_CLAIMABLE).toBe(false);
    expect(VERIFY_D_PASS_DUAL_LOGIN_CLAIMABLE).toBe(false);
    expect(VERIFY_D_PASS_P4I_CLAIMABLE).toBe(false);
    expect(VERIFY_D_PASS_TOR_VERIFIED_CLAIMABLE).toBe(false);
    expect(VERIFY_D_PASS_SDK_CLAIMABLE).toBe(false);
    expect(VERIFY_D_PASS_NAMED_ASK).toBe("Pass claim");
    expect(VERIFY_D_PASS_PROOF_GATE).toBe("verify:batch-d");
  });

  it("pins VERIFY D artifacts Pass · checkpoint · scripts without MainShell", () => {
    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-verify-d-matrix-lab-pass-claim.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toMatch(/\*\*Pass\*\*/);
    expect(ck).toContain("matrixLabCarrierOpsPassClaimable");
    expect(ck).toMatch(/olmClaimable:\s*\*\*false\*\*|olmClaimable\s*\|\s*\*\*false\*\*/i);
    expect(ck).toMatch(/≠ Olm Pass/i);

    expect(readText("docs/handoffs/mp3j-live-keys-upload-query-soak-latest.md")).toMatch(/Verdict:\s*\*\*Pass\*\*/);
    expect(readText("docs/handoffs/mp3d-encrypted-cs-soak-latest.md")).toMatch(/Verdict:\s*\*\*Pass\*\*/);
    expect(readText("docs/handoffs/mp3f-olm-cs-to-device-soak-latest.md")).toMatch(/Verdict:\s*\*\*Pass\*\*/);
    expect(readText("docs/handoffs/mp3f-olm-cs-to-device-soak-latest.md")).toMatch(/olmClaimable:\s*\*\*false\*\*/);
    expect(readText("docs/handoffs/d1-carrier-ops-gate-latest.md")).toContain("matrix-live");

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:verify-d-matrix-lab-pass-claim");
    expect(rootPkg).toContain("verify:verify-d-matrix-lab-pass-claim");
    expect(rootPkg).toContain("verify:batch-d");
    expect(ck).not.toMatch(/from ["']@\/app\/features/);
  });
});
