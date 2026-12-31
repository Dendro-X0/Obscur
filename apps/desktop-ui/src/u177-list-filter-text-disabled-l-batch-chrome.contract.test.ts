/**
 * U177 / #2327 — L-BATCH: list-filter-text-disabled pack (5 slices · one tip).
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

describe("U177 list-filter-text-disabled L-BATCH chrome", () => {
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
        "specs/backend/u177-list-filter-text-disabled-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U177");
    expect(design).toContain("formatListFilterTextDisabledPresentCueLabel");
    expect(design).toContain("formatListFilterTextDisabledLabelCueLabel");
    expect(design).toContain("formatListFilterTextDisabledActiveCueLabel");
    expect(design).toContain("formatListFilterTextDisabledVisibleCueLabel");
    expect(design).toContain("formatListFilterTextDisabledShownCueLabel");
    expect(design).toContain("#2328");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/search sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-list-filter-text-disabled-present-cue-label.ts",
      "format-list-filter-text-disabled-label-cue-label.ts",
      "format-list-filter-text-disabled-active-cue-label.ts",
      "format-list-filter-text-disabled-visible-cue-label.ts",
      "format-list-filter-text-disabled-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ListFilterTextDisabledPresentCueView.tsx",
        "pt-list-filter-text-disabled-present-cue",
      ],
      [
        "ListFilterTextDisabledLabelCueView.tsx",
        "pt-list-filter-text-disabled-label-cue",
      ],
      [
        "ListFilterTextDisabledActiveCueView.tsx",
        "pt-list-filter-text-disabled-active-cue",
      ],
      [
        "ListFilterTextDisabledVisibleCueView.tsx",
        "pt-list-filter-text-disabled-visible-cue",
      ],
      [
        "ListFilterTextDisabledShownCueView.tsx",
        "pt-list-filter-text-disabled-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ListFilterTextDisabledCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ListFilterTextDisabledPresentCueView");
    expect(host).toContain("ListFilterTextDisabledLabelCueView");
    expect(host).toContain("ListFilterTextDisabledActiveCueView");
    expect(host).toContain("ListFilterTextDisabledVisibleCueView");
    expect(host).toContain("ListFilterTextDisabledShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-list-filter-text-disabled-present-cue");
    expect(css).toContain(".pt-list-filter-text-disabled-label-cue");
    expect(css).toContain(".pt-list-filter-text-disabled-active-cue");
    expect(css).toContain(".pt-list-filter-text-disabled-visible-cue");
    expect(css).toContain(".pt-list-filter-text-disabled-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
