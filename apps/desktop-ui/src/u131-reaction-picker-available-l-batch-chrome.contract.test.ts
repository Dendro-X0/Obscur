/**
 * U131 / #2281 — L-BATCH: reaction-picker-available pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · reaction sync Pass not claimed ·
 * emoji-picker invent not claimed · Tor Verified not claimed · MainShell not claimed ·
 * MessageBubble single-cue tips closed.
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

describe("U131 reaction-picker-available L-BATCH chrome", () => {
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
        "specs/backend/u131-reaction-picker-available-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U131");
    expect(design).toContain("formatReactionPickerAvailablePresentCueLabel");
    expect(design).toContain("formatReactionPickerAvailableLabelCueLabel");
    expect(design).toContain("formatReactionPickerAvailableAvailableCueLabel");
    expect(design).toContain("formatReactionPickerAvailableVisibleCueLabel");
    expect(design).toContain("formatReactionPickerAvailableShownCueLabel");
    expect(design).toContain("#2282");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/emoji-picker invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-reaction-picker-available-present-cue-label.ts",
      "format-reaction-picker-available-label-cue-label.ts",
      "format-reaction-picker-available-available-cue-label.ts",
      "format-reaction-picker-available-visible-cue-label.ts",
      "format-reaction-picker-available-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ReactionPickerAvailablePresentCueView.tsx",
        "pt-reaction-picker-available-present-cue",
      ],
      [
        "ReactionPickerAvailableLabelCueView.tsx",
        "pt-reaction-picker-available-label-cue",
      ],
      [
        "ReactionPickerAvailableAvailableCueView.tsx",
        "pt-reaction-picker-available-available-cue",
      ],
      [
        "ReactionPickerAvailableVisibleCueView.tsx",
        "pt-reaction-picker-available-visible-cue",
      ],
      [
        "ReactionPickerAvailableShownCueView.tsx",
        "pt-reaction-picker-available-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ReactionPickerAvailableCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ReactionPickerAvailablePresentCueView");
    expect(host).toContain("ReactionPickerAvailableLabelCueView");
    expect(host).toContain("ReactionPickerAvailableAvailableCueView");
    expect(host).toContain("ReactionPickerAvailableVisibleCueView");
    expect(host).toContain("ReactionPickerAvailableShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-reaction-picker-available-present-cue");
    expect(css).toContain(".pt-reaction-picker-available-label-cue");
    expect(css).toContain(".pt-reaction-picker-available-available-cue");
    expect(css).toContain(".pt-reaction-picker-available-visible-cue");
    expect(css).toContain(".pt-reaction-picker-available-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
