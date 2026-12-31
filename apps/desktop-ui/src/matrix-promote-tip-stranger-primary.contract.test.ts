import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DEMO_FACE_HIDDEN_SETTINGS_SECTION_IDS,
  settingsSectionsForFace,
} from "./settings/filter-settings-sections";
import { SETTINGS_SECTIONS } from "./settings/settings-section-catalog";
import {
  MATRIX_PROMOTE_DUAL_LOGIN_CLAIMABLE,
  MATRIX_PROMOTE_MXC_PASS_CLAIMABLE,
  MATRIX_PROMOTE_OLM_CLAIMABLE,
  MATRIX_PROMOTE_PASS_CLAIMABLE,
  MATRIX_PROMOTE_STRANGER_FACE,
  MATRIX_PROMOTE_TIP_NAMED_ASK,
  MATRIX_PROMOTE_TIP_NEXT_CUT_ID,
  MATRIX_PROMOTE_TIP_PROOF_GATE,
  MATRIX_PROMOTE_TIP_STRANGER_PRIMARY,
  MATRIX_PROMOTE_TOR_TIP_INVENT,
} from "./matrix-promote-tip-stranger-primary";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Matrix promote tip · stranger primary", () => {
  it("pins design · stranger face · olmClaimable false · Pass claimable after Pass claim", () => {
    const design = readText(
      "specs/backend/matrix-promote-tip-stranger-primary-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-matrix-promote-tip-stranger-primary.md");
    expect(design).toContain("Matrix promote tip");
    expect(design).toContain("olmClaimable=false");
    expect(design).not.toMatch(/olmClaimable\s*=\s*true/);
    expect(design).toContain("Tor stays demo-hidden");
    expect(spec).toContain("verify:matrix-promote-tip");
    expect(MATRIX_PROMOTE_TIP_STRANGER_PRIMARY).toBe(true);
    expect(MATRIX_PROMOTE_STRANGER_FACE).toBe(true);
    expect(MATRIX_PROMOTE_PASS_CLAIMABLE).toBe(true);
    expect(MATRIX_PROMOTE_OLM_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_MXC_PASS_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_DUAL_LOGIN_CLAIMABLE).toBe(false);
    expect(MATRIX_PROMOTE_TOR_TIP_INVENT).toBe(false);
    expect(MATRIX_PROMOTE_TIP_NAMED_ASK).toBe("Matrix promote tip");
    expect(MATRIX_PROMOTE_TIP_PROOF_GATE).toBe("verify:matrix-promote-tip");
    expect(MATRIX_PROMOTE_TIP_NEXT_CUT_ID).toBe("NAMED-ASK");
  });

  it("surfaces Matrix on demo face · honesty · no MainShell", () => {
    const demoIds = settingsSectionsForFace(SETTINGS_SECTIONS, { demoFace: true }).map(
      (s) => s.id,
    );
    expect(demoIds).toContain("protocols");
    expect(demoIds).not.toContain("matrix");
    expect(DEMO_FACE_HIDDEN_SETTINGS_SECTION_IDS).not.toContain("matrix");

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain('transportTab === "matrix"');
    expect(door).toContain('data-testid="settings-section-matrix"');
    expect(door).not.toContain('activeSection === "matrix" && props.demoFace !== true');

    const matrixDoor = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(matrixDoor).toContain("matrix-session-sub");
    expect(matrixDoor).toContain("Matrix promote cleartext Pass");
    expect(matrixDoor).toContain("≠ Olm Pass");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("pt-matrix-cs-honesty");
    expect(home).toContain("Matrix promote cleartext Pass");

    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-02-matrix-promote-tip.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).not.toMatch(/from ["']@\/app\/features/);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:matrix-promote-tip");
    expect(rootPkg).toContain("verify:matrix-promote-tip");
  });
});
