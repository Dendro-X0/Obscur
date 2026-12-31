import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  PP2_CONTINUITY_PASS_INVENT,
  PP2_GA_CLAIMABLE_INVENT,
  PP2_NAMED_ASK,
  PP2_ORPHAN_CRM_CLEAR,
  PP2_OWNER,
  PP2_PASS_INVENT,
  PP2_PROOF_GATE,
  PP2_SOFT_L3_INVENT,
  PP2_STAMP,
} from "./auth/orphan-crm-on-identity-recreate";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("PP2 · orphan CRM clear · invent false", () => {
  it("pins design · tip · invent false", () => {
    const design = "specs/backend/pp2-orphan-crm-clear-design-2026-12.md";
    const spec = "docs/frontend-spec-pp2-orphan-crm-clear.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-13-pp2-orphan-crm-clear.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("PP2");
    expect(readText(spec)).toContain("verify:pp2-orphan-crm-clear");
    expect(PP2_ORPHAN_CRM_CLEAR).toBe(true);
    expect(PP2_PASS_INVENT).toBe(false);
    expect(PP2_CONTINUITY_PASS_INVENT).toBe(false);
    expect(PP2_SOFT_L3_INVENT).toBe(false);
    expect(PP2_GA_CLAIMABLE_INVENT).toBe(false);
    expect(PP2_NAMED_ASK).toBe("PP2");
    expect(PP2_PROOF_GATE).toBe("verify:pp2-orphan-crm-clear");
    expect(PP2_OWNER).toContain("orphan-crm-on-identity-recreate");
    expect(PP2_STAMP).toBe("pp2");
  });

  it("wires create · Connection Profile honesty · package script", () => {
    const unlock = readText("apps/desktop-ui/src/auth/vite-passphrase-device-unlock.ts");
    expect(unlock).toContain("clearAccountSpineCrmOnIdentityRecreate");

    const panel = readText("apps/desktop-ui/src/trust/ConnectionProfilePanel.tsx");
    // Densify copy (SAN/PB8) — same honesty as DiscoveryDoor, wording differs.
    expect(panel).toContain("Friend codes stay local");
    expect(panel).toMatch(/Share Me/i);
    expect(panel).toContain("Vanity alone never invents a key");

    const discovery = readText("apps/desktop-ui/src/discovery/DiscoveryDoor.tsx");
    expect(discovery).toContain("No on-device claim and no relay face");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:pp2-orphan-crm-clear");
  });
});
