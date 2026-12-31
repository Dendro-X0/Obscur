import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_NAV_SCROLL_SNS1_PASS_INVENT,
  SETTINGS_NAV_SCROLL_SNS1_STAMP,
  SETTINGS_NAV_SCROLL_SNS1_VISUAL,
} from "./settings-nav-scroll-sns1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("settings nav scroll SNS1 · ≠ invent Pass", () => {
  it("pins frontend spec · stamp · honesty", () => {
    const spec = "docs/frontend-spec-settings-nav-scroll-sns1.md";
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(spec)).toContain("sns1");
    expect(readText(spec)).toContain("settings-section-nav-scroll");
    expect(SETTINGS_NAV_SCROLL_SNS1_STAMP).toBe("sns1");
    expect(SETTINGS_NAV_SCROLL_SNS1_PASS_INVENT).toBe(false);
    expect(SETTINGS_NAV_SCROLL_SNS1_VISUAL).toContain("settings-section-nav-scroll");
  });

  it("wires scrollport · layout stamp · quiet focus · no features dump", () => {
    const surface = readText("apps/desktop-ui/src/donor/SettingsSectionNavSurface.tsx");
    expect(surface).toContain("settings-section-nav-scroll");
    expect(surface).toContain("settings-section-nav-surface--sns1");
    expect(surface).toContain('data-testid="settings-section-nav-scroll"');
    expect(surface).not.toMatch(/from ["']@\/app\/features/);

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("SETTINGS_NAV_SCROLL_SNS1_STAMP");
    expect(door).toContain("settings-door-layout--${SETTINGS_NAV_SCROLL_SNS1_STAMP}");
    expect(door).not.toMatch(/\bMainShell\b/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SNS1");
    expect(css).toContain("settings-door-layout--sns1");
    expect(css).toContain("settings-section-nav-scroll");
    expect(css).toContain("overflow-y: auto");
    expect(css).toContain("@media (max-height: 700px)");
    expect(css).toContain("max-height: calc(100vh - 10.5rem)");
  });
});
