/**
 * U3 / PHASE-UI-DONOR — thread / composer / media-preview Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · AV invent not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  U3_COMPOSER_DOCK,
  U3_COMPOSER_DOCK_PATH,
  U3_FROM_U2_NEXT,
  U3_HYDRATE_PREVIEWS_PATH,
  U3_MEDIA_GALLERY_PREVIEW_HYDRATE,
  U3_NEXT_CUT_ID,
  U3_THREAD_COLUMN_FRAME,
  U3_THREAD_COLUMN_PATH,
  U3_UI_DONOR_THREAD_COMPOSER_MEDIA_PREVIEW_TIP,
} from "./u3-ui-donor-thread-composer-media-preview";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const FORBIDDEN_FEATURES_IMPORT = /from\s+["']@\/app\/features/;

describe("U3 UI donor thread / composer / media preview", () => {
  it("pins design · three planes · wires · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u3-ui-donor-thread-composer-media-preview-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U3");
    expect(design).toContain("ThreadColumnFrame");
    expect(design).toContain("ComposerDock");
    expect(design).toContain("createPreviewObjectUrl");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV Pass\s*\*\*Pass\*\*/);

    for (const rel of [U3_THREAD_COLUMN_PATH, U3_COMPOSER_DOCK_PATH, U3_HYDRATE_PREVIEWS_PATH]) {
      expect(existsSync(join(REPO_ROOT, rel))).toBe(true);
      const src = readFileSync(join(REPO_ROOT, rel), "utf8");
      expect(src).not.toMatch(FORBIDDEN_FEATURES_IMPORT);
      if (rel !== U3_HYDRATE_PREVIEWS_PATH) {
        expect(src).toContain("data-u3-donor");
      } else {
        expect(src).toContain("createPreviewObjectUrl");
        expect(src).toContain("revokePreviewObjectUrl");
      }
    }

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ThreadColumnFrame");
    expect(home).toContain("ComposerDock");
    expect(home).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const storage = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/storage/StorageDoor.tsx"),
      "utf8",
    );
    expect(storage).toContain("hydrateMediaGalleryPreviews");
    expect(storage).toContain("MediaGalleryOverlayView");
    expect(storage).not.toMatch(FORBIDDEN_FEATURES_IMPORT);

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain('[data-demo-face="true"]');
    expect(css).toContain('[data-testid$="-copy"]');

    expect(U3_UI_DONOR_THREAD_COMPOSER_MEDIA_PREVIEW_TIP).toBe(true);
    expect(U3_THREAD_COLUMN_FRAME).toBe(true);
    expect(U3_COMPOSER_DOCK).toBe(true);
    expect(U3_MEDIA_GALLERY_PREVIEW_HYDRATE).toBe(true);
    expect(U3_FROM_U2_NEXT).toBe("NAMED-ASK");
    expect(U3_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
