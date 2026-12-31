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
  TOR_VERIFIED_MOAT_PASS_CLAIMABLE,
  TOR_VERIFIED_PASS_CLAIMABLE,
  TOR_VERIFIED_SFU_TIP_INVENT,
  TOR_VERIFIED_STRANGER_FACE,
  TOR_VERIFIED_TB_PARITY_COMPLETE,
  TOR_VERIFIED_TIP_CLAIMABLE,
  TOR_VERIFIED_TIP_NAMED_ASK,
  TOR_VERIFIED_TIP_NEXT_CUT_ID,
  TOR_VERIFIED_TIP_OWNER,
  TOR_VERIFIED_TIP_PROOF_GATE,
  TOR_VERIFIED_TIP_STRANGER_PRIMARY,
} from "./tor-verified-tip-stranger-primary";
import { evaluateTorT5VerifiedReadiness } from "./tor/tor-t5-verified-readiness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Tor Verified tip · stranger primary", () => {
  it("pins design · tip invent false · Pass claimable after Tor Verified ask", () => {
    const design = readText(
      "specs/backend/tor-verified-tip-stranger-primary-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-tor-verified-tip.md");
    expect(design).toContain("Tor Verified tip");
    expect(design).toContain("onion");
    expect(spec).toContain("verify:tor-verified-tip");
    expect(TOR_VERIFIED_TIP_STRANGER_PRIMARY).toBe(true);
    expect(TOR_VERIFIED_STRANGER_FACE).toBe(true);
    expect(TOR_VERIFIED_PASS_CLAIMABLE).toBe(true);
    expect(TOR_VERIFIED_TIP_CLAIMABLE).toBe(false);
    expect(TOR_VERIFIED_MOAT_PASS_CLAIMABLE).toBe(false);
    expect(TOR_VERIFIED_TB_PARITY_COMPLETE).toBe(false);
    expect(TOR_VERIFIED_SFU_TIP_INVENT).toBe(false);
    expect(TOR_VERIFIED_TIP_NAMED_ASK).toBe("Tor Verified tip");
    expect(TOR_VERIFIED_TIP_PROOF_GATE).toBe("verify:tor-verified-tip");
    expect(TOR_VERIFIED_TIP_NEXT_CUT_ID).toBe("NAMED-ASK");
    expect(TOR_VERIFIED_TIP_OWNER).toContain("filter-settings-sections");

    const tipAlone = evaluateTorT5VerifiedReadiness({
      aHonesty: "NotRun",
      bClearnetOff: "NotRun",
      cStickyOpen: "NotRun",
      cPath: "none",
    });
    expect(tipAlone.torVerifiedClaimable).toBe(false);
  });

  it("surfaces Tor on demo face · honesty · scripts without MainShell", () => {
    expect(DEMO_FACE_HIDDEN_SETTINGS_SECTION_IDS).toEqual([]);
    const demoIds = settingsSectionsForFace(SETTINGS_SECTIONS, { demoFace: true }).map(
      (s) => s.id,
    );
    expect(demoIds).toContain("protocols");
    expect(demoIds).not.toContain("tor");

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain('transportTab === "tor"');
    expect(door).toContain('data-testid="settings-section-tor"');
    expect(door).not.toContain('activeSection === "tor" && props.demoFace !== true');

    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(panel).toContain('data-testid="tor-verified-product-path"');
    expect(panel).toContain("Tor Verified Pass");
    expect(panel).toContain("torVerifiedClaimable true");
    expect(panel).toContain("≠ Moat");

    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-tor-verified-tip.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("≠ invent");
    expect(ck).not.toMatch(/from ["']@\/app\/features/);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:tor-verified-tip");
    expect(rootPkg).toContain("verify:tor-verified-tip");
  });
});
