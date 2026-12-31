import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DUAL_LOGIN_ASK_PASSWORD,
  DUAL_LOGIN_CLAIMABLE,
  DUAL_LOGIN_OLM_CLAIMABLE,
  DUAL_LOGIN_PASS_CLAIMABLE,
  DUAL_LOGIN_PRODUCT_PATH_TIP,
  DUAL_LOGIN_PRODUCT_PATH_WIRED,
  DUAL_LOGIN_PROMOTE_PASS_CLAIMABLE,
  DUAL_LOGIN_TIP_NAMED_ASK,
  DUAL_LOGIN_TIP_NEXT_CUT_ID,
  DUAL_LOGIN_TIP_OWNER,
  DUAL_LOGIN_TIP_PROOF_GATE,
  classifyMatrixAuthPath,
} from "./dual-login-product-path-tip";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("dual_login tip", () => {
  it("pins design · dualLoginClaimable false · ≠ ask PASSWORD · ≠ Pass invent", () => {
    const design = readText("specs/backend/dual-login-tip-design-2026-12.md");
    const spec = readText("docs/frontend-spec-dual-login-tip.md");
    expect(design).toContain("dual_login tip");
    expect(design).toContain("dualLoginClaimable=false");
    expect(design).not.toMatch(/dualLoginClaimable\s*=\s*true/);
    expect(design).toContain("≠ invent dual_login Pass");
    expect(design).toContain("do not ask PASSWORD");
    expect(design).toContain("OAuth park");
    expect(spec).toContain("verify:dual-login-tip");
    expect(DUAL_LOGIN_PRODUCT_PATH_TIP).toBe(true);
    expect(DUAL_LOGIN_PRODUCT_PATH_WIRED).toBe(true);
    expect(DUAL_LOGIN_CLAIMABLE).toBe(false);
    expect(DUAL_LOGIN_PASS_CLAIMABLE).toBe(false);
    expect(DUAL_LOGIN_ASK_PASSWORD).toBe(false);
    expect(DUAL_LOGIN_OLM_CLAIMABLE).toBe(false);
    expect(DUAL_LOGIN_PROMOTE_PASS_CLAIMABLE).toBe(false);
    expect(DUAL_LOGIN_TIP_NAMED_ASK).toBe("dual_login tip");
    expect(DUAL_LOGIN_TIP_PROOF_GATE).toBe("verify:dual-login-tip");
    expect(DUAL_LOGIN_TIP_NEXT_CUT_ID).toBe("NAMED-ASK");
    expect(DUAL_LOGIN_TIP_OWNER).toContain("MatrixSessionDoor");
    expect(classifyMatrixAuthPath({ password: "x" })).toBe("password_dual_capable");
    expect(classifyMatrixAuthPath({ accessToken: "t" })).toBe("token_single_session");
  });

  it("wires Settings honesty · CTAs · PrivateTrust · scripts without MainShell", () => {
    const door = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(door).toContain('data-testid="matrix-dual-login-product-path"');
    expect(door).toContain("dual_login product path");
    expect(door).toContain("dualLoginClaimable false");
    expect(door).toContain("≠ dual_login Pass");
    expect(door).toContain("Sign in (password · dual-device path)");
    expect(door).toContain("Sign in (token · single-session)");
    expect(door).toContain("OAuth park retained");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("dual_login product path");
    expect(home).toContain("≠ dual_login Pass");

    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-dual-login-tip.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("dualLoginClaimable");
    expect(ck).not.toMatch(/from ["']@\/app\/features/);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:dual-login-tip");
    expect(rootPkg).toContain("verify:dual-login-tip");
  });
});
