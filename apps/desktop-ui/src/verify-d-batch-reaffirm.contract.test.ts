import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  VERIFY_D_BATCH_TIP,
  VERIFY_D_D1_GATE,
  VERIFY_D_D2_MP3J,
  VERIFY_D_D3_MP3D,
  VERIFY_D_D4_MP3F,
  VERIFY_D_DUAL_LOGIN_PASSWORD_REQUIRED,
  VERIFY_D_MATRIX_PROMOTE_GATED,
  VERIFY_D_OLM_CLAIMABLE,
} from "./verify-d-batch-reaffirm";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("VERIFY D batch reaffirm", () => {
  it("pins design · olmClaimable false · D4 password required", () => {
    const design = readText(
      "specs/backend/verify-d-batch-reaffirm-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-verify-d-batch-reaffirm.md");
    expect(design).toContain("VERIFY D");
    expect(design).toContain("D1");
    expect(design).toContain("D2");
    expect(design).toContain("D3");
    expect(design).toContain("D4");
    expect(design).toContain("olmClaimable=false");
    expect(design).not.toMatch(/olmClaimable\s*=\s*true/);
    expect(design).toContain("OBSCUR_MATRIX_PASSWORD");
    expect(spec).toContain("verify:batch-d");
    expect(VERIFY_D_BATCH_TIP).toBe(true);
    expect(VERIFY_D_OLM_CLAIMABLE).toBe(false);
    expect(VERIFY_D_MATRIX_PROMOTE_GATED).toBe(true);
    expect(VERIFY_D_DUAL_LOGIN_PASSWORD_REQUIRED).toBe(true);
    expect(VERIFY_D_D1_GATE && VERIFY_D_D2_MP3J && VERIFY_D_D3_MP3D && VERIFY_D_D4_MP3F).toBe(true);
  });

  it("wires batch-d scripts · mp3d root · refuse MainShell", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:batch-d");
    expect(rootPkg).toContain("verify:batch-d");
    expect(rootPkg).toContain("verify:d1-carrier-ops-smoke");
    expect(rootPkg).toContain("verify:d1-carrier-ops-gate");
    expect(rootPkg).toContain("verify:mp3j");
    expect(rootPkg).toContain("verify:mp3d");
    expect(rootPkg).toContain("verify:mp3f");
    expect(existsSync(join(REPO_ROOT, "scripts/d1-carrier-ops-gate.mjs"))).toBe(true);
    expect(readText("scripts/d1-carrier-ops-gate.mjs")).not.toMatch(/from ["']@\/app\/features/);
  });
});
