import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createRemasterMatrixPorts } from "./matrix/remaster-matrix-ports-olm-product-path";
import {
  OLM_PRODUCT_PATH_DUAL_LOGIN_CLAIMABLE,
  OLM_PRODUCT_PATH_MXC_PASS_CLAIMABLE,
  OLM_PRODUCT_PATH_NAMED_ASK,
  OLM_PRODUCT_PATH_NEXT_CUT_ID,
  OLM_PRODUCT_PATH_OLM_CLAIMABLE,
  OLM_PRODUCT_PATH_OLM_PASS_CLAIMABLE,
  OLM_PRODUCT_PATH_OWNER,
  OLM_PRODUCT_PATH_PROOF_GATE,
  OLM_PRODUCT_PATH_PROMOTE_PASS_CLAIMABLE,
  OLM_PRODUCT_PATH_TIP,
  OLM_PRODUCT_PATH_WIRED,
} from "./olm-product-path-tip";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Olm product path tip", () => {
  it("pins design · olmClaimable false · ≠ Olm Pass invent", () => {
    const design = readText("specs/backend/olm-product-path-tip-design-2026-12.md");
    const spec = readText("docs/frontend-spec-olm-product-path-tip.md");
    expect(design).toContain("Olm product path tip");
    expect(design).toContain("olmClaimable=false");
    expect(design).not.toMatch(/olmClaimable\s*=\s*true/);
    expect(design).toContain("createRemasterMatrixPorts");
    expect(design).toContain("≠ invent Olm Pass");
    expect(spec).toContain("verify:olm-product-path-tip");
    expect(OLM_PRODUCT_PATH_TIP).toBe(true);
    expect(OLM_PRODUCT_PATH_WIRED).toBe(true);
    expect(OLM_PRODUCT_PATH_OLM_CLAIMABLE).toBe(false);
    expect(OLM_PRODUCT_PATH_OLM_PASS_CLAIMABLE).toBe(false);
    expect(OLM_PRODUCT_PATH_DUAL_LOGIN_CLAIMABLE).toBe(false);
    expect(OLM_PRODUCT_PATH_MXC_PASS_CLAIMABLE).toBe(false);
    expect(OLM_PRODUCT_PATH_PROMOTE_PASS_CLAIMABLE).toBe(false);
    expect(OLM_PRODUCT_PATH_NAMED_ASK).toBe("Olm product path tip");
    expect(OLM_PRODUCT_PATH_PROOF_GATE).toBe("verify:olm-product-path-tip");
    expect(OLM_PRODUCT_PATH_NEXT_CUT_ID).toBe("NAMED-ASK");
    expect(OLM_PRODUCT_PATH_OWNER).toContain("remaster-matrix-ports-olm-product-path");
  });

  it("wires remaster ports · Settings · honesty · scripts without MainShell", () => {
    const ports = createRemasterMatrixPorts({ profileId: "olm-product-path-tip-l1" });
    expect(ports.olmProductPathWired()).toBe(true);

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("createRemasterMatrixPorts");
    expect(settings).not.toMatch(/createMatrixPorts\(\{\s*profileId/);

    const native = readText("apps/desktop-ui/src/private-trust/native-private-trust-ports.ts");
    const lab = readText("apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts");
    expect(native).toContain("createRemasterMatrixPorts");
    expect(lab).toContain("createRemasterMatrixPorts");

    const door = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(door).toContain('data-testid="matrix-olm-product-path"');
    expect(door).toContain("matrix-olm-ensure-device-keys");
    expect(door).toContain("≠ Olm Pass");
    expect(door).toContain("olmClaimable false");

    // Stranger demote — Olm product-path honesty lives on MatrixSessionDoor (not home laundry).
    expect(door).toContain("Olm product path");
    expect(door).toContain("wired");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("≠ Olm Pass");

    const vz = readText(
      "apps/desktop-ui/src/matrix/crypto/vodozemac-matrix-crypto-ports.ts",
    );
    expect(vz).toContain("markRoomEncrypted");

    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-olm-product-path-tip.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("olmClaimable");
    expect(ck).not.toMatch(/from ["']@\/app\/features/);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:olm-product-path-tip");
    expect(rootPkg).toContain("verify:olm-product-path-tip");
  });
});
