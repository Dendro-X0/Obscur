/**
 * U167 / #2317 — L-BATCH: composer-pending-tile-disabled pack (5 slices · one tip).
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

describe("U167 composer-pending-tile-disabled L-BATCH chrome", () => {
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
        "specs/backend/u167-composer-pending-tile-disabled-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U167");
    expect(design).toContain("formatComposerPendingTileDisabledPresentCueLabel");
    expect(design).toContain("formatComposerPendingTileDisabledLabelCueLabel");
    expect(design).toContain("formatComposerPendingTileDisabledActiveCueLabel");
    expect(design).toContain("formatComposerPendingTileDisabledVisibleCueLabel");
    expect(design).toContain("formatComposerPendingTileDisabledShownCueLabel");
    expect(design).toContain("#2318");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-pending-tile-disabled-present-cue-label.ts",
      "format-composer-pending-tile-disabled-label-cue-label.ts",
      "format-composer-pending-tile-disabled-active-cue-label.ts",
      "format-composer-pending-tile-disabled-visible-cue-label.ts",
      "format-composer-pending-tile-disabled-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerPendingTileDisabledPresentCueView.tsx",
        "pt-composer-pending-tile-disabled-present-cue",
      ],
      [
        "ComposerPendingTileDisabledLabelCueView.tsx",
        "pt-composer-pending-tile-disabled-label-cue",
      ],
      [
        "ComposerPendingTileDisabledActiveCueView.tsx",
        "pt-composer-pending-tile-disabled-active-cue",
      ],
      [
        "ComposerPendingTileDisabledVisibleCueView.tsx",
        "pt-composer-pending-tile-disabled-visible-cue",
      ],
      [
        "ComposerPendingTileDisabledShownCueView.tsx",
        "pt-composer-pending-tile-disabled-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerPendingTileDisabledCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerPendingTileDisabledPresentCueView");
    expect(host).toContain("ComposerPendingTileDisabledLabelCueView");
    expect(host).toContain("ComposerPendingTileDisabledActiveCueView");
    expect(host).toContain("ComposerPendingTileDisabledVisibleCueView");
    expect(host).toContain("ComposerPendingTileDisabledShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-pending-tile-disabled-present-cue");
    expect(css).toContain(".pt-composer-pending-tile-disabled-label-cue");
    expect(css).toContain(".pt-composer-pending-tile-disabled-active-cue");
    expect(css).toContain(".pt-composer-pending-tile-disabled-visible-cue");
    expect(css).toContain(".pt-composer-pending-tile-disabled-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
