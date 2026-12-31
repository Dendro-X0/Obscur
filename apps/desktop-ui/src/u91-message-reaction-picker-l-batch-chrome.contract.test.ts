/**
 * U91 / #2241 — L-BATCH: message-reaction-picker pack (5 slices · one tip).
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

describe("U91 message-reaction-picker L-BATCH chrome", () => {
  it("pins design · five slices · picker wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u91-message-reaction-picker-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U91");
    expect(design).toContain("formatMessageReactionPickerOpenCueLabel");
    expect(design).toContain("formatMessageReactionPickerPresentCueLabel");
    expect(design).toContain("formatMessageReactionPickerDisabledCueLabel");
    expect(design).toContain("formatMessageReactionPickerSelectCueLabel");
    expect(design).toContain("formatMessageReactionPickerCueLabel");
    expect(design).toContain("#2242");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-message-reaction-picker-open-cue-label.ts",
      "format-message-reaction-picker-present-cue-label.ts",
      "format-message-reaction-picker-disabled-cue-label.ts",
      "format-message-reaction-picker-select-cue-label.ts",
      "format-message-reaction-picker-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["MessageReactionPickerOpenCueView.tsx", "pt-message-reaction-picker-open-cue"],
      ["MessageReactionPickerPresentCueView.tsx", "pt-message-reaction-picker-present-cue"],
      ["MessageReactionPickerDisabledCueView.tsx", "pt-message-reaction-picker-disabled-cue"],
      ["MessageReactionPickerSelectCueView.tsx", "pt-message-reaction-picker-select-cue"],
      ["MessageReactionPickerCueView.tsx", "pt-message-reaction-picker-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const picker = readFileSync(
      join(REPO_ROOT, CHROME, "MessageReactionPickerView.tsx"),
      "utf8",
    );
    expect(picker).toContain("MessageReactionPickerOpenCueView");
    expect(picker).toContain("MessageReactionPickerPresentCueView");
    expect(picker).toContain("MessageReactionPickerDisabledCueView");
    expect(picker).toContain("MessageReactionPickerSelectCueView");
    expect(picker).toContain("MessageReactionPickerCueView");
    expect(picker).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-reaction-picker-open-cue");
    expect(css).toContain(".pt-message-reaction-picker-present-cue");
    expect(css).toContain(".pt-message-reaction-picker-disabled-cue");
    expect(css).toContain(".pt-message-reaction-picker-select-cue");
    expect(css).toContain(".pt-message-reaction-picker-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
