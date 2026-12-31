/**
 * U139 / #2289 — L-BATCH: long-message-collapsed pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · edit sync Pass not claimed ·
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

describe("U139 long-message-collapsed L-BATCH chrome", () => {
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
        "specs/backend/u139-long-message-collapsed-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U139");
    expect(design).toContain("formatLongMessageCollapsedPresentCueLabel");
    expect(design).toContain("formatLongMessageCollapsedLabelCueLabel");
    expect(design).toContain("formatLongMessageCollapsedActiveCueLabel");
    expect(design).toContain("formatLongMessageCollapsedVisibleCueLabel");
    expect(design).toContain("formatLongMessageCollapsedShownCueLabel");
    expect(design).toContain("#2290");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/edit sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-long-message-collapsed-present-cue-label.ts",
      "format-long-message-collapsed-label-cue-label.ts",
      "format-long-message-collapsed-active-cue-label.ts",
      "format-long-message-collapsed-visible-cue-label.ts",
      "format-long-message-collapsed-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "LongMessageCollapsedPresentCueView.tsx",
        "pt-long-message-collapsed-present-cue",
      ],
      [
        "LongMessageCollapsedLabelCueView.tsx",
        "pt-long-message-collapsed-label-cue",
      ],
      [
        "LongMessageCollapsedActiveCueView.tsx",
        "pt-long-message-collapsed-active-cue",
      ],
      [
        "LongMessageCollapsedVisibleCueView.tsx",
        "pt-long-message-collapsed-visible-cue",
      ],
      [
        "LongMessageCollapsedShownCueView.tsx",
        "pt-long-message-collapsed-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "LongMessageCollapsedCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("LongMessageCollapsedPresentCueView");
    expect(host).toContain("LongMessageCollapsedLabelCueView");
    expect(host).toContain("LongMessageCollapsedActiveCueView");
    expect(host).toContain("LongMessageCollapsedVisibleCueView");
    expect(host).toContain("LongMessageCollapsedShownCueView");
    expect(host).toContain("onExpand");
    expect(host).toContain("Expand");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-long-message-collapsed-present-cue");
    expect(css).toContain(".pt-long-message-collapsed-label-cue");
    expect(css).toContain(".pt-long-message-collapsed-active-cue");
    expect(css).toContain(".pt-long-message-collapsed-visible-cue");
    expect(css).toContain(".pt-long-message-collapsed-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
