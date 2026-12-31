/**
 * U164 / #2314 — L-BATCH: composer-pending-tile-present pack (5 slices · one tip).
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

describe("U164 composer-pending-tile-present L-BATCH chrome", () => {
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
        "specs/backend/u164-composer-pending-tile-present-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U164");
    expect(design).toContain("formatComposerPendingTilePresentPresentCueLabel");
    expect(design).toContain("formatComposerPendingTilePresentLabelCueLabel");
    expect(design).toContain("formatComposerPendingTilePresentActiveCueLabel");
    expect(design).toContain("formatComposerPendingTilePresentVisibleCueLabel");
    expect(design).toContain("formatComposerPendingTilePresentShownCueLabel");
    expect(design).toContain("#2315");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-pending-tile-present-present-cue-label.ts",
      "format-composer-pending-tile-present-label-cue-label.ts",
      "format-composer-pending-tile-present-active-cue-label.ts",
      "format-composer-pending-tile-present-visible-cue-label.ts",
      "format-composer-pending-tile-present-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerPendingTilePresentPresentCueView.tsx",
        "pt-composer-pending-tile-present-present-cue",
      ],
      [
        "ComposerPendingTilePresentLabelCueView.tsx",
        "pt-composer-pending-tile-present-label-cue",
      ],
      [
        "ComposerPendingTilePresentActiveCueView.tsx",
        "pt-composer-pending-tile-present-active-cue",
      ],
      [
        "ComposerPendingTilePresentVisibleCueView.tsx",
        "pt-composer-pending-tile-present-visible-cue",
      ],
      [
        "ComposerPendingTilePresentShownCueView.tsx",
        "pt-composer-pending-tile-present-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerPendingTilePresentCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerPendingTilePresentPresentCueView");
    expect(host).toContain("ComposerPendingTilePresentLabelCueView");
    expect(host).toContain("ComposerPendingTilePresentActiveCueView");
    expect(host).toContain("ComposerPendingTilePresentVisibleCueView");
    expect(host).toContain("ComposerPendingTilePresentShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-pending-tile-present-present-cue");
    expect(css).toContain(".pt-composer-pending-tile-present-label-cue");
    expect(css).toContain(".pt-composer-pending-tile-present-active-cue");
    expect(css).toContain(".pt-composer-pending-tile-present-visible-cue");
    expect(css).toContain(".pt-composer-pending-tile-present-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
