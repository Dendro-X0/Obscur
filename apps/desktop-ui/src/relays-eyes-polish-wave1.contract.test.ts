/**
 * RLY1 — Settings Relays eyes densify.
 * Soft L3 invent not claimed · Tor Verified invent false · live mesh Pass false · Pass invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  RELAYS_EYES_POLISH_WAVE1_LIVE_MESH_PASS,
  RELAYS_EYES_POLISH_WAVE1_PASS_INVENT,
  RELAYS_EYES_POLISH_WAVE1_STAMP,
  RELAYS_EYES_POLISH_WAVE1_TOR_VERIFIED,
} from "./relays-eyes-polish-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("RLY1 Relays eyes densify", () => {
  it("stamps rly1 · EmptyState empty · callout errors · invent demoted", () => {
    expect(RELAYS_EYES_POLISH_WAVE1_STAMP).toBe("rly1");
    expect(RELAYS_EYES_POLISH_WAVE1_PASS_INVENT).toBe(false);
    expect(RELAYS_EYES_POLISH_WAVE1_TOR_VERIFIED).toBe(false);
    expect(RELAYS_EYES_POLISH_WAVE1_LIVE_MESH_PASS).toBe(false);

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("RELAYS_EYES_POLISH_WAVE1_STAMP");
    expect(door).toContain("settings-section--${RELAYS_EYES_POLISH_WAVE1_STAMP}");
    expect(door).toContain("EmptyState");
    expect(door).toContain('type="relays"');
    expect(door).toContain("settings-relays-empty-face");
    expect(door).toContain("settings-relays-empty");
    expect(door).toContain("settings-relay-list--${RELAYS_EYES_POLISH_WAVE1_STAMP}");
    expect(door).toContain("settings-relay-callout--${RELAYS_EYES_POLISH_WAVE1_STAMP}");
    expect(door).toContain("data-lab-soak-panel");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const tip = "docs/handoffs/session-checkpoint-2026-12-12-relays-eyes-polish-wave1.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("rly1");
  });

  it("pins RLY1 CSS · semantic card/border · amber callout · no #fff bleach", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".settings-relay-list--rly1");
    expect(css).toContain(".settings-relay-row--rly1");
    expect(css).toContain(".settings-relay-callout--rly1");
    expect(css).toContain(".settings-relays-empty-face--rly1");
    expect(css).toContain("var(--card)");
    expect(css).toContain("var(--border)");
    expect(css).not.toMatch(/\.settings-relay-list--rly1\s*\{[^}]*background:\s*#fff/s);
  });
});
