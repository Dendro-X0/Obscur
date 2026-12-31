/**
 * U144 / #2294 — L-BATCH: message-clock-timestamp pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · clock sync Pass not claimed ·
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

describe("U144 message-clock-timestamp L-BATCH chrome", () => {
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
        "specs/backend/u144-message-clock-timestamp-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U144");
    expect(design).toContain("formatMessageClockTimestampPresentCueLabel");
    expect(design).toContain("formatMessageClockTimestampLabelCueLabel");
    expect(design).toContain("formatMessageClockTimestampActiveCueLabel");
    expect(design).toContain("formatMessageClockTimestampVisibleCueLabel");
    expect(design).toContain("formatMessageClockTimestampShownCueLabel");
    expect(design).toContain("#2295");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/clock sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-message-clock-timestamp-present-cue-label.ts",
      "format-message-clock-timestamp-label-cue-label.ts",
      "format-message-clock-timestamp-active-cue-label.ts",
      "format-message-clock-timestamp-visible-cue-label.ts",
      "format-message-clock-timestamp-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "MessageClockTimestampPresentCueView.tsx",
        "pt-message-clock-timestamp-present-cue",
      ],
      [
        "MessageClockTimestampLabelCueView.tsx",
        "pt-message-clock-timestamp-label-cue",
      ],
      [
        "MessageClockTimestampActiveCueView.tsx",
        "pt-message-clock-timestamp-active-cue",
      ],
      [
        "MessageClockTimestampVisibleCueView.tsx",
        "pt-message-clock-timestamp-visible-cue",
      ],
      [
        "MessageClockTimestampShownCueView.tsx",
        "pt-message-clock-timestamp-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "MessageClockTimestampCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("MessageClockTimestampPresentCueView");
    expect(host).toContain("MessageClockTimestampLabelCueView");
    expect(host).toContain("MessageClockTimestampActiveCueView");
    expect(host).toContain("MessageClockTimestampVisibleCueView");
    expect(host).toContain("MessageClockTimestampShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-clock-timestamp-present-cue");
    expect(css).toContain(".pt-message-clock-timestamp-label-cue");
    expect(css).toContain(".pt-message-clock-timestamp-active-cue");
    expect(css).toContain(".pt-message-clock-timestamp-visible-cue");
    expect(css).toContain(".pt-message-clock-timestamp-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
