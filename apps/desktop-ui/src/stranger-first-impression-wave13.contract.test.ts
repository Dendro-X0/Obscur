import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE13_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE13_CONTINUITY_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE13_DATA_HONESTY_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE13_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE13_GA_CLAIMABLE_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE13_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE13_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE13_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE13_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE13_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE13_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE13_SEARCH_HONESTY_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE13_SETTINGS_SEARCH_DATA,
  STRANGER_FIRST_IMPRESSION_WAVE13_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE13_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE13_SURFACES,
} from "./stranger-first-impression-wave13-settings-search-data";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI13 · stranger Settings Search·Data residual · Soft L3 invent soak-gated", () => {
  it("pins design · invent false · product honesty", () => {
    const design =
      "specs/backend/stranger-first-impression-wave13-settings-search-data-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave13-settings-search-data.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave13-settings-search-data.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI13");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave13");
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_SETTINGS_SEARCH_DATA).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_CONTINUITY_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_GA_CLAIMABLE_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_NAMED_ASK).toBe(
      "stranger first impression Wave 13 Settings Search·Data",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave13",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_OWNER).toContain("SettingsDoor");
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_STAMP).toBe("sfi13");
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_SURFACES).toContain("settings-door--sfi13");
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_SEARCH_HONESTY_PRODUCT).not.toMatch(/Soft L3/i);
    expect(STRANGER_FIRST_IMPRESSION_WAVE13_DATA_HONESTY_PRODUCT).not.toMatch(/Soft L3/i);
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE13_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires Search·Data stamps · soak invent · product honesty · CSS · package", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-door--sfi13");
    expect(door).toContain("settings-section--sfi13");
    expect(door).toContain("STRANGER_FIRST_IMPRESSION_WAVE13_STAMP");
    expect(door).toContain('data-testid="settings-section-search"');
    expect(door).toContain('data-testid="settings-section-data"');
    expect(door).toContain('data-testid="settings-message-search-sub"');
    expect(door).toContain('data-lab-soak-panel="true"');
    expect(door).toContain("Kernel FTS / lab corpus · Soft L3 Fixed not claimed");
    expect(door).toContain("Kernel SQLite wipe · keeps profile row · Soft L3 Fixed not claimed");

    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain(
      `"settings.search.honesty": "${STRANGER_FIRST_IMPRESSION_WAVE13_SEARCH_HONESTY_PRODUCT}"`,
    );
    expect(en).toContain(
      `"settings.data.honesty": "${STRANGER_FIRST_IMPRESSION_WAVE13_DATA_HONESTY_PRODUCT}"`,
    );
    expect(en).not.toMatch(
      /settings\.search\.honesty": "[^"]*Soft L3/,
    );
    expect(en).not.toMatch(
      /settings\.data\.honesty": "[^"]*Soft L3/,
    );

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("settings-door--sfi13");
    expect(css).toContain("settings-section--sfi13");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave13");
  });
});
