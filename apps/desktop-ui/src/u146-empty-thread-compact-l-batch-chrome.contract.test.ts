/**
 * U146 / #2296 — L-BATCH: empty-thread-compact pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · settings sync Pass not claimed ·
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

describe("U146 empty-thread-compact L-BATCH chrome", () => {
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
        "specs/backend/u146-empty-thread-compact-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U146");
    expect(design).toContain("formatEmptyThreadCompactPresentCueLabel");
    expect(design).toContain("formatEmptyThreadCompactLabelCueLabel");
    expect(design).toContain("formatEmptyThreadCompactActiveCueLabel");
    expect(design).toContain("formatEmptyThreadCompactVisibleCueLabel");
    expect(design).toContain("formatEmptyThreadCompactShownCueLabel");
    expect(design).toContain("#2297");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/settings sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-empty-thread-compact-present-cue-label.ts",
      "format-empty-thread-compact-label-cue-label.ts",
      "format-empty-thread-compact-active-cue-label.ts",
      "format-empty-thread-compact-visible-cue-label.ts",
      "format-empty-thread-compact-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "EmptyThreadCompactPresentCueView.tsx",
        "pt-empty-thread-compact-present-cue",
      ],
      [
        "EmptyThreadCompactLabelCueView.tsx",
        "pt-empty-thread-compact-label-cue",
      ],
      [
        "EmptyThreadCompactActiveCueView.tsx",
        "pt-empty-thread-compact-active-cue",
      ],
      [
        "EmptyThreadCompactVisibleCueView.tsx",
        "pt-empty-thread-compact-visible-cue",
      ],
      [
        "EmptyThreadCompactShownCueView.tsx",
        "pt-empty-thread-compact-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "EmptyThreadCompactCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("EmptyThreadCompactPresentCueView");
    expect(host).toContain("EmptyThreadCompactLabelCueView");
    expect(host).toContain("EmptyThreadCompactActiveCueView");
    expect(host).toContain("EmptyThreadCompactVisibleCueView");
    expect(host).toContain("EmptyThreadCompactShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-empty-thread-compact-present-cue");
    expect(css).toContain(".pt-empty-thread-compact-label-cue");
    expect(css).toContain(".pt-empty-thread-compact-active-cue");
    expect(css).toContain(".pt-empty-thread-compact-visible-cue");
    expect(css).toContain(".pt-empty-thread-compact-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
