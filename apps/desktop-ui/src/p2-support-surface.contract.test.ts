import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { SETTINGS_SECTIONS } from "./settings/settings-section-catalog";
import { SETTINGS_STRANGER_PRIMARY_SECTION_IDS } from "./settings-visual-donor-wave3";
import {
  SUPPORT_SURFACE_RELEASE_TAG,
} from "./settings/support-surface-version";
import {
  P2_SUPPORT_SURFACE_ASK_ENV,
  P2_SUPPORT_SURFACE_CARDS,
  P2_SUPPORT_SURFACE_CLAIMABLE,
  P2_SUPPORT_SURFACE_CRASH_TELEMETRY_INVENT,
  P2_SUPPORT_SURFACE_LAB_JARGON_ON_DEMO,
  P2_SUPPORT_SURFACE_NAMED_ASK,
  P2_SUPPORT_SURFACE_PANEL,
  P2_SUPPORT_SURFACE_PROOF_GATE,
  P2_SUPPORT_SURFACE_SECTION_ID,
  P2_SUPPORT_SURFACE_SOFT_INVENT,
  P2_SUPPORT_SURFACE_SOFT_L3_FIXED_INVENT,
  P2_SUPPORT_SURFACE_TIP,
  P2_SUPPORT_SURFACE_UPDATER_PASS_INVENT,
} from "./p2-support-surface";

const root = resolve(import.meta.dirname, "../../..");

describe("P2.3 · support surface", () => {
  it("honesty · catalog · panel · tip · version pin", () => {
    expect(P2_SUPPORT_SURFACE_NAMED_ASK).toBe("P2.3 support surface");
    expect(P2_SUPPORT_SURFACE_SOFT_INVENT).toBe(false);
    expect(P2_SUPPORT_SURFACE_SOFT_L3_FIXED_INVENT).toBe(false);
    expect(P2_SUPPORT_SURFACE_CRASH_TELEMETRY_INVENT).toBe(false);
    expect(P2_SUPPORT_SURFACE_UPDATER_PASS_INVENT).toBe(false);
    expect(P2_SUPPORT_SURFACE_LAB_JARGON_ON_DEMO).toBe(false);
    expect(P2_SUPPORT_SURFACE_ASK_ENV).toBe(false);
    expect(P2_SUPPORT_SURFACE_CLAIMABLE).toBe(true);
    expect(P2_SUPPORT_SURFACE_PROOF_GATE).toBe("verify:p2-support-surface");
    expect(P2_SUPPORT_SURFACE_SECTION_ID).toBe("support");
    expect(P2_SUPPORT_SURFACE_CARDS).toEqual([
      "version",
      "limitations",
      "updates",
      "help",
      "recovery",
    ]);

    expect(SETTINGS_SECTIONS.map((s) => s.id)).toContain("support");
    expect(SETTINGS_STRANGER_PRIMARY_SECTION_IDS).toContain("support");

    const version = JSON.parse(
      readFileSync(resolve(root, "version.json"), "utf8"),
    ) as Readonly<{ releaseTag?: string }>;
    expect(version.releaseTag).toBe(SUPPORT_SURFACE_RELEASE_TAG);

    const panel = readFileSync(resolve(root, P2_SUPPORT_SURFACE_PANEL), "utf8");
    expect(panel).toContain("support-surface-panel");
    expect(panel).toContain('data-lab-soak-panel="false"');
    expect(panel).not.toContain('data-lab-soak-panel="true"');
    expect(panel).not.toMatch(/GA bar|Soft L3 Fixed|olmClaimable|gaClaimable/i);

    const door = readFileSync(
      resolve(root, "apps/desktop-ui/src/settings/SettingsDoor.tsx"),
      "utf8",
    );
    expect(door).toContain("SupportSurfacePanel");
    expect(door).toContain('data-testid="settings-section-support"');

    const tip = readFileSync(resolve(root, P2_SUPPORT_SURFACE_TIP), "utf8");
    expect(tip).toContain("P2.3");
    expect(tip).toContain("Soft invent false");

    const en = JSON.parse(
      readFileSync(resolve(root, "apps/desktop-ui/src/i18n/locales/en.json"), "utf8"),
    ) as Readonly<{ translation: Readonly<Record<string, string>> }>;
    expect(en.translation["settings.tabs.support"]).toBe("Support");
    expect(en.translation["settings.support.title"]).toBeTruthy();
  });
});

