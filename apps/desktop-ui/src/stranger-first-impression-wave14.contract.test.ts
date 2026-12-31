import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE14_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE14_CONTINUITY_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE14_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE14_GA_CLAIMABLE_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE14_HOME_HONESTY_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE14_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE14_MATRIX_HONESTY_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE14_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE14_NOTIFICATIONS_HONESTY_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE14_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE14_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE14_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE14_PRODUCT_I18N,
  STRANGER_FIRST_IMPRESSION_WAVE14_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE14_PUSH_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE14_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE14_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE14_SURFACES,
  demoteFilesInventLaundry,
} from "./stranger-first-impression-wave14-product-i18n";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI14 · stranger product i18n residual · Soft L3 / Pass invent demoted", () => {
  it("pins design · invent false · product honesty", () => {
    const design =
      "specs/backend/stranger-first-impression-wave14-product-i18n-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave14-product-i18n.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave14-product-i18n.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI14");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave14");
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_PRODUCT_I18N).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_CONTINUITY_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_PUSH_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_GA_CLAIMABLE_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_NAMED_ASK).toBe(
      "stranger first impression Wave 14 product i18n",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave14",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_OWNER).toContain("en.json");
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_STAMP).toBe("sfi14");
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_SURFACES).toContain("settings-door--sfi14");
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_NOTIFICATIONS_HONESTY_PRODUCT).not.toMatch(/Pass/i);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_HOME_HONESTY_PRODUCT).not.toMatch(/Soft L3/i);
    expect(STRANGER_FIRST_IMPRESSION_WAVE14_MATRIX_HONESTY_PRODUCT).not.toMatch(/Olm/i);
    expect(
      demoteFilesInventLaundry(
        "Quarantine list refreshed · ≠ AV invent · Soft L3 paused",
        true,
      ),
    ).toBe("Quarantine list refreshed");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE14_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires en.json product · Lab soak · doors · CSS · package", () => {
    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain(
      `"settings.notifications.honesty": "${STRANGER_FIRST_IMPRESSION_WAVE14_NOTIFICATIONS_HONESTY_PRODUCT}"`,
    );
    expect(en).toContain("settings.notifications.honestyLab");
    expect(en).toContain(
      `"settings.matrix.honesty": "${STRANGER_FIRST_IMPRESSION_WAVE14_MATRIX_HONESTY_PRODUCT}"`,
    );
    expect(en).toContain("settings.matrix.honestyLab");
    expect(en).toContain(`"home.honesty": "${STRANGER_FIRST_IMPRESSION_WAVE14_HOME_HONESTY_PRODUCT}"`);
    expect(en).toContain("home.honestyLab");
    expect(en).toContain("continuity.empty.honestyLab");
    expect(en).toContain("groups.empty.honestyLab");
    expect(en).toContain("files.status.quarantineRefreshedLab");
    expect(en).not.toMatch(
      /settings\.notifications\.honesty": "[^"]*push delivery Pass/,
    );
    expect(en).not.toMatch(
      /settings\.matrix\.honesty": "[^"]*Olm/,
    );

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-door--sfi14");
    expect(door).toContain("STRANGER_FIRST_IMPRESSION_WAVE14_STAMP");

    const storage = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(storage).toContain("storage-door--sfi14");
    expect(storage).toContain("demoteFilesInventLaundry");

    const matrix = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(matrix).toContain("settings.matrix.honestyLab");
    expect(matrix).toContain('data-lab-soak-panel="true"');

    const notify = readText("apps/desktop-ui/src/settings/NotificationPreferencesPanel.tsx");
    expect(notify).toContain("settings.notifications.honestyLab");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("settings-door--sfi14");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave14");
  });
});
