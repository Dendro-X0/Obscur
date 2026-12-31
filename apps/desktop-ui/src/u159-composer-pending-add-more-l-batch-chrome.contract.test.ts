/**
 * U159 / #2309 — L-BATCH: composer-pending-add-more pack (5 slices · one tip).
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

describe("U159 composer-pending-add-more L-BATCH chrome", () => {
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
        "specs/backend/u159-composer-pending-add-more-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U159");
    expect(design).toContain("formatComposerPendingAddMorePresentCueLabel");
    expect(design).toContain("formatComposerPendingAddMoreLabelCueLabel");
    expect(design).toContain("formatComposerPendingAddMoreActiveCueLabel");
    expect(design).toContain("formatComposerPendingAddMoreVisibleCueLabel");
    expect(design).toContain("formatComposerPendingAddMoreShownCueLabel");
    expect(design).toContain("#2310");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-pending-add-more-present-cue-label.ts",
      "format-composer-pending-add-more-label-cue-label.ts",
      "format-composer-pending-add-more-active-cue-label.ts",
      "format-composer-pending-add-more-visible-cue-label.ts",
      "format-composer-pending-add-more-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerPendingAddMorePresentCueView.tsx",
        "pt-composer-pending-add-more-present-cue",
      ],
      [
        "ComposerPendingAddMoreLabelCueView.tsx",
        "pt-composer-pending-add-more-label-cue",
      ],
      [
        "ComposerPendingAddMoreActiveCueView.tsx",
        "pt-composer-pending-add-more-active-cue",
      ],
      [
        "ComposerPendingAddMoreVisibleCueView.tsx",
        "pt-composer-pending-add-more-visible-cue",
      ],
      [
        "ComposerPendingAddMoreShownCueView.tsx",
        "pt-composer-pending-add-more-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerPendingAddMoreCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerPendingAddMorePresentCueView");
    expect(host).toContain("ComposerPendingAddMoreLabelCueView");
    expect(host).toContain("ComposerPendingAddMoreActiveCueView");
    expect(host).toContain("ComposerPendingAddMoreVisibleCueView");
    expect(host).toContain("ComposerPendingAddMoreShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-pending-add-more-present-cue");
    expect(css).toContain(".pt-composer-pending-add-more-label-cue");
    expect(css).toContain(".pt-composer-pending-add-more-active-cue");
    expect(css).toContain(".pt-composer-pending-add-more-visible-cue");
    expect(css).toContain(".pt-composer-pending-add-more-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
