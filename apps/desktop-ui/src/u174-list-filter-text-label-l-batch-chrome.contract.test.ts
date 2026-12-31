/**
 * U174 / #2324 — L-BATCH: list-filter-text-label pack (5 slices · one tip).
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

describe("U174 list-filter-text-label L-BATCH chrome", () => {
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
        "specs/backend/u174-list-filter-text-label-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U174");
    expect(design).toContain("formatListFilterTextLabelPresentCueLabel");
    expect(design).toContain("formatListFilterTextLabelLabelCueLabel");
    expect(design).toContain("formatListFilterTextLabelActiveCueLabel");
    expect(design).toContain("formatListFilterTextLabelVisibleCueLabel");
    expect(design).toContain("formatListFilterTextLabelShownCueLabel");
    expect(design).toContain("#2325");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/search sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-list-filter-text-label-present-cue-label.ts",
      "format-list-filter-text-label-label-cue-label.ts",
      "format-list-filter-text-label-active-cue-label.ts",
      "format-list-filter-text-label-visible-cue-label.ts",
      "format-list-filter-text-label-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ListFilterTextLabelPresentCueView.tsx",
        "pt-list-filter-text-label-present-cue",
      ],
      [
        "ListFilterTextLabelLabelCueView.tsx",
        "pt-list-filter-text-label-label-cue",
      ],
      [
        "ListFilterTextLabelActiveCueView.tsx",
        "pt-list-filter-text-label-active-cue",
      ],
      [
        "ListFilterTextLabelVisibleCueView.tsx",
        "pt-list-filter-text-label-visible-cue",
      ],
      [
        "ListFilterTextLabelShownCueView.tsx",
        "pt-list-filter-text-label-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ListFilterTextLabelCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ListFilterTextLabelPresentCueView");
    expect(host).toContain("ListFilterTextLabelLabelCueView");
    expect(host).toContain("ListFilterTextLabelActiveCueView");
    expect(host).toContain("ListFilterTextLabelVisibleCueView");
    expect(host).toContain("ListFilterTextLabelShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-list-filter-text-label-present-cue");
    expect(css).toContain(".pt-list-filter-text-label-label-cue");
    expect(css).toContain(".pt-list-filter-text-label-active-cue");
    expect(css).toContain(".pt-list-filter-text-label-visible-cue");
    expect(css).toContain(".pt-list-filter-text-label-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
