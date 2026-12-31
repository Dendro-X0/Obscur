/**
 * U81 / #2231 — L-BATCH: empty-thread variant pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed ·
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

describe("U81 empty-thread variant L-BATCH chrome", () => {
  it("pins design · five slices · EmptyThread wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u81-empty-thread-variant-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U81");
    expect(design).toContain("formatEmptyThreadNoConversationsCueLabel");
    expect(design).toContain("formatEmptyThreadNoSelectionCueLabel");
    expect(design).toContain("formatEmptyThreadEmptyCueLabel");
    expect(design).toContain("formatEmptyThreadFilterEmptyCueLabel");
    expect(design).toContain("formatEmptyThreadCompactCueLabel");
    expect(design).toContain("#2232");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-empty-thread-no-conversations-cue-label.ts",
      "format-empty-thread-no-selection-cue-label.ts",
      "format-empty-thread-empty-cue-label.ts",
      "format-empty-thread-filter-empty-cue-label.ts",
      "format-empty-thread-compact-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["EmptyThreadNoConversationsCueView.tsx", "pt-empty-thread-no-conversations-cue"],
      ["EmptyThreadNoSelectionCueView.tsx", "pt-empty-thread-no-selection-cue"],
      ["EmptyThreadEmptyCueView.tsx", "pt-empty-thread-empty-cue"],
      ["EmptyThreadFilterEmptyCueView.tsx", "pt-empty-thread-filter-empty-cue"],
      ["EmptyThreadCompactCueView.tsx", "pt-empty-thread-compact-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const empty = readFileSync(join(REPO_ROOT, CHROME, "EmptyThreadView.tsx"), "utf8");
    expect(empty).toContain("EmptyThreadNoConversationsCueView");
    expect(empty).toContain("EmptyThreadNoSelectionCueView");
    expect(empty).toContain("EmptyThreadEmptyCueView");
    expect(empty).toContain("EmptyThreadFilterEmptyCueView");
    expect(empty).toContain("EmptyThreadCompactCueView");
    expect(empty).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-empty-thread-no-conversations-cue");
    expect(css).toContain(".pt-empty-thread-no-selection-cue");
    expect(css).toContain(".pt-empty-thread-empty-cue");
    expect(css).toContain(".pt-empty-thread-filter-empty-cue");
    expect(css).toContain(".pt-empty-thread-compact-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
