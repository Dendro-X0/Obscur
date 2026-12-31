import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE6_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE6_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE6_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE6_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE6_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE6_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE6_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE6_PRESENCE_SYNC_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE6_PRIVACY,
  STRANGER_FIRST_IMPRESSION_WAVE6_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE6_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE6_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE6_SURFACES,
  STRANGER_FIRST_IMPRESSION_WAVE6_TYPING_SYNC_PASS_INVENT,
} from "./stranger-first-impression-wave6-privacy";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI6 · stranger Privacy residual · Soft L3 / sync-Pass laundry demoted", () => {
  it("pins design · law · invent false", () => {
    const design = "specs/backend/stranger-first-impression-wave6-privacy-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave6-privacy.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave6-privacy.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI6");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave6");
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_PRIVACY).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_TYPING_SYNC_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_PRESENCE_SYNC_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_NAMED_ASK).toBe(
      "stranger first impression Wave 6 Privacy",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave6",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_OWNER).toContain("SettingsDoor");
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_STAMP).toBe("sfi6");
    expect(STRANGER_FIRST_IMPRESSION_WAVE6_SURFACES).toContain("settings-door--sfi6");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE6_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires Privacy product copy · Settings stamp · CSS belt", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-door--sfi6");
    expect(door).toContain("settings-section--sfi6");
    expect(door).toContain("STRANGER_FIRST_IMPRESSION_WAVE6_STAMP");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain(
      '"settings.privacy.honesty": "Receipts, typing, and presence preferences on this device."',
    );
    expect(en).not.toMatch(
      /settings\.privacy\.honesty": "[^"]*Soft L3 invent not claimed/,
    );
    expect(en).not.toMatch(
      /settings\.privacy\.hideTyping\.help": "[^"]*typing sync Pass not claimed/,
    );
    expect(en).not.toMatch(
      /settings\.privacy\.hidePresence\.help": "[^"]*presence sync Pass not claimed/,
    );
    expect(en).not.toMatch(
      /settings\.privacy\.hideReadReceipts\.help": "[^"]*receipt sync Pass not claimed/,
    );
    expect(en).toContain("settings.privacy.receiptsHonesty");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("settings-door--sfi6");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave6");
  });
});
