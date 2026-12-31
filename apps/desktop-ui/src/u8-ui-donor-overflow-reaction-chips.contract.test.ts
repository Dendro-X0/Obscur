/**
 * U8 / PHASE-UI-DONOR — overflow / reaction picker / chips Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U8_CHIPS_PATH,
  U8_FROM_U7_NEXT,
  U8_MESSAGE_OVERFLOW_MENU_SURFACE,
  U8_MESSAGE_REACTION_CHIPS_SURFACE,
  U8_MESSAGE_REACTION_PICKER_SURFACE,
  U8_NEXT_CUT_ID,
  U8_OVERFLOW_PATH,
  U8_PICKER_PATH,
  U8_UI_DONOR_OVERFLOW_REACTION_CHIPS_TIP,
} from "./u8-ui-donor-overflow-reaction-chips";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U8 UI donor overflow / reaction picker / chips", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u8-ui-donor-overflow-reaction-chips-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U8");
    expect(design).toContain("MessageOverflowMenuSurface");
    expect(design).toContain("MessageReactionPickerSurface");
    expect(design).toContain("MessageReactionChipsSurface");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U8_OVERFLOW_PATH, U8_PICKER_PATH, U8_CHIPS_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-u8-donor");
    }

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/donor/MessageBubbleSurface.tsx"),
      "utf8",
    );
    expect(bubble).toContain("MessageOverflowMenuSurface");
    expect(bubble).toContain("MessageReactionPickerSurface");
    expect(bubble).toContain("MessageReactionChipsSurface");
    expect(bubble).not.toContain("MessageBubbleOverflowMenuView");
    expect(bubble).not.toContain("MessageReactionPickerView");
    expect(bubble).not.toContain("MessageReactionChipsView");
    expect(bubble).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U8_UI_DONOR_OVERFLOW_REACTION_CHIPS_TIP).toBe(true);
    expect(U8_MESSAGE_OVERFLOW_MENU_SURFACE).toBe(true);
    expect(U8_MESSAGE_REACTION_PICKER_SURFACE).toBe(true);
    expect(U8_MESSAGE_REACTION_CHIPS_SURFACE).toBe(true);
    expect(U8_FROM_U7_NEXT).toBe("NAMED-ASK");
    expect(U8_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
