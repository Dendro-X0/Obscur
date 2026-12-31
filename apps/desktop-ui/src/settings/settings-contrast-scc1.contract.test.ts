import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_CONTRAST_SCC1_PASS_INVENT,
  SETTINGS_CONTRAST_SCC1_STAMP,
  SETTINGS_CONTRAST_SCC1_VISUAL,
} from "./settings-contrast-scc1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("settings contrast SCC1 · ≠ invent Pass", () => {
  it("pins frontend spec · stamp · honesty", () => {
    const spec = "docs/frontend-spec-settings-contrast-scc1.md";
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(spec)).toContain("scc1");
    expect(readText(spec)).toContain("contrast");
    expect(SETTINGS_CONTRAST_SCC1_STAMP).toBe("scc1");
    expect(SETTINGS_CONTRAST_SCC1_PASS_INVENT).toBe(false);
    expect(SETTINGS_CONTRAST_SCC1_VISUAL).toContain("settings-door--scc1");
  });

  it("wires door · layout · CSS edges · no features dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("SETTINGS_CONTRAST_SCC1_STAMP");
    expect(door).toContain("settings-door--${SETTINGS_CONTRAST_SCC1_STAMP}");
    expect(door).toContain("settings-door-layout--${SETTINGS_CONTRAST_SCC1_STAMP}");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
    expect(door).not.toMatch(/\bMainShell\b/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SCC1");
    expect(css).toContain("settings-door.settings-door--scc1");
    expect(css).toContain("--settings-edge");
    expect(css).toContain("--settings-muted");
    expect(css).toContain("semantic tokens for light + dark");
    expect(css).toContain(".dark .settings-door.settings-door--scc1");
  });
});
