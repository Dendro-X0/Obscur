/**
 * U156 / #2306 — L-BATCH: composer-emoji-available pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · emoji-picker invent not claimed ·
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

describe("U156 composer-emoji-available L-BATCH chrome", () => {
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
        "specs/backend/u156-composer-emoji-available-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U156");
    expect(design).toContain("formatComposerEmojiAvailablePresentCueLabel");
    expect(design).toContain("formatComposerEmojiAvailableLabelCueLabel");
    expect(design).toContain("formatComposerEmojiAvailableActiveCueLabel");
    expect(design).toContain("formatComposerEmojiAvailableVisibleCueLabel");
    expect(design).toContain("formatComposerEmojiAvailableShownCueLabel");
    expect(design).toContain("#2307");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/emoji-picker invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-emoji-available-present-cue-label.ts",
      "format-composer-emoji-available-label-cue-label.ts",
      "format-composer-emoji-available-active-cue-label.ts",
      "format-composer-emoji-available-visible-cue-label.ts",
      "format-composer-emoji-available-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerEmojiAvailablePresentCueView.tsx",
        "pt-composer-emoji-available-present-cue",
      ],
      [
        "ComposerEmojiAvailableLabelCueView.tsx",
        "pt-composer-emoji-available-label-cue",
      ],
      [
        "ComposerEmojiAvailableActiveCueView.tsx",
        "pt-composer-emoji-available-active-cue",
      ],
      [
        "ComposerEmojiAvailableVisibleCueView.tsx",
        "pt-composer-emoji-available-visible-cue",
      ],
      [
        "ComposerEmojiAvailableShownCueView.tsx",
        "pt-composer-emoji-available-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerEmojiAvailableCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerEmojiAvailablePresentCueView");
    expect(host).toContain("ComposerEmojiAvailableLabelCueView");
    expect(host).toContain("ComposerEmojiAvailableActiveCueView");
    expect(host).toContain("ComposerEmojiAvailableVisibleCueView");
    expect(host).toContain("ComposerEmojiAvailableShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-emoji-available-present-cue");
    expect(css).toContain(".pt-composer-emoji-available-label-cue");
    expect(css).toContain(".pt-composer-emoji-available-active-cue");
    expect(css).toContain(".pt-composer-emoji-available-visible-cue");
    expect(css).toContain(".pt-composer-emoji-available-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
