/**
 * CPT1 — composer pending-attachment tile densify (T3).
 * Soft L3 invent not claimed · media upload Pass invent false.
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

describe("CPT1 composer pending tiles densify", () => {
  it("densifies donor tile + strip · cpt1 stamp · no zinc bleach fills", () => {
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/donor/ComposerPendingAttachmentTileSurface.tsx",
    ))).toBe(true);
    const tile = readText(
      "apps/desktop-ui/src/donor/ComposerPendingAttachmentTileSurface.tsx",
    );
    expect(tile).toContain('data-obscur-visual="cpt1"');
    expect(tile).toContain("pt-composer-pending-tile-stage");
    expect(tile).toContain("composer-pending-attachment-kind");
    expect(tile).toContain("composer-pending-attachment-progress");
    expect(tile).toContain("media upload Pass");
    expect(tile).not.toContain("bg-zinc-100");
    expect(tile).not.toContain("dark:bg-zinc-900");
    expect(tile).not.toMatch(/from ["']@\/app\/features/);

    const strip = readText(
      "apps/desktop-ui/src/donor/ComposerPendingAttachmentsSurface.tsx",
    );
    expect(strip).toContain('data-obscur-visual="cpt1"');
    expect(strip).toContain("composer-pending-honesty");
    expect(strip).toContain("addMoreLabel");
    expect(strip).toContain("flushManyLabel");
  });

  it("keeps ComposerView on donor surface · ≠ invent Pass", () => {
    const composer = readText(
      "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx",
    );
    expect(composer).toContain("ComposerPendingAttachmentsSurface");
    expect(composer).not.toContain("ComposerPendingAttachmentsStrip");
    expect(composer).not.toMatch(/from ["']@\/app\/features/);
  });

  it("pins dual-theme pending tile CSS tokens", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".pt-composer-pending-tile-stage");
    expect(css).toContain(".pt-composer-pending-tile-kind");
    expect(css).toContain(".pt-composer-pending-tile-progress--indeterminate");
    expect(css).toContain("var(--muted-foreground)");
    expect(css).not.toMatch(/\.pt-composer-pending-tile-stage\s*\{[^}]*background:\s*#fff/s);
  });
});
