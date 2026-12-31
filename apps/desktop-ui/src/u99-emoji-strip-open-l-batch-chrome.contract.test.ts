/**
 * U99 / #2249 — L-BATCH: emoji-strip-open pack (5 slices · one tip).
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

describe("U99 emoji-strip-open L-BATCH chrome", () => {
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
        "specs/backend/u99-emoji-strip-open-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U99");
    expect(design).toContain("formatEmojiStripOpenPresentCueLabel");
    expect(design).toContain("formatEmojiStripOpenLabelCueLabel");
    expect(design).toContain("formatEmojiStripOpenCloseCueLabel");
    expect(design).toContain("formatEmojiStripOpenBusyCueLabel");
    expect(design).toContain("formatEmojiStripOpenDisabledCueLabel");
    expect(design).toContain("#2250");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-emoji-strip-open-present-cue-label.ts",
      "format-emoji-strip-open-label-cue-label.ts",
      "format-emoji-strip-open-close-cue-label.ts",
      "format-emoji-strip-open-busy-cue-label.ts",
      "format-emoji-strip-open-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["EmojiStripOpenPresentCueView.tsx", "pt-emoji-strip-open-present-cue"],
      ["EmojiStripOpenLabelCueView.tsx", "pt-emoji-strip-open-label-cue"],
      ["EmojiStripOpenCloseCueView.tsx", "pt-emoji-strip-open-close-cue"],
      ["EmojiStripOpenBusyCueView.tsx", "pt-emoji-strip-open-busy-cue"],
      ["EmojiStripOpenDisabledCueView.tsx", "pt-emoji-strip-open-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "EmojiStripOpenCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("EmojiStripOpenPresentCueView");
    expect(host).toContain("EmojiStripOpenLabelCueView");
    expect(host).toContain("EmojiStripOpenCloseCueView");
    expect(host).toContain("EmojiStripOpenBusyCueView");
    expect(host).toContain("EmojiStripOpenDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-emoji-strip-open-present-cue");
    expect(css).toContain(".pt-emoji-strip-open-label-cue");
    expect(css).toContain(".pt-emoji-strip-open-close-cue");
    expect(css).toContain(".pt-emoji-strip-open-busy-cue");
    expect(css).toContain(".pt-emoji-strip-open-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
