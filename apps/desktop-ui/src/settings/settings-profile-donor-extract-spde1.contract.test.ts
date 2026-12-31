import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_PROFILE_DONOR_EXTRACT_SPDE1_STAMP,
  SETTINGS_PROFILE_DONOR_EXTRACT_SPDE1_VISUAL,
} from "./settings-profile-donor-extract-spde1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("settings profile donor extract SPDE1 · Wave A · ≠ MainShell dump", () => {
  it("pins design · frontend · stamp", () => {
    const design = "specs/backend/settings-profile-donor-extract-design-2026-12.md";
    const spec = "docs/frontend-spec-settings-profile-donor-extract-spde1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-DONOR-VISUAL");
    expect(readText(spec)).toContain("spde1");
    expect(readText(spec)).toMatch(/Change [Ii]mage/);
    expect(SETTINGS_PROFILE_DONOR_EXTRACT_SPDE1_STAMP).toBe("spde1");
    expect(SETTINGS_PROFILE_DONOR_EXTRACT_SPDE1_VISUAL).toContain("profile-completeness-strip");
  });

  it("wires presentational strip · avatar chrome · no features dump", () => {
    const strip = readText("apps/desktop-ui/src/settings/ProfileCompletenessStrip.tsx");
    expect(strip).toContain("profile-completeness-strip");
    expect(strip).not.toContain("@/app/features");
    expect(strip).not.toMatch(/\bMainShell\b/);

    const card = readText("apps/desktop-ui/src/settings/SettingsIdentityCard.tsx");
    expect(card).toContain("SETTINGS_PROFILE_DONOR_EXTRACT_SPDE1_STAMP");
    expect(card).toContain("ProfileCompletenessStrip");
    expect(card).toContain("settings-avatar-choose");
    expect(card).toMatch(/Change [Ii]mage/);
    expect(card).toContain('variant="secondary"');
    expect(card).toContain("settings-identity-avatar-button");
    expect(card).not.toContain("@/app/features");
    expect(card).not.toContain("useUploadService");
    expect(card).not.toMatch(/\bMainShell\b/);

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-section--spde1");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SPDE1");
    expect(css).toContain("profile-completeness-strip");
    expect(css).toContain("settings-section--spde1");
  });
});
