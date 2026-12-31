import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  demoteChatsInventLaundry,
  STRANGER_FIRST_IMPRESSION_WAVE9_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE9_CHATS,
  STRANGER_FIRST_IMPRESSION_WAVE9_CONTINUITY_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE9_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE9_INVENT_CONTACTS,
  STRANGER_FIRST_IMPRESSION_WAVE9_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE9_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE9_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE9_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE9_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE9_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE9_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE9_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE9_SURFACES,
} from "./stranger-first-impression-wave9-chats";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI9 · stranger Chats residual · Soft L3 invent laundry demoted", () => {
  it("pins design · invent false · demote helper", () => {
    const design = "specs/backend/stranger-first-impression-wave9-chats-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave9-chats.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave9-chats.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI9");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave9");
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_CHATS).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_CONTINUITY_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_INVENT_CONTACTS).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_NAMED_ASK).toBe(
      "stranger first impression Wave 9 Chats",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave9",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_OWNER).toContain("PrivateTrustHome");
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_STAMP).toBe("sfi9");
    expect(STRANGER_FIRST_IMPRESSION_WAVE9_SURFACES).toContain("pt-home--sfi9");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    expect(
      demoteChatsInventLaundry(
        "Muted locally · Soft L3 invent not claimed · ≠ Continuity invent · ≠ push invent",
        true,
      ),
    ).toBe("Muted locally");
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE9_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires PTH stamp · status demote · composer copy · CSS · package", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("pt-home--sfi9");
    expect(home).toContain("STRANGER_FIRST_IMPRESSION_WAVE9_STAMP");
    expect(home).toContain("demoteChatsInventLaundry");
    expect(home).toContain("data-sfi9");

    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain(
      '"messenger.composer.voice.unsupported": "Voice recording unavailable on this device"',
    );
    expect(en).not.toMatch(
      /messenger\.composer\.voice\.unsupported": "[^"]*media upload Pass/,
    );
    expect(en).not.toMatch(
      /messenger\.composer\.voice\.denied": "[^"]*media upload Pass/,
    );

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("pt-home--sfi9");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave9");
  });
});
