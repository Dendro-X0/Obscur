/**
 * MGD1 — thread-scoped media gallery densify (donor MediaGalleryOverlayView).
 * Soft L3 invent not claimed · AV Pass invent false · ≠ invent Contacts.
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

describe("MGD1 thread media gallery · Soft L3 invent not claimed", () => {
  it("collect helper maps thread attachments into gallery items", () => {
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/private-trust/collect-thread-media-gallery-items.ts",
    ))).toBe(true);
    const helper = readText(
      "apps/desktop-ui/src/private-trust/collect-thread-media-gallery-items.ts",
    );
    expect(helper).toContain("collectThreadMediaGalleryItems");
    expect(helper).toContain("findThreadMessageIdForAttachment");
    expect(helper).toContain("mediaGalleryKindFromMime");
    expect(helper).toContain("Soft L3 invent not claimed");
  });

  it("wires Chats thread Media CTA + overlay · ≠ invent Pass", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("MediaGalleryOverlayView");
    expect(home).toContain("collectThreadMediaGalleryItems");
    expect(home).toContain("findThreadMessageIdForAttachment");
    expect(home).toContain("threadMediaGalleryOpen");
    expect(home).toContain("onOpenMedia");
    expect(home).toContain("setHighlightMessageId");
    expect(home).not.toMatch(/from ["']@\/app\/features/);
    expect(home).not.toMatch(/gaClaimable\s*[:=]\s*true/);

    const chrome = readText(
      "apps/desktop-ui/src/private-trust/chrome/ChatsThreadHeaderActions.tsx",
    );
    expect(chrome).toContain('data-testid="thread-media-gallery-open"');
    expect(chrome).toContain('data-testid="thread-media-gallery-open-menu"');
    expect(chrome).toContain('data-obscur-visual="mgd1"');
    expect(chrome).toContain("mediaCount");
  });

  it("reuses donor overlay + dual-theme semantic gallery tokens", () => {
    const overlay = readText(
      "apps/desktop-ui/src/donor/MediaGalleryOverlayView.tsx",
    );
    expect(overlay).toContain('data-testid="media-gallery-overlay"');
    expect(overlay).toContain("data-u2-donor");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".media-gallery-panel");
    expect(css).toContain("background: var(--card)");
    expect(css).toContain("color-mix(in oklab, var(--muted");
    expect(css).not.toMatch(/\.media-gallery-tile\s*\{[^}]*background:\s*#fff/s);
  });
});
