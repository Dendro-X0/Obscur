/**
 * U94 / #2244 — L-BATCH: composer-pending-attachment-tile pack (5 slices · one tip).
 * Soft L3 invent not claimed · media upload Pass not claimed ·
 * Tor Verified not claimed · MainShell not claimed · MessageBubble single-cue tips closed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const CHROME = "apps/desktop-ui/src/private-trust/chrome";

describe("U94 composer-pending-attachment-tile L-BATCH chrome", () => {
  it("pins design · five slices · tile wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u94-composer-pending-attachment-tile-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U94");
    expect(design).toContain("formatComposerPendingTilePresentCueLabel");
    expect(design).toContain("formatComposerPendingTileNameCueLabel");
    expect(design).toContain("formatComposerPendingTilePreviewCueLabel");
    expect(design).toContain("formatComposerPendingTileRemoveCueLabel");
    expect(design).toContain("formatComposerPendingTileDisabledCueLabel");
    expect(design).toContain("#2245");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-pending-tile-present-cue-label.ts",
      "format-composer-pending-tile-name-cue-label.ts",
      "format-composer-pending-tile-preview-cue-label.ts",
      "format-composer-pending-tile-remove-cue-label.ts",
      "format-composer-pending-tile-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ComposerPendingTilePresentCueView.tsx", "pt-composer-pending-tile-present-cue"],
      ["ComposerPendingTileNameCueView.tsx", "pt-composer-pending-tile-name-cue"],
      ["ComposerPendingTilePreviewCueView.tsx", "pt-composer-pending-tile-preview-cue"],
      ["ComposerPendingTileRemoveCueView.tsx", "pt-composer-pending-tile-remove-cue"],
      ["ComposerPendingTileDisabledCueView.tsx", "pt-composer-pending-tile-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const tile = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerPendingAttachmentTile.tsx"),
      "utf8",
    );
    expect(tile).toContain("ComposerPendingTilePresentCueView");
    expect(tile).toContain("ComposerPendingTileNameCueView");
    expect(tile).toContain("ComposerPendingTilePreviewCueView");
    expect(tile).toContain("ComposerPendingTileRemoveCueView");
    expect(tile).toContain("ComposerPendingTileDisabledCueView");
    expect(tile).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-pending-tile-present-cue");
    expect(css).toContain(".pt-composer-pending-tile-name-cue");
    expect(css).toContain(".pt-composer-pending-tile-preview-cue");
    expect(css).toContain(".pt-composer-pending-tile-remove-cue");
    expect(css).toContain(".pt-composer-pending-tile-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
