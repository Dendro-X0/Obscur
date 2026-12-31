import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_HOST_HOME_CONTINUITY,
  SETTINGS_HOST_HOME_CONTINUITY_MAIN_SHELL_DUMP,
  SETTINGS_HOST_HOME_CONTINUITY_NAMED_ASK,
  SETTINGS_HOST_HOME_CONTINUITY_OWNER,
  SETTINGS_HOST_HOME_CONTINUITY_PASS_INVENT,
  SETTINGS_HOST_HOME_CONTINUITY_PROOF_GATE,
  SETTINGS_HOST_HOME_CONTINUITY_STAMP,
  SETTINGS_HOST_HOME_CONTINUITY_SURFACES,
} from "./settings-host-home-continuity";
import { SETTINGS_SECTIONS } from "./settings/settings-section-catalog";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("settings host home + continuity · rail doors retired", () => {
  it("pins frontend · honesty", () => {
    const spec = "docs/frontend-spec-settings-host-home-continuity.md";
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(spec)).toContain("verify:settings-host-home-continuity");
    expect(readText(spec)).toContain("embedded");
    expect(SETTINGS_HOST_HOME_CONTINUITY).toBe(true);
    expect(SETTINGS_HOST_HOME_CONTINUITY_PASS_INVENT).toBe(false);
    expect(SETTINGS_HOST_HOME_CONTINUITY_MAIN_SHELL_DUMP).toBe(false);
    expect(SETTINGS_HOST_HOME_CONTINUITY_NAMED_ASK).toBe("settings host home continuity");
    expect(SETTINGS_HOST_HOME_CONTINUITY_PROOF_GATE).toBe("verify:settings-host-home-continuity");
    expect(SETTINGS_HOST_HOME_CONTINUITY_OWNER).toContain("SettingsDoor");
    expect(SETTINGS_HOST_HOME_CONTINUITY_STAMP).toBe("shhc1");
    expect([...SETTINGS_HOST_HOME_CONTINUITY_SURFACES]).toContain("settings-section-continuity");
  });

  it("catalog + Settings embed · rail without home/continuity tabs", () => {
    expect(SETTINGS_SECTIONS.map((row) => row.id)).toContain("continuity");
    expect(SETTINGS_SECTIONS.map((row) => row.id)).toContain("private-home");

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-section-continuity");
    expect(door).toContain("continuityPorts");
    expect(door).toContain("embedded");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const continuity = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(continuity).toContain("embedded");
    expect(continuity).toContain("continuity-door--embedded");

    const product = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    expect(product).toContain("data-settings-hosts");
    expect(product).not.toContain('"home",');
    expect(product).not.toContain('"continuity",');
    expect(product).toContain('"settings",');

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("continuityPorts={props.continuityPorts}");
    expect(home).toContain('dispatchRemasterOpenSettingsSection("continuity")');
    expect(home).not.toContain("home={doorNodes.home}");
    expect(home).not.toContain("continuity={doorNodes.continuity}");
  });
});
