/**
 * U90 / #2240 — L-BATCH: composer-quick-emoji pack (5 slices · one tip).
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

describe("U90 composer-quick-emoji L-BATCH chrome", () => {
  it("pins design · five slices · strip wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u90-composer-quick-emoji-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U90");
    expect(design).toContain("formatComposerQuickEmojiOpenCueLabel");
    expect(design).toContain("formatComposerQuickEmojiPresentCueLabel");
    expect(design).toContain("formatComposerQuickEmojiDisabledCueLabel");
    expect(design).toContain("formatComposerQuickEmojiSelectCueLabel");
    expect(design).toContain("formatComposerQuickEmojiStripCueLabel");
    expect(design).toContain("#2241");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-quick-emoji-open-cue-label.ts",
      "format-composer-quick-emoji-present-cue-label.ts",
      "format-composer-quick-emoji-disabled-cue-label.ts",
      "format-composer-quick-emoji-select-cue-label.ts",
      "format-composer-quick-emoji-strip-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ComposerQuickEmojiOpenCueView.tsx", "pt-composer-quick-emoji-open-cue"],
      ["ComposerQuickEmojiPresentCueView.tsx", "pt-composer-quick-emoji-present-cue"],
      ["ComposerQuickEmojiDisabledCueView.tsx", "pt-composer-quick-emoji-disabled-cue"],
      ["ComposerQuickEmojiSelectCueView.tsx", "pt-composer-quick-emoji-select-cue"],
      ["ComposerQuickEmojiStripCueView.tsx", "pt-composer-quick-emoji-strip-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const strip = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerQuickEmojiStrip.tsx"),
      "utf8",
    );
    expect(strip).toContain("ComposerQuickEmojiOpenCueView");
    expect(strip).toContain("ComposerQuickEmojiPresentCueView");
    expect(strip).toContain("ComposerQuickEmojiDisabledCueView");
    expect(strip).toContain("ComposerQuickEmojiSelectCueView");
    expect(strip).toContain("ComposerQuickEmojiStripCueView");
    expect(strip).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-quick-emoji-open-cue");
    expect(css).toContain(".pt-composer-quick-emoji-present-cue");
    expect(css).toContain(".pt-composer-quick-emoji-disabled-cue");
    expect(css).toContain(".pt-composer-quick-emoji-select-cue");
    expect(css).toContain(".pt-composer-quick-emoji-strip-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
