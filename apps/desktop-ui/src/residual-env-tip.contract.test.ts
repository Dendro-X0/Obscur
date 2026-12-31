import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  RESIDUAL_ENV_ASK_PASSWORD,
  RESIDUAL_ENV_CATALOG_WIRED,
  RESIDUAL_ENV_DUAL_LOGIN_CLAIMABLE,
  RESIDUAL_ENV_P4I_PASS_CLAIMABLE,
  RESIDUAL_ENV_PRODUCT_PATH_TIP,
  RESIDUAL_ENV_SDK_PASS_CLAIMABLE,
  RESIDUAL_ENV_SECRETS_IN_PROOF,
  RESIDUAL_ENV_TIP_NAMED_ASK,
  RESIDUAL_ENV_TIP_NEXT_CUT_ID,
  RESIDUAL_ENV_TIP_OWNER,
  RESIDUAL_ENV_TIP_PROOF_GATE,
  RESIDUAL_ENV_TOR_VERIFIED_CLAIMABLE,
  evaluateResidualEnvPresence,
} from "./residual-env-product-path-tip";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

/** Presence-only · never returns secret values. */
const readEnvLocalPresence = (): Readonly<{
  matrixPasswordPresent: boolean;
  privateDcOperatorUrlPresent: boolean;
  matrixTokenPresent: boolean;
  matrixHsPresent: boolean;
}> => {
  const path = join(REPO_ROOT, "apps/pwa/.env.local");
  if (!existsSync(path)) {
    return {
      matrixPasswordPresent: false,
      privateDcOperatorUrlPresent: false,
      matrixTokenPresent: false,
      matrixHsPresent: false,
    };
  }
  const text = readFileSync(path, "utf8");
  const hasKey = (key: string): boolean => {
    const match = text.match(new RegExp(`^\\s*${key}\\s*=\\s*(.*)$`, "m"));
    if (!match) {
      return false;
    }
    const raw = (match[1] ?? "").trim().replace(/^["']|["']$/g, "");
    return raw.length > 0;
  };
  return {
    matrixPasswordPresent: hasKey("OBSCUR_MATRIX_PASSWORD"),
    privateDcOperatorUrlPresent: hasKey("OBSCUR_PRIVATE_DC_OPERATOR_BASE_URL"),
    matrixTokenPresent: hasKey("OBSCUR_MATRIX_ACCESS_TOKEN"),
    matrixHsPresent: hasKey("OBSCUR_MATRIX_HS_URL"),
  };
};

describe("residual env tip", () => {
  it("pins design · ask PASSWORD false · Pass invent false · no secrets in proof", () => {
    const design = readText("specs/backend/residual-env-tip-design-2026-12.md");
    const spec = readText("docs/frontend-spec-residual-env-tip.md");
    expect(design).toContain("residual env tip");
    expect(design).toContain("≠ ask PASSWORD");
    expect(design).toContain("presence-only");
    expect(design).toContain("OBSCUR_MATRIX_PASSWORD");
    expect(design).toContain("OBSCUR_PRIVATE_DC_OPERATOR_BASE_URL");
    expect(design).not.toMatch(/ask for OBSCUR_MATRIX_PASSWORD/i);
    expect(spec).toContain("verify:residual-env-tip");
    expect(RESIDUAL_ENV_PRODUCT_PATH_TIP).toBe(true);
    expect(RESIDUAL_ENV_CATALOG_WIRED).toBe(true);
    expect(RESIDUAL_ENV_ASK_PASSWORD).toBe(false);
    expect(RESIDUAL_ENV_P4I_PASS_CLAIMABLE).toBe(false);
    expect(RESIDUAL_ENV_DUAL_LOGIN_CLAIMABLE).toBe(false);
    expect(RESIDUAL_ENV_SECRETS_IN_PROOF).toBe(false);
    expect(RESIDUAL_ENV_TOR_VERIFIED_CLAIMABLE).toBe(false);
    expect(RESIDUAL_ENV_SDK_PASS_CLAIMABLE).toBe(false);
    expect(RESIDUAL_ENV_TIP_NAMED_ASK).toBe("residual env tip");
    expect(RESIDUAL_ENV_TIP_PROOF_GATE).toBe("verify:residual-env-tip");
    expect(RESIDUAL_ENV_TIP_NEXT_CUT_ID).toBe("NAMED-ASK");
    expect(RESIDUAL_ENV_TIP_OWNER).toContain("ResidualEnvHonestyPanel");
  });

  it("wires Settings panel · classifies local env presence · no MainShell · no secrets dumped", () => {
    const panel = readText("apps/desktop-ui/src/settings/ResidualEnvHonestyPanel.tsx");
    expect(panel).toContain('data-testid="residual-env-honesty-panel"');
    expect(panel).toContain("do not ask PASSWORD");
    expect(panel).toContain("≠ invent P4i Pass");
    expect(panel).toContain("≠ invent dual_login Pass");
    expect(panel).not.toMatch(/OBSCUR_MATRIX_PASSWORD\s*=/);

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("ResidualEnvHonestyPanel");
    expect(door).toContain('activeSection === "network"');

    const presence = readEnvLocalPresence();
    const catalog = evaluateResidualEnvPresence(presence);
    // Current maintainer .env.local: token path present · password + P4i URL missing.
    expect(presence.matrixPasswordPresent).toBe(false);
    expect(presence.privateDcOperatorUrlPresent).toBe(false);
    expect(catalog.missingCount).toBe(2);
    expect(catalog.askPassword).toBe(false);
    expect(catalog.p4iPassClaimable).toBe(false);
    expect(catalog.dualLoginClaimable).toBe(false);
    // Proof must never embed secret material from .env.local.
    expect(JSON.stringify(catalog)).not.toMatch(/mat_/i);
    expect(JSON.stringify(catalog)).not.toContain("=");

    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-residual-env-tip.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("≠ ask PASSWORD");
    expect(ck).not.toMatch(/from ["']@\/app\/features/);
    expect(ck).not.toMatch(/mat_/i);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:residual-env-tip");
    expect(rootPkg).toContain("verify:residual-env-tip");
  });
});
