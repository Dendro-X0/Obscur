/**
 * VPL1 — vault preview stage densify (T1).
 * Expand always VaultPreviewDoor · Soft L3 invent not claimed · AV Pass invent false.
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

describe("VPL1 vault preview lightbox densify", () => {
  it("densifies VaultPreviewDoor · kind pill · zoom/pan · focused donor toolbar", () => {
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/storage/VaultPreviewDoor.tsx",
    ))).toBe(true);
    const door = readText("apps/desktop-ui/src/storage/VaultPreviewDoor.tsx");
    expect(door).toContain("vpl1");
    expect(door).toContain("vault-preview-kind");
    expect(door).toContain("data-zoomed");
    expect(door).toContain("setPan");
    expect(door).toContain('data-testid="vault-preview-close"');
    expect(door).toContain("vault-preview-close-orb");
    expect(door).toContain("vault-preview-lightbox-toolbar");
    expect(door).toContain("media-viewer-control");
    expect(door).toContain("vault-preview-zoom-hint");
    expect(door).toContain("vault-preview-actions--focused");
    expect(door).toContain("createPortal");
    expect(door).toContain("Locally Synchronized");
    expect(door).toContain("onOpenVaultFolder");
    expect(door).toContain("onSaveToVault");
    expect(door).toContain("AV Pass not claimed");
    expect(door).toContain("Soft L3 invent not claimed");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("scrims the full window · product meta omits Soft L3 invent laundry", () => {
    const door = readText("apps/desktop-ui/src/storage/VaultPreviewDoor.tsx");
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(door).toContain("createPortal(overlay, document.body)");
    expect(panel).toContain('metaLine="Locally Synchronized · Vault source"');
    expect(panel).not.toMatch(/metaLine="[^"]*Soft L3 invent not claimed/);
    expect(css).toContain(".vault-preview-overlay--focused");
    expect(css).toMatch(/vault-preview-overlay--focused[\s\S]*?backdrop-filter:\s*blur\(22px\)/);
  });

  it("routes Files expand through VaultPreviewDoor · ≠ lab copy lightbox on product path", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("VaultPreviewDoor");
    expect(panel).toContain("expandPreviewModal");
    expect(panel).not.toContain("MediaPreviewLightbox");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("keeps dual-theme preview tokens · no #fff bleach", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".vault-preview-kind-pill");
    expect(css).toContain(".vault-preview-title-row");
    expect(css).toContain(".vault-preview-overlay--focused");
    expect(css).toContain(".vault-preview-actions--focused");
    expect(css).toContain('data-zoomed="true"');
    expect(css).toContain("background: var(--card)");
    expect(css).not.toMatch(/\.vault-preview-panel\s*\{[^}]*background:\s*#fff/s);
  });

  it("retires Desktop/Mobile/Rotate layout chrome from product Vault preview", () => {
    const door = readText("apps/desktop-ui/src/storage/VaultPreviewDoor.tsx");
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(door).not.toContain("vault-preview-device-toggle");
    expect(door).not.toContain("vault-preview-layout-mobile");
    expect(door).not.toContain("videoMobileLayout");
    expect(door).not.toContain("videoRotated");
    expect(css).not.toContain("vault-preview-device-toggle");
    expect(css).not.toMatch(/aspect-ratio:\s*9\s*\/\s*16/);
  });
});
