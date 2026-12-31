import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_PROTOCOLS_TABS_SPT1_PASS_INVENT,
  SETTINGS_PROTOCOLS_TABS_SPT1_STAMP,
  SETTINGS_PROTOCOLS_TABS_SPT1_VISUAL,
} from "./settings-protocols-tabs-spt1";
import {
  SETTINGS_SECTIONS,
  SETTINGS_TRANSPORT_TAB_IDS,
  settingsNavSectionId,
} from "./settings-section-catalog";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("settings protocols tabs SPT1 · ≠ invent Pass", () => {
  it("pins frontend spec · stamp · honesty", () => {
    const spec = "docs/frontend-spec-settings-protocols-tabs-spt1.md";
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(spec)).toContain("spt1");
    expect(readText(spec)).toContain("Protocols & Network");
    expect(SETTINGS_PROTOCOLS_TABS_SPT1_STAMP).toBe("spt1");
    expect(SETTINGS_PROTOCOLS_TABS_SPT1_PASS_INVENT).toBe(false);
    expect(SETTINGS_PROTOCOLS_TABS_SPT1_VISUAL).toContain("settings-protocols-tabs");
  });

  it("collapses Transport nav to Protocols & Network · keeps tab aliases", () => {
    expect(SETTINGS_SECTIONS.map((s) => s.id)).toContain("protocols");
    expect(SETTINGS_SECTIONS.find((s) => s.id === "protocols")?.label).toBe(
      "Protocols & Network",
    );
    expect(SETTINGS_SECTIONS.map((s) => s.id)).not.toContain("matrix");
    expect(SETTINGS_TRANSPORT_TAB_IDS).toEqual(["nostr", "matrix", "tor"]);
    expect(settingsNavSectionId("matrix")).toBe("protocols");
    expect(settingsNavSectionId("nostr")).toBe("protocols");
    expect(settingsNavSectionId("network")).toBe("protocols");
  });

  it("wires door · tabs · bodies · Tor advanced cards · no features dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-section-protocols");
    expect(door).toContain("settings-protocols-tabs");
    expect(door).toContain('transportTab === "matrix"');
    expect(door).toContain('transportTab === "tor"');
    expect(door).toContain('transportTab === "nostr"');
    expect(door).toContain('data-testid="settings-section-matrix"');
    expect(door).toContain('data-testid="settings-section-tor"');
    expect(door).toContain('data-testid="settings-section-network"');
    expect(door).toContain('data-protocols-carrier="nostr"');
    expect(door).not.toMatch(/from ["']@\/app\/features/);
    expect(door).not.toMatch(/\bMainShell\b/);

    const tor = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(tor).toContain('testId="tor-bridge-sets-card"');
    expect(tor).toContain('testId="tor-bridges-auto-assist-card"');
    expect(tor).toContain('testId="tor-bridges-get-card"');
    expect(tor).toContain('testId="tor-bridges-import-card"');
    expect(tor).toContain('testId="tor-bridges-custom-card"');

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SPT1");
    expect(css).toContain("settings-section--spt1");
    expect(css).toContain("tor-bridge-set-chip");
  });
});
