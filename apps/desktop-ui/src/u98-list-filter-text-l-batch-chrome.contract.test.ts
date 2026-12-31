/**
 * U98 / #2248 — L-BATCH: list-filter-text pack (5 slices · one tip).
 * Soft L3 invent not claimed · search sync Pass not claimed ·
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

describe("U98 list-filter-text L-BATCH chrome", () => {
  it("pins design · five slices · filter wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u98-list-filter-text-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U98");
    expect(design).toContain("formatListFilterTextPresentCueLabel");
    expect(design).toContain("formatListFilterTextLabelCueLabel");
    expect(design).toContain("formatListFilterTextClearCueLabel");
    expect(design).toContain("formatListFilterTextBusyCueLabel");
    expect(design).toContain("formatListFilterTextDisabledCueLabel");
    expect(design).toContain("#2249");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/search sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-list-filter-text-present-cue-label.ts",
      "format-list-filter-text-label-cue-label.ts",
      "format-list-filter-text-clear-cue-label.ts",
      "format-list-filter-text-busy-cue-label.ts",
      "format-list-filter-text-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ListFilterTextPresentCueView.tsx", "pt-list-filter-text-present-cue"],
      ["ListFilterTextLabelCueView.tsx", "pt-list-filter-text-label-cue"],
      ["ListFilterTextClearCueView.tsx", "pt-list-filter-text-clear-cue"],
      ["ListFilterTextBusyCueView.tsx", "pt-list-filter-text-busy-cue"],
      ["ListFilterTextDisabledCueView.tsx", "pt-list-filter-text-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ListFilterTextCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ListFilterTextPresentCueView");
    expect(host).toContain("ListFilterTextLabelCueView");
    expect(host).toContain("ListFilterTextClearCueView");
    expect(host).toContain("ListFilterTextBusyCueView");
    expect(host).toContain("ListFilterTextDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-list-filter-text-present-cue");
    expect(css).toContain(".pt-list-filter-text-label-cue");
    expect(css).toContain(".pt-list-filter-text-clear-cue");
    expect(css).toContain(".pt-list-filter-text-busy-cue");
    expect(css).toContain(".pt-list-filter-text-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
