/**
 * U178 / #2328 — L-BATCH: emoji-strip-open-present pack (5 slices · one tip).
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

describe("U178 emoji-strip-open-present L-BATCH chrome", () => {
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
        "specs/backend/u178-emoji-strip-open-present-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U178");
    expect(design).toContain("formatEmojiStripOpenPresentPresentCueLabel");
    expect(design).toContain("formatEmojiStripOpenPresentLabelCueLabel");
    expect(design).toContain("formatEmojiStripOpenPresentActiveCueLabel");
    expect(design).toContain("formatEmojiStripOpenPresentVisibleCueLabel");
    expect(design).toContain("formatEmojiStripOpenPresentShownCueLabel");
    expect(design).toContain("#2329");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/emoji-picker invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-emoji-strip-open-present-present-cue-label.ts",
      "format-emoji-strip-open-present-label-cue-label.ts",
      "format-emoji-strip-open-present-active-cue-label.ts",
      "format-emoji-strip-open-present-visible-cue-label.ts",
      "format-emoji-strip-open-present-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "EmojiStripOpenPresentPresentCueView.tsx",
        "pt-emoji-strip-open-present-present-cue",
      ],
      [
        "EmojiStripOpenPresentLabelCueView.tsx",
        "pt-emoji-strip-open-present-label-cue",
      ],
      [
        "EmojiStripOpenPresentActiveCueView.tsx",
        "pt-emoji-strip-open-present-active-cue",
      ],
      [
        "EmojiStripOpenPresentVisibleCueView.tsx",
        "pt-emoji-strip-open-present-visible-cue",
      ],
      [
        "EmojiStripOpenPresentShownCueView.tsx",
        "pt-emoji-strip-open-present-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "EmojiStripOpenPresentCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("EmojiStripOpenPresentPresentCueView");
    expect(host).toContain("EmojiStripOpenPresentLabelCueView");
    expect(host).toContain("EmojiStripOpenPresentActiveCueView");
    expect(host).toContain("EmojiStripOpenPresentVisibleCueView");
    expect(host).toContain("EmojiStripOpenPresentShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-emoji-strip-open-present-present-cue");
    expect(css).toContain(".pt-emoji-strip-open-present-label-cue");
    expect(css).toContain(".pt-emoji-strip-open-present-active-cue");
    expect(css).toContain(".pt-emoji-strip-open-present-visible-cue");
    expect(css).toContain(".pt-emoji-strip-open-present-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
