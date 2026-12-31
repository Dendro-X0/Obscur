/**
 * U165 / #2315 — L-BATCH: composer-pending-tile-preview pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · media upload Pass not claimed ·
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

describe("U165 composer-pending-tile-preview L-BATCH chrome", () => {
  it("pins design · five slices · cue wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u165-composer-pending-tile-preview-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U165");
    expect(design).toContain("formatComposerPendingTilePreviewPresentCueLabel");
    expect(design).toContain("formatComposerPendingTilePreviewLabelCueLabel");
    expect(design).toContain("formatComposerPendingTilePreviewActiveCueLabel");
    expect(design).toContain("formatComposerPendingTilePreviewVisibleCueLabel");
    expect(design).toContain("formatComposerPendingTilePreviewShownCueLabel");
    expect(design).toContain("#2316");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-pending-tile-preview-present-cue-label.ts",
      "format-composer-pending-tile-preview-label-cue-label.ts",
      "format-composer-pending-tile-preview-active-cue-label.ts",
      "format-composer-pending-tile-preview-visible-cue-label.ts",
      "format-composer-pending-tile-preview-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerPendingTilePreviewPresentCueView.tsx",
        "pt-composer-pending-tile-preview-present-cue",
      ],
      [
        "ComposerPendingTilePreviewLabelCueView.tsx",
        "pt-composer-pending-tile-preview-label-cue",
      ],
      [
        "ComposerPendingTilePreviewActiveCueView.tsx",
        "pt-composer-pending-tile-preview-active-cue",
      ],
      [
        "ComposerPendingTilePreviewVisibleCueView.tsx",
        "pt-composer-pending-tile-preview-visible-cue",
      ],
      [
        "ComposerPendingTilePreviewShownCueView.tsx",
        "pt-composer-pending-tile-preview-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerPendingTilePreviewCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerPendingTilePreviewPresentCueView");
    expect(host).toContain("ComposerPendingTilePreviewLabelCueView");
    expect(host).toContain("ComposerPendingTilePreviewActiveCueView");
    expect(host).toContain("ComposerPendingTilePreviewVisibleCueView");
    expect(host).toContain("ComposerPendingTilePreviewShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-pending-tile-preview-present-cue");
    expect(css).toContain(".pt-composer-pending-tile-preview-label-cue");
    expect(css).toContain(".pt-composer-pending-tile-preview-active-cue");
    expect(css).toContain(".pt-composer-pending-tile-preview-visible-cue");
    expect(css).toContain(".pt-composer-pending-tile-preview-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
