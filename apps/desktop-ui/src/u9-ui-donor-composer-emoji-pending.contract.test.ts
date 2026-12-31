/**
 * U9 / PHASE-UI-DONOR — composer emoji / pending Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U9_COMPOSER_PENDING_ATTACHMENTS_SURFACE,
  U9_COMPOSER_PENDING_ATTACHMENT_TILE_SURFACE,
  U9_COMPOSER_QUICK_EMOJI_SURFACE,
  U9_EMOJI_PATH,
  U9_FROM_U8_NEXT,
  U9_NEXT_CUT_ID,
  U9_PENDING_STRIP_PATH,
  U9_PENDING_TILE_PATH,
  U9_UI_DONOR_COMPOSER_EMOJI_PENDING_TIP,
} from "./u9-ui-donor-composer-emoji-pending";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U9 UI donor composer emoji / pending", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u9-ui-donor-composer-emoji-pending-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U9");
    expect(design).toContain("ComposerQuickEmojiSurface");
    expect(design).toContain("ComposerPendingAttachmentsSurface");
    expect(design).toContain("ComposerPendingAttachmentTileSurface");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U9_EMOJI_PATH, U9_PENDING_STRIP_PATH, U9_PENDING_TILE_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-u9-donor");
    }

    const composer = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx"),
      "utf8",
    );
    expect(composer).toContain("ComposerQuickEmojiSurface");
    expect(composer).toContain("ComposerPendingAttachmentsSurface");
    expect(composer).not.toContain("ComposerQuickEmojiStrip");
    expect(composer).not.toContain("ComposerPendingAttachmentsStrip");
    expect(composer).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U9_UI_DONOR_COMPOSER_EMOJI_PENDING_TIP).toBe(true);
    expect(U9_COMPOSER_QUICK_EMOJI_SURFACE).toBe(true);
    expect(U9_COMPOSER_PENDING_ATTACHMENTS_SURFACE).toBe(true);
    expect(U9_COMPOSER_PENDING_ATTACHMENT_TILE_SURFACE).toBe(true);
    expect(U9_FROM_U8_NEXT).toBe("NAMED-ASK");
    expect(U9_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
