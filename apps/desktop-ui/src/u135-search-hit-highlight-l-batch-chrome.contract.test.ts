/**
 * U135 / #2285 — L-BATCH: search-hit-highlight pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · search sync Pass not claimed ·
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

describe("U135 search-hit-highlight L-BATCH chrome", () => {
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
        "specs/backend/u135-search-hit-highlight-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U135");
    expect(design).toContain("formatSearchHitHighlightPresentCueLabel");
    expect(design).toContain("formatSearchHitHighlightLabelCueLabel");
    expect(design).toContain("formatSearchHitHighlightActiveCueLabel");
    expect(design).toContain("formatSearchHitHighlightVisibleCueLabel");
    expect(design).toContain("formatSearchHitHighlightShownCueLabel");
    expect(design).toContain("#2286");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/search sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-search-hit-highlight-present-cue-label.ts",
      "format-search-hit-highlight-label-cue-label.ts",
      "format-search-hit-highlight-active-cue-label.ts",
      "format-search-hit-highlight-visible-cue-label.ts",
      "format-search-hit-highlight-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "SearchHitHighlightPresentCueView.tsx",
        "pt-search-hit-highlight-present-cue",
      ],
      [
        "SearchHitHighlightLabelCueView.tsx",
        "pt-search-hit-highlight-label-cue",
      ],
      [
        "SearchHitHighlightActiveCueView.tsx",
        "pt-search-hit-highlight-active-cue",
      ],
      [
        "SearchHitHighlightVisibleCueView.tsx",
        "pt-search-hit-highlight-visible-cue",
      ],
      [
        "SearchHitHighlightShownCueView.tsx",
        "pt-search-hit-highlight-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "SearchHitHighlightCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("SearchHitHighlightPresentCueView");
    expect(host).toContain("SearchHitHighlightLabelCueView");
    expect(host).toContain("SearchHitHighlightActiveCueView");
    expect(host).toContain("SearchHitHighlightVisibleCueView");
    expect(host).toContain("SearchHitHighlightShownCueView");
    expect(host).toContain("onClear");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-search-hit-highlight-present-cue");
    expect(css).toContain(".pt-search-hit-highlight-label-cue");
    expect(css).toContain(".pt-search-hit-highlight-active-cue");
    expect(css).toContain(".pt-search-hit-highlight-visible-cue");
    expect(css).toContain(".pt-search-hit-highlight-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
