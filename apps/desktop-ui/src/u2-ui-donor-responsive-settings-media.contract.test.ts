/**
 * U2 / PHASE-UI-DONOR — responsive / settings / media Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U2_FROM_U1_NEXT,
  U2_MEDIA_GALLERY_OVERLAY,
  U2_MEDIA_GALLERY_PATH,
  U2_NEXT_CUT_ID,
  U2_RESPONSIVE_SHELL_FRAME,
  U2_RESPONSIVE_SHELL_PATH,
  U2_SETTINGS_DOOR_LAYOUT,
  U2_SETTINGS_LAYOUT_PATH,
  U2_UI_DONOR_RESPONSIVE_SETTINGS_MEDIA_TIP,
} from "./u2-ui-donor-responsive-settings-media";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U2 UI donor responsive / settings / media", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u2-ui-donor-responsive-settings-media-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U2");
    expect(design).toContain("ResponsiveShellFrame");
    expect(design).toContain("SettingsDoorLayout");
    expect(design).toContain("MediaGalleryOverlayView");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U2_RESPONSIVE_SHELL_PATH, U2_SETTINGS_LAYOUT_PATH, U2_MEDIA_GALLERY_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      expect(src).toContain("data-u2-donor");
    }

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ResponsiveShellFrame");
    expect(home).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const settings = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/settings/SettingsDoor.tsx"),
      "utf8",
    );
    expect(settings).toContain("SettingsDoorLayout");
    expect(settings).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const storage = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/storage/StorageDoor.tsx"),
      "utf8",
    );
    expect(storage).toContain("MediaGalleryOverlayView");
    expect(storage).toContain("mapQuarantineItemsToMediaGallery");
    expect(storage).toContain("storage-media-gallery-open");
    expect(storage).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    expect(U2_UI_DONOR_RESPONSIVE_SETTINGS_MEDIA_TIP).toBe(true);
    expect(U2_RESPONSIVE_SHELL_FRAME).toBe(true);
    expect(U2_SETTINGS_DOOR_LAYOUT).toBe(true);
    expect(U2_MEDIA_GALLERY_OVERLAY).toBe(true);
    expect(U2_FROM_U1_NEXT).toBe("U2");
    expect(U2_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
