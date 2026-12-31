import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  F4A_CRYPTO_OWNER,
  F4A_DUAL_LOGIN_NOT_REQUIRED,
  F4A_MATRIX_OLM_LAB_STACK_TIP,
  F4A_MATRIX_PROMOTE_GATED,
  F4A_MP3E_L1,
  F4A_MP3G_L1,
  F4A_MP3H_L1,
  F4A_MP3I_L1,
  F4A_MP3K_L1,
  F4A_OLM_CLAIMABLE,
} from "./f4a-matrix-olm-lab-stack";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const BAND_DESIGNS = [
  "specs/backend/matrix-mp3e-olm-multi-device-design-2026-11.md",
  "specs/backend/matrix-mp3g-keys-upload-claim-design-2026-11.md",
  "specs/backend/matrix-mp3h-olm-cs-stack-l1-close-design-2026-11.md",
  "specs/backend/matrix-mp3i-keys-query-device-list-design-2026-11.md",
  "specs/backend/matrix-mp3k-session-keys-publish-design-2026-11.md",
] as const;

const BAND_VERIFIES = [
  "verify:mp3e",
  "verify:mp3g",
  "verify:mp3h",
  "verify:mp3i",
  "verify:mp3k",
] as const;

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("F4a Matrix Olm lab stack reaffirm", () => {
  it("pins design · olmClaimable false · promote gated", () => {
    const design = readText(
      "specs/backend/f4a-matrix-olm-lab-stack-reaffirm-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-f4a-matrix-olm-lab-stack-reaffirm.md");
    expect(design).toContain("MP3e");
    expect(design).toContain("MP3g");
    expect(design).toContain("MP3h");
    expect(design).toContain("MP3i");
    expect(design).toContain("MP3k");
    expect(design).toContain("olmClaimable=false");
    expect(design).not.toMatch(/olmClaimable\s*=\s*true/);
    expect(design).toContain("promote");
    expect(spec).toContain("verify:f4a-matrix-olm-lab-stack");
    expect(F4A_MATRIX_OLM_LAB_STACK_TIP).toBe(true);
    expect(F4A_OLM_CLAIMABLE).toBe(false);
    expect(F4A_MATRIX_PROMOTE_GATED).toBe(true);
    expect(F4A_DUAL_LOGIN_NOT_REQUIRED).toBe(true);
    expect(F4A_MP3E_L1 && F4A_MP3G_L1 && F4A_MP3H_L1 && F4A_MP3I_L1 && F4A_MP3K_L1).toBe(true);
  });

  it("wires crypto owner · band designs · verifies without MainShell", () => {
    expect(existsSync(join(REPO_ROOT, F4A_CRYPTO_OWNER))).toBe(true);
    const vodozemac = readText(
      "apps/desktop-ui/src/matrix/crypto/vodozemac-matrix-crypto-ports.ts",
    );
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    for (const designPath of BAND_DESIGNS) {
      expect(existsSync(join(REPO_ROOT, designPath))).toBe(true);
    }
    for (const script of BAND_VERIFIES) {
      expect(uiPkg).toContain(`"${script}"`);
      expect(rootPkg).toContain(`"${script}"`);
    }
    expect(uiPkg).toContain("verify:f4a-matrix-olm-lab-stack");
    expect(rootPkg).toContain("verify:f4a-matrix-olm-lab-stack");
    expect(vodozemac).toContain("shareRoomKeyViaOlm");
    expect(vodozemac).toContain("buildKeysUploadPayload");
    expect(vodozemac).not.toContain("@/app/features");
  });
});
