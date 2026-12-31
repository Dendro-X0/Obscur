/**
 * U100 / #2250 — L-BATCH: reaction-picker-open pack (5 slices · one tip).
 * Soft L3 invent not claimed · reaction sync Pass not claimed ·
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

describe("U100 reaction-picker-open L-BATCH chrome", () => {
  it("pins design · five slices · open wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u100-reaction-picker-open-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U100");
    expect(design).toContain("formatReactionPickerOpenPresentCueLabel");
    expect(design).toContain("formatReactionPickerOpenLabelCueLabel");
    expect(design).toContain("formatReactionPickerOpenCloseCueLabel");
    expect(design).toContain("formatReactionPickerOpenBusyCueLabel");
    expect(design).toContain("formatReactionPickerOpenDisabledCueLabel");
    expect(design).toContain("#2251");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-reaction-picker-open-present-cue-label.ts",
      "format-reaction-picker-open-label-cue-label.ts",
      "format-reaction-picker-open-close-cue-label.ts",
      "format-reaction-picker-open-busy-cue-label.ts",
      "format-reaction-picker-open-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ReactionPickerOpenPresentCueView.tsx", "pt-reaction-picker-open-present-cue"],
      ["ReactionPickerOpenLabelCueView.tsx", "pt-reaction-picker-open-label-cue"],
      ["ReactionPickerOpenCloseCueView.tsx", "pt-reaction-picker-open-close-cue"],
      ["ReactionPickerOpenBusyCueView.tsx", "pt-reaction-picker-open-busy-cue"],
      ["ReactionPickerOpenDisabledCueView.tsx", "pt-reaction-picker-open-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ReactionPickerOpenCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ReactionPickerOpenPresentCueView");
    expect(host).toContain("ReactionPickerOpenLabelCueView");
    expect(host).toContain("ReactionPickerOpenCloseCueView");
    expect(host).toContain("ReactionPickerOpenBusyCueView");
    expect(host).toContain("ReactionPickerOpenDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-reaction-picker-open-present-cue");
    expect(css).toContain(".pt-reaction-picker-open-label-cue");
    expect(css).toContain(".pt-reaction-picker-open-close-cue");
    expect(css).toContain(".pt-reaction-picker-open-busy-cue");
    expect(css).toContain(".pt-reaction-picker-open-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
