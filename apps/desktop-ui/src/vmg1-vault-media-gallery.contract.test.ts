/**
 * VMG1 — Files vault media gallery densify (T2).
 * Browse media → tile → VaultPreviewDoor · Soft L3 invent not claimed · AV Pass invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("VMG1 vault media gallery densify", () => {
  it("densifies MediaGalleryOverlayView product chrome", () => {
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/donor/MediaGalleryOverlayView.tsx",
    ))).toBe(true);
    const overlay = readText("apps/desktop-ui/src/donor/MediaGalleryOverlayView.tsx");
    expect(overlay).toContain('data-obscur-visual="vmg1"');
    expect(overlay).toContain("emptyHint");
    expect(overlay).toContain("FILTER_LABEL");
    expect(overlay).toContain("Soft L3 invent");
    expect(overlay).not.toMatch(/from ["']@\/app\/features/);
  });

  it("wires Files Browse media select → VaultPreviewDoor", () => {
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(door).toContain("VaultPreviewDoor");
    expect(door).toContain("galleryVaultPreview");
    expect(door).toContain("createPreviewObjectUrl");
    expect(door).toContain("storage-media-gallery-open");
    expect(door).toContain("MediaGalleryOverlayView");
    expect(door).toContain("emptyHint=");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("keeps dual-theme gallery empty + hover tokens", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".media-gallery-empty");
    expect(css).toContain(".media-gallery-panel--vmg1");
    expect(css).toContain(".media-gallery-tile:not(:disabled):hover");
    expect(css).not.toMatch(/\.media-gallery-panel\s*\{[^}]*background:\s*#fff/s);
  });
});
