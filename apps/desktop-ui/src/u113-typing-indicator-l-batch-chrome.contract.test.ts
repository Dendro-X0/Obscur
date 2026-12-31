/**
 * U113 / #2263 — L-BATCH: typing-indicator pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · typing sync Pass not claimed ·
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

describe("U113 typing-indicator L-BATCH chrome", () => {
  it("pins design · five slices · indicator wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u113-typing-indicator-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U113");
    expect(design).toContain("formatTypingIndicatorPresentCueLabel");
    expect(design).toContain("formatTypingIndicatorLabelCueLabel");
    expect(design).toContain("formatTypingIndicatorTypingCueLabel");
    expect(design).toContain("formatTypingIndicatorVisibleCueLabel");
    expect(design).toContain("formatTypingIndicatorLiveCueLabel");
    expect(design).toContain("#2264");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/typing sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-typing-indicator-present-cue-label.ts",
      "format-typing-indicator-label-cue-label.ts",
      "format-typing-indicator-typing-cue-label.ts",
      "format-typing-indicator-visible-cue-label.ts",
      "format-typing-indicator-live-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["TypingIndicatorPresentCueView.tsx", "pt-typing-indicator-present-cue"],
      ["TypingIndicatorLabelCueView.tsx", "pt-typing-indicator-label-cue"],
      ["TypingIndicatorTypingCueView.tsx", "pt-typing-indicator-typing-cue"],
      ["TypingIndicatorVisibleCueView.tsx", "pt-typing-indicator-visible-cue"],
      ["TypingIndicatorLiveCueView.tsx", "pt-typing-indicator-live-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "TypingIndicatorView.tsx"),
      "utf8",
    );
    expect(host).toContain("TypingIndicatorPresentCueView");
    expect(host).toContain("TypingIndicatorLabelCueView");
    expect(host).toContain("TypingIndicatorTypingCueView");
    expect(host).toContain("TypingIndicatorVisibleCueView");
    expect(host).toContain("TypingIndicatorLiveCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-typing-indicator-present-cue");
    expect(css).toContain(".pt-typing-indicator-label-cue");
    expect(css).toContain(".pt-typing-indicator-typing-cue");
    expect(css).toContain(".pt-typing-indicator-visible-cue");
    expect(css).toContain(".pt-typing-indicator-live-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
