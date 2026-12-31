import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_IDENTITY_REFINE_SIR1_STAMP,
  SETTINGS_IDENTITY_REFINE_SIR1_VISUAL,
} from "./settings-identity-refine-sir1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("settings identity refine SIR1 · flush · one accent · ≠ invent Pass", () => {
  it("pins frontend spec · stamp · owners", () => {
    const spec = "docs/frontend-spec-settings-identity-refine-sir1.md";
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(spec)).toContain("sir1");
    expect(readText(spec)).toContain("Create = outline");
    expect(SETTINGS_IDENTITY_REFINE_SIR1_STAMP).toBe("sir1");
    expect(SETTINGS_IDENTITY_REFINE_SIR1_VISUAL).toContain("settings-identity-card--sir1");
  });

  it("wires Identity + Profiles · Create outline · no Identity This-window chip", () => {
    const card = readText("apps/desktop-ui/src/settings/SettingsIdentityCard.tsx");
    expect(card).toContain("SETTINGS_IDENTITY_REFINE_SIR1_STAMP");
    expect(card).toContain("settings-identity-card-hero--centered");
    expect(card).toContain("settings-identity-avatar-button");
    expect(card).not.toContain("settings-identity-current-chip");
    expect(card).not.toContain("This window");
    expect(card).not.toContain("@/app/features");

    const profiles = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    expect(profiles).toContain("SETTINGS_IDENTITY_REFINE_SIR1_STAMP");
    expect(profiles).toContain('variant="outline"');
    expect(profiles).toContain("settings-window-mark");

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-section--sir1");
    expect(door).toContain("settings-door-layout--sir1");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SIR1");
    expect(css).toContain("settings-section--sir1");
    expect(css).toContain("settings-door-layout--sir1");
    expect(css).toContain("min-height: 2.75rem");
    expect(css).toContain("settings-identity-card-hero--centered");
    expect(css).toContain("settings-identity-avatar-button");
    expect(css).toContain("settings-window-mark");
  });
});

