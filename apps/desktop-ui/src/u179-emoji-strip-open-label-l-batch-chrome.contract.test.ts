/**
 * U179 / #2329 — L-BATCH: emoji-strip-open-label pack (5 slices · one tip).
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

describe("U179 emoji-strip-open-label L-BATCH chrome", () => {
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
        "specs/backend/u179-emoji-strip-open-label-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U179");
    expect(design).toContain("formatEmojiStripOpenLabelPresentCueLabel");
    expect(design).toContain("formatEmojiStripOpenLabelLabelCueLabel");
    expect(design).toContain("formatEmojiStripOpenLabelActiveCueLabel");
    expect(design).toContain("formatEmojiStripOpenLabelVisibleCueLabel");
    expect(design).toContain("formatEmojiStripOpenLabelShownCueLabel");
    expect(design).toContain("#2330");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/emoji-picker invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-emoji-strip-open-label-present-cue-label.ts",
      "format-emoji-strip-open-label-label-cue-label.ts",
      "format-emoji-strip-open-label-active-cue-label.ts",
      "format-emoji-strip-open-label-visible-cue-label.ts",
      "format-emoji-strip-open-label-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "EmojiStripOpenLabelPresentCueView.tsx",
        "pt-emoji-strip-open-label-present-cue",
      ],
      [
        "EmojiStripOpenLabelLabelCueView.tsx",
        "pt-emoji-strip-open-label-label-cue",
      ],
      [
        "EmojiStripOpenLabelActiveCueView.tsx",
        "pt-emoji-strip-open-label-active-cue",
      ],
      [
        "EmojiStripOpenLabelVisibleCueView.tsx",
        "pt-emoji-strip-open-label-visible-cue",
      ],
      [
        "EmojiStripOpenLabelShownCueView.tsx",
        "pt-emoji-strip-open-label-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "EmojiStripOpenLabelCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("EmojiStripOpenLabelPresentCueView");
    expect(host).toContain("EmojiStripOpenLabelLabelCueView");
    expect(host).toContain("EmojiStripOpenLabelActiveCueView");
    expect(host).toContain("EmojiStripOpenLabelVisibleCueView");
    expect(host).toContain("EmojiStripOpenLabelShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-emoji-strip-open-label-present-cue");
    expect(css).toContain(".pt-emoji-strip-open-label-label-cue");
    expect(css).toContain(".pt-emoji-strip-open-label-active-cue");
    expect(css).toContain(".pt-emoji-strip-open-label-visible-cue");
    expect(css).toContain(".pt-emoji-strip-open-label-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
