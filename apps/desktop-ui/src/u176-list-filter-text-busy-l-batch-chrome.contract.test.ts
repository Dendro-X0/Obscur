/**
 * U176 / #2326 — L-BATCH: list-filter-text-busy pack (5 slices · one tip).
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

describe("U176 list-filter-text-busy L-BATCH chrome", () => {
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
        "specs/backend/u176-list-filter-text-busy-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U176");
    expect(design).toContain("formatListFilterTextBusyPresentCueLabel");
    expect(design).toContain("formatListFilterTextBusyLabelCueLabel");
    expect(design).toContain("formatListFilterTextBusyActiveCueLabel");
    expect(design).toContain("formatListFilterTextBusyVisibleCueLabel");
    expect(design).toContain("formatListFilterTextBusyShownCueLabel");
    expect(design).toContain("#2327");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/search sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-list-filter-text-busy-present-cue-label.ts",
      "format-list-filter-text-busy-label-cue-label.ts",
      "format-list-filter-text-busy-active-cue-label.ts",
      "format-list-filter-text-busy-visible-cue-label.ts",
      "format-list-filter-text-busy-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ListFilterTextBusyPresentCueView.tsx",
        "pt-list-filter-text-busy-present-cue",
      ],
      [
        "ListFilterTextBusyLabelCueView.tsx",
        "pt-list-filter-text-busy-label-cue",
      ],
      [
        "ListFilterTextBusyActiveCueView.tsx",
        "pt-list-filter-text-busy-active-cue",
      ],
      [
        "ListFilterTextBusyVisibleCueView.tsx",
        "pt-list-filter-text-busy-visible-cue",
      ],
      [
        "ListFilterTextBusyShownCueView.tsx",
        "pt-list-filter-text-busy-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ListFilterTextBusyCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ListFilterTextBusyPresentCueView");
    expect(host).toContain("ListFilterTextBusyLabelCueView");
    expect(host).toContain("ListFilterTextBusyActiveCueView");
    expect(host).toContain("ListFilterTextBusyVisibleCueView");
    expect(host).toContain("ListFilterTextBusyShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-list-filter-text-busy-present-cue");
    expect(css).toContain(".pt-list-filter-text-busy-label-cue");
    expect(css).toContain(".pt-list-filter-text-busy-active-cue");
    expect(css).toContain(".pt-list-filter-text-busy-visible-cue");
    expect(css).toContain(".pt-list-filter-text-busy-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
