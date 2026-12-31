import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  MATRIX_PROMOTE_PASS_BAR,
  MATRIX_PROMOTE_PASS_BAR_ACTIVE,
  MATRIX_PROMOTE_PASS_BAR_CLAIMABLE,
  MATRIX_PROMOTE_PASS_BAR_DUAL_LOGIN_CLAIMABLE,
  MATRIX_PROMOTE_PASS_BAR_MXC_CLAIMABLE,
  MATRIX_PROMOTE_PASS_BAR_NAMED_ASK,
  MATRIX_PROMOTE_PASS_BAR_NEXT_CUT_ID,
  MATRIX_PROMOTE_PASS_BAR_OLM_CLAIMABLE,
  MATRIX_PROMOTE_PASS_BAR_PROOF_GATE,
  MATRIX_PROMOTE_PASS_BAR_SURFACE,
} from "./matrix-promote-pass-bar";
import { MATRIX_PROMOTE_PASS_CLAIMABLE, MATRIX_PROMOTE_OLM_CLAIMABLE } from "./matrix-promote-tip-stranger-primary";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Matrix promote Pass bar", () => {
  it("pins design · Pass claimable after Pass claim · vite_lab surface", () => {
    const design = readText("specs/backend/matrix-promote-pass-bar-design-2026-12.md");
    const spec = readText("docs/frontend-spec-matrix-promote-pass-bar.md");
    expect(design).toContain("Matrix promote Pass bar");
    expect(design).toContain("olmClaimable=false");
    expect(design).not.toMatch(/olmClaimable\s*=\s*true/);
    expect(design).toContain("127.0.0.1:3350");
    expect(spec).toContain("verify:matrix-promote-pass-bar");
    expect(MATRIX_PROMOTE_PASS_BAR).toBe(true);
    expect(MATRIX_PROMOTE_PASS_BAR_ACTIVE).toBe(true);
    expect(MATRIX_PROMOTE_PASS_BAR_CLAIMABLE).toBe(true);
    expect(MATRIX_PROMOTE_PASS_BAR_OLM_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_PASS_BAR_MXC_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_PASS_BAR_DUAL_LOGIN_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_PASS_CLAIMABLE).toBe(true);
    expect(MATRIX_PROMOTE_OLM_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_PASS_BAR_NAMED_ASK).toBe("Matrix promote");
    expect(MATRIX_PROMOTE_PASS_BAR_PROOF_GATE).toBe("verify:matrix-promote-pass-bar");
    expect(MATRIX_PROMOTE_PASS_BAR_SURFACE).toBe("vite_lab:3350");
    expect(MATRIX_PROMOTE_PASS_BAR_NEXT_CUT_ID).toBe("NAMED-ASK");
  });

  it("wires Settings door + PT matrix carrier · no MainShell", () => {
    const door = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(door).toContain("matrix-session-door");
    expect(door).toContain("Matrix promote cleartext Pass");
    expect(door).toContain("Pass bar");
    expect(door).toContain("matrix-session-pass-bar");
    expect(door).toContain("matrix-sync-rooms");
    expect(door).toContain("matrix-send-probe");
    expect(door).toContain("formatMatrixLoginStatus");
    expect(door).toContain("matrix-use-lab-env-session");
    expect(door).toContain("readMatrixLabEnvPrefill");

    const auth = readText("apps/desktop-ui/src/matrix/matrix-auth-block-reason.ts");
    expect(auth).toContain("M_UNKNOWN_TOKEN");
    expect(auth).toContain("operator");
    expect(auth).toContain("cleartext feasibility retained (MP2 Pass)");
    expect(auth).toContain("≠ invent infeasible");

    const vite = readText("apps/desktop-ui/vite.config.ts");
    expect(vite).toContain('envDir: resolve(HERE, "../pwa")');
    expect(vite).toContain("OBSCUR_MATRIX_");

    const loopFix = readText("specs/backend/matrix-promote-operator-loop-fix-2026-12.md");
    expect(loopFix).toContain("stop operator-deny loop");
    expect(loopFix).toContain("MP2");

    const lab = readText("apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts");
    expect(lab).toContain('carrier === "matrix"');
    expect(lab).toContain("createRemasterMatrixPorts");
    expect(lab).toContain("listRooms");

    const native = readText("apps/desktop-ui/src/private-trust/native-private-trust-ports.ts");
    expect(native).toContain('carrier === "matrix"');
    expect(native).toContain("createRemasterMatrixPorts");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("pt-matrix-cs-honesty");
    expect(home).toContain("Matrix promote cleartext Pass");

    expect(door).not.toMatch(/from ["']@\/app\/features/);
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:matrix-promote-pass-bar");
    expect(rootPkg).toContain("verify:matrix-promote-pass-bar");

    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-02-matrix-promote-pass-bar.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
  });
});
