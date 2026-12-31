/**
 * U107 / #2257 — L-BATCH: list-sort-mode pack (5 slices · one tip).
 * Soft L3 invent not claimed · sort sync Pass not claimed ·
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

describe("U107 list-sort-mode L-BATCH chrome", () => {
  it("pins design · five slices · sort wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u107-list-sort-mode-l-batch-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U107");
    expect(design).toContain("formatListSortModePresentCueLabel");
    expect(design).toContain("formatListSortModeLabelCueLabel");
    expect(design).toContain("formatListSortModeNewestCueLabel");
    expect(design).toContain("formatListSortModeBusyCueLabel");
    expect(design).toContain("formatListSortModeDisabledCueLabel");
    expect(design).toContain("#2258");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/sort sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-list-sort-mode-present-cue-label.ts",
      "format-list-sort-mode-label-cue-label.ts",
      "format-list-sort-mode-newest-cue-label.ts",
      "format-list-sort-mode-busy-cue-label.ts",
      "format-list-sort-mode-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ListSortModePresentCueView.tsx", "pt-list-sort-mode-present-cue"],
      ["ListSortModeLabelCueView.tsx", "pt-list-sort-mode-label-cue"],
      ["ListSortModeNewestCueView.tsx", "pt-list-sort-mode-newest-cue"],
      ["ListSortModeBusyCueView.tsx", "pt-list-sort-mode-busy-cue"],
      ["ListSortModeDisabledCueView.tsx", "pt-list-sort-mode-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(join(REPO_ROOT, CHROME, "ListSortModeCueView.tsx"), "utf8");
    expect(host).toContain("ListSortModePresentCueView");
    expect(host).toContain("ListSortModeLabelCueView");
    expect(host).toContain("ListSortModeNewestCueView");
    expect(host).toContain("ListSortModeBusyCueView");
    expect(host).toContain("ListSortModeDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-list-sort-mode-present-cue");
    expect(css).toContain(".pt-list-sort-mode-label-cue");
    expect(css).toContain(".pt-list-sort-mode-newest-cue");
    expect(css).toContain(".pt-list-sort-mode-busy-cue");
    expect(css).toContain(".pt-list-sort-mode-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
