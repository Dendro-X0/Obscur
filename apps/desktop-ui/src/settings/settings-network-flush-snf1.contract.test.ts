/**
 * SNF1 — Settings Protocols Network flush densify.
 * Soft L3 invent false · Pass invent false · Tor Verified invent false · live mesh Pass false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_NETWORK_FLUSH_SNF1_LIVE_MESH_PASS,
  SETTINGS_NETWORK_FLUSH_SNF1_PASS_INVENT,
  SETTINGS_NETWORK_FLUSH_SNF1_STAMP,
  SETTINGS_NETWORK_FLUSH_SNF1_TOR_VERIFIED,
} from "./settings-network-flush-snf1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SNF1 Settings Network flush densify", () => {
  it("stamps snf1 · one Relay frame · strip summary · invent laundry false", () => {
    expect(SETTINGS_NETWORK_FLUSH_SNF1_STAMP).toBe("snf1");
    expect(SETTINGS_NETWORK_FLUSH_SNF1_PASS_INVENT).toBe(false);
    expect(SETTINGS_NETWORK_FLUSH_SNF1_TOR_VERIFIED).toBe(false);
    expect(SETTINGS_NETWORK_FLUSH_SNF1_LIVE_MESH_PASS).toBe(false);

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("SETTINGS_NETWORK_FLUSH_SNF1_STAMP");
    expect(door).toContain("settings-section--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}");
    expect(door).toContain("settings-network-relay-frame--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}");
    expect(door).toContain('data-testid="settings-network-relay-frame"');
    expect(door).toContain("settings-network-mode-pane--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}");
    expect(door).toContain("settings-network-side-pane--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}");
    expect(door).toContain("settings-network-local-pane--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}");
    expect(door).toContain('data-testid="settings-network-mode-card"');
    expect(door).toContain('data-testid="settings-kernel-checkpoints"');
    expect(door).not.toMatch(/from ["']@\/app\/features/);
    expect(door).not.toMatch(/\bMainShell\b/);

    const summary = readText("apps/desktop-ui/src/settings/NetworkSectionSummary.tsx");
    expect(summary).toContain("SETTINGS_NETWORK_FLUSH_SNF1_STAMP");
    expect(summary).toContain("network-section-summary--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}");
    expect(summary).not.toContain("settings-section-card");
    expect(summary).toContain("≠ live mesh");
  });

  it("pins SNF1 CSS · one frame · hairline panes · no #fff bleach", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SNF1");
    expect(css).toContain(".settings-network-relay-frame--snf1");
    expect(css).toContain(".network-section-summary--snf1");
    expect(css).toContain(".settings-network-mode-pane--snf1");
    expect(css).toContain(".settings-network-side-pane--snf1");
    expect(css).toContain(".settings-network-local-pane--snf1");
    expect(css).toContain("border-inline-start:");
    expect(css).not.toMatch(/\.settings-network-relay-frame--snf1\s*\{[^}]*background:\s*#fff/s);
    expect(css).not.toMatch(/\.network-section-summary--snf1\s*\{[^}]*background:\s*#fff/s);
  });
});
