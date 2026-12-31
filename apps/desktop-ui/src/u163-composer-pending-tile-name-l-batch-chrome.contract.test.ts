/**
 * U163 / #2313 — L-BATCH: composer-pending-tile-name pack (5 slices · one tip).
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

describe("U163 composer-pending-tile-name L-BATCH chrome", () => {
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
        "specs/backend/u163-composer-pending-tile-name-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U163");
    expect(design).toContain("formatComposerPendingTileNamePresentCueLabel");
    expect(design).toContain("formatComposerPendingTileNameLabelCueLabel");
    expect(design).toContain("formatComposerPendingTileNameActiveCueLabel");
    expect(design).toContain("formatComposerPendingTileNameVisibleCueLabel");
    expect(design).toContain("formatComposerPendingTileNameShownCueLabel");
    expect(design).toContain("#2314");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-pending-tile-name-present-cue-label.ts",
      "format-composer-pending-tile-name-label-cue-label.ts",
      "format-composer-pending-tile-name-active-cue-label.ts",
      "format-composer-pending-tile-name-visible-cue-label.ts",
      "format-composer-pending-tile-name-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerPendingTileNamePresentCueView.tsx",
        "pt-composer-pending-tile-name-present-cue",
      ],
      [
        "ComposerPendingTileNameLabelCueView.tsx",
        "pt-composer-pending-tile-name-label-cue",
      ],
      [
        "ComposerPendingTileNameActiveCueView.tsx",
        "pt-composer-pending-tile-name-active-cue",
      ],
      [
        "ComposerPendingTileNameVisibleCueView.tsx",
        "pt-composer-pending-tile-name-visible-cue",
      ],
      [
        "ComposerPendingTileNameShownCueView.tsx",
        "pt-composer-pending-tile-name-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerPendingTileNameCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerPendingTileNamePresentCueView");
    expect(host).toContain("ComposerPendingTileNameLabelCueView");
    expect(host).toContain("ComposerPendingTileNameActiveCueView");
    expect(host).toContain("ComposerPendingTileNameVisibleCueView");
    expect(host).toContain("ComposerPendingTileNameShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-pending-tile-name-present-cue");
    expect(css).toContain(".pt-composer-pending-tile-name-label-cue");
    expect(css).toContain(".pt-composer-pending-tile-name-active-cue");
    expect(css).toContain(".pt-composer-pending-tile-name-visible-cue");
    expect(css).toContain(".pt-composer-pending-tile-name-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
